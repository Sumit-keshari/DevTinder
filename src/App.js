const express = require('express');
const app = express();


app.get("/user", (req, res) => {
  res.send({firstname: "sumit", lastname: "kumar"})
});

app.post("/user", (req, res) => {
  res.send({firstname: "Sumit", lastname: "Kumar"})
});

app.delete("/user", (req, res) => {
  res.send("Delete Succsfully")
});


// app.use("/", (req, res) => {
//   res.send("Hello World 1 and my name is sumit k")
// });

app.listen(3000, () => {
  console.log("Server is succesfully listing on 3000...")
})