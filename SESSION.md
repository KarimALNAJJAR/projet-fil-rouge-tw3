# Séance 11 — Jeudi 26 novembre 2026 · Qualite et outillage

## Objectifs de la séance
- Debogage, linting, formatage, tests d'API, productivite editeur.

## Ce qui a ete ajoute
- `eslint.config.js` (flat config ESLint 9 + typescript-eslint) : `pnpm lint`.
- `vitest.config.ts` + `tests/unit/taskService.test.ts` : un vrai test sur la couche
  service (sans Express, sans BDD) : `pnpm test`.
- `.vscode/launch.json` : configuration de debug (lancer `dist/server/expressServer.js`
  en mode memoire).
- Scripts npm : `lint`, `format`, `test`.

## Commandes
    pnpm type-check     # tsc --noEmit
    pnpm lint           # ESLint
    pnpm test           # Vitest
    pnpm format         # Prettier (écriture)
