#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname -- "${BASH_SOURCE[0]}")/.."

# 로컬 BE(localhost:8000)에 연결하므로 BE(gureumi_backend에서 make dev)를 먼저 실행해야 합니다.
export VITE_API_BASE_URL="${VITE_API_BASE_URL:-http://localhost:8000}"
export VITE_ROBOT_SOCKET_BASE_URL="${VITE_ROBOT_SOCKET_BASE_URL:-ws://localhost:8000}"

exec pnpm exec vite --host localhost --port 5173 --strictPort
