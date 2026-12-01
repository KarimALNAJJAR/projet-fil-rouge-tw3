// Séance 10 — routeur : routage + protection par requireAuth.
import { Router } from "express";
import {
  listTasks,
  createTask,
  getTask,
  updateTask,
  deleteTask,
} from "../../tasks/controller/TaskController.js";
import { requireAuth } from "../../auth/jwt.js";

export const tasksRouter = Router();

//tasksRouter.use(requireAuth);

tasksRouter.get("/", listTasks);
tasksRouter.post("/", createTask);
tasksRouter.get("/ping", (rec,res) => res.json({ "pong": true }));
tasksRouter.get("/version", (rec,res) => res.json({ "version": "1.0.0" }));
tasksRouter.get("/health", (rec,res) => res.json({ "status": "ok" , "timestamp": "2026"}));
tasksRouter.get("/:id", getTask);
tasksRouter.put("/:id", updateTask);
tasksRouter.patch("/:id", updateTask);
tasksRouter.delete("/:id", deleteTask);

