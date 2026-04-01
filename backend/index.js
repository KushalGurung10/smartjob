const express = require("express");
const db = require("./config/db").default;

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("SmartJob backend running");
});

app.get("/jobs", (req, res) => {
  db.query("SELECT * FROM jobs", (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }
    res.json(result);
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});