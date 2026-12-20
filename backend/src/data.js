// Seed/demo data. In production these rows live in RDS MySQL (see database/).
module.exports = {
  jobs: [
    {id:1,title:"AWS DevOps Engineer (Fresher)",company:"Demo Cloud Co",location:"Pune / Remote",type:"Fresher",applyUrl:"#"},
    {id:2,title:"Senior DevOps Engineer",company:"Demo Systems",location:"Bengaluru / Hybrid",type:"Experienced",applyUrl:"#"},
    {id:3,title:"Cloud Support Engineer",company:"Demo Infra",location:"Remote (India)",type:"Fresher",applyUrl:"#"}
  ],
  news: [
    {id:1,source:"AWS Blog",title:"Demo: latest AWS announcement",url:"https://aws.amazon.com/blogs/aws/"},
    {id:2,source:"TechOps Examples",title:"Demo: one latest post",url:"https://techopsexamples.com/"},
    {id:3,source:"Tech5ense",title:"Demo: one latest post",url:"https://tech5ense.com/"}
  ],
  outages: [
    {id:1,title:"Pods CrashLoopBackOff after deploy",symptom:"5xx spike, readiness failing",
     rootCause:"Wrong DB password in Kubernetes Secret",
     solution:"Update Secret, kubectl rollout restart, verify /health",
     prevention:"External Secrets Operator + smoke test in pipeline"},
    {id:2,title:"ALB returns 502 Bad Gateway",symptom:"Intermittent 502 on all routes",
     rootCause:"Target group health check path wrong (/ vs /health)",
     solution:"Fix health-check path, wait for healthy targets",
     prevention:"Terraform-managed target groups + alarms"}
  ],
  personas: [{id:1,name:"Werner Vogels",role:"CTO, Amazon",
    fact:"Everything fails all the time — design for failure."},
    {id:2,name:"Kelsey Hightower",role:"Kubernetes advocate",
    fact:"Known for 'Kubernetes The Hard Way'."}],
  words: [{id:1,word:"Idempotent",meaning:"Same operation repeated = same result.",
    example:"terraform apply and kubectl apply are idempotent."},
    {id:2,word:"Blast radius",meaning:"How much breaks when one thing fails.",
    example:"Small deploys keep the blast radius small."}],
  aptitude: [{id:1,question:"6 workers finish a job in 10 days. How long for 15 workers?",
    options:["4 days","5 days","6 days","15 days"],answer:"4 days"}],
  resources: [{id:1,name:"Job Search Tracker (Excel)",note:"Track applications daily"},
    {id:2,name:"Production Outage Handbook (PDF)",note:"30 outages with solutions"}]
};
