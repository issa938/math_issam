const functions = require("firebase-functions");
const express = require("express");
const path = require("path");

const app = express();

// Serve static files from the 'static' directory
app.use(express.static(path.join(__dirname, "../src/static")));

// All other routes should be handled by your Flask app (if you had one)
// For this example, we'll just serve index.html for all other routes
app.get("**", (req, res) => {
  res.sendFile(path.join(__dirname, "../src/static/index.html"));
});

exports.app = functions.https.onRequest(app);

