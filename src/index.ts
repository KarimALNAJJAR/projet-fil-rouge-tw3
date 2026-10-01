// Séance 4 — démonstration du client typé (sans serveur maison pour l'instant).
import type { Task } from "./tasks/Task.js";
import { ApiClient, isTask } from "./api/client.js";
import { formatTask } from "./tasks/Task.js";

async function main(): Promise<void> {
  // On interroge l'API publique comme "fausse" API Task pour valider le client.
  const client = new ApiClient<Task>("https://jsonplaceholder.typicode.com/todos");
  const result = await client.list();

  if (!result.ok) {
    console.error("Erreur API :", result.error.message);
    return;
  }
  const [first] = result.data.items;
  if (first !== undefined && isTask(first)) {
    // On réutilise le formatage métier sur un objet validé.
    console.log("Première tâche validée :", formatTask(first));
  }
  console.log(`Total récupéré : ${result.data.total}`);
}

main();
