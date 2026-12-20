USE techinfotainment;
INSERT INTO jobs(title,company,location,type,apply_url) VALUES
 ('AWS DevOps Engineer (Fresher)','Demo Cloud Co','Pune / Remote','Fresher','#'),
 ('Senior DevOps Engineer','Demo Systems','Bengaluru / Hybrid','Experienced','#');
INSERT INTO outages(title,symptom,root_cause,solution,prevention) VALUES
 ('Pods CrashLoopBackOff after deploy','5xx spike','Wrong DB password in Secret',
  'Update Secret, rollout restart, verify /health','External Secrets + smoke test');
INSERT INTO personas(name,role,fact) VALUES
 ('Werner Vogels','CTO, Amazon','Everything fails all the time.');
INSERT INTO words(word,meaning,example) VALUES
 ('Idempotent','Same operation repeated = same result','terraform apply is idempotent.');
INSERT INTO resources(name,note) VALUES ('Job Search Tracker (Excel)','Track applications daily');
