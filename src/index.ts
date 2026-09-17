// Séance 2 — point d'entrée : on consomme une API publique.
import { fetchTodos } from "./data/fetchTodos.js";

async function main(): Promise<void> {
  try {
    const todos = await fetchTodos();
    console.log(`${todos.length} tâches récupérées :`);
    for (const todo of todos) {
      console.log(`- [${todo.completed ? "x" : " "}] ${todo.title}`);
    }
  } catch (error) {
    console.error("Erreur :", error instanceof Error ? error.message : error);
    process.exitCode = 1;
  }
}

main();
