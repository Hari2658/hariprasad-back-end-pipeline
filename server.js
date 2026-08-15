const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Simple API endpoint
app.get("/", (req, res) => {
  res.json({ message: "Hello from Node.js backend 🚀" });
});

// Example API route
app.get("/api/data", (req, res) => {
  res.json({ users: ["Alice", "Bob", "Charlie"] });
});

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
