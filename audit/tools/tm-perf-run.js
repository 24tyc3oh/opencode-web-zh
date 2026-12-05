/*
 * 真实 Tampermonkey 冷加载测量。
 *
 * 通过常驻 CDP 守护进程（默认 127.0.0.1:8791）连接已登录的 Console 标签页，
 * 注入页面侧观测器，然后连续冷重载，记录：
 *   - 导航/Navigation Timing
 *   - 首个中文导航、主内容、标题、语言标记、悬浮按钮
 *   - 长任务、paint、LCP
 *
 * 用法：
 *   node audit/tools/tm-perf-run.js <targetId> [runs]
 *
 * 该文件只用于本地审计，不进入 dist。
 */
"use strict";

const fs = require("fs");
const path = require("path");

const DAEMON = process.env.OC_CDP_DAEMON_URL || "http://127.0.0.1:8791";
const targetId = process.argv[2];
const runs = Math.max(1, Number(process.argv[3] || 3));
const observerPath = path.join(__dirname, "tm-perf-observer.js");
const outDir = path.join(__dirname, "..", "data", "captures");

if (!targetId) {
  console.error("usage: node audit/tools/tm-perf-run.js <targetId> [runs]");
  process.exit(1);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function cdp(method, params, tid) {
  const res = await fetch(DAEMON + "/cdp", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ targetId: tid || targetId, method, params: params || {} }),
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

function summarize(m) {
  if (!m) return null;
  return {
    phase: m.phase,
    nav: m.nav,
    firstMutationAt: m.firstMutationAt,
    firstZhMutationAt: m.firstZhMutationAt,
    firstZhText: m.firstZhText,
    firstZhTag: m.firstZhTag,
    mutationCount: m.mutationCount,
    toggleAt: m.toggleAt,
    langAt: m.langAt,
    titleAt: m.titleAt,
    navContentAt: m.navContentAt,
    navZhAt: m.navZhAt,
    mainContentAt: m.mainContentAt,
    mainZhAt: m.mainZhAt,
    bodyContentAt: m.bodyContentAt,
    bodyZhAt: m.bodyZhAt,
    title: m.title,
    navText: m.navText,
    mainText: m.mainText,
    longTasks: m.longTasks || [],
    paints: m.paints || [],
    lcp: m.lcp || [],
  };
}

(async () => {
  const observer = fs.readFileSync(observerPath, "utf8");
  await cdp("Page.enable", {});
  const added = await cdp("Page.addScriptToEvaluateOnNewDocument", { source: observer });
  const identifier = added && added.identifier;
  console.log("observer installed:", identifier);

  const results = [];
  for (let i = 1; i <= runs; i++) {
    console.log("run " + i + "/" + runs + ": reload...");
    await cdp("Page.reload", { ignoreCache: true });

    let measure = null;
    const deadline = Date.now() + 60000;
    while (Date.now() < deadline) {
      await sleep(250);
      try {
        measure = await evalPage("window.__OC_ZH_MEASURE__ || null");
      } catch (e) {
        measure = null;
      }
      if (measure && (measure.phase === "done" || measure.phase === "timeout")) break;
    }

    const s = summarize(measure);
    results.push({ run: i, at: new Date().toISOString(), summary: s });
    if (s) {
      const long = s.longTasks || [];
      const maxLong = long.reduce((a, b) => Math.max(a, b.dur || 0), 0);
      console.log(JSON.stringify({
        run: i,
        resp: s.nav && s.nav.resp,
        dcl: s.nav && s.nav.dcl,
        load: s.nav && s.nav.load,
        firstZhMutationAt: s.firstZhMutationAt,
        navContentAt: s.navContentAt,
        navZhAt: s.navZhAt,
        mainContentAt: s.mainContentAt,
        mainZhAt: s.mainZhAt,
        titleAt: s.titleAt,
        langAt: s.langAt,
        toggleAt: s.toggleAt,
        longTasks: long.length,
        maxLong,
        lcp: s.lcp && s.lcp.length ? s.lcp[s.lcp.length - 1].t : null,
      }));
    } else {
      console.log("run " + i + ": no measurement");
    }
    await sleep(1200);
  }

  fs.mkdirSync(outDir, { recursive: true });
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  const file = path.join(outDir, "tm-perf-real-" + stamp + ".json");
  fs.writeFileSync(file, JSON.stringify({ targetId, runs, results }, null, 2), "utf8");
  console.log("saved:", file);

  if (identifier) {
    try {
      await cdp("Page.removeScriptToEvaluateOnNewDocument", { identifier });
      console.log("observer removed:", identifier);
    } catch (e) {
      console.error("remove observer failed:", e.message);
    }
  }
})().catch((e) => {
  console.error(e.stack || e);
  process.exit(1);
});
