const fs = require("fs");
const path = require("path");

const dir = path.join(__dirname, "..", "data", "captures");
const prefix = process.argv[2] || "perf-";
const files = fs.readdirSync(dir)
  .filter((f) => f.startsWith(prefix) && f.endsWith(".json"))
  .map((f) => ({ file: f, mtime: fs.statSync(path.join(dir, f)).mtimeMs }))
  .sort((a, b) => a.mtime - b.mtime);

const sum = (list, key = "ms") => (list || []).reduce((n, item) => n + (Number(item[key]) || 0), 0);
const max = (list, key = "ms") => (list || []).reduce((n, item) => Math.max(n, Number(item[key]) || 0), 0);
const r1 = (n) => Math.round(n * 10) / 10;

const rows = [];
for (const { file } of files) {
  let data;
  try {
    data = JSON.parse(fs.readFileSync(path.join(dir, file), "utf8"));
  } catch (e) {
    continue;
  }
  const perf = data.performance || {};
  const fullPass = perf.fullPass || [];
  const flush = perf.flush || [];
  const routes = (data.routes || []).map((r) => ({
    name: r.name,
    hit: r.firstHitMs,
    total: r.totalMs,
    flush: r.flush ? max(r.flush, "ms") : null
  }));
  rows.push({
    file,
    name: data.name || file.replace(/\.json$/, ""),
    evalMs: data.injection ? data.injection.evalMs : null,
    parseMs: data.injection ? data.injection.parseMs : null,
    fullPassMs: r1(sum(fullPass)),
    fullPassMaxMs: r1(max(fullPass)),
    flushMs: r1(sum(flush)),
    flushMaxMs: r1(max(flush)),
    elements: data.dom ? data.dom.elements : null,
    texts: data.dom ? data.dom.texts : null,
    routes,
    longTasks: (data.longTasks || []).length
  });
}

console.log(JSON.stringify({ prefix, files: rows.length, rows }, null, 2));
