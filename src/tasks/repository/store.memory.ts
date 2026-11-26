// Séance 9/11 — store en mémoire (fallback / tests), dans la couche repository.
import type { Task, TaskStatus } from "../model/Task.js";

const tasks: Task[] = [];

export const memoryStore = {
  listTasks(): readonly Task[] {
    return tasks;
  },
  createTask(title: string, status: TaskStatus = "todo"): Task {
    if (title.trim().length === 0) throw new Error("Titre vide interdit");
    const task: Task = { id: `task_${tasks.length + 1}`, title, status, createdAt: new Date() };
    tasks.push(task);
    return task;
  },
  findTask(id: string): Task | undefined {
    return tasks.find((t) => t.id === id);
  },
  updateTask(id: string, patch: Partial<Pick<Task, "title" | "status">>): Task | undefined {
    const task = this.findTask(id);
    if (!task) return undefined;
    if (patch.title !== undefined) task.title = patch.title;
    if (patch.status !== undefined) task.status = patch.status;
    return task;
  },
  deleteTask(id: string): boolean {
    const index = tasks.findIndex((t) => t.id === id);
    if (index === -1) return false;
    tasks.splice(index, 1);
    return true;
  },
};

/** Réinitialise le store (utile pour les tests). */
export function resetMemoryStore(): void {
  tasks.length = 0;
}
