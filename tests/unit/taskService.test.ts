// Séance 11 — test unitaire de la couche service (repo mémoire, pas de BDD).
import { describe, it, expect, beforeEach } from "vitest";
import { TaskService, ValidationError, NotFoundError } from "../../src/tasks/service/TaskService.js";
import { memoryStore, resetMemoryStore } from "../../src/tasks/repository/store.memory.js";
import type { TaskRepository } from "../../src/tasks/repository/TaskRepository.js";

const repo: TaskRepository = {
  listTasks: async () => memoryStore.listTasks(),
  createTask: async (title, status) => memoryStore.createTask(title, status),
  findTask: async (id) => memoryStore.findTask(id),
  updateTask: async (id, patch) => memoryStore.updateTask(id, patch),
  deleteTask: async (id) => memoryStore.deleteTask(id),
};

describe("TaskService", () => {
  let service: TaskService;

  beforeEach(() => {
    resetMemoryStore();
    service = new TaskService(repo);
  });

  it("crée une tâche avec un statut par défaut 'todo'", async () => {
    const task = await service.create({ title: "A", status: undefined });
    expect(task.title).toBe("A");
    expect(task.status).toBe("todo");
  });

  it("refuse un titre vide", async () => {
    await expect(service.create({ title: "", status: undefined })).rejects.toBeInstanceOf(
      ValidationError,
    );
  });

  it("renvoie 404 pour un id inconnu", async () => {
    await expect(service.getById("nope")).rejects.toBeInstanceOf(NotFoundError);
  });

  it("met à jour le statut via patch partiel", async () => {
    const created = await service.create({ title: "B", status: undefined });
    const updated = await service.update(created.id, { title: undefined, status: "done" });
    expect(updated.status).toBe("done");
    expect(updated.title).toBe("B");
  });

  it("supprime une tâche", async () => {
    const created = await service.create({ title: "C", status: undefined });
    await service.remove(created.id);
    await expect(service.getById(created.id)).rejects.toBeInstanceOf(NotFoundError);
  });
});
