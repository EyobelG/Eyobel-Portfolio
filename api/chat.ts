import type { VercelRequest, VercelResponse } from "@vercel/node";
import { createRateLimiter } from "./_rateLimit.js";
import { handleChatRequest } from "./_chatHandler.js";

const enforceRateLimit = createRateLimiter("ratelimit:chat", 10);

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  if (!(await enforceRateLimit(req, res))) {
    return;
  }

  const { messages } = req.body ?? {};
  const result = await handleChatRequest(messages);
  res.status(result.status).json(result.body);
}
