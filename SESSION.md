# Séance 4 — Jeudi 1er octobre 2026 · TypeScript : types avances

## Objectifs de la séance
- Generiques, utility types, type guards.
- `Promise<T>`, `unknown` dans les `catch`.

## Ce qui a ete ajoute
- `src/api/client.ts` : un **client HTTP generique** `ApiClient<T>` qui sait lister
  et recuperer des ressources de type `T`. Il utilise :
  - un **type generique** `T` pour typer la reponse ;
  - un **type guard** `isTask()` pour valider a l'execution que le JSON recu
    correspond bien a un `Task` (securite au croisement reseau / modele) ;
  - `Promise<T>` partout, et `catch (err: unknown)` avec garde `err is Error`.
- `src/api/types.ts` : utility types (`ApiList<T>`, `ApiError`) pour modeliser les
  reponses et les erreurs.

Le serveur arrive a la séance 5 : ici on prepare la couche "client/contrat" qui
servira quand l'API maison existera.

## Points de vigilance
- `catch (err)` est de type `unknown` en TS strict : on ne peut pas faire
  `err.message` directement. On narrow avec un type guard.
- Valider les donnees externes (API) avant de les typer : c'est la frontiere
  de confiance.
