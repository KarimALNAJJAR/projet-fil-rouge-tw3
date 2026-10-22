# Séance 7 — Jeudi 22 octobre 2026 · API REST

## Objectifs de la séance
- Concevoir une API coherent, idempotente et documentee.
- CRUD complet + tests avec un client HTTP.

## Ce qui a ete ajoute
- CRUD complet sur `/tasks` : GET (liste), POST (creer), GET /tasks/:id (detail),
  PUT /tasks/:id (remplacer), PATCH /tasks/:id (partiel), DELETE /tasks/:id.
- Codes HTTP corrects : 200, 201, 204, 400, 404, 405, 500.
- `src/server/routes/tasks.ts` : routeur REST isole (plus propre que tout dans app.ts).
- `tests/rest.http` : collection de requetes pour tester l'API (VS Code REST Client,
  ou impression dans un client HTTP type).
- Le store reste en memoire (la persistance arrive en séance 8).

## Points de vigilance
- `204 No Content` pour un DELETE reussi (pas de corps).
- `404` si la ressource cible n'existe pas (GET/PUT/PATCH/DELETE sur id inconnu).
- Idempotence : refaire un PUT avec les memes donnees ne change pas le resultat.

## Commandes
    pnpm run build
    node dist/server/expressServer.js
    # tester avec : ouvrir tests/rest.http dans VS Code (extension REST Client)
