#!/usr/bin/env bash
# Affiche la différence entre deux branches de séance (progression du projet fil rouge).
# Usage : ./scripts/diff-sessions.sh session-03 session-07
#         ./scripts/diff-sessions.sh 3 7            (forme courte acceptée)
set -euo pipefail

normalize() {
  local s="$1"
  s="${s#session-}"
  if [[ "$s" =~ ^[0-9]+$ ]]; then
    printf 'session-%0*d' 2 "$s"
  else
    printf '%s' "$s"
  fi
}

A="$(normalize "${1:?usage: diff-sessions.sh <de> <a>}")"
B="$(normalize "${2:?usage: diff-sessions.sh <de> <a>}")"

if ! git rev-parse --verify "$A" >/dev/null 2>&1; then
  echo "Branche '$A' introuvable." >&2; exit 1
fi
if ! git rev-parse --verify "$B" >/dev/null 2>&1; then
  echo "Branche '$B' introuvable." >&2; exit 1
fi

echo "=== Progression de '$A' vers '$B' (statistiques) ==="
git diff "$A" "$B" --stat
echo
echo "=== Détail (appuyez sur q pour quitter) ==="
git diff "$A" "$B"
