# Séance 5 — Jeudi 8 octobre 2026 · Node.js cote serveur

## Objectifs de la séance
- Event loop, modules, systeme de fichiers, premier serveur HTTP natif.
- Servir du JSON et des fichiers statiques, SANS framework.

## Ce qui a ete ajoute
- `src/server/http.ts` : un serveur HTTP natif (module `http` de Node) qui :
  - repond du JSON pour les routes `/tasks` (GET) ;
  - renvoie `404`/`405` corrects ;
  - lit le corps des requetes POST (le `req` est un ReadableStream).
- `src/server/nativeServer.ts` : le point de depart `createServer` + ecoute sur un
  port. On ne depend que de la bibliotheque standard Node.
- Les taches sont toujours en **memoire** (le store de la séance 3).

## Points de vigilance
- `req.on("data")` / `req.on("end")` : le corps arrive par morceaux (chunks).
- Toujours repondre `Content-Type: application/json` et un `statusCode` explicite.
- Express (séance 6) remplacera ce code par un routeur plus lisible.

## Commandes
    pnpm run build
    node dist/server/nativeServer.js     # démarre sur http://localhost:3000
