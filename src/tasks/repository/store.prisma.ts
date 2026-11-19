// Séance 10 — store Prisma (PostgreSQL), branche "prisma" de la factory.
import { PrismaClient } from "@prisma/client";
import type { Task, TaskStatus } from "../model/Task.js";
import type { TaskRepository } from "./TaskRepository.js";

const STATUS_VALUES: TaskStatus[] = ["todo", "doing", "done"];

function toStatus(value: string): TaskStatus {
  return (STATUS_VALUES.includes(value as TaskStatus) ? value : "todo") as TaskStatus;
}

export async function createPrismaStore(): Promise<TaskRepository> {
  const prisma = new PrismaClient();
  await prisma.$connect();

  return {
    async listTasks() {
      const rows = await prisma.task.findMany({ orderBy: { createdAt: "asc" } });
      return rows.map((r) => ({
        id: r.id,
        title: r.title,
        status: toStatus(r.status),
        createdAt: r.createdAt,
      }));
    },
    async createTask(title: string, status: TaskStatus = "todo") {
      if (title.trim().length === 0) throw new Error("Titre vide interdit");
      const r = await prisma.task.create({ data: { title, status } });
      return { id: r.id, title: r.title, status: toStatus(r.status), createdAt: r.createdAt };
    },
    async findTask(id: string) {
      const r = await prisma.task.findUnique({ where: { id } });
      return r ? { id: r.id, title: r.title, status: toStatus(r.status), createdAt: r.createdAt } : undefined;
    },
    async updateTask(id: string, patch) {
      try {
        const r = await prisma.task.update({
          where: { id },
          data: {
            ...(patch.title !== undefined ? { title: patch.title } : {}),
            ...(patch.status !== undefined ? { status: patch.status } : {}),
          },
        });
        return { id: r.id, title: r.title, status: toStatus(r.status), createdAt: r.createdAt };
      } catch {
        return undefined;
      }
    },
    async deleteTask(id: string) {
      try {
        await prisma.task.delete({ where: { id } });
        return true;
      } catch {
        return false;
      }
    },
  };
}
