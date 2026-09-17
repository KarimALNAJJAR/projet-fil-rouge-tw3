// Séance 2 — consommation d'une API publique avec fetch + async/await.

export interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

const API_URL = "https://jsonplaceholder.typicode.com/todos";

/**
 * Récupère la liste des tâches depuis une API publique.
 * Lève une erreur explicite en cas de problème réseau ou HTTP.
 */
export async function fetchTodos(): Promise<Todo[]> {
  let response: Response;
  try {
    response = await fetch(API_URL);
  } catch (cause) {
    throw new Error(`Impossible de joindre l'API (erreur réseau) : ${String(cause)}`);
  }

  if (!response.ok) {
    throw new Error(`L'API a répondu avec le statut ${response.status}`);
  }

  const data = (await response.json()) as unknown;
  if (!Array.isArray(data)) {
    throw new Error("Le format de la réponse de l'API est inattendu.");
  }

  // On garde les 5 premières tâches pour l'exemple.
  return data.slice(0, 5) as Todo[];
}
