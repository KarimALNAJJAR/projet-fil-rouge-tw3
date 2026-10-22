// Séance 7 — routeur REST des tâches (CRUD complet).
import { Router, type Request, type Response } from "express";
import { listTasks, createTask, findTask, updateTask, deleteTask } from "../../tasks/store.js";
import type { TaskStatus } from "../../tasks/Task.js";

export const tasksRouter = Router();

tasksRouter.get("/", (_req: Request, res: Response) => {
  const items = listTasks();
  res.json({ items, total: items.length });
});

tasksRouter.post("/", (req: Request, res: Response) => {
  const { title, status } = req.body as { title?: unknown; status?: unknown };
  if (typeof title !== "string" || title.trim() === "") {
    res.status(400).json({ error: "Le champ 'title' est requis." });
    return;
  }
  const safeStatus = (status === "doing" || status === "done" ? status : "todo") as TaskStatus;
  const task = createTask(title, safeStatus);
  res.status(201).json(task);
});

tasksRouter.get("/:id", (req: Request, res: Response) => {
  const id = req.params.id ?? "";
  const task = findTask(id);
  if (!task) {
    res.status(404).json({ error: "Tâche introuvable" });
    return;
  }
  res.json(task);
});

tasksRouter.put("/:id", (req: Request, res: Response) => {
  const id = req.params.id ?? "";
  const { title, status } = req.body as { title?: unknown; status?: unknown };
  if (typeof title !== "string" || title.trim() === "") {
    res.status(400).json({ error: "Le champ 'title' est requis." });
    return;
  }
  const safeStatus = (status === "doing" || status === "done" ? status : "todo") as TaskStatus;
  const updated = updateTask(id, { title, status: safeStatus });
  if (!updated) {
    res.status(404).json({ error: "Tâche introuvable" });
    return;
  }
  res.json(updated);
});

tasksRouter.patch("/:id", (req: Request, res: Response) => {
  const id = req.params.id ?? "";
  const { title, status } = req.body as { title?: unknown; status?: unknown };
  const patch: { title?: string; status?: TaskStatus } = {};
  if (typeof title === "string" && title.trim() !== "") patch.title = title;
  if (status === "todo" || status === "doing" || status === "done") patch.status = status;
  const updated = updateTask(id, patch);
  if (!updated) {
    res.status(404).json({ error: "Tâche introuvable" });
    return;
  }
  res.json(updated);
});

tasksRouter.delete("/:id", (req: Request, res: Response) => {
  const id = req.params.id ?? "";
  const ok = deleteTask(id);
  if (!ok) {
    res.status(404).json({ error: "Tâche introuvable" });
    return;
  }
  res.status(204).send();
});
