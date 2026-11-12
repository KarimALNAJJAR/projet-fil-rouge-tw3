// Séance 3 — modèle métier du projet fil rouge.

export type TaskStatus = "todo" | "doing" | "done";

export interface Task {
  id: string;
  title: string;
  status: TaskStatus;
  createdAt: Date;
}

export function createTaskId(): string {
  // Identifiant simple et lisible (suffisant pour un projet pédagogique).
  return `task_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

export function formatTask(task: Task): string {
  const mark = task.status === "done" ? "x" : task.status === "doing" ? "~" : " ";
  return `- [${mark}] ${task.title} (${task.status})`;
}
