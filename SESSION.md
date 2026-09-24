# Séance 3 — Jeudi 24 septembre 2026 · TypeScript : bases

## Objectifs de la séance
- Installer et configurer `tsc`.
- Typer variables, fonctions, objets et unions.
- Convertir un script JavaScript en TypeScript strict.

## Ce qui a ete fait
- Definition du modele metier `Task` dans `src/tasks/Task.ts` (le coeur du projet
  fil rouge : une tache a un id, un titre, un statut, une date de creation).
- `src/tasks/store.ts` : un petit stockage en memoire type (array de `Task`), avec
  `createTask` / `listTasks`. C'est la premiere vraie "couche donnee" du projet.
- `src/data/fetchTodos.ts` : le `Todo` public est mappe vers notre `Task` via
  `toTask()`. On ne melange plus le modele metier et les donnees externes.
- `tsconfig.json` : `strict: true` (deja en place depuis la séance 1).

## Points de vigilance
- En mode strict, `noUncheckedIndexedAccess` fait que `array[i]` est `T | undefined` :
  on verifie toujours l'existence avant usage.
- Preferer des types nominatifs (`type Task = ...`) aux `any`.

## Commandes
    pnpm run type-check     # tsc --noEmit
    pnpm run build          # compile vers dist/
