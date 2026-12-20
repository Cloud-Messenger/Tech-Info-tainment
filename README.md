<div align="center">

# 🟡 Tech-Info-tainment — AWS 3-Tier DevOps CI/CD Project ⚫

### ☁️ Cloud Messenger Learner Portal on AWS EKS

**Learn • Build • Visualize • Troubleshoot • Grow**

![AWS](https://img.shields.io/badge/AWS-EKS%20%7C%20RDS%20%7C%20ALB-FFC400?style=for-the-badge&labelColor=0A0A0B)
![Terraform](https://img.shields.io/badge/Terraform-IaC-FFC400?style=for-the-badge&labelColor=0A0A0B)
![Docker](https://img.shields.io/badge/Docker-Docker%20Hub-FFC400?style=for-the-badge&labelColor=0A0A0B)
![Jenkins](https://img.shields.io/badge/Jenkins-CI%2FCD-FFC400?style=for-the-badge&labelColor=0A0A0B)
![Kubernetes](https://img.shields.io/badge/Kubernetes-EKS-FFC400?style=for-the-badge&labelColor=0A0A0B)
![Prometheus](https://img.shields.io/badge/Prometheus-Grafana-FFC400?style=for-the-badge&labelColor=0A0A0B)

*Host the Tech-Info-tainment learner portal — Jobs, Production Outage, Blog News,
Persona, Word Power, Aptitude, Resources — on a production-style AWS 3-tier
architecture with a real-time CI/CD pipeline.*

**Build it. Break it. Fix it. Monitor it. That is real DevOps.** 🚀

</div>

---

## 🌐 Live Website — Verified ✅

| Page | Link |
|---|---|
| 🏠 Home | https://tech-info-tainment.vercel.app/ |
| 💼 Jobs | https://tech-info-tainment.vercel.app/jobs |
| 🗺️ Roadmap | https://tech-info-tainment.vercel.app/roadmap |
| 📄 Resume | https://tech-info-tainment.vercel.app/resume |
| 🎤 Interview | https://tech-info-tainment.vercel.app/interview |
| 🚨 Outage | https://tech-info-tainment.vercel.app/outage |

## 📦 Downloadable Project Code — Permanent Link, Never Expires

👉 **https://tech-info-tainment.vercel.app/assets/Tech_Info_tainment_AWS_3Tier_DevOps_CICD_Project.zip**

> 44 files — frontend + backend + database + Terraform + Jenkinsfile +
> Kubernetes + monitoring + scripts. Hosted on the live website itself,
> so this link never expires.

---

## 📌 What You Are Building

- 🎓 A real learner portal, not a hello-world demo — daily Jobs, Production
  Outage of the Day, Blog News, Persona of the Week, Word Power, Aptitude
  drill and downloadable Resources.
- 🏗️ The same portal re-hosted the production way: **AWS 3-tier architecture**
  (presentation → application → data), each tier isolated in its own subnets.
- 🔁 **Real-time CI/CD:** every `git push` triggers Jenkins automatically —
  test, build, scan, push, deploy, smoke test. No manual deployment steps.
- 📊 **Full observability:** Prometheus metrics, Grafana dashboards and
  Alertmanager alerts from day one, not as an afterthought.
- 🧪 Interview-ready: every design choice here maps to a real production
  scenario (see [Production Scenarios](#-production-scenarios-interview-ready)).

---

## 🏗️ Architecture at a Glance

- **Tier 1 — Presentation:** Nginx frontend (static site, yellow + blackish)
  on EKS, public via ALB Ingress + Route 53 + ACM HTTPS.
- **Tier 2 — Application:** Node.js API (zero-dependency) on EKS private
  subnets — `/api/jobs|news|outage|persona|word|aptitude|resources`,
  `/health`, `/ready`, Prometheus `/metrics`.
- **Tier 3 — Data:** Amazon RDS MySQL 8.0 in isolated data subnets
  (+ optional ElastiCache Redis), reachable only from the application tier.
- **DevOps:** Git → GitHub → Jenkins (webhook) → test → Docker build →
  Trivy scan → Docker Hub push → `kubectl` deploy to EKS → smoke test.
- **Infra as Code:** Terraform — VPC 3-tier subnets, NAT, EKS, RDS, IAM,
  security groups.
- **Monitoring:** kube-prometheus-stack (Prometheus + Grafana + Alertmanager),
  ServiceMonitor, dashboard JSON, alert rules.

```mermaid
flowchart TB
    U[👩‍🎓 Learner Browser] -->|HTTPS| R53[Route 53<br/>tech.cloudmessenger.in]
    R53 --> ALB[ALB Ingress + ACM TLS<br/>public subnets]
    subgraph VPC["AWS VPC 10.0.0.0/16 · ap-south-1 · 2 AZs"]
        ALB --> FE[🟡 Tier 1 · Nginx Frontend<br/>EKS pods ×2 · port 8080]
        FE -->|/api/*| BE[⚙️ Tier 2 · Node.js API<br/>EKS private subnets · pods ×2 · port 3000]
        BE -->|3306 only| DB[(🗄️ Tier 3 · RDS MySQL 8.0<br/>isolated data subnets)]
        BE -.->|optional| REDIS[(ElastiCache Redis)]
    end
    GH[🐙 GitHub push] -->|webhook| JEN[🔧 Jenkins Pipeline]
    JEN -->|build + Trivy scan| DH[🐳 Docker Hub]
    JEN -->|kubectl apply| FE
    JEN -->|kubectl apply| BE
    DH -.->|image pull| FE
    DH -.->|image pull| BE
    TF[🏗️ Terraform] -.->|provisions| VPC
    PROM[📊 Prometheus] -->|scrape /metrics| BE
    PROM --> GRAF[📈 Grafana + Alertmanager]
```

```text
                        ┌─────────────────────────────────────────────┐
  Learner ──HTTPS──►    │  Route 53 → ALB (ACM TLS)                   │
                        │     │                                       │
                        │  Tier 1  Nginx frontend pods (EKS, ×2)      │
                        │     │ /api/*                                │
                        │  Tier 2  Node.js API pods (private, ×2)     │
                        │     │ 3306 only                             │
                        │  Tier 3  RDS MySQL 8.0 (isolated subnets)   │
                        └─────────────────────────────────────────────┘
  git push ─► GitHub webhook ─► Jenkins ─► Docker Hub ─► EKS rollout
  Prometheus ─► scrapes /metrics ─► Grafana dashboards + alerts
  Terraform ─► provisions VPC · EKS · RDS · IAM · security groups
```

**Why 3 tiers?** 🔐 Defence in depth. The internet can only reach the ALB.
Frontend pods never touch the database. The database accepts traffic only
from the application tier on port 3306 and has no route to the internet.
If one tier is compromised, the blast radius stays inside that tier.

---

## 🧰 Tech Stack

| Layer | Tool | Job in this project |
|---|---|---|
| 🌐 Frontend | Nginx + HTML/CSS/JS | Static learner portal, yellow + blackish theme |
| ⚙️ Backend | Node.js 20 (zero-dependency) | REST API, `/health`, `/ready`, `/metrics` |
| 🗄️ Database | MySQL 8.0 / Amazon RDS | Jobs, news, outages, personas, words, aptitude, resources |
| 🐙 Version control | Git + GitHub | Source of truth, webhook trigger |
| 🐳 Containers | Docker + Docker Hub | Immutable images, tagged `BUILD-SHA` |
| 🏗️ Infrastructure | Terraform | VPC, EKS, RDS, IAM, security groups as code |
| 🔁 CI/CD | Jenkins + Trivy | Test → build → scan → push → deploy → smoke test |
| ☸️ Orchestration | Kubernetes (Amazon EKS 1.30) | Rolling deploys, HPA 2–6, probes, ALB Ingress |
| 📊 Monitoring | Prometheus + Grafana + Alertmanager | Metrics, dashboards, alert rules |
| 🌍 DNS + TLS | Route 53 + ACM | Custom domain, free HTTPS certificate |

---

## 📂 Repository Structure

```text
tech-info-tainment-aws-3tier/
├── frontend/                  # 🟡 Tier 1 — Nginx static site (yellow+blackish)
│   ├── index.html             #    Jobs · Outage · News · Persona · Word · Aptitude
│   ├── assets/                #    style.css + app.js (calls /api/*, demo fallback)
│   ├── nginx.conf             #    serves site + proxies /api to backend
│   └── Dockerfile
├── backend/                   # ⚙️ Tier 2 — Node.js API (zero-dependency)
│   ├── src/server.js          #    /api/* · /health · /ready · /metrics
│   ├── src/data.js            #    seed/demo data (daily rotation)
│   ├── test/api.test.js       #    node --test suite (5 tests)
│   ├── package.json
│   └── Dockerfile
├── database/                  # 🗄️ Tier 3 — MySQL
│   ├── schema.sql             #    6 tables
│   └── seed.sql               #    starter rows
├── terraform/                 # 🏗️ AWS infrastructure as code
│   ├── vpc.tf                 #    2 public + 2 private + 2 data subnets, NAT
│   ├── eks.tf                 #    EKS cluster + node group (private only)
│   ├── rds.tf                 #    RDS MySQL 8.0 (private, SG 3306 app-tier only)
│   ├── iam.tf                 #    cluster + node IAM roles
│   ├── variables.tf           #    region, CIDR, instance types, toggles
│   ├── outputs.tf             #    cluster name, RDS endpoint, …
│   ├── versions.tf            #    provider + S3 backend (commented)
│   └── terraform.tfvars.example
├── k8s/                       # ☸️ Kubernetes manifests
│   ├── namespace.yaml
│   ├── frontend.yaml          #    Deployment ×2 + Service (8080)
│   ├── backend.yaml           #    Deployment ×2 + Service (3000), probes
│   ├── ingress.yaml           #    ALB Ingress, HTTPS redirect, /api routing
│   ├── hpa.yaml               #    HorizontalPodAutoscaler 2–6
│   ├── configmap.yaml         #    DB_HOST, DB_NAME, …
│   ├── secret.example.yaml    #    template only — real secret never committed
│   └── servicemonitor.yaml    #    Prometheus scrape target
├── monitoring/                # 📊 Observability
│   ├── prometheus.yml         #    local scrape config
│   ├── alerts.yml             #    3 alert rules
│   ├── grafana-dashboard.json #    4-panel dashboard, import-ready
│   └── values-kube-prometheus.yaml
├── scripts/                   # 🛠️ Helper scripts (executable)
│   ├── setup-local.sh
│   ├── deploy.sh
│   ├── smoke-test.sh
│   └── cleanup.sh             #    typed-DELETE guard before destroy
├── docs/
│   ├── IMPLEMENTATION_GUIDE.md          # 📘 full step-by-step guide
│   └── Tech_Info_tainment_AWS_3Tier_Architecture.png
├── Jenkinsfile                # 🔁 complete CI/CD pipeline
├── docker-compose.yml         # 🐳 local full stack + Prometheus + Grafana
├── .env.example
└── README.md                  # 📖 you are here
```

---

## ⚡ Quick Start — Local, 2 Minutes

Prerequisite: Docker Desktop / Docker Engine with Compose v2.

```bash
# 1) Clone (or unzip the permanent download above)
git clone https://github.com/YOUR_GITHUB_USERNAME/tech-info-tainment-aws-3tier.git
cd tech-info-tainment-aws-3tier

# 2) Optional: local environment values
cp .env.example .env

# 3) Build and run the full stack
docker compose up --build
```

| Service | URL |
|---|---|
| 🌐 Frontend | http://localhost:8080 |
| ⚙️ API health | http://localhost:3000/health |
| 💼 Jobs API | http://localhost:3000/api/jobs |
| 📊 Prometheus | http://localhost:9090 |
| 📈 Grafana | http://localhost:3001 (admin / your password) |

```bash
# Verify like a DevOps engineer, not by eyeballing
curl -s http://localhost:3000/health
curl -s http://localhost:3000/api/outage
curl -s http://localhost:3000/metrics | head

# Run backend tests (5 tests, zero dependencies to install)
cd backend && node --test test/api.test.js

# Stop everything (add -v to also delete the MySQL volume)
docker compose down
```

> 💡 Locally, MySQL auto-loads `database/schema.sql` + `seed.sql` on first
> start, and the frontend falls back to demo data if the API is unreachable —
> so the portal always renders.

---

## 🪜 Step-by-Step AWS Deployment (Summary)

> 📘 Every step in full detail — tool installs, IAM, IRSA, webhook setup,
> verification checklists — is in
> [`docs/IMPLEMENTATION_GUIDE.md`](docs/IMPLEMENTATION_GUIDE.md).
> This is the map; the guide is the territory.

### 🧰 Step 0 — Prerequisites

Install: Docker, AWS CLI v2, Terraform, `kubectl`, Helm, Node.js 20, Git.
Then configure AWS credentials for region `ap-south-1`:

```bash
aws configure
aws sts get-caller-identity   # ✅ confirm you are in the right account
```

### 🐙 Step 1 — Git & GitHub

```bash
# Create an EMPTY repo on github.com first: tech-info-tainment-aws-3tier
git init
git add .
git commit -m "Tech-Info-tainment AWS 3-tier DevOps CI/CD project"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/tech-info-tainment-aws-3tier.git
git push -u origin main
```

### 🐳 Step 2 — Dockerize & Push to Docker Hub

```bash
docker login
docker build -t YOUR_DOCKERHUB_USERNAME/tech-info-tainment-frontend:latest ./frontend
docker build -t YOUR_DOCKERHUB_USERNAME/tech-info-tainment-backend:latest  ./backend
docker push YOUR_DOCKERHUB_USERNAME/tech-info-tainment-frontend:latest
docker push YOUR_DOCKERHUB_USERNAME/tech-info-tainment-backend:latest
```

### 🏗️ Step 3 — Terraform: AWS 3-Tier Infrastructure

Creates VPC `10.0.0.0/16`, 2 public + 2 private + 2 isolated data subnets,
Internet Gateway, one NAT Gateway, EKS cluster + node group in private
subnets, RDS MySQL 8.0 in data subnets, IAM roles and security groups.

```bash
cd terraform
cp terraform.tfvars.example terraform.tfvars   # ✏️ set db_password, admin_cidr
terraform init
terraform validate
terraform plan
terraform apply        # ⏳ EKS takes ~15 minutes — coffee time ☕
terraform output       # note: cluster name + RDS endpoint

# Connect kubectl to your new cluster
aws eks update-kubeconfig --name tech-info-tainment --region ap-south-1
kubectl get nodes      # ✅ 2 nodes Ready
```

### 🗄️ Step 4 — Load Database Schema + Seed

```bash
# From a host that can reach RDS (bastion / Jenkins / port-forward)
mysql -h <RDS_ENDPOINT_HOST> -u appuser -p techinfotainment < database/schema.sql
mysql -h <RDS_ENDPOINT_HOST> -u appuser -p techinfotainment < database/seed.sql
# Inside MySQL: SHOW TABLES;
```

### ☸️ Step 5 — First Manual Kubernetes Deploy

Learn it manually once; Jenkins automates it forever after.

```bash
# 1) Replace placeholders (Docker Hub user, DB_HOST, domain, ACM ARN)
#    k8s/configmap.yaml  -> DB_HOST = RDS endpoint host (terraform output)
#    k8s/ingress.yaml    -> host + ACM certificate ARN (Step 6)

# 2) Namespace + config + secret (secret created imperatively, never committed)
kubectl apply -f k8s/namespace.yaml
kubectl apply -f k8s/configmap.yaml
kubectl -n tech-info-tainment create secret generic app-secret \
  --from-literal=DB_PASSWORD='CHANGE_ME_DB_PASSWORD'

# 3) Workloads
kubectl apply -f k8s/backend.yaml
kubectl apply -f k8s/frontend.yaml
kubectl apply -f k8s/hpa.yaml

# 4) Verify 🪜
kubectl -n tech-info-tainment get pods,svc,ingress,hpa
kubectl -n tech-info-tainment rollout status deployment/backend
kubectl -n tech-info-tainment port-forward svc/frontend 8080:8080
# Browser: http://localhost:8080
```

### 🌐 Step 6 — ALB Ingress + Route 53 + ACM HTTPS

1. Install the **AWS Load Balancer Controller** (IAM policy + IRSA + Helm —
   full commands in the guide, Phase 7).
2. Request an **ACM certificate** for `tech.cloudmessenger.in`, validate via
   the Route 53 DNS CNAME ACM gives you.
3. Put the certificate ARN + host into `k8s/ingress.yaml`, then:

```bash
kubectl apply -f k8s/ingress.yaml
kubectl -n tech-info-tainment get ingress   # wait for ADDRESS (ALB DNS name)
```

4. In **Route 53**, create an **A record (Alias)** `tech` → the ALB.
   HTTPS now terminates at the ALB; HTTP redirects to HTTPS. 🔒

### 🔧 Step 7 — Jenkins Server Setup

```bash
# EC2 Ubuntu t3.medium (or local VM) — install Jenkins, Docker, AWS CLI,
# kubectl, Trivy, Node 20 (exact commands: guide Phase 8)
sudo usermod -aG docker jenkins && sudo systemctl restart jenkins
# Browser: http://<JENKINS_IP>:8080 -> unlock -> Install suggested plugins
```

- 🔌 Plugins: Pipeline, GitHub, Docker Pipeline, AWS Credentials, Credentials Binding.
- 🔐 Credentials (IDs must match the Jenkinsfile exactly):
  `dockerhub-creds`, `github-creds`, `aws-creds`.
- 📦 Job: **Pipeline → Pipeline script from SCM → Git → your repo → `Jenkinsfile`**.
- 🪝 GitHub webhook: `http://<JENKINS_IP>:8080/github-webhook/`
  (content type `application/json`, push events).

### 🔁 Step 8 — Prove Real-Time CI/CD

```bash
# Change anything, e.g. hero text in frontend/index.html
git add . && git commit -m "Update hero text" && git push
# 👀 Watch Jenkins: build starts within seconds (webhook)
# ✅ Green pipeline -> refresh https://tech.cloudmessenger.in -> new version live
kubectl -n tech-info-tainment describe deploy backend | grep Image
```

### 📊 Step 9 — Prometheus + Grafana Monitoring

```bash
helm repo add prometheus-community https://prometheus-community.github.io/helm-charts
helm repo update
helm install kube-prometheus-stack prometheus-community/kube-prometheus-stack \
  -n monitoring --create-namespace \
  -f monitoring/values-kube-prometheus.yaml
kubectl apply -f k8s/servicemonitor.yaml

# Grafana: port-forward, then Dashboards -> Import -> monitoring/grafana-dashboard.json
kubectl -n monitoring port-forward svc/kube-prometheus-stack-grafana 3001:80
# Prometheus UI queries:  rate(http_requests_total[1m])   and   up
```

---

## 🔁 CI/CD Pipeline Stages

Every push to `main` runs the `Jenkinsfile` end to end:

| # | Stage | What happens | Fail = |
|---|---|---|---|
| 1 | 📥 Checkout | Pull latest commit from GitHub | Pipeline stops |
| 2 | 🧪 Backend Tests | `node --test` — 5 API tests | Broken code never ships |
| 3 | 🐳 Docker Build | Frontend + backend images, tagged `BUILD-SHA` + `latest` | — |
| 4 | 🔍 Image Scan (Trivy) | HIGH/CRITICAL vulnerability report | Visible in logs |
| 5 | 📦 Push to Docker Hub | Both tags pushed with `dockerhub-creds` | — |
| 6 | ☸️ Deploy to EKS | `kubectl apply` with new immutable tag, rollout status gate (180s) | Old pods keep serving |
| 7 | ✅ Smoke Test | `scripts/smoke-test.sh` hits health endpoints | Rollback hint printed |

**Production habits baked in:** immutable image tags (never deploy bare
`latest`), readiness/liveness probes, rolling updates, `disableConcurrentBuilds`,
credentials never in code, `docker logout` after every run.

### 🔄 Rollback (one command)

```bash
kubectl -n tech-info-tainment rollout history deployment/backend
kubectl -n tech-info-tainment rollout undo deployment/backend
kubectl -n tech-info-tainment rollout status deployment/backend
```

---

## 📊 Monitoring & Alerts

- 📈 **Grafana dashboard** (`monitoring/grafana-dashboard.json`, 4 panels):
  request rate, error rate, pod CPU/memory, uptime — import and go.
- 🚨 **Alert rules** (`monitoring/alerts.yml`): backend down, high error
  rate, pod restart loop — routed via Alertmanager.
- 🎯 **ServiceMonitor** scrapes the backend `/metrics` endpoint
  automatically; label `release: kube-prometheus-stack` is the magic string.
- 🧪 **Prove it:** `kubectl delete pod <backend-pod>` → pod auto-recreates,
  alert fires, then resolves. That screenshot belongs in your portfolio.

---

## ✏️ Placeholders YOU Must Replace Before AWS Deploy

| Placeholder | Where | Example |
|---|---|---|
| `YOUR_DOCKERHUB_USERNAME` | Jenkinsfile, `k8s/frontend.yaml`, `k8s/backend.yaml`, scripts | `cloudmessenger` |
| `YOUR_GITHUB_USERNAME` | git remote, Jenkins SCM URL | `Cloud-Messenger` |
| `CHANGE_ME_DB_PASSWORD` | `terraform.tfvars`, K8s Secret, `.env` | strong password (AWS Secrets Manager in prod) |
| `CHANGE_ME_GRAFANA_PASSWORD` | `monitoring/values-kube-prometheus.yaml`, `docker-compose.yml` | strong password |
| `tech.example.com` | `k8s/ingress.yaml`, Route 53 | `tech.cloudmessenger.in` |
| `arn:aws:acm:...:certificate/REPLACE_ME` | `k8s/ingress.yaml` | your ACM cert ARN |
| `REPLACE_WITH_RDS_ENDPOINT` | `k8s/configmap.yaml` | `terraform output` value (host only, no `:3306`) |
| S3 backend bucket | `terraform/versions.tf` | `my-tf-state-bucket` |
| Jenkins credential IDs | Jenkins UI | `dockerhub-creds`, `github-creds`, `aws-creds` |

> ⚠️ Never commit real passwords, `terraform.tfvars`, or K8s Secrets to Git.
> `.gitignore` already covers the usual suspects — keep it that way.

---

## 🛠️ Troubleshooting Highlights

Full 16-error table + fixes: guide section 13. The greatest hits:

| ❌ Symptom | 🔍 Root cause | ✅ Fix |
|---|---|---|
| `ImagePullBackOff` | Wrong Docker Hub username/tag, private repo | `kubectl describe pod` → fix image name; public repo or `imagePullSecrets` |
| `CrashLoopBackOff` | Bad env/secret/port | `kubectl logs <pod> --previous`; check ConfigMap/Secret |
| ALB `502 Bad Gateway` | Health-check path/port wrong, pods not Ready | Ingress healthcheck-path `/health`; check probes + target group |
| Ingress has no ADDRESS | LB Controller / IAM missing | Check controller logs; fix IRSA policy |
| Jenkins webhook not firing | Jenkins unreachable / wrong URL | URL must end `/github-webhook/`; check GitHub "Recent Deliveries" |
| `docker: permission denied` in Jenkins | jenkins user not in docker group | `sudo usermod -aG docker jenkins`, restart Jenkins |
| RDS connection timeout | Security group / wrong tier | SG allows 3306 from private subnets; `DB_HOST` = host only |
| Grafana "No data" | ServiceMonitor label mismatch | Label `release: kube-prometheus-stack`; check Prometheus Targets |
| HPA shows `<unknown>` CPU | metrics-server missing | Install EKS metrics-server addon; wait 1–2 min |
| ACM stuck `Pending validation` | DNS CNAME not added | Add exact CNAME in Route 53; wait 5–30 min |

### 🧰 Golden Debug Commands

```bash
kubectl -n tech-info-tainment get pods,svc,ingress,hpa
kubectl -n tech-info-tainment describe pod <POD>
kubectl -n tech-info-tainment logs -f deploy/backend
kubectl -n tech-info-tainment get events --sort-by=.lastTimestamp
kubectl top pods -n tech-info-tainment
aws eks describe-cluster --name tech-info-tainment --region ap-south-1
terraform plan        # drift check: infrastructure vs code
```

---

## 🎬 Production Scenarios (Interview-Ready)

1. 🌅 **Morning rush:** 500 learners open the portal at 8 AM → CPU rises →
   HPA scales backend 2→6, ALB spreads traffic, Grafana shows the spike,
   zero downtime. *Talking point: stateless pods + HPA + ALB.*
2. 🚨 **Bad deploy at 9 AM:** new image crashes → readiness probe fails →
   old pods keep serving → smoke test fails → one-command `rollout undo`.
   *Talking point: probes + immutable tags + rollback.*
3. 🗄️ **Secret hygiene:** DB password never committed; rotation = update
   K8s Secret + `rollout restart`. *Talking point: External Secrets +
   AWS Secrets Manager as the next step.*
4. 📉 **AZ failure:** pods across 2 AZs, ALB drains the bad AZ, RDS
   Multi-AZ failover when enabled. *Talking point: HA by design.*
5. 🔐 **Security audit:** DB unreachable from internet, nodes private,
   HTTPS everywhere, Trivy in pipeline, least-privilege IAM.
   *Talking point: defence in depth, 3-tier isolation.*
6. 💸 **Cost incident:** NAT + EKS idle overnight → Budgets alert →
   destroy the learning env, rebuild from Terraform in ~20 minutes.
   *Talking point: IaC = disposable infrastructure.*

---

## 💰 Cost & Cleanup — Do Not Skip!

- 💵 **Rough monthly cost if left running 24×7** (ap-south-1, approx):
  EKS control plane ~$73 + 2× t3.medium nodes ~$60 + NAT Gateway ~$32 +
  ALB ~$18 + RDS db.t3.micro ~$15 + data/EBS ~$10 ≈ **$200/month**.
- 🎓 **Learning mode:** `terraform apply` in the morning, destroy at night →
  only a few dollars per practice session. Set an AWS Budgets alert first.
- 🧹 **Cleanup when done:**

```bash
./scripts/cleanup.sh        # type DELETE — namespace, monitoring, terraform destroy
# or manually:
kubectl delete namespace tech-info-tainment
helm uninstall kube-prometheus-stack -n monitoring
cd terraform && terraform destroy
```

- 👀 After destroy, check the console for leftovers: ALB, EBS volumes,
  Elastic IP, snapshots — delete manually if any remain.

---

## ✅ Final Verification Checklist

- [ ] `https://tech.cloudmessenger.in` loads with padlock 🔒, HTTP → HTTPS redirect
- [ ] `/api/health`, `/api/jobs`, `/api/outage` return JSON
- [ ] `kubectl get pods -n tech-info-tainment` — 2 frontend + 2 backend Running
- [ ] Push a commit → Jenkins green → new image tag running
- [ ] Grafana shows request rate; kill a backend pod → auto-recreates, alert fires/resolves
- [ ] RDS not reachable from the internet — app tier only 🔐

## 🚀 Next-Level Enhancements

- 🗄️ Wire backend to live RDS queries (`mysql2` + pool) + Redis cache for `/api/jobs`
- 🔐 External Secrets Operator + AWS Secrets Manager; IRSA instead of static Jenkins keys
- 🐳 Amazon ECR for private, IAM-native images
- 📦 Helm chart per environment + Argo CD GitOps
- 🌍 CloudFront CDN + WAF in front of ALB
- 🧪 SonarQube quality gate + OWASP ZAP stage; blue/green with Argo Rollouts

> 📘 **Full step-by-step guide:**
> [`docs/IMPLEMENTATION_GUIDE.md`](docs/IMPLEMENTATION_GUIDE.md) — every step
> in detail, Linux commands, troubleshooting (16 errors), production
> scenarios, cost + cleanup. Architecture diagram:
> [`docs/Tech_Info_tainment_AWS_3Tier_Architecture.png`](docs/Tech_Info_tainment_AWS_3Tier_Architecture.png).

---

<div align="center">

## ☁️ About Cloud Messenger

### Learn • Build • Visualize • Troubleshoot • Grow

🟡 **Learn** ⚫ **Build** 🟡 **Visualize** ⚫ **Troubleshoot** 🟡 **Grow**

| Find us | Link |
|---|---|
| 🌐 Website | [cloudmessenger.in](https://cloudmessenger.in) |
| 💼 LinkedIn | [linkedin.com/in/cloud-messenger](https://linkedin.com/in/cloud-messenger) |
| 🐙 GitHub | [github.com/Cloud-Messenger](https://github.com/Cloud-Messenger) |
| 🏷️ Hashtag | **#BuildWithCloudMessenger** |

*AWS, EKS, RDS, Route 53 and related marks are trademarks of Amazon.com, Inc.
or its affiliates. Cloud Messenger is not affiliated with AWS.*

**© 2026 Cloud Messenger. All rights reserved.**

*Made with care by Cloud Messenger* 🟡⚫

</div>
