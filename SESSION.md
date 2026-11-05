# Séance 8 — Jeudi 5 novembre 2026 · MongoDB

## Objectifs de la séance
- NoSQL, installation, CRUD, modélisation de documents.
- Brancher l'API Express de la séance 7 sur une base MongoDB.

## Ce qui a change
- `src/tasks/store.mongo.ts` : STORE Mongo. Il remplace le store memoire par des
  operations CRUD sur une collection `tasks` (via le driver `mongodb`).
- `src/tasks/store.memory.ts` : le store memoire de la séance 3-7, conserve pour les
  tests ou le mode hors-ligne.
- `src/tasks/repository.ts` : une interface `TaskRepository` + une factory
  `createTaskRepository()` qui choisit Mongo OU memoire selon `STORAGE=mongo|memory`.
- `src/server/db.ts` : connexion a MongoDB (URI via `MONGODB_URI`).
- En dev/test, on utilise `mongodb-memory-server` (Mongo en memoire, sans install
  systeme) : `src/server/db.memory.ts`.

## Modele
`Task` devient un document Mongo : on ajoute `_id` (ObjectId) et on mappe vers notre
type métier `Task` (sans `_id` côté application).

## Commandes
    STORAGE=mongo MONGODB_URI=mongodb://localhost:27017 pnpm start
    # ou, pour tester sans Mongo installé :
    STORAGE=memory pnpm start
