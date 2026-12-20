pipeline {
  agent any
  environment {
    DOCKERHUB_USER = 'YOUR_DOCKERHUB_USERNAME'          // <-- replace
    FRONTEND_IMAGE = "${DOCKERHUB_USER}/tech-info-tainment-frontend"
    BACKEND_IMAGE  = "${DOCKERHUB_USER}/tech-info-tainment-backend"
    IMAGE_TAG      = "${env.BUILD_NUMBER}-${env.GIT_COMMIT?.take(7)}"
    AWS_REGION     = 'ap-south-1'
    EKS_CLUSTER    = 'tech-info-tainment'
    NAMESPACE      = 'tech-info-tainment'
  }
  options { timestamps(); disableConcurrentBuilds() }
  stages {
    stage('Checkout') { steps { checkout scm } }
    stage('Backend Tests') {
      steps { sh 'cd backend && node --test test/api.test.js' } }
    stage('Docker Build') {
      steps { sh '''
        docker build -t $FRONTEND_IMAGE:$IMAGE_TAG -t $FRONTEND_IMAGE:latest ./frontend
        docker build -t $BACKEND_IMAGE:$IMAGE_TAG  -t $BACKEND_IMAGE:latest  ./backend
      ''' } }
    stage('Image Scan (Trivy)') {
      steps { sh '''
        trivy image --severity HIGH,CRITICAL --exit-code 0 $BACKEND_IMAGE:$IMAGE_TAG || true
        trivy image --severity HIGH,CRITICAL --exit-code 0 $FRONTEND_IMAGE:$IMAGE_TAG || true
      ''' } }
    stage('Push to Docker Hub') {
      steps {
        withCredentials([usernamePassword(credentialsId: 'dockerhub-creds',
            usernameVariable: 'DH_USER', passwordVariable: 'DH_PASS')]) {
          sh '''
            echo "$DH_PASS" | docker login -u "$DH_USER" --password-stdin
            docker push $FRONTEND_IMAGE:$IMAGE_TAG && docker push $FRONTEND_IMAGE:latest
            docker push $BACKEND_IMAGE:$IMAGE_TAG  && docker push $BACKEND_IMAGE:latest
          ''' } } }
    stage('Deploy to EKS') {
      steps {
        withCredentials([[$class: 'AmazonWebServicesCredentialsBinding',
            credentialsId: 'aws-creds']]) {
          sh '''
            aws eks update-kubeconfig --name $EKS_CLUSTER --region $AWS_REGION
            kubectl apply -f k8s/namespace.yaml
            kubectl apply -f k8s/configmap.yaml
            sed "s|YOUR_DOCKERHUB_USERNAME|$DOCKERHUB_USER|g; s|:latest|:$IMAGE_TAG|g" \
              k8s/backend.yaml | kubectl apply -f -
            sed "s|YOUR_DOCKERHUB_USERNAME|$DOCKERHUB_USER|g; s|:latest|:$IMAGE_TAG|g" \
              k8s/frontend.yaml | kubectl apply -f -
            kubectl apply -f k8s/ingress.yaml
            kubectl apply -f k8s/hpa.yaml
            kubectl -n $NAMESPACE rollout status deployment/backend --timeout=180s
            kubectl -n $NAMESPACE rollout status deployment/frontend --timeout=180s
          ''' } } }
    stage('Smoke Test') {
      steps { sh './scripts/smoke-test.sh' } }
  }
  post {
    success { echo "✅ Deployed ${IMAGE_TAG} — Tech-Info-tainment is live" }
    failure { echo "❌ Pipeline failed — check stage logs; rollback: kubectl -n $NAMESPACE rollout undo deployment/backend" }
    always  { sh 'docker logout || true' }
  }
}
