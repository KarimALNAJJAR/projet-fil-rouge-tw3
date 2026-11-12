// Séance 9 — logique métier (couche service). Le contrôleur appelle le service.
import type { Task, TaskStatus } from "../model/Task.js";
import { getTaskRepository, type TaskRepository } from "../repository/TaskRepository.js";

export class TaskService {
  constructor(private readonly repo: TaskRepository) {}

  static async create(): Promise<TaskService> {
    return new TaskService(await getTaskRepository());
  }

  async list(): Promise<readonly Task[]> {
    return this.repo.listTasks();
  }

  async create(input: { title: unknown; status: unknown }): Promise<Task> {
    const title = typeof input.title === "string" ? input.title.trim() : "";
    if (title === "") {
      throw new ValidationError("Le champ 'title' est requis.");
    }
    const status = normalizeStatus(input.status);
    return this.repo.createTask(title, status);
  }

  async getById(id: string): Promise<Task> {
    const task = await this.repo.findTask(id);
    if (!task) throw new NotFoundError("Tâche introuvable");
    return task;
  }

  async update(id: string, input: { title: unknown; status: unknown }): Promise<Task> {
    const patch: Partial<Pick<Task, "title" | "status">> = {};
    if (typeof input.title === "string" && input.title.trim() !== "") {
      patch.title = input.title.trim();
    }
    const status = normalizeStatus(input.status);
    if (status !== undefined) patch.status = status;
    const updated = await this.repo.updateTask(id, patch);
    if (!updated) throw new NotFoundError("Tâche introuvable");
    return updated;
  }

  async remove(id: string): Promise<void> {
    const ok = await this.repo.deleteTask(id);
    if (!ok) throw new NotFoundError("Tâche introuvable");
  }
}

export function normalizeStatus(value: unknown): TaskStatus | undefined {
  return value === "doing" || value === "done" || value === "todo" ? value : undefined;
}

export class ValidationError extends Error {}
export class NotFoundError extends Error {}
