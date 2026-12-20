#!/usr/bin/env bash
set -euo pipefail
echo "▶ Building and starting Tech-Info-tainment locally..."
docker compose up --build -d
sleep 5
curl -fs http://localhost:3000/health && echo
echo "✅ Frontend http://localhost:8080 | API http://localhost:3000/health"
echo "📊 Prometheus http://localhost:9090 | Grafana http://localhost:3001"
