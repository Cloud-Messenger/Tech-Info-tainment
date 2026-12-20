#!/usr/bin/env bash
# Manual deploy (Jenkins does this automatically in CI/CD).
set -euo pipefail
DOCKERHUB_USER="${DOCKERHUB_USER:?Set DOCKERHUB_USER=your-dockerhub-username}"
TAG="${TAG:-latest}"
docker build -t "$DOCKERHUB_USER/tech-info-tainment-frontend:$TAG" ./frontend
docker build -t "$DOCKERHUB_USER/tech-info-tainment-backend:$TAG" ./backend
docker push "$DOCKERHUB_USER/tech-info-tainment-frontend:$TAG"
docker push "$DOCKERHUB_USER/tech-info-tainment-backend:$TAG"
kubectl apply -f k8s/namespace.yaml -f k8s/configmap.yaml -f k8s/hpa.yaml -f k8s/ingress.yaml
sed "s|YOUR_DOCKERHUB_USERNAME|$DOCKERHUB_USER|g; s|:latest|:$TAG|g" k8s/backend.yaml  | kubectl apply -f -
sed "s|YOUR_DOCKERHUB_USERNAME|$DOCKERHUB_USER|g; s|:latest|:$TAG|g" k8s/frontend.yaml | kubectl apply -f -
kubectl -n tech-info-tainment rollout status deployment/backend --timeout=180s
kubectl -n tech-info-tainment rollout status deployment/frontend --timeout=180s
echo "✅ Deployed tag $TAG"
