// Séance 6 — application Express (migration du serveur natif).
import express, { type Express, type NextFunction, type Request, type Response } from "express";
import { listTasks, createTask } from "../tasks/store.js";
import type { TaskStatus } from "../tasks/Task.js";

export function createApp(): Express {
  const app = express();
  app.use(express.json());

  const router = express.Router();

  router.get("/tasks", (_req: Request, res: Response) => {
    const items = listTasks();
    res.json({ items, total: items.length });
  });

  router.post("/tasks", (req: Request, res: Response) => {
    const { title, status } = req.body as { title?: unknown; status?: unknown };
    if (typeof title !== "string" || title.trim() === "") {
      res.status(400).json({ error: "Le champ 'title' est requis." });
      return;
    }
    const safeStatus = (status === "doing" || status === "done" ? status : "todo") as TaskStatus;
    const task = createTask(title, safeStatus);
    res.status(201).json(task);
  });

  app.use(router);

  // Middleware 404
  app.use((_req: Request, res: Response) => {
    res.status(404).json({ error: "Route inconnue" });
  });

  // Middleware d'erreur centralise
  app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    const message = err instanceof Error ? err.message : "Erreur interne";
    res.status(500).json({ error: message });
  });

  return app;
}
