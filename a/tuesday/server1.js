const express = require("express");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).send("api hit successfully");
});
app.get("/aboutus", (req, res) => {
  res.status(200).send("this is about page");
}   );
app.post("/a", (req, res) => {
  const name = req.body.name;
  res.send(`hello ${name} we will contact you soon`);
});

app.listen(3001, () => {
  console.log("server is running on port 300");
});