import express from "express";
import protect from "../middlewares/auth.middleware.js";
import {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
  markComplete,
} from "../controllers/task.controller.js";

const router = express.Router();

router.use(protect);

router.post("/tasks", createTask);
router.get("/tasks", getTasks);
router.put("/tasks/:id", updateTask);
router.delete("/tasks/:id", deleteTask);
router.patch("/tasks/:id/complete", markComplete);

export default router;