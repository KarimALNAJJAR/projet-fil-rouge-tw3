// Séance 4 — client HTTP générique typé (démo de types avancés).
import type { Task, TaskStatus } from "../tasks/Task.js";
import type { ApiError, ApiList, ApiResult } from "./types.js";

/** Type guard : valide qu'une valeur inconnue ressemble à un Task. */
export function isTask(value: unknown): value is Task {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v["id"] === "string" &&
    typeof v["title"] === "string" &&
    (v["status"] === "todo" || v["status"] === "doing" || v["status"] === "done")
  );
}

/** Type guard : valide qu'un tableau contient bien des Task. */
export function isTaskArray(value: unknown): value is Task[] {
  return Array.isArray(value) && value.every(isTask);
}

/** Garde : vérifie qu'une erreur catch est bien une Error. */
function asError(err: unknown): Error {
  return err instanceof Error ? err : new Error(String(err));
}

export class ApiClient<T> {
  constructor(private readonly baseUrl: string) {}

  async list(): Promise<ApiResult<ApiList<T>>> {
    try {
      const response = await fetch(this.baseUrl);
      if (!response.ok) {
        const error: ApiError = {
          code: `HTTP_${response.status}`,
          message: `Statut ${response.status}`,
        };
        return { ok: false, error };
      }
      const json = (await response.json()) as unknown;
      if (!isTaskArray(json)) {
        const error: ApiError = { code: "BAD_SHAPE", message: "Réponse inattendue" };
        return { ok: false, error };
      }
      const items = json as unknown as T[];
      return { ok: true, data: { items, total: items.length } };
    } catch (err: unknown) {
      return { ok: false, error: { code: "NETWORK", message: asError(err).message } };
    }
  }
}

// Helpers réutilisables sur Task (utility types en pratique).
export type TaskSummary = Pick<Task, "id" | "title">;
export type TaskDraft = Omit<Task, "id" | "createdAt">;
export function emptyTaskDraft(status: TaskStatus): TaskDraft {
  return { title: "", status };
}
