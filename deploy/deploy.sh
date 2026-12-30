#!/usr/bin/env bash
# Build and (re)start the SaaSFlow website. Safe to re-run: saved leads are kept.
set -euo pipefail
cd "$(dirname "$0")"
[ -f .env ] || { echo "Missing deploy/.env (copy .env.example)"; exit 1; }
chmod 600 .env
docker compose --env-file .env build
docker compose --env-file .env up -d
PORT=$(grep -E '^WEB_PORT=' .env | cut -d= -f2); PORT=${PORT:-3300}
for _ in $(seq 1 30); do
  if curl -fsS "http://127.0.0.1:${PORT}/api/health" >/dev/null 2>&1; then echo "[OK] healthy on 127.0.0.1:${PORT}"; exit 0; fi
  sleep 2
done
echo "[FAIL] not healthy; see: docker logs --tail 80 saasflow-web"; exit 1
