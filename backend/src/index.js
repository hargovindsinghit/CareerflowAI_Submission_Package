const express = require("express");
const admin = require("firebase-admin");
const bodyParser = require("body-parser");
const { runAutoApply } = require("./autoApplyController");

// Initialize Firebase Admin with application default credentials or service account JSON
try {
  admin.initializeApp();
} catch (e) {
  // already initialized in some environments
  console.warn("Firebase init", e.message || e);
}
const db = admin.firestore();

const app = express();
app.use(bodyParser.json());

app.post("/api/auto-apply", async (req, res) => {
  const userId = (req.body && req.body.userId) || "user-demo";
  try {
    const result = await runAutoApply(userId, db);
    res.json({ status: "started", details: result });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/ping", (req, res) => res.send("pong"));

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log("Backend listening on", PORT));
