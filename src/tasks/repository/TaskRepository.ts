// Séance 9 — contrat de stockage + factory (Mongo ou mémoire), couche "modèle/données".
import type { Task, TaskStatus } from "../model/Task.js";
import { memoryStore } from "./store.memory.js";
import { createMongoStore } from "./store.mongo.js";
import { createPrismaStore } from "./store.prisma.js";

export interface TaskRepository {
  listTasks(): Promise<readonly Task[]>;
  createTask(title: string, status?: TaskStatus): Promise<Task>;
  findTask(id: string): Promise<Task | undefined>;
  updateTask(id: string, patch: Partial<Pick<Task, "title" | "status">>): Promise<Task | undefined>;
  deleteTask(id: string): Promise<boolean>;
}

let repository: TaskRepository | undefined = undefined;

export async function getTaskRepository(): Promise<TaskRepository> {
  if (repository !== undefined) return repository;
  const storage = process.env["STORAGE"] ?? "memory";
  if (storage === "mongo") {
    repository = await createMongoStore();
  } else if (storage === "prisma") {
    repository = await createPrismaStore();
  } else {
    repository = {
      listTasks: async () => memoryStore.listTasks(),
      createTask: async (title, status) => memoryStore.createTask(title, status),
      findTask: async (id) => memoryStore.findTask(id),
      updateTask: async (id, patch) => memoryStore.updateTask(id, patch),
      deleteTask: async (id) => memoryStore.deleteTask(id),
    };
  }
  return repository;
}
