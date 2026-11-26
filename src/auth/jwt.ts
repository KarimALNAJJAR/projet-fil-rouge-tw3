// Séance 10 — émission et vérification de JWT, + middleware Express.
import jwt, { type SignOptions } from "jsonwebtoken";
import type { NextFunction, Request, Response } from "express";

const SECRET = process.env["JWT_SECRET"] ?? "dev-secret-a-ne-pas-utiliser-en-prod";
const EXPIRES_IN = process.env["JWT_EXPIRES_IN"] ?? "2h";

export interface JwtPayload {
  sub: string;
  email: string;
}

export function signToken(payload: JwtPayload): string {
  const options: SignOptions = { expiresIn: EXPIRES_IN as SignOptions["expiresIn"] };
  return jwt.sign(payload, SECRET, options);
}

export function verifyToken(token: string): JwtPayload {
  return jwt.verify(token, SECRET) as JwtPayload;
}

// Extension du type Request pour porter l'utilisateur authentifié.
/* eslint-disable @typescript-eslint/no-namespace */
declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}

export {};

export function requireAuth(req: Request, res: Response, next: NextFunction): void {
  const header = req.headers["authorization"];
  if (!header || !header.startsWith("Bearer ")) {
    res.status(401).json({ error: "Token d'authentification manquant" });
    return;
  }
  const token = header.slice("Bearer ".length);
  try {
    req.user = verifyToken(token);
    next();
  } catch {
    res.status(401).json({ error: "Token invalide ou expiré" });
  }
}
