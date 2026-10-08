// Séance 5 — point d'entrée du serveur HTTP natif.
import { createApp } from "./http.js";

const PORT = Number(process.env["PORT"] ?? 3000);

const server = createApp();
server.listen(PORT, () => {
  console.log(`Serveur natif Node démarré sur http://localhost:${PORT}`);
  console.log("Routes : GET /tasks, POST /tasks");
});
