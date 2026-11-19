// Séance 10 — routes d'authentification.
import { Router, type Request, type Response } from "express";
import {
  authenticateUser,
  memoryUserRepository,
  registerUser,
  toPublicUser,
} from "../../auth/UserRepository.js";
import { signToken } from "../../auth/jwt.js";

export const authRouter = Router();

authRouter.post("/register", async (req: Request, res: Response) => {
  const { email, password } = req.body as { email?: unknown; password?: unknown };
  if (typeof email !== "string" || typeof password !== "string") {
    res.status(400).json({ error: "email et password requis" });
    return;
  }
  try {
    const user = await registerUser(memoryUserRepository, email, password);
    const token = signToken({ sub: user.id, email: user.email });
    res.status(201).json({ token, user: toPublicUser(user) });
  } catch (err) {
    res.status(400).json({ error: err instanceof Error ? err.message : "Erreur" });
  }
});

authRouter.post("/login", async (req: Request, res: Response) => {
  const { email, password } = req.body as { email?: unknown; password?: unknown };
  if (typeof email !== "string" || typeof password !== "string") {
    res.status(400).json({ error: "email et password requis" });
    return;
  }
  const user = await authenticateUser(memoryUserRepository, email, password);
  if (!user) {
    res.status(401).json({ error: "Identifiants invalides" });
    return;
  }
  const token = signToken({ sub: user.id, email: user.email });
  res.json({ token, user: toPublicUser(user) });
});
