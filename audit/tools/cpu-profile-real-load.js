/*
 * 真实 Tampermonkey 加载的 CPU 采样。
 *
 * 连接已登录 Console 标签页，Profiler.start 后冷重载，等待中文标题/悬浮按钮
 * 出现，再停止并分析 profile：
 *   - 首个用户脚本样本时间（近似脚本开始执行）
 *   - 用户脚本自身耗时、函数热点
 *   - 全页热点 URL
 *
 * 用法：
 *   node audit/tools/cpu-profile-real-load.js <targetId> [waitMs]
 *
 * 该文件只用于本地审计，不进入 dist。
 */
"use strict";

const fs = require("fs");
const path = require("path");

const DAEMON = process.env.OC_CDP_DAEMON_URL || "http://127.0.0.1:8791";
const targetId = process.argv[2];
const extraWait = Math.max(0, Number(process.argv[3] || 1200));
const outDir = path.join(__dirname, "..", "data", "captures");

if (!targetId) {
  console.error("usage: node audit/tools/cpu-profile-real-load.js <targetId> [waitMs]");
  process.exit(1);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function cdp(method, params) {
  const res = await fetch(DAEMON + "/cdp", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ targetId, method, params: params || {} }),
  });
  const j = await res.json();
  if (!j.ok) throw new Error(method + ": " + (j.error || "unknown error"));
  return j.result;
}

async function evalPage(expression) {
  const res = await fetch(DAEMON + "/eval", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ targetId, expression }),
  });
  const j = await res.json();
  if (!j.ok) throw new Error("eval: " + (j.error || "unknown error"));
  return j.result;
}

function isUserScriptUrl(url) {
  if (!url) return false;
  return /userscript/i.test(url) ||
    /tampermonkey/i.test(url) ||
    /opencode-console-zh/i.test(url) ||
    /OpenCode%20Console/i.test(url) ||
    /oc-zh-web/i.test(url);
}

function analyze(profile) {
  const nodes = new Map();
  for (const n of profile.nodes) nodes.set(n.id, n);
  const samples = profile.samples || [];
  const deltas = profile.timeDeltas || [];

  let t = 0;
  const rows = [];
  for (let i = 0; i < samples.length; i++) {
    t += deltas[i] || 0;
    const node = nodes.get(samples[i]);
    if (!node) continue;
    const cf = node.callFrame || {};
    rows.push({
      t,
      url: cf.url || "",
      fn: cf.functionName || "(anonymous)",
      line: cf.lineNumber,
    });
  }

  const byUrl = new Map();
  const byFn = new Map();
  for (let i = 0; i < rows.length; i++) {
    const next = i + 1 < rows.length ? rows[i + 1].t : t;
    const dur = Math.max(0, next - rows[i].t);
    const r = rows[i];
    const u = r.url || "(native)";
    byUrl.set(u, (byUrl.get(u) || 0) + dur);
    const k = (r.url || "(native)") + " :: " + r.fn;
    byFn.set(k, (byFn.get(k) || 0) + dur);
  }

  const userRows = rows.filter((r) => isUserScriptUrl(r.url));
  const firstUser = userRows.length ? userRows[0] : null;
  const lastUser = userRows.length ? userRows[userRows.length - 1] : null;

  const userByFn = new Map();
  for (let i = 0; i < userRows.length; i++) {
    const next = i + 1 < userRows.length ? userRows[i + 1].t : lastUser.t;
    const dur = Math.max(0, next - userRows[i].t);
    const k = userRows[i].fn;
    userByFn.set(k, (userByFn.get(k) || 0) + dur);
  }

  const top = (map, n) => [...map.entries()].sort((a, b) => b[1] - a[1]).slice(0, n).map(([k, v]) => ({ k, ms: +(v / 1000).toFixed(2) }));

  return {
    startTime: profile.startTime,
    endTime: profile.endTime,
    sampleCount: samples.length,
    totalMs: +((t - (deltas[0] || 0)) / 1000).toFixed(2),
    userScript: {
      sampleCount: userRows.length,
      firstAtMs: firstUser ? +(firstUser.t / 1000).toFixed(2) : null,
      lastAtMs: lastUser ? +(lastUser.t / 1000).toFixed(2) : null,
      spanMs: firstUser ? +((lastUser.t - firstUser.t) / 1000).toFixed(2) : null,
      topFunctions: top(userByFn, 25),
      firstSamples: userRows.slice(0, 10).map((r) => ({ at: +(r.t / 1000).toFixed(2), fn: r.fn, line: r.line })),
    },
    topUrls: top(byUrl, 15),
    topFunctions: top(byFn, 25),
    urls: [...new Set(rows.map((r) => r.url).filter(Boolean))].slice(0, 80),
  };
}

(async () => {
  await cdp("Page.enable", {});
  await cdp("Profiler.enable", {});
  await cdp("Profiler.setSamplingInterval", { interval: 100 });
  await cdp("Profiler.start", {});
  console.log("profiling, reloading...");
  await cdp("Page.reload", { ignoreCache: true });

  let ready = false;
  const deadline = Date.now() + 30000;
  while (Date.now() < deadline) {
    await sleep(200);
    try {
      const value = await evalPage(`!!document.getElementById('oc-zh-web-toggle') && /[\\u4e00-\\u9fff]/.test(document.title)`);
      if (value === true) { ready = true; break; }
    } catch (e) {
      // 导航过程中 execution context 会短暂失效。
    }
  }
  console.log("toggle/title ready:", ready);
  if (ready) await sleep(extraWait);

  const stopped = await cdp("Profiler.stop", {});
  const profile = stopped.profile;
  fs.mkdirSync(outDir, { recursive: true });
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  const file = path.join(outDir, "cpu-profile-real-" + stamp + ".json");
  fs.writeFileSync(file, JSON.stringify(profile), "utf8");
  const summary = analyze(profile);
  const summaryFile = path.join(outDir, "cpu-profile-real-" + stamp + "-summary.json");
  fs.writeFileSync(summaryFile, JSON.stringify(summary, null, 2), "utf8");
  console.log(JSON.stringify(summary, null, 2));
  console.log("saved:", file);
  console.log("summary:", summaryFile);
})().catch((e) => {
  console.error(e.stack || e);
  process.exit(1);
});
