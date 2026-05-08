const express = require('express');
const app = express();

app.use("/", (req, res) => {
  res.send("Hello World 1 and my name is sumit k")
});
app.use("/hello", (req, res) => {
  res.send("Hello World 2")
});
app.use("/word", (req, res) => {
  res.send("Hello World 3")
});

app.listen(3000, () => {
  console.log("Server is succesfully listing on 3000...")
})