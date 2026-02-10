const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connect
mongoose.connect("mongodb://127.0.0.1:27017/DOE")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));


const Student = require("./student");

/**
 *app.post("/students", async (req, res) => {
  const todo = new Todo({
    title: req.body.title
  });
  await todo.save();
  res.json(todo);
});

app.get("/api/todos", async (req, res) => {
  const todos = await Todo.find();
  res.json(todos);
});
 */

// POST
app.post("/students", async (req, res) => {
  const student = new Student(req.body);
  await student.save();
  res.json(student);
});

// GET
app.get("/students", async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
