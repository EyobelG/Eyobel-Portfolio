import type { VercelRequest, VercelResponse } from "@vercel/node";
import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";

const memoryBuckets = new Map<string, Map<string, { count: number; resetAt: number }>>();

function getClientIp(req: VercelRequest): string {
  const forwarded = req.headers["x-forwarded-for"];
  const raw = Array.isArray(forwarded) ? forwarded[0] : forwarded;
  return raw?.split(",")[0].trim() || req.socket.remoteAddress || "unknown";
}

function checkMemoryRateLimit(
  prefix: string,
  ip: string,
  maxRequests: number,
  windowMs: number
): { limited: boolean; retryAfterSec: number } {
  let bucket = memoryBuckets.get(prefix);
  if (!bucket) {
    bucket = new Map();
    memoryBuckets.set(prefix, bucket);
  }
  const now = Date.now();
  const entry = bucket.get(ip);

  if (!entry || now >= entry.resetAt) {
    bucket.set(ip, { count: 1, resetAt: now + windowMs });
    return { limited: false, retryAfterSec: 0 };
  }
  if (entry.count >= maxRequests) {
    return { limited: true, retryAfterSec: Math.ceil((entry.resetAt - now) / 1000) };
  }
  entry.count += 1;
  return { limited: false, retryAfterSec: 0 };
}

export function createRateLimiter(prefix: string, maxRequests: number) {
  let ratelimit: Ratelimit | null = null;
  if (process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN) {
    ratelimit = new Ratelimit({
      redis: new Redis({
        url: process.env.KV_REST_API_URL,
        token: process.env.KV_REST_API_TOKEN,
      }),
      limiter: Ratelimit.slidingWindow(maxRequests, "60 s"),
      prefix,
    });
  }

  return async function enforceRateLimit(
    req: VercelRequest,
    res: VercelResponse
  ): Promise<boolean> {
    const ip = getClientIp(req);
    let limited = false;
    let retryAfterSec = 0;

    if (ratelimit) {
      try {
        const result = await Promise.race([
          ratelimit.limit(ip),
          new Promise<never>((_, reject) =>
            setTimeout(() => reject(new Error("ratelimit check timed out")), 1500)
          ),
        ]);
        limited = !result.success;
        retryAfterSec = Math.ceil((result.reset - Date.now()) / 1000);
      } catch (err) {
        console.error(`[ratelimit:${prefix}] Redis check failed, falling back to in-memory:`, err);
        ({ limited, retryAfterSec } = checkMemoryRateLimit(prefix, ip, maxRequests, 60_000));
      }
    } else {
      ({ limited, retryAfterSec } = checkMemoryRateLimit(prefix, ip, maxRequests, 60_000));
    }

    if (limited) {
      res.setHeader("Retry-After", String(retryAfterSec));
      res.status(429).json({ error: `Too many requests. Please try again in ${retryAfterSec}s.` });
      return false;
    }

    return true;
  };
}
