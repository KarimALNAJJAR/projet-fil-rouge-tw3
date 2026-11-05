// Séance 8 — routeur REST des tâches (CRUD complet, via TaskRepository).
import { Router, type Request, type Response } from "express";
import { getTaskRepository } from "../../tasks/repository.js";
import type { TaskStatus } from "../../tasks/Task.js";

export const tasksRouter = Router();

tasksRouter.get("/", async (_req: Request, res: Response) => {
  const repo = await getTaskRepository();
  const items = await repo.listTasks();
  res.json({ items, total: items.length });
});

tasksRouter.post("/", async (req: Request, res: Response) => {
  const repo = await getTaskRepository();
  const { title, status } = req.body as { title?: unknown; status?: unknown };
  if (typeof title !== "string" || title.trim() === "") {
    res.status(400).json({ error: "Le champ 'title' est requis." });
    return;
  }
  const safeStatus = (status === "doing" || status === "done" ? status : "todo") as TaskStatus;
  try {
    const task = await repo.createTask(title, safeStatus);
    res.status(201).json(task);
  } catch (err) {
    res.status(400).json({ error: err instanceof Error ? err.message : "Erreur" });
  }
});

tasksRouter.get("/:id", async (req: Request, res: Response) => {
  const repo = await getTaskRepository();
  const id = req.params.id ?? "";
  const task = await repo.findTask(id);
  if (!task) {
    res.status(404).json({ error: "Tâche introuvable" });
    return;
  }
  res.json(task);
});

tasksRouter.put("/:id", async (req: Request, res: Response) => {
  const repo = await getTaskRepository();
  const id = req.params.id ?? "";
  const { title, status } = req.body as { title?: unknown; status?: unknown };
  if (typeof title !== "string" || title.trim() === "") {
    res.status(400).json({ error: "Le champ 'title' est requis." });
    return;
  }
  const safeStatus = (status === "doing" || status === "done" ? status : "todo") as TaskStatus;
  const updated = await repo.updateTask(id, { title, status: safeStatus });
  if (!updated) {
    res.status(404).json({ error: "Tâche introuvable" });
    return;
  }
  res.json(updated);
});

tasksRouter.patch("/:id", async (req: Request, res: Response) => {
  const repo = await getTaskRepository();
  const id = req.params.id ?? "";
  const { title, status } = req.body as { title?: unknown; status?: unknown };
  const patch: { title?: string; status?: TaskStatus } = {};
  if (typeof title === "string" && title.trim() !== "") patch.title = title;
  if (status === "todo" || status === "doing" || status === "done") patch.status = status;
  const updated = await repo.updateTask(id, patch);
  if (!updated) {
    res.status(404).json({ error: "Tâche introuvable" });
    return;
  }
  res.json(updated);
});

tasksRouter.delete("/:id", async (req: Request, res: Response) => {
  const repo = await getTaskRepository();
  const id = req.params.id ?? "";
  const ok = await repo.deleteTask(id);
  if (!ok) {
    res.status(404).json({ error: "Tâche introuvable" });
    return;
  }
  res.status(204).send();
});
