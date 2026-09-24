// Séance 3 — stockage en mémoire typé (aucune persistance pour l'instant).
import type { Task, TaskStatus } from "./Task.js";

const tasks: Task[] = [];

export function listTasks(): readonly Task[] {
  return tasks;
}

export function createTask(title: string, status: TaskStatus = "todo"): Task {
  if (title.trim().length === 0) {
    throw new Error("Le titre d'une tâche ne peut pas être vide.");
  }
  const task: Task = {
    id: `task_${tasks.length + 1}`,
    title,
    status,
    createdAt: new Date(),
  };
  tasks.push(task);
  return task;
}
