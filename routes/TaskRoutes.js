const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const {createTask, getTasks, getTaskById, updateTask, deleteTask,deleteAllTasks } = require("../controller/TaskController");

const TaskRouter = express.Router();

//  Create a new task
TaskRouter.post("/", authMiddleware, createTask);

//  Get all tasks (for logged-in user)
TaskRouter.get("/", authMiddleware, getTasks);

//  Get single task by ID
TaskRouter.get("/:id", authMiddleware, getTaskById);

//  Update task by ID
TaskRouter.put("/:id", authMiddleware, updateTask);

//  Delete task by ID
TaskRouter.delete("/:id", authMiddleware, deleteTask);
// Delete all tasks
TaskRouter.delete("/", authMiddleware, deleteAllTasks);

module.exports = TaskRouter;


