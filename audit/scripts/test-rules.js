const fs = require("fs");
const path = require("path");
const vm = require("vm");
const ctx = { globalThis: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, "..", "src", "local.js"), "utf8"), ctx);
const DICT = ctx.globalThis.OPENCODE_ZH_DICT;
const RULES = ctx.globalThis.OPENCODE_ZH_RULES;

const DICT_NORM = Object.create(null);
const DICT_CI = Object.create(null);
const norm = (s) => s.replace(/[\s\u00a0]+/g, " ").trim();
for (const [k, v] of Object.entries(DICT)) {
  const nk = norm(k);
  if (nk && !(nk in DICT_NORM)) DICT_NORM[nk] = v;
  const ck = nk.toLowerCase();
  if (ck && !(ck in DICT_CI)) DICT_CI[ck] = v;
}

const TRAILING_SEP = /^(.*?)((?:\s*[-·•|●/—–－‐‑−]\s*)+)$/;
const LEADING_SEP = /^([ \u00a0]*[-·•|●/—–－‐‑−][ \u00a0]+)([\s\S]+)$/;

function dictOnly(seg) {
  if (Object.prototype.hasOwnProperty.call(DICT, seg)) return DICT[seg];
  const alt = seg.charAt(0).toLowerCase() + seg.slice(1);
  if (alt !== seg && Object.prototype.hasOwnProperty.call(DICT, alt)) return DICT[alt];
  const cap = seg.charAt(0).toUpperCase() + seg.slice(1);
  if (cap !== seg && Object.prototype.hasOwnProperty.call(DICT, cap)) return DICT[cap];
  const low = seg.toLowerCase();
  if (low !== seg && Object.prototype.hasOwnProperty.call(DICT, low)) return DICT[low];
  const n = norm(seg);
  if (n && n !== seg) {
    if (Object.prototype.hasOwnProperty.call(DICT, n)) return DICT[n];
    if (n in DICT_NORM) return DICT_NORM[n];
  }
  const ci = norm(seg).toLowerCase();
  if (ci && ci in DICT_CI) return DICT_CI[ci];
  return null;
}

function hasResidualLowerEnglish(text) {
  const s = text
    .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, " ")
    .replace(/https?:\/\/[^\s]+/g, " ")
    .replace(/\bwww\.[^\s]+/g, " ")
    .replace(/\S+\.(?:json|js|ts|tsx|css|md|png|svg|yml|yaml|toml|lock)\b/gi, " ")
    .replace(/\b[a-z0-9]+(?:[-_.:\/][a-z0-9]+)+\b/gi, " ")
    .replace(/\b[A-Za-z0-9_-]{16,}\b/g, " ");
  return /\b[a-z][a-z0-9_]{1,}\b/.test(s);
}

function applyRule(text, re, rep) {
  let out = "";
  let pos = 0;
  let m;
  re.lastIndex = 0;
  while ((m = re.exec(text)) !== null) {
    if (m.index > pos) out += text.slice(pos, m.index);
    out += rep.replace(/\$<([A-Za-z0-9_]+)>|\$(\d+)/g, (ph, name, d) => {
      const g = name ? (m.groups && m.groups[name]) : (d === "0" ? m[0] : m[+d]);
      if (g === undefined || g === null) return "";
      const tg = core(g, 6);
      return tg === null ? g : tg;
    });
    pos = m.index + m[0].length;
    if (!re.global) break;
    if (m[0].length === 0) re.lastIndex++;
  }
  out += text.slice(pos);
  return out;
}

function core(text, depth) {
  if (!text || !/[A-Za-z]/.test(text)) return null;
  if (/^[A-Za-z]$/.test(text)) return null;

  const exact = dictOnly(text);
  if (exact !== null) return exact;

  const lead = LEADING_SEP.exec(text);
  if (lead && lead[2]) {
    const lb = core(lead[2], depth);
    if (lb !== null && lb !== lead[2]) return lead[1] + lb;
  }
  const sep = TRAILING_SEP.exec(text);
  if (sep && sep[1]) {
    const base = core(sep[1], depth);
    if (base !== null && base !== sep[1]) return base + sep[2];
  }

  if (depth <= 0) return null;
  for (const [re, rep, tpl] of RULES) {
    re.lastIndex = 0;
    if (!re.test(text)) continue;
    const out = applyRule(text, re, rep);
    if (tpl && hasResidualLowerEnglish(out)) continue;
    return out;
  }
  return null;
}

// 回归样例：每条给定期望值，命中结果必须与期望一致，否则退出码 1。
// 这些样例覆盖历次修复过的规则缺陷（官方模板倒装、重复规则抢占、术语漂移）。
const CASES = [
  ["Spent $0.00. Forecast $0.00 by month end.", "已花费 $0.00。预计月底达到 $0.00。"],
  ["Who’s spending the most", "谁的花费最多"],
  ["Loading leaderboard", "正在加载排行榜"],
  ["No SSO connection configured yet", "尚未配置 SSO 连接"],
  ["0 users", "0 位用户"],
  // “Updated/Created + 对象”是动作句，不能倒装成“更新于/…创建”。
  ["Updated OpenCode", "更新了 OpenCode"],
  ["Created kiznd@outlook.com", "创建了 kiznd@outlook.com"],
  // 日期形态仍走“更新于/创建于”，保持原有语义。
  ["Created Nov 18", "创建于 11 月 18 日"],
  ["Updated Nov 20", "更新于 11 月 20 日"],
];

const extra = process.argv.slice(2);
const items = extra.length ? extra.map((t) => [t, null]) : CASES;
let failed = 0;
for (const [input, expected] of items) {
  const out = core(input, 8);
  const shown = out === null ? "(no rule)" : JSON.stringify(out);
  if (expected === null) {
    console.log(JSON.stringify(input), "=>", shown);
    continue;
  }
  const ok = out === expected;
  if (!ok) failed++;
  console.log((ok ? "ok   " : "FAIL ") + JSON.stringify(input), "=>", shown);
}
if (failed) {
  console.error("[test-rules] " + failed + " case(s) failed");
  process.exit(1);
}
console.log("[test-rules] ok: cases=" + items.length);
