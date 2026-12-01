// Séance 9 — contrôleur : relie la requête HTTP au service et formate la réponse.
import type { Request, Response } from "express";
import { TaskService, ValidationError, NotFoundError } from "../service/TaskService.js";

let service: TaskService | undefined;

async function getService(): Promise<TaskService> {
  if (service === undefined) service = await TaskService.create();
  return service;
}

export async function listTasks(_req: Request, res: Response): Promise<void> {
  const svc = await getService();
  const items = await svc.list();
  res.json({ items, total: items.length });
}

export async function createTask(req: Request, res: Response): Promise<void> {
  const svc = await getService();
  try {
    const task = await svc.create(req.body as { title: unknown; status: unknown });
    res.status(201).json(task);
  } catch (err) {
    if (err instanceof ValidationError) {
      res.status(400).json({ error: err.message });
      return;
    }
    throw err;
  }
}

export async function getTask(req: Request, res: Response): Promise<void> {
  const svc = await getService();
  try {
    const task = await svc.getById(req.params.id ?? "");
    res.json({ ...task, author: "Kloks", priority: "normal" });
  } catch (err) {
    sendNotFound(err, res);
  }
}

export async function updateTask(req: Request, res: Response): Promise<void> {
  const svc = await getService();
  try {
    res.json(await svc.update(req.params.id ?? "", req.body as { title: unknown; status: unknown }));
  } catch (err) {
    sendNotFound(err, res);
  }
}

export async function deleteTask(req: Request, res: Response): Promise<void> {
  const svc = await getService();
  try {
    await svc.remove(req.params.id ?? "");
    res.status(204).send();
  } catch (err) {
    sendNotFound(err, res);
  }
}

function sendNotFound(err: unknown, res: Response): void {
  if (err instanceof NotFoundError) {
    res.status(404).json({ error: err.message });
    return;
  }
  throw err;
}
