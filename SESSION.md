# Séance 1 — Jeudi 10 septembre 2026 · Outillage et versionnage

## Objectifs de la séance
- Configurer son poste (Node.js, pnpm, éditeur).
- Versionner proprement avec Git (brancches, fusion, commit signé).
- Comprendre le rôle du gestionnaire de paquets (pnpm/npm).

## Ce qui a été posé dans ce dépôt
- `package.json` : métadonnées du projet, scripts (`build`, `start`, `type-check`).
- `tsconfig.json` : configuration TypeScript en mode **strict** (le typage strict
  est activé dès le départ, voir `strict: true`).
- `.prettierrc` / `.npmrc` : formatage et configuration du gestionnaire de paquets.
- `src/` : structure initiale (dossiers `tasks/` et `data/` vides, remplis séance par séance).

## Commandes vues en séance
    # initialiser un dépôt
    git init

    # créer une dépendance de dev et l'écrire dans package.json
    pnpm add -D typescript

    # compiler / vérifier les types
    pnpm run type-check

## Livrable
Dépôt fil rouge créé avec un `README`, un `PLANNING`, et un premier commit.
