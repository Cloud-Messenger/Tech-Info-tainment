#!/usr/bin/env bash
set -euo pipefail
NS=tech-info-tainment
kubectl -n $NS get pods,svc,ingress
kubectl -n $NS run smoke --rm -i --restart=Never --image=curlimages/curl --   curl -fs http://backend:3000/health
echo "✅ Smoke test passed"
