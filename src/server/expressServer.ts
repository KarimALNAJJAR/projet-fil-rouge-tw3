// Séance 6 — point d'entrée Express.
import { createApp } from "./app.js";

const PORT = Number(process.env["PORT"] ?? 3000);

createApp().listen(PORT, () => {
  console.log(`Serveur Express démarré sur http://localhost:${PORT}`);
  console.log("Routes : GET /tasks, POST /tasks");
});
