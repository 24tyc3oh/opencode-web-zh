const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ctx = { globalThis: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, "..", "src", "local.js"), "utf8"), ctx);
const rawRules = ctx.globalThis.OPENCODE_ZH_RULES;
const rules = rawRules.map((r) => {
  if (!r || !r[0] || typeof r[1] !== "string") return null;
  const re = r[0];
  const ci = re.flags.indexOf("i") !== -1 ? re : new RegExp(re.source, re.flags + "i");
  return [ci, r[1], r[2] === 1];
}).filter(Boolean);

function ruleLiteralPrefix(source) {
  if (source.charAt(0) !== "^") return "";
  if (source.indexOf("|") !== -1) return "";
  let out = "";
  for (let i = 1; i < source.length && out.length < 2; i++) {
    const c = source.charAt(i);
    if (c === "\\" || c === "." || c === "*" || c === "+" || c === "?" ||
      c === "^" || c === "$" || c === "(" || c === ")" || c === "[" ||
      c === "]" || c === "{" || c === "}" || c === "|") break;
    out += c;
  }
  return out.toLowerCase();
}

const fallback = [];
const by1 = Object.create(null);
const by2 = Object.create(null);
for (let i = 0; i < rules.length; i++) {
  const prefix = ruleLiteralPrefix(rules[i][0].source);
  if (prefix.length >= 2) (by2[prefix] || (by2[prefix] = [])).push(i);
  else if (prefix.length === 1) (by1[prefix] || (by1[prefix] = [])).push(i);
  else fallback.push(i);
}

function merge(a, b) {
  if (!b || !b.length) return a;
  const out = [];
  let i = 0;
  let j = 0;
  while (i < a.length || j < b.length) {
    if (j >= b.length || (i < a.length && a[i] < b[j])) out.push(a[i++]);
    else out.push(b[j++]);
  }
  return out;
}

function candidatesFor(text) {
  let key = "";
  for (let i = 0; i < text.length && key.length < 2; i++) key += text.charAt(i).toLowerCase();
  if (!key) return fallback;
  let extra = by1[key.charAt(0)] || [];
  if (key.length >= 2) extra = merge(extra, by2[key] || []);
  return merge(fallback, extra);
}

const corpus = [];
const seen = new Set();
function add(text) {
  if (typeof text !== "string") return;
  const t = text.trim();
  if (!t || t.length > 240 || /[\r\n]/.test(t) || seen.has(t)) return;
  if (!/[A-Za-z]/.test(t)) return;
  seen.add(t);
  corpus.push(t);
}

try {
  const js = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "data", "js-strings.json"), "utf8"));
  for (const item of js.strings || []) {
    add(item.text);
    if (corpus.length >= 6000) break;
  }
} catch (e) {
  console.warn("js-strings not loaded:", e.message);
}

const captureDir = path.join(__dirname, "..", "data", "captures");
for (const file of fs.readdirSync(captureDir).filter((f) => f.startsWith("final8-") && f.endsWith(".json"))) {
  try {
    const data = JSON.parse(fs.readFileSync(path.join(captureDir, file), "utf8"));
    for (const node of data.nodes || []) {
      if (node && node.nodeType === 3) add(node.text);
      else if (node && typeof node.text === "string" && node.type !== "element") add(node.text);
    }
  } catch (e) {
    // ignore malformed capture
  }
}

for (const sample of [
  "Add policy | Controls",
  "Spent $1,234.56. Forecast $2,345.67 by month end.",
  "Period: Nov 1 – Nov 30",
  "October 2026",
  "Nov 18, 2026, 1 day selected.",
  "Beam enabled",
  "Your account is managed by someone. Ask your admin to remove you.",
  "Only those in Finance can use this.",
  "Workflows in main on any branch or tag.",
  "Messages in #general stop reaching the agent."
]) add(sample);

const failures = [];
let checks = 0;
let matches = 0;
for (const text of corpus) {
  const cand = new Set(candidatesFor(text));
  for (let i = 0; i < rules.length; i++) {
    const re = rules[i][0];
    re.lastIndex = 0;
    checks++;
    let hit = false;
    try {
      hit = re.test(text);
    } catch (e) {
      hit = false;
    }
    if (!hit) continue;
    matches++;
    if (!cand.has(i)) {
      failures.push({ text, source: re.source, rep: rules[i][1] });
      if (failures.length >= 20) break;
    }
  }
  if (failures.length >= 20) break;
}

console.log(JSON.stringify({
  rules: rules.length,
  fallback: fallback.length,
  by2Buckets: Object.keys(by2).length,
  corpus: corpus.length,
  checks,
  matches,
  failures
}, null, 2));

if (failures.length) process.exitCode = 1;
