// Experiment 12: Beginner MERN backend using Express and MongoDB.
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const Task = mongoose.model("Task", new mongoose.Schema({
  title: { type: String, required: true },
  completed: { type: Boolean, default: false }
}, { timestamps: true }));

app.get("/api/tasks", async (req, res) => {
  const tasks = await Task.find().sort({ createdAt: -1 });
  res.json(tasks);
});

app.post("/api/tasks", async (req, res) => {
  if (!req.body.title || !req.body.title.trim()) {
    return res.status(400).json({ message: "Task title is required." });
  }
  const task = await Task.create({ title: req.body.title.trim() });
  res.status(201).json(task);
});

app.put("/api/tasks/:id", async (req, res) => {
  const task = await Task.findByIdAndUpdate(
    req.params.id,
    { title: req.body.title, completed: req.body.completed },
    { new: true, runValidators: true }
  );
  if (!task) return res.status(404).json({ message: "Task not found." });
  res.json(task);
});

app.delete("/api/tasks/:id", async (req, res) => {
  const task = await Task.findByIdAndDelete(req.params.id);
  if (!task) return res.status(404).json({ message: "Task not found." });
  res.json({ message: "Task deleted." });
});

const port = process.env.PORT || 5000;
mongoose.connect(process.env.MONGODB_URI)
  .then(() => app.listen(port, () => console.log("Server running on port " + port)))
  .catch(error => console.error("Database connection error:", error.message));