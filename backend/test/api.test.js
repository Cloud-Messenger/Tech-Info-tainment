const {test, before, after} = require("node:test");
const assert = require("node:assert");
const server = require("../src/server");
let base;
before(async () => { await new Promise(r => server.listen(0, r));
  base = `http://127.0.0.1:${server.address().port}`; });
after(() => server.close());
test("GET /health ok", async () => {
  const r = await fetch(base + "/health"); assert.equal(r.status, 200);
  assert.equal((await r.json()).status, "ok"); });
test("GET /api/jobs returns array", async () => {
  const j = await (await fetch(base + "/api/jobs")).json();
  assert.ok(Array.isArray(j) && j.length >= 1 && j[0].title); });
test("GET /api/outage has solution", async () => {
  const o = await (await fetch(base + "/api/outage")).json();
  assert.ok(o.solution && o.rootCause); });
test("GET /metrics is Prometheus text", async () => {
  const t = await (await fetch(base + "/metrics")).text();
  assert.match(t, /http_requests_total/); });
test("unknown route 404", async () => {
  assert.equal((await fetch(base + "/nope")).status, 404); });
