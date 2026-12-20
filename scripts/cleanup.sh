#!/usr/bin/env bash
# WARNING: deletes Kubernetes workloads, then ALL Terraform AWS resources.
set -euo pipefail
read -r -p "Type DELETE to destroy everything: " CONFIRM
[ "$CONFIRM" = "DELETE" ] || { echo "Aborted."; exit 1; }
kubectl delete namespace tech-info-tainment --ignore-not-found || true
helm uninstall kube-prometheus-stack -n monitoring || true
cd terraform && terraform destroy -auto-approve
echo "🧹 Cleanup complete. Check AWS console for leftover ALB/EBS/EIP."
