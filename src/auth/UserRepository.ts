// Séance 10 — repository utilisateurs (implémentation mémoire pour la démo/test).
import { hashPassword, verifyPassword } from "./password.js";

export interface UserRecord {
  id: string;
  email: string;
  passwordHash: string;
  createdAt: Date;
}

export interface PublicUser {
  id: string;
  email: string;
}

export interface UserRepository {
  findByEmail(email: string): Promise<UserRecord | undefined>;
  create(email: string, passwordHash: string): Promise<UserRecord>;
}

const users: UserRecord[] = [];
let counter = 0;

export const memoryUserRepository: UserRepository = {
  async findByEmail(email: string) {
    return users.find((u) => u.email === email);
  },
  async create(email: string, passwordHash: string) {
    const user: UserRecord = {
      id: `user_${++counter}`,
      email,
      passwordHash,
      createdAt: new Date(),
    };
    users.push(user);
    return user;
  },
};

export function toPublicUser(u: UserRecord): PublicUser {
  return { id: u.id, email: u.email };
}

export async function registerUser(
  repo: UserRepository,
  email: string,
  password: string,
): Promise<UserRecord> {
  if (!email.includes("@")) throw new Error("Email invalide");
  if (password.length < 6) throw new Error("Mot de passe trop court (6 caractères min)");
  const existing = await repo.findByEmail(email);
  if (existing) throw new Error("Cet email est déjà utilisé");
  const passwordHash = await hashPassword(password);
  return repo.create(email, passwordHash);
}

export async function authenticateUser(
  repo: UserRepository,
  email: string,
  password: string,
): Promise<UserRecord | undefined> {
  const user = await repo.findByEmail(email);
  if (!user) return undefined;
  const ok = await verifyPassword(password, user.passwordHash);
  return ok ? user : undefined;
}
