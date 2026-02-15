const express = require("express");
const path = require("path");
const formatTimestamp = require("./time");

const app = express();
const PORT = Number(process.env.PORT) || 8080;

// Serve static files from public directory
app.use("/", express.static(path.join(__dirname, "public")));

// API endpoint for timestamp conversion
app.get("/api/:time", (req, res) => {
  const { time } = req.params;
  res.json(formatTimestamp(time));
});

// Root route - serve the index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

// Error handler
app.use((err, req, res, next) => {
  console.error("Server error:", err.message);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Timestamp microservice running on port ${PORT}`);
});

module.exports = app;
