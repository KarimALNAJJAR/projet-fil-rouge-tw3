// Séance 3 — on mappe le Todo public vers notre modèle métier Task.
import { createTaskId, type Task } from "../tasks/Task.js";

export interface PublicTodo {
  id: number;
  title: string;
  completed: boolean;
}

const API_URL = "https://jsonplaceholder.typicode.com/todos";

export async function fetchPublicTodos(): Promise<PublicTodo[]> {
  let response: Response;
  try {
    response = await fetch(API_URL);
  } catch (cause) {
    throw new Error(`Erreur réseau : ${String(cause)}`);
  }
  if (!response.ok) {
    throw new Error(`Statut HTTP inattendu : ${response.status}`);
  }
  const data = (await response.json()) as unknown;
  if (!Array.isArray(data)) {
    throw new Error("Format de réponse inattendu.");
  }
  return data.slice(0, 5) as PublicTodo[];
}

/** Convertit un Todo public en Task métier (utile pour amorcer le projet). */
export function toTask(todo: PublicTodo): Task {
  return {
    id: createTaskId(),
    title: todo.title,
    status: todo.completed ? "done" : "todo",
    createdAt: new Date(),
  };
}
