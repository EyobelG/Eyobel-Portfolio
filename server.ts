import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { handleChatRequest } from "./api/_chatHandler.js";
import { handleLiveTokenRequest } from "./api/_liveTokenHandler.js";
import { handleDistanceRequest } from "./api/_distanceHandler.js";
import { fetchGitHubContributions } from "./lib/github.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route - Chat Endpoint
  app.post("/api/chat", async (req, res) => {
    const { messages } = req.body ?? {};
    const result = await handleChatRequest(messages);
    res.status(result.status).json(result.body);
  });

  // API Route - Gemini Live Ephemeral Token Endpoint
  app.post("/api/live-token", async (_req, res) => {
    const result = await handleLiveTokenRequest();
    res.status(result.status).json(result.body);
  });

  // API Route - Visitor Distance Telemetry
  app.get("/api/distance", (req, res) => {
    const result = handleDistanceRequest(req.headers);
    res.setHeader("Cache-Control", "private, no-store");
    res.status(result.status).json(result.body);
  });

  // API Route - GitHub Contribution Graph
  app.get("/api/github", async (req, res) => {
    const currentYear = new Date().getUTCFullYear();
    const from =
      typeof req.query.from === "string"
        ? req.query.from
        : `${currentYear}-01-01T00:00:00Z`;
    const to =
      typeof req.query.to === "string"
        ? req.query.to
        : `${currentYear}-12-31T23:59:59Z`;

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
  });

  // Serve static files in production or hook up Vite middleware in development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Server boot failure:", err);
});
