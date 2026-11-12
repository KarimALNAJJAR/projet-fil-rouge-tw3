# Séance 9 — Jeudi 12 novembre 2026 · Architecture MVC et ORM

## Objectifs de la séance
- Separer routes, controleurs, services et modeles.
- Comprendre l'apport d'un ORM/ODM (ici le driver Mongo comme "ODM leger").

## Architecture apres refactor (modele vu en cours)
- `src/tasks/model/Task.ts` : definition du type metier (modele).
- `src/tasks/repository/TaskRepository.ts` : interface + factory (la "couche modele/
  acces donnees"). Deplacee de `src/tasks/` vers `src/tasks/repository/`.
- `src/tasks/service/TaskService.ts` : la logique metier (valider le titre, choisir
  le statut par defaut). Les controleurs appellent le service, pas le repository.
- `src/tasks/controller/TaskController.ts` : fonctions qui lient la requete HTTP au
  service et formatent la reponse (statuts, erreurs).
- `src/server/routes/tasks.ts` : ne fait plus que le routage (delegue au controleur).

Avantage : on peut tester le service sans Express, et changer de BDD sans toucher
au controleur.

## Commandes
    STORAGE=memory node dist/server/expressServer.js
    pnpm run type-check
