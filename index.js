require("dotenv").config;
import express from "express";
const app = express();

const port = 3000;
app.get("/", (req, res) => {
  res.send("hello world");
});

app.get("/about", (req, res) => {
  res.send("<h1>This is about page deployed on digital ocean</h1>");
});

app.listen(port, () => {
  console.log(`Server running on port: ${port}`);
});
