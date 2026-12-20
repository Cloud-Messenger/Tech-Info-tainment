const http = require("http");
const data = require("./data");
const PORT = process.env.PORT || 3000;
const started = Date.now();
let requests = 0; const byRoute = {};
const daily = arr => arr[Math.floor(Date.now() / 86400000) % arr.length];
function send(res, code, body, type = "application/json") {
  res.writeHead(code, {"Content-Type": type, "Access-Control-Allow-Origin": "*"});
  res.end(type === "application/json" ? JSON.stringify(body) : body);
}
const routes = {
  "/health": () => ({status:"ok",service:"tech-info-tainment-api",
    uptimeSec:Math.floor((Date.now()-started)/1000),
    db: process.env.DB_HOST ? "configured (demo data served)" : "demo-mode"}),
  "/ready": () => ({ready:true}),
  "/api/jobs": () => data.jobs,
  "/api/news": () => data.news,
  "/api/outage": () => daily(data.outages),
  "/api/persona": () => daily(data.personas),
  "/api/word": () => daily(data.words),
  "/api/aptitude": () => daily(data.aptitude),
  "/api/resources": () => data.resources
};
const server = http.createServer((req, res) => {
  const path = req.url.split("?")[0];
  requests++; byRoute[path] = (byRoute[path] || 0) + 1;
  if (path === "/metrics") {
    let out = "# HELP http_requests_total Total HTTP requests\n# TYPE http_requests_total counter\n";
    out += `http_requests_total ${requests}\n`;
    out += "# HELP process_uptime_seconds Uptime\n# TYPE process_uptime_seconds gauge\n";
    out += `process_uptime_seconds ${Math.floor((Date.now()-started)/1000)}\n`;
    for (const [r,c] of Object.entries(byRoute))
      out += `http_requests_by_route{route="${r}"} ${c}\n`;
    return send(res, 200, out, "text/plain; version=0.0.4");
  }
  if (routes[path]) return send(res, 200, routes[path]());
  return send(res, 404, {error:"not found",path});
});
if (require.main === module) server.listen(PORT, () =>
  console.log(`tech-info-tainment-api listening on ${PORT}`));
module.exports = server;
