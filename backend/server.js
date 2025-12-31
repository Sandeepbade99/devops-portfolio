
const express = require("express");
const app = express();

const PORT = process.env.PORT || 5000;
const VERSION = process.env.APP_VERSION || "1.0.0";

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "backend", version: VERSION });
});

app.get("/api/version", (req, res) => {
  res.json({ version: VERSION });
});

app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
