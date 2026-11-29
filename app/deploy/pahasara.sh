#!/usr/bin/env sh
# Wrapper so every command uses the production compose file and .env.production.
#   ./deploy/pahasara.sh up -d --build
#   ./deploy/pahasara.sh logs -f app
#   ./deploy/pahasara.sh run --rm tools seed
set -eu
cd "$(dirname "$0")/.."

if [ ! -f .env.production ]; then
  echo "Missing app/.env.production. Copy .env.production.example and fill it in." >&2
  exit 1
fi

exec docker compose --env-file .env.production -f docker-compose.prod.yml "$@"
