const express = require("express");
const { createProxyMiddleware } = require("http-proxy-middleware");
const path = require("path");

const PORT = process.env.PORT || 3333;
const NAVIDROME_URL = process.env.NAVIDROME_URL || "http://localhost:4533";

const app = express();

// Expose config to frontend
app.get("/api/config", (req, res) => {
  res.json({ navidromeUrl: NAVIDROME_URL });
});

// Proxy API requests to Navidrome (bypass CORS)
app.use(
  "/rest",
  createProxyMiddleware({
    target: NAVIDROME_URL,
    changeOrigin: true,
  })
);

// Serve static files
app.use(express.static(path.join(__dirname)));

app.listen(PORT, "0.0.0.0", () => {
  console.log(`\n  SmartPlaylist v1.0.0`);
  console.log(`  -> http://localhost:${PORT}`);
  console.log(`  -> Navidrome: ${NAVIDROME_URL}\n`);
});
