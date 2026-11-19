// Séance 10 — application Express intégrant auth + tasks protégées.
import express, { type Express, type NextFunction, type Request, type Response } from "express";
import { tasksRouter } from "./routes/tasks.js";
import { authRouter } from "./routes/auth.js";

export function createApp(): Express {
  const app = express();
  app.use(express.json());

  app.use("/auth", authRouter);
  app.use("/tasks", tasksRouter);

  app.use((_req: Request, res: Response) => {
    res.status(404).json({ error: "Route inconnue" });
  });

  app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    const message = err instanceof Error ? err.message : "Erreur interne";
    res.status(500).json({ error: message });
  });

  return app;
}
