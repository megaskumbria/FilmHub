#!/bin/bash
# Usage: server-deploy.sh frontend|backend
# Runs on the production server (201.58.178.142) from GitHub Actions.
set -euo pipefail

SERVICE="${1:?usage: server-deploy.sh frontend|backend}"
ROOT=/opt/filmhub
LOCK=/var/lock/filmhub-deploy.lock

case "$SERVICE" in
  frontend) REPO_DIR="$ROOT/frontend" ;;
  backend)  REPO_DIR="$ROOT/backend" ;;
  *) echo "unknown service: $SERVICE"; exit 1 ;;
esac

# one deploy at a time
exec 9>"$LOCK"
flock 9

echo "== update $SERVICE source =="
git -C "$REPO_DIR" fetch origin dev
git -C "$REPO_DIR" reset --hard origin/dev

echo "== rebuild $SERVICE =="
cd "$ROOT"
docker compose build "$SERVICE"
docker compose up -d "$SERVICE"

echo "== status =="
docker compose ps --format '{{.Name}} {{.Status}}'
docker image prune -f >/dev/null
