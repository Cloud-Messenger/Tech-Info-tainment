# 🚀 Tech-Info-tainment on AWS — 3-Tier Web Architecture with Real-Time CI/CD
### Git · GitHub · Docker · Docker Hub · Terraform · Jenkins · Kubernetes (EKS) · Prometheus · Grafana
**By Cloud Messenger — Learn • Build • Visualize • Troubleshoot • Grow**

> 🌐 Current live site (Vercel): https://tech-info-tainment.vercel.app/
> 🎯 Goal of this project: host the same Tech-Info-tainment learner portal on AWS like a real production system — 3-tier VPC, containers on EKS, database on RDS, every `git push` auto-deployed by Jenkins, monitored by Prometheus + Grafana.

---

## 📌 1. What you are building

- 🎓 **The app:** Tech-Info-tainment — Jobs 🎯, Today Production Outage 🚨, Blog News 📰, Persona ⭐, Word Power 📖, Aptitude 🧠, Resources 📥 (yellow + blackish Cloud Messenger branding).
- 🖥️ **Tier 1 — Presentation:** Nginx frontend pods (static site) behind an AWS Application Load Balancer (ALB) with HTTPS.
- ⚙️ **Tier 2 — Application:** Node.js API pods — `/api/jobs`, `/api/news`, `/api/outage`, `/api/persona`, `/api/word`, `/api/aptitude`, `/api/resources`, `/health`, `/metrics`.
- 🗄️ **Tier 3 — Data:** Amazon RDS MySQL 8.0 in isolated data subnets (+ optional ElastiCache Redis cache).
- 🔁 **Real-time CI/CD:** `git push` → GitHub webhook → Jenkins → tests → Docker build → Trivy scan → Docker Hub push → deploy to EKS → smoke test → live in minutes.
- 📊 **Monitoring:** Prometheus scrapes `/metrics`, Grafana dashboards, Alertmanager alerts (BackendDown, CrashLoop, high traffic).

## 🏗️ 2. Architecture explanation (pointwise)

- 🌍 **Route 53** resolves `tech.cloudmessenger.in` → ALB. **ACM** gives the free HTTPS certificate.
- ⚖️ **ALB (public subnets)** is the only internet entry point. `/` → frontend service, `/api/*` → backend service. HTTP auto-redirects to HTTPS.
- ☸️ **EKS worker nodes sit in private subnets** — no public IPs, nobody can SSH/scan them from the internet.
- 🔀 **NAT Gateway** lets private pods pull images from Docker Hub and call APIs — outbound only.
- 🗄️ **RDS sits in data subnets with NO internet route.** Security group allows port 3306 only from the private (app) subnets.
- 📈 **HPA** scales frontend/backend pods 2 → 6 when CPU crosses 70% (morning learner rush scenario).
- 🏗️ **Terraform** creates everything: VPC, 6 subnets (2 public + 2 private + 2 data across 2 AZs), IGW, NAT, route tables, IAM roles, EKS cluster + node group, RDS, security groups.
- 🔐 **Secrets** (DB password) live in a Kubernetes Secret — never in Git. Non-secret config in ConfigMap.

> 🖼️ Diagram: `Tech_Info_tainment_AWS_3Tier_Architecture.png` / `.pdf` (same folder).

## 🧰 3. Prerequisites

- 💻 Linux laptop/VM (Ubuntu 22.04+) or WSL2, 8 GB RAM recommended.
- ☁️ AWS account with billing enabled + IAM user with AdministratorAccess (learning) — enable MFA 🔐.
- 🐙 GitHub account, 🐳 Docker Hub account.
- 🌐 A domain (optional but recommended) e.g. `cloudmessenger.in` for Route 53 + ACM.
- ⚠️ **Cost warning:** EKS + NAT + ALB + RDS ≈ **$150–250/month if left running 24×7**. For learning: build → practice → `terraform destroy` same day (Phase 15). Set an AWS Budgets alert at $20 first! 💸

### 🪜 Step 3.1 — Install all tools (Linux commands)
```bash
sudo apt update && sudo apt install -y git curl unzip jq
# Docker
curl -fsSL https://get.docker.com | sudo sh
sudo usermod -aG docker $USER && newgrp docker
docker --version
# AWS CLI v2
curl "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o awscliv2.zip
unzip awscliv2.zip && sudo ./aws/install && aws --version
# Terraform
wget -O- https://apt.releases.hashicorp.com/gpg | sudo gpg --dearmor -o /usr/share/keyrings/hashicorp.gpg
echo "deb [signed-by=/usr/share/keyrings/hashicorp.gpg] https://apt.releases.hashicorp.com $(lsb_release -cs) main" | sudo tee /etc/apt/sources.list.d/hashicorp.list
sudo apt update && sudo apt install -y terraform && terraform -version
# kubectl
curl -LO "https://dl.k8s.io/release/$(curl -L -s https://dl.k8s.io/release/stable.txt)/bin/linux/amd64/kubectl"
sudo install -o root -g root -m 0755 kubectl /usr/local/bin/kubectl && kubectl version --client
# Helm
curl https://raw.githubusercontent.com/helm/helm/main/scripts/get-helm-3 | bash && helm version
# Node.js 20 (for local tests)
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash - && sudo apt install -y nodejs
node --version
```

### 🪜 Step 3.2 — Configure AWS credentials
```bash
aws configure
# AWS Access Key ID:     <your key>
# AWS Secret Access Key: <your secret>
# Default region:        ap-south-1
# Default output:        json
aws sts get-caller-identity     # ✅ verify: shows your account + user
```

---

## 🐙 Phase 1 — Git & GitHub setup

```bash
unzip Tech_Info_tainment_AWS_3Tier_DevOps_CICD_Project.zip
cd tech-info-tainment-aws-3tier
git init
git add .
git commit -m "feat: Tech-Info-tainment AWS 3-tier DevOps CI/CD project"
git branch -M main
# Create an EMPTY repo on github.com first: tech-info-tainment-aws-3tier
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/tech-info-tainment-aws-3tier.git
git push -u origin main
```
- ✅ Verify: code visible on GitHub, `.gitignore` keeps `.env`, `*.tfstate`, `terraform.tfvars` OUT.
- 🔑 For Jenkins later: GitHub → Settings → Developer settings → Personal access token (classic) with `repo` + `admin:repo_hook` scopes. Save it safely.

## 🐳 Phase 2 — Run locally first (Docker Compose)

```bash
cp .env.example .env        # edit passwords inside
docker compose up --build -d
docker compose ps           # all services "running", mysql "healthy"
curl http://localhost:3000/health
curl http://localhost:3000/api/jobs
curl http://localhost:3000/metrics
# Browser: http://localhost:8080  (frontend)
#          http://localhost:9090  (Prometheus)
#          http://localhost:3001  (Grafana, admin / your password)
docker compose logs -f backend
docker compose down         # stop (add -v to wipe DB volume)
```
- ✅ Verify: homepage loads yellow/blackish, "✅ API live" status, Jobs/Outage/News cards filled from API.
- 🧪 Run unit tests anytime: `cd backend && npm test` (5 tests: health, jobs, outage, metrics, 404).

## 📦 Phase 3 — Dockerize & push to Docker Hub

```bash
export DOCKERHUB_USER=YOUR_DOCKERHUB_USERNAME
docker login
docker build -t $DOCKERHUB_USER/tech-info-tainment-frontend:v1 ./frontend
docker build -t $DOCKERHUB_USER/tech-info-tainment-backend:v1  ./backend
docker images | grep tech-info
docker push $DOCKERHUB_USER/tech-info-tainment-frontend:v1
docker push $DOCKERHUB_USER/tech-info-tainment-backend:v1
```
- ✅ Verify: both repositories visible on hub.docker.com.
- 💡 Production habit: tag every build `BUILD_NUMBER-GIT_SHA` (Jenkins does this automatically) — never deploy only `:latest`, you cannot roll back `:latest` precisely.

## 🏗️ Phase 4 — Terraform: AWS 3-tier infrastructure

```bash
cd terraform
cp terraform.tfvars.example terraform.tfvars
nano terraform.tfvars       # set db_password + admin_cidr (your IP/32)
terraform init              # downloads AWS provider
terraform fmt               # format code
terraform validate          # ✅ syntax check
terraform plan              # 👀 READ the plan: VPC, 6 subnets, NAT, EKS, RDS...
terraform apply             # type: yes   (⏱️ EKS takes ~12-15 min, RDS ~5-8 min)
terraform output            # vpc_id, eks_cluster, rds_endpoint, kubeconfig_cmd
```
- 🗂️ What each file does: `vpc.tf` 3-tier network · `iam.tf` EKS roles · `eks.tf` cluster + nodes in private subnets · `rds.tf` MySQL in data subnets (+ optional Redis) · `variables.tf` / `outputs.tf`.
- 🔐 Remote state (team/production): create S3 bucket + DynamoDB lock table, uncomment backend block in `versions.tf`, run `terraform init -migrate-state`.

### 🪜 Step 4.1 — Connect kubectl to EKS
```bash
aws eks update-kubeconfig --name tech-info-tainment --region ap-south-1
kubectl get nodes           # ✅ 2 nodes Ready
kubectl get pods -A         # kube-system pods Running
```

## 🗄️ Phase 5 — Load database schema + seed

RDS is private, so run SQL from inside the cluster:
```bash
kubectl run mysql-client --rm -it --restart=Never --image=mysql:8.0 -- \
  mysql -h <RDS_ENDPOINT_HOST> -u appuser -p
# inside MySQL:
#   SHOW DATABASES; USE techinfotainment; SHOW TABLES;
```
Or apply schema files via a one-time Job / copy-paste `database/schema.sql` + `database/seed.sql` contents.
- ✅ Verify: tables `jobs, news, outages, personas, words, resources` exist with seed rows.
- ℹ️ Honest note: the included backend serves seed/demo data from code and reads DB settings from env; wiring live MySQL queries (add `mysql2` driver) is your Phase-16 enhancement — infra, schema and secrets are already production-shaped.


---

## ☸️ Phase 6 — First manual Kubernetes deploy (learn before automating)

```bash
# 1) Replace placeholders
sed -i "s/YOUR_DOCKERHUB_USERNAME/$DOCKERHUB_USER/g" k8s/frontend.yaml k8s/backend.yaml
# edit k8s/configmap.yaml -> DB_HOST = RDS endpoint host (terraform output)
# edit k8s/ingress.yaml   -> host + ACM certificate ARN (Phase 7)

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
kubectl -n tech-info-tainment get pods -w        # wait: Running 1/1
kubectl -n tech-info-tainment get svc,deploy,hpa
kubectl -n tech-info-tainment logs deploy/backend
kubectl -n tech-info-tainment port-forward svc/frontend 8080:80
# browser: http://localhost:8080
kubectl -n tech-info-tainment run smoke --rm -i --restart=Never \
  --image=curlimages/curl -- curl -s http://backend:3000/health
```

## 🌐 Phase 7 — ALB Ingress + Route 53 + ACM HTTPS

### 🪜 Step 7.1 — Install AWS Load Balancer Controller
```bash
# Follow official docs (IAM policy + IRSA + Helm). Short version:
helm repo add eks https://aws.github.io/eks-charts && helm repo update
# create IAM policy from official JSON, create IRSA service account with eksctl, then:
helm install aws-load-balancer-controller eks/aws-load-balancer-controller \
  -n kube-system --set clusterName=tech-info-tainment \
  --set serviceAccount.create=false \
  --set serviceAccount.name=aws-load-balancer-controller
kubectl -n kube-system get pods | grep load-balancer   # ✅ Running
```
### 🪜 Step 7.2 — ACM certificate + Ingress
- 🔐 AWS Console → ACM (ap-south-1) → Request public certificate → `tech.cloudmessenger.in` → DNS validation → copy certificate ARN into `k8s/ingress.yaml`.
```bash
kubectl apply -f k8s/ingress.yaml
kubectl -n tech-info-tainment get ingress -w   # ADDRESS = ALB DNS name (2-3 min)
```
### 🪜 Step 7.3 — Route 53 record
- 🌍 Route 53 → hosted zone → Create record → `tech` → type **A** → **Alias** → Application Load Balancer → select the ALB → Create.
```bash
dig tech.cloudmessenger.in
curl -I https://tech.cloudmessenger.in          # ✅ HTTP/2 200
curl https://tech.cloudmessenger.in/api/jobs
```

## 🔧 Phase 8 — Jenkins server setup

### 🪜 Step 8.1 — Install Jenkins (EC2 Ubuntu t3.medium or local VM)
```bash
sudo apt update && sudo apt install -y openjdk-17-jre
curl -fsSL https://pkg.jenkins.io/debian-stable/jenkins.io-2023.key | sudo tee /usr/share/keyrings/jenkins-keyring.asc > /dev/null
echo "deb [signed-by=/usr/share/keyrings/jenkins-keyring.asc] https://pkg.jenkins.io/debian-stable binary/" | sudo tee /etc/apt/sources.list.d/jenkins.list
sudo apt update && sudo apt install -y jenkins
sudo systemctl enable --now jenkins
sudo cat /var/lib/jenkins/secrets/initialAdminPassword
# Browser: http://<JENKINS_IP>:8080 -> unlock -> Install suggested plugins
```
### 🪜 Step 8.2 — Give Jenkins its tools
```bash
curl -fsSL https://get.docker.com | sudo sh
sudo usermod -aG docker jenkins && sudo systemctl restart jenkins
# install on Jenkins host: aws cli, kubectl, trivy, node 20 (commands in Step 3.1)
sudo -u jenkins docker ps        # ✅ works without sudo
```
### 🪜 Step 8.3 — Jenkins plugins + credentials
- 🧩 Plugins: Pipeline, Git, GitHub, Docker Pipeline, AWS Credentials, Credentials Binding.
- 🔑 Manage Jenkins → Credentials → add:
  - `dockerhub-creds` — Username/password (Docker Hub username + access token, not password).
  - `github-creds` — Username/password (GitHub username + PAT).
  - `aws-creds` — AWS Credentials (access key/secret of a Jenkins IAM user with EKS access).
- ☸️ Grant Jenkins IAM user cluster access: add it to EKS access entries / `aws-auth` ConfigMap with `system:masters` (learning) or scoped RBAC (production).

## 🔁 Phase 9 — Jenkins pipeline (real-time CI/CD)

### 🪜 Step 9.1 — Create the job
- Jenkins → New Item → **Pipeline** → name `tech-info-tainment-cicd`.
- ☑️ **GitHub hook trigger for GITScm polling**.
- Pipeline → Definition: **Pipeline script from SCM** → Git → repo URL → credentials `github-creds` → branch `*/main` → Script Path `Jenkinsfile`.
- ✏️ In `Jenkinsfile` replace `YOUR_DOCKERHUB_USERNAME`.

### 🪜 Step 9.2 — GitHub webhook
- GitHub repo → Settings → Webhooks → Add webhook:
  - Payload URL: `http://<JENKINS_IP>:8080/github-webhook/`
  - Content type: `application/json` · Event: **Just the push event**.

### 🪜 Step 9.3 — Pipeline stages (what runs on every push)
1. 📥 **Checkout** — clone the exact commit.
2. 🧪 **Backend Tests** — `node --test` (5 tests must pass).
3. 🐳 **Docker Build** — frontend + backend images tagged `BUILD_NUMBER-GIT_SHA` + `latest`.
4. 🛡️ **Trivy Scan** — HIGH/CRITICAL vulnerability report.
5. 📦 **Push to Docker Hub** — both tags.
6. ☸️ **Deploy to EKS** — `aws eks update-kubeconfig`, apply manifests with new image tag, `rollout status` waits for healthy pods.
7. ✅ **Smoke Test** — in-cluster curl to `backend:3000/health`.

### 🪜 Step 9.4 — Prove real-time CI/CD
```bash
# change anything, e.g. hero text in frontend/index.html
git add . && git commit -m "feat: update hero text" && git push
# 👀 Watch Jenkins: build starts within seconds (webhook)
kubectl -n tech-info-tainment get pods -w     # new pods roll out, zero downtime
curl https://tech.cloudmessenger.in           # change is live 🎉
```

## 📊 Phase 10 — Prometheus + Grafana monitoring

```bash
helm repo add prometheus-community https://prometheus-community.github.io/helm-charts
helm repo update
helm install kube-prometheus-stack prometheus-community/kube-prometheus-stack \
  -n monitoring --create-namespace \
  -f monitoring/values-kube-prometheus.yaml
kubectl -n monitoring get pods                 # prometheus, grafana, alertmanager
kubectl apply -f k8s/servicemonitor.yaml       # scrape backend /metrics every 15s
kubectl -n monitoring port-forward svc/kube-prometheus-stack-grafana 3001:80
# Browser http://localhost:3001  admin / CHANGE_ME_GRAFANA_PASSWORD
# Dashboards -> Import -> upload monitoring/grafana-dashboard.json
kubectl -n monitoring port-forward svc/kube-prometheus-stack-prometheus 9090:9090
# Prometheus UI: query  rate(http_requests_total[1m])   and   up
```
- 🚨 Alerts included (`monitoring/alerts.yml`): **BackendDown** (critical, 1m), **HighRequestRate** (>50 req/s), **PodCrashLooping**. Connect Alertmanager to email/Slack/Telegram for real notifications.
- 🔥 Load test to see graphs move + HPA scale:
```bash
kubectl run load --rm -i --restart=Never --image=busybox -- \
  sh -c 'while true; do wget -qO- http://frontend.tech-info-tainment/ >/dev/null; done'
kubectl -n tech-info-tainment get hpa -w
```

## ✅ Phase 11 — Final verification checklist
- [ ] `https://tech.cloudmessenger.in` loads, padlock 🔒, HTTP redirects to HTTPS.
- [ ] `/api/health`, `/api/jobs`, `/api/outage` return JSON.
- [ ] `kubectl get pods -n tech-info-tainment` — 2 frontend + 2 backend Running.
- [ ] Push a commit → Jenkins green → new image tag running (`kubectl describe deploy backend | grep Image`).
- [ ] Grafana dashboard shows request rate; kill a backend pod (`kubectl delete pod <name>`) → auto-recreates, alert fires/resolves.
- [ ] RDS not reachable from internet (only from app tier) 🔐.

## 🔄 Phase 12 — Rollback (production skill)
```bash
kubectl -n tech-info-tainment rollout history deployment/backend
kubectl -n tech-info-tainment rollout undo deployment/backend
kubectl -n tech-info-tainment rollout status deployment/backend
# or redeploy a known-good image tag:
kubectl -n tech-info-tainment set image deployment/backend \
  backend=$DOCKERHUB_USER/tech-info-tainment-backend:<GOOD_TAG>
```


---

## 🛠️ 13. Troubleshooting (real production errors + fixes)

| ❌ Error / Symptom | 🔍 Root cause | ✅ Fix |
|---|---|---|
| `ImagePullBackOff` | Wrong Docker Hub username/tag, or private repo | `kubectl describe pod` → fix image name; make repo public or add `imagePullSecrets` |
| `CrashLoopBackOff` | App crash: bad env/secret/port | `kubectl logs <pod> --previous`; check ConfigMap/Secret values |
| Pods `Pending` | No node capacity / taints | `kubectl describe pod` events; increase node group size/instance type |
| ALB `502 Bad Gateway` | Health check path/port wrong, pods not Ready | Ingress healthcheck-path `/health`; check readiness probes + target group health |
| Ingress no ADDRESS | LB Controller not installed / IAM missing | `kubectl -n kube-system logs deploy/aws-load-balancer-controller`; fix IRSA policy |
| Jenkins webhook not firing | Jenkins not reachable from GitHub / wrong URL | URL must end `/github-webhook/`; open port 8080; check GitHub webhook "Recent Deliveries" |
| Jenkins `docker: permission denied` | jenkins user not in docker group | `sudo usermod -aG docker jenkins && sudo systemctl restart jenkins` |
| `denied: requested access to the resource is denied` | Docker Hub login/token wrong | Use access token, re-add `dockerhub-creds`; check image name = your username |
| Terraform `Error acquiring state lock` | Previous run crashed holding lock | Wait, or `terraform force-unlock <LOCK_ID>` (careful) |
| EKS nodes `NotReady` | CNI/IP exhaustion, IAM node role missing policies | Check node role attachments in `iam.tf`; subnet IP count |
| RDS connection timeout | Security group / wrong subnet tier | SG must allow 3306 from private subnets; DB_HOST = endpoint host only (no `:3306`) |
| `kubectl` → `You must be logged in` | IAM user not in EKS access entries | Add access entry / aws-auth mapping for that IAM user |
| Grafana shows "No data" | ServiceMonitor label mismatch | Label `release: kube-prometheus-stack`; check Prometheus Targets page |
| HPA `<unknown>` CPU | metrics-server missing | EKS: install metrics-server addon; wait 1-2 min |
| Site loads but API cards empty | `/api` routing or backend down | `curl /api/health`; check ingress path order + backend logs |
| ACM cert stuck `Pending validation` | DNS CNAME not added | Add the exact CNAME in Route 53; wait 5-30 min |
| High AWS bill surprise 💸 | NAT/ALB/EKS left running | Phase 15 cleanup; Budgets alert; one NAT only (already) |

### 🧰 Golden debug commands
```bash
kubectl -n tech-info-tainment get pods,svc,ingress,hpa
kubectl -n tech-info-tainment describe pod <POD>
kubectl -n tech-info-tainment logs -f deploy/backend
kubectl -n tech-info-tainment get events --sort-by=.lastTimestamp
kubectl top pods -n tech-info-tainment
aws eks describe-cluster --name tech-info-tainment --region ap-south-1
terraform plan        # drift check: infra vs code
```

## 🎬 14. Real-time production scenarios (interview-ready)

1. 🌅 **Morning rush:** 500 learners open the portal at 8 AM → CPU rises → HPA scales backend 2→6, ALB spreads traffic, Grafana shows the spike, no downtime. *Talking point: stateless pods + HPA + ALB.*
2. 🚨 **Bad deploy at 9 AM:** new image crashes → readiness probe fails → old pods keep serving (rolling update) → Jenkins smoke test fails → one-command `rollout undo`. *Talking point: probes + immutable tags + rollback.*
3. 🗄️ **DB password leaked in Git (prevented):** secret never committed; rotation = update K8s Secret + `rollout restart`. *Talking point: secrets management, External Secrets + AWS Secrets Manager as next step.*
4. 📉 **AZ failure:** nodes/pods in 2 AZs, ALB health checks drain the bad AZ, RDS Multi-AZ failover (enable `multi_az = true`). *Talking point: HA design.*
5. 🔐 **Security audit:** DB unreachable from internet, nodes private, HTTPS everywhere, Trivy scan in pipeline, least-privilege IAM. *Talking point: defence in depth, 3-tier isolation.*
6. 💸 **Cost incident:** NAT + EKS idle overnight → Budgets alert → destroy learning env, keep Terraform to rebuild in 20 min. *Talking point: IaC = disposable infrastructure.*

## 💰 15. Cost & cleanup (do not skip!)

- 💵 Rough monthly if 24×7 (ap-south-1, approx): EKS control plane ~$73 + 2× t3.medium ~$60 + NAT ~$32 + ALB ~$18 + RDS db.t3.micro ~$15 + data/EBS ~$10 ≈ **$200/month**.
- 🎓 Learning mode: apply in morning, destroy at night → only a few dollars per session.
```bash
./scripts/cleanup.sh        # type DELETE — removes namespace, monitoring, terraform destroy
# or manually:
kubectl delete namespace tech-info-tainment
helm uninstall kube-prometheus-stack -n monitoring
cd terraform && terraform destroy
```
- 👀 After destroy, check console for leftovers: ALB, EBS volumes, Elastic IP, snapshots — delete manually if any.

## 🚀 16. Next-level enhancements (roadmap)
- 🗄️ Wire backend to live RDS queries (`mysql2` + connection pool) and Redis cache for `/api/jobs`.
- 🔐 External Secrets Operator + AWS Secrets Manager; IRSA instead of static AWS keys in Jenkins.
- 🐳 Move images to Amazon ECR (private, IAM-native) — Docker Hub stays the learning registry.
- 📦 Helm chart for the app (values per env: dev/stage/prod) + Argo CD GitOps.
- 🌍 CloudFront CDN in front of ALB; WAF rules; Route 53 health checks.
- 🧪 Add SonarQube quality gate + OWASP ZAP DAST stage in Jenkins; blue/green with Argo Rollouts.
- 📱 Daily content refresh job (CronJob) updating jobs/news rows in RDS — true "daily fresh" portal.

## 📂 17. Project structure (zip contents)
```
tech-info-tainment-aws-3tier/
├── frontend/            # Nginx static site (yellow+blackish) + Dockerfile
├── backend/             # Node.js API (zero-dependency) + tests + Dockerfile
├── database/            # schema.sql + seed.sql (MySQL)
├── terraform/           # VPC 3-tier, EKS, RDS, IAM, outputs
├── k8s/                 # namespace, deployments, services, ingress, HPA, ServiceMonitor
├── monitoring/          # Prometheus config, alerts, Grafana dashboard JSON, Helm values
├── scripts/             # setup-local, deploy, smoke-test, cleanup
├── Jenkinsfile          # full CI/CD pipeline
├── docker-compose.yml   # local full stack + Prometheus + Grafana
└── README.md            # placeholders checklist
```

## ✏️ 18. Placeholders you MUST replace
| Placeholder | Where |
|---|---|
| `YOUR_DOCKERHUB_USERNAME` | Jenkinsfile, k8s/frontend.yaml, k8s/backend.yaml |
| `YOUR_GITHUB_USERNAME` | git remote, Jenkins SCM URL |
| `CHANGE_ME_DB_PASSWORD` | terraform.tfvars, K8s Secret, .env |
| `CHANGE_ME_GRAFANA_PASSWORD` | monitoring/values-kube-prometheus.yaml, docker-compose.yml |
| `tech.example.com` | k8s/ingress.yaml (use tech.cloudmessenger.in) |
| ACM certificate ARN | k8s/ingress.yaml |
| `REPLACE_WITH_RDS_ENDPOINT` | k8s/configmap.yaml |
| Jenkins credential IDs | `dockerhub-creds`, `github-creds`, `aws-creds` (create in Jenkins UI) |

---
**☁️ Cloud Messenger · Learn • Build • Visualize • Troubleshoot • Grow**
*Build it, break it, fix it, monitor it — that is real DevOps.* 🚀
