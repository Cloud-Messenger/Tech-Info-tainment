// Demo fallback data so the page works before the API/DB are connected.
const DEMO={
 jobs:[{title:"AWS DevOps Engineer (Fresher)",company:"Demo Cloud Co",location:"Pune / Remote",type:"Fresher"},
       {title:"Senior DevOps Engineer",company:"Demo Systems",location:"Bengaluru / Hybrid",type:"Experienced"}],
 news:[{source:"AWS Blog",title:"Demo: latest AWS announcement appears here"},
       {source:"TechOps Examples",title:"Demo: one latest post per source"}],
 outage:{title:"Demo outage: pods CrashLoopBackOff after deploy",symptom:"5xx errors spike",
   rootCause:"Bad DB password in Secret",solution:"Fix Secret, rollout restart, verify /health",
   prevention:"External Secrets + pre-deploy smoke test"},
 persona:{name:"Werner Vogels",role:"CTO, Amazon",fact:"'Everything fails all the time' — design for failure."},
 word:{word:"Idempotent",meaning:"Running the same operation many times gives the same result.",
   example:"Terraform apply / kubectl apply are idempotent."},
 aptitude:{question:"If a job takes 6 workers 10 days, how long for 15 workers?",
   options:["4 days","5 days","6 days","15 days"],answer:"4 days"},
 resources:[{name:"Job Search Tracker (Excel)",note:"Demo resource card"},
            {name:"Production Outage Handbook (PDF)",note:"Demo resource card"}]};
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
async function get(path,fallback){try{const r=await fetch(path);if(!r.ok)throw 0;return await r.json()}
 catch(e){return fallback}}
async function load(){
 const health=await get("/api/health",null);
 $("api-status").textContent=health?("✅ API live · "+health.service+" · uptime "+health.uptimeSec+"s")
   :"⚠️ API not reachable — showing demo data";
 const jobs=await get("/api/jobs",DEMO.jobs);
 $("jobs-list").innerHTML=jobs.map(j=>`<article class="card"><span class="badge">${esc(j.type)}</span>
   <h3>${esc(j.title)}</h3><p>${esc(j.company)} · ${esc(j.location)}</p></article>`).join("");
 const o=await get("/api/outage",DEMO.outage);
 $("outage-card").innerHTML=`<h3>${esc(o.title)}</h3><p>🔴 Symptom: ${esc(o.symptom)}</p>
   <p>🌱 Root cause: ${esc(o.rootCause)}</p><p>✅ Solution: ${esc(o.solution)}</p>
   <p>🛡️ Prevention: ${esc(o.prevention)}</p>`;
 const news=await get("/api/news",DEMO.news);
 $("news-list").innerHTML=news.map(n=>`<article class="card"><span class="badge">${esc(n.source)}</span>
   <h3>${esc(n.title)}</h3></article>`).join("");
 const p=await get("/api/persona",DEMO.persona);
 $("persona-card").innerHTML=`<h3>⭐ ${esc(p.name)}</h3><p>${esc(p.role)}</p><p>${esc(p.fact)}</p>`;
 const wd=await get("/api/word",DEMO.word);
 $("word-card").innerHTML=`<h3>📖 ${esc(wd.word)}</h3><p>${esc(wd.meaning)}</p><p>💡 ${esc(wd.example)}</p>`;
 const a=await get("/api/aptitude",DEMO.aptitude);
 $("aptitude-card").innerHTML=`<h3>🧠 ${esc(a.question)}</h3><p>${a.options.map(esc).join(" · ")}</p>
   <details><summary>Show answer</summary><p>✅ ${esc(a.answer)}</p></details>`;
 const res=await get("/api/resources",DEMO.resources);
 $("resources-list").innerHTML=res.map(r=>`<article class="card"><h3>📥 ${esc(r.name)}</h3><p>${esc(r.note)}</p></article>`).join("");
}
load();
