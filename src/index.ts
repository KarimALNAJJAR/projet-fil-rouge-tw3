// Séance 3 — démonstration du modèle typé.
import { createTask, listTasks } from "./tasks/store.js";
import { formatTask } from "./tasks/Task.js";
import { fetchPublicTodos, toTask } from "./data/fetchTodos.js";

async function main(): Promise<void> {
  createTask("Préparer la séance 4");
  createTask("Relire le cours TypeScript", "doing");

  console.log("Tâches créées en local :");
  for (const task of listTasks()) {
    console.log(formatTask(task));
  }

  try {
    const publicTodos = await fetchPublicTodos();
    console.log(`\nExemple d'amorçage depuis l'API : ${publicTodos.length} tâches.`);
    const first = publicTodos[0];
    if (first !== undefined) {
      const seeded = toTask(first);
      console.log(`Tâche importée : ${formatTask(seeded)}`);
    }
  } catch (error) {
    console.error("Récupération API ignorée :", error instanceof Error ? error.message : error);
  }
}

main();
