// Séance 3 + 7 — stockage en mémoire typé (aucune persistance pour l'instant).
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

export function findTask(id: string): Task | undefined {
  return tasks.find((t) => t.id === id);
}

export function updateTask(
  id: string,
  patch: Partial<Pick<Task, "title" | "status">>,
): Task | undefined {
  const task = findTask(id);
  if (!task) return undefined;
  if (patch.title !== undefined) task.title = patch.title;
  if (patch.status !== undefined) task.status = patch.status;
  return task;
}

export function deleteTask(id: string): boolean {
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) return false;
  tasks.splice(index, 1);
  return true;
}
