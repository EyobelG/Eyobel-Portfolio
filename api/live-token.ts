import type { VercelRequest, VercelResponse } from "@vercel/node";
import { createRateLimiter } from "./_rateLimit.js";
import { handleLiveTokenRequest } from "./_liveTokenHandler.js";

const enforceRateLimit = createRateLimiter("ratelimit:live-token", 5);

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  if (!(await enforceRateLimit(req, res))) {
    return;
  }

  const result = await handleLiveTokenRequest();
  res.status(result.status).json(result.body);
}
