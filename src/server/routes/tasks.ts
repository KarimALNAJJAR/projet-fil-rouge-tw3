// Séance 9 — routeur : ne fait que le routage, délègue au contrôleur.
import { Router } from "express";
import {
  listTasks,
  createTask,
  getTask,
  updateTask,
  deleteTask,
} from "../../tasks/controller/TaskController.js";

export const tasksRouter = Router();

tasksRouter.get("/", listTasks);
tasksRouter.post("/", createTask);
tasksRouter.get("/:id", getTask);
tasksRouter.put("/:id", updateTask);
tasksRouter.patch("/:id", updateTask);
tasksRouter.delete("/:id", deleteTask);
