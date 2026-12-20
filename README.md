# Tech-Info-tainment — AWS 3-Tier DevOps CI/CD Project
### Cloud Messenger Learner Portal on AWS EKS

Host the Tech-Info-tainment learner portal (Jobs, Production Outage, Blog News,
Persona, Word Power, Aptitude, Resources) on a production-style AWS 3-tier
architecture with a real-time CI/CD pipeline.

## Architecture at a glance
- **Tier 1 — Presentation:** Nginx frontend (static site) on EKS, public via ALB Ingress + Route 53 + ACM HTTPS.
- **Tier 2 — Application:** Node.js API (zero-dependency) on EKS private subnets, `/api/jobs|news|outage|persona|word|aptitude|resources`, `/health`, `/metrics`.
- **Tier 3 — Data:** Amazon RDS MySQL 8.0 in isolated data subnets (+ optional ElastiCache Redis).
- **DevOps:** Git → GitHub → Jenkins (webhook) → test → Docker build → Trivy scan → Docker Hub push → `kubectl`/Helm deploy to EKS → smoke test.
- **Infra as Code:** Terraform (VPC 3-tier subnets, NAT, EKS, RDS, IAM, security groups).
- **Monitoring:** kube-prometheus-stack (Prometheus + Grafana + Alertmanager), ServiceMonitor, dashboard JSON, alert rules.

## Quick start (local, 2 minutes)
```bash
docker compose up --build
# Frontend: http://localhost:8080   API: http://localhost:3000/health
```

## Placeholders YOU must replace before AWS deploy
| Placeholder | Where | Example |
|---|---|---|
| `YOUR_DOCKERHUB_USERNAME` | Jenkinsfile, k8s/*.yaml, scripts | `cloudmessenger` |
| `YOUR_GITHUB_USERNAME` | Jenkins job SCM URL | `Cloud-Messenger` |
| `CHANGE_ME_DB_PASSWORD` | terraform.tfvars, k8s secret | strong password (use AWS Secrets Manager in prod) |
| `tech.example.com` | k8s/ingress.yaml, Route 53 | `tech.cloudmessenger.in` |
| `arn:aws:acm:...:certificate/REPLACE_ME` | k8s/ingress.yaml | your ACM cert ARN |
| S3 backend bucket | terraform/versions.tf | `my-tf-state-bucket` |
| Jenkins credentials IDs | Jenkins UI | `dockerhub-creds`, `github-creds`, `aws-creds` |

Full step-by-step guide: see the companion document
`Tech_Info_tainment_AWS_3Tier_DevOps_CICD_Project.md`.
