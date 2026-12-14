import type { VercelRequest, VercelResponse } from "@vercel/node";
import { fetchGitHubContributions } from "../lib/github.js";

function getQueryParam(
  query: VercelRequest["query"],
  key: string
): string | undefined {
  const val = query[key];
  return Array.isArray(val) ? val[0] : val;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "GET") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  const currentYear = new Date().getUTCFullYear();
  const from =
    getQueryParam(req.query, "from") ?? `${currentYear}-01-01T00:00:00Z`;
  const to =
    getQueryParam(req.query, "to") ?? `${currentYear}-12-31T23:59:59Z`;

  const result = await fetchGitHubContributions(from, to);

  if ("error" in result) {
    res.status(result.status).json({ error: result.error });
    return;
  }

  res.setHeader(
    "Cache-Control",
    "public, s-maxage=3600, stale-while-revalidate=86400"
  );
  res.status(200).json(result.calendar);
}
