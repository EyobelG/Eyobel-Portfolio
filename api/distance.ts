import type { VercelRequest, VercelResponse } from "@vercel/node";
import { handleDistanceRequest } from "./_distanceHandler.js";

export default function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "GET") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  const result = handleDistanceRequest(req.headers);
  res.setHeader("Cache-Control", "private, no-store");
  res.status(result.status).json(result.body);
}
