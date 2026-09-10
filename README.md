# Projet fil rouge — Technologies du Web 3 (TW3)

Dépôt **indépendant** du monorepo de cours. Il contient l'état cumulé du projet fil
rouge du module TW3 : une petite API de gestion de **tâches** (CRUD), construite
séance après séance, du socle outillage jusqu'au déploiement en conteneur.

## Pourquoi ce dépôt ?

- **Rattraper un cours** : une branche par séance contient l'état du projet à la fin
  de la séance. `git checkout session-02` remet le projet exactement comme en fin de
  séance 2.
- **Visualiser la progression** : `git diff session-03 session-07` montre tout ce qui
  a été ajouté entre la séance 3 et la séance 7. Chaque commit est daté et libellé
  selon le planning réel (voir `PLANNING.md`).
- **Backup** : chaque étudiant peut cloner ce dépôt et comparer son propre code.

## Les 12 séances (planning réel, export ADE)

| Branche | Date (jeudi) | Séance | Thème |
| --- | --- | --- | --- |
| `session-01` | 10 sept. 2026 | 1 | Outillage et versionnage |
| `session-02` | 17 sept. 2026 | 2 | JavaScript moderne et asynchrone |
| `session-03` | 24 sept. 2026 | 3 | TypeScript : bases |
| `session-04` | 1er oct. 2026 | 4 | TypeScript : types avancés |
| `session-05` | 8 oct. 2026 | 5 | Node.js côté serveur |
| `session-06` | 15 oct. 2026 | 6 | Express (créneau 08:00–12:00) |
| `session-07` | 22 oct. 2026 | 7 | API REST |
| _(vacances)_ | 29 oct. – 4 nov. | — | Vacances de la Toussaint |
| `session-08` | 5 nov. 2026 | 8 | MongoDB |
| `session-09` | 12 nov. 2026 | 9 | Architecture MVC et ORM |
| `session-10` | 19 nov. 2026 | 10 | ORM en pratique et authentification |
| `session-11` | 26 nov. 2026 | 11 | Qualité et outillage |
| `session-12` | 3 déc. 2026 | 12 | Conteneurisation et soutenance |

> ⚠️ La séance 6 (15 octobre) a lieu **une heure plus tôt** (8 h 00 – 12 h 00) que les
> autres séances (9 h 00 – 13 h 00).

## Commandes utiles

    # Lister les branches de séances
    git branch -a

    # Revenir à l'état d'une séance
    git switch session-07

    # Comparer la progression entre deux séances
    git diff session-03 session-07 --stat
    git diff session-03 session-07           # détail complet

    # Voir l'historique daté d'une séance
    git log session-07 --oneline --date=short

Un petit script `diff-sessions.sh` automatise la comparaison (voir plus bas).

## Domaine choisi

Application de **gestion de tâches** : créer, lister, modifier, supprimer des tâches.
C'est le domaine le plus simple et universel parmi catalogue / tâches / réservations,
et il couvre tout le programme (HTTP, REST, persistance, auth, conteneur).

## Stack par séance

| Séance | Stack | Persistance |
| --- | --- | --- |
| 1–4 | TypeScript (strict) | aucune (objets en mémoire) |
| 5 | Node.js HTTP natif | mémoire |
| 6 | Express | mémoire |
| 7 | Express + REST | mémoire |
| 8 | Express + REST | MongoDB |
| 9 | Express + MVC/ORM | MongoDB |
| 10 | Express + Prisma + JWT | PostgreSQL (Prisma) |
| 11 | + ESLint/Prettier/tests | PostgreSQL |
| 12 | + Docker | PostgreSQL (compose) |
