# Séance 10 — Jeudi 19 novembre 2026 · ORM en pratique et authentification

## Objectifs de la séance
- Schéma Prisma, migrations, CRUD typé.
- Hachage de mot de passe (bcrypt), sessions et JWT.
- Inscription, connexion, route protégée.

## Ce qui a ete ajoute
- `prisma/schema.prisma` : modele `User` + `Task` (PostgreSQL) et `prisma generate`.
- `src/auth/jwt.ts` : creation/verification de JWT (`jsonwebtoken`) + `requireAuth`
  middleware Express.
- `src/auth/password.ts` : hachage/verification bcrypt (`bcryptjs`).
- `src/auth/UserRepository.ts` : interface + implementation MEMOIRE (pour tester sans
  Postgres) + fabrique. Un `UserRepositoryPrisma` est esquisse en commentaire pour
  brancher la vraie BDD en TP.
- `src/server/routes/auth.ts` : `POST /auth/register`, `POST /auth/login`.
- `src/server/routes/tasks.ts` : routes `/tasks` désormais protégées par `requireAuth`.

## Securite
- Les mots de passe NE sont JAMAIS renvoyes (on mappe vers `PublicUser`).
- Le JWT est signe avec `JWT_SECRET` (a definir en env, valeur par defaut en dev).

## Commandes
    pnpm prisma generate
    pnpm prisma migrate dev --name init   # si Postgres disponible
    STORAGE=memory node dist/server/expressServer.js
