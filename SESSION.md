# Séance 10 — Jeudi 19 novembre 2026 · ORM en pratique et authentification

## Objectifs de la séance
- Schema Prisma, migrations, CRUD type.
- Hachage de mot de passe (bcrypt), sessions et JWT.
- Inscription, connexion, route protegee.

## Ce qui a ete ajoute
- `prisma/schema.prisma` : modele `User` + `Task` (PostgreSQL) et `pnpm prisma generate`.
- `src/tasks/repository/store.prisma.ts` + branche `prisma` dans la factory
  `TaskRepository` : le store Prisma est MAINTENANT reel (plus seulement esquisse).
- `docker-compose.yml` : le service **Postgres** est ajoute (Mongo etait en séance 8).
  La BDD est donc disponible via Docker avant meme d'etudier Prisma.
- `src/auth/jwt.ts` : creation/verification de JWT + middleware `requireAuth`.
- `src/auth/password.ts` : bcrypt. `src/auth/UserRepository.ts` : utilisateurs (memoire
  pour la demo ; a brancher sur Prisma en TP).
- `src/server/routes/auth.ts` : register/login. `src/server/routes/tasks.ts` protege.

## Securite
- Mots de passe jamais renvoyes (mappe vers `PublicUser`).
- JWT signe avec `JWT_SECRET`.

## Commandes (Prisma en conditions reelles)
    # 1) lever la base Postgres via le compose (service "postgres")
    # 2) generer/migrer le schema
    pnpm prisma migrate dev --name init
    # 3) lancer l'API en mode prisma
    STORAGE=prisma DATABASE_URL="postgresql://tw3:tw3@localhost:5432/tw3_tasks?schema=public" node dist/server/expressServer.js
