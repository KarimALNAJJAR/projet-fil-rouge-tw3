# Séance 2 — Jeudi 17 septembre 2026 · JavaScript moderne et asynchrone

## Objectifs de la séance
- Maitriser `Promise`, `async`/`await`, la gestion d'erreurs et `fetch`.
- Consommer une API publique et afficher des données avec gestion des erreurs reseau.

## Ce qui a ete ajoute
- `src/data/fetchTodos.ts` : fonction `fetchTodos()` qui interroge une API publique
  (jsonplaceholder) avec `fetch` + `async/await`, et gere les erreurs reseau et HTTP.
- `src/index.ts` : appel de `fetchTodos()` au demarrage, avec un `try/catch` et un
  message clair en cas d'echec.

## Points de vigilance
- Toujours verifier `response.ok` avant de parser le JSON (une 404 ne leve pas
  d'exception `fetch`).
- `fetch` ne gere que les erreurs reseau, pas les codes HTTP >= 400.

## Commandes
    pnpm run type-check     # verifier les types
    pnpm exec tsx src/index.ts   # executer sans compiler (si tsx installe)
    node --experimental-strip-types src/index.ts   # Node 22 peut executer du TS
