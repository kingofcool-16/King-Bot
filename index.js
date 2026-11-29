const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("King-Bot is running!");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("King-Bot server is running");
});