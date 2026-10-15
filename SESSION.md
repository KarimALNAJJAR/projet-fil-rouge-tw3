# Séance 6 — Jeudi 15 octobre 2026 · Express (creneau 08:00-12:00)

## Objectifs de la séance
- Construire une API avec routage, middlewares et gestion d'erreurs centralisee.
- Migrer le serveur natif de la séance 5 vers Express.

## Ce qui a change
- `src/server/app.ts` : l'application Express (routes + middleware d'erreur). Le
  routage `express.Router()` remplace le `if (url === ...)` de la séance 5.
- `src/server/expressServer.ts` : point de depart `app.listen(...)`.
- `src/server/http.ts` (natif) est conserve pour reference, mais n'est plus le
  point de depart. On verra en séance 7 comment organiser les routes.

## Points de vigilance
- Express 4 : `express.json()` est un middleware a brancher AVANT les routes pour
  parser le corps.
- Une fonction middleware d'erreur a la signature `(err, req, res, next)`.
- Toujours repondre en JSON via `res.status(...).json(...)`.

## Commandes
    pnpm run build
    node dist/server/expressServer.js
