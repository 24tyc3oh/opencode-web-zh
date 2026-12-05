/*
 * OpenCode Console 中文界面（独立版）性能探针（页面内运行）
 *
 * 用法：
 *   window.__OC_PERF_OPTS = {
 *     name: "perf-models",
 *     bundle: "http://127.0.0.1:8788/test/bundle.user.js",
 *     settleMs: 1800,
 *     save: true,
 *     routes: [
 *       { name: "models", path: "/models", expect: "模型" },
 *       { name: "activity", path: "/activity", expect: "动态" }
 *     ]
 *   };
 *   const probe = await (await fetch("http://127.0.0.1:8788/tools/perf-probe.js")).text();
 *   return await eval(probe);
 *
 * 输出：
 *   - injection：fetch/eval/首次 fullPass 耗时
 *   - performance：引擎探针数据（fullPass/flush/mutationBatches/counters）
 *   - routes：SPA 路由切换的首个中文出现时间、长任务、flush 详情
 *   - dom：元素/文本/属性规模
 *
 * 注意：本文件只用于本地审计，不进入 dist。
 */
(async () => {
  const opts = Object.assign({
    name: "perf-" + Date.now(),
    bundle: "http://127.0.0.1:8788/test/bundle.user.js",
    settleMs: 1800,
    save: true,
    routes: []
  }, window.__OC_PERF_OPTS || {});

  const now = () => performance.now();
  const round = (n) => Math.round(n * 10) / 10;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const waitFor = async (predicate, timeoutMs = 15000) => {
    const started = now();
    while (now() - started < timeoutMs) {
      try {
        if (predicate()) return round(now() - started);
      } catch (e) {
        // page may be between renders
      }
      await sleep(50);
    }
    return null;
  };

  const longTasks = [];
  let observer = null;
  try {
    observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        longTasks.push({ start: round(entry.startTime), duration: round(entry.duration) });
      }
    });
    observer.observe({ entryTypes: ["longtask"] });
  } catch (e) {
    // longtask unavailable
  }

  const domStats = () => {
    let texts = 0;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) texts++;
    return {
      elements: document.querySelectorAll("*").length,
      texts,
      attrs: document.querySelectorAll("[title],[placeholder],[aria-label],[alt],[aria-description],[label],[abbr]").length
    };
  };

  const perfSnapshot = () => {
    const d = window.__OC_ZH_PERF_DATA__;
    if (!d) return null;
    const copy = {
      startedAt: round(d.startedAt),
      counters: Object.assign({}, d.counters),
      fullPass: d.fullPass.map((x) => Object.assign({}, x)),
      flush: d.flush.map((x) => Object.assign({}, x)),
      mutationBatches: d.mutationBatches.slice(-40).map((x) => Object.assign({}, x))
    };
    return copy;
  };

  const clearPerfWindows = () => {
    const d = window.__OC_ZH_PERF_DATA__;
    if (!d) return;
    d.fullPass.length = 0;
    d.flush.length = 0;
    d.mutationBatches.length = 0;
    longTasks.length = 0;
  };

  const result = {
    name: opts.name,
    url: location.href,
    startedAt: round(now()),
    injection: null,
    performance: null,
    routes: [],
    dom: null,
    errors: []
  };

  try {
    localStorage.setItem("oc-zh-web-enabled", "true");

    const already = !!document.getElementById("oc-zh-web-toggle") && !!window.__OC_ZH_PERF_DATA__;
    if (!already) {
      window.__OC_ZH_PERF__ = true;
      let code = "";
      const fetchStart = now();
      const res = await fetch(opts.bundle + "?t=" + Date.now(), { cache: "no-store" });
      code = await res.text();
      const fetchDone = now();

      let evalError = null;
      const evalStart = now();
      window.__OC_ZH_PERF_T0__ = evalStart;
      try {
        (0, eval)(code);
      } catch (e) {
        evalError = String((e && e.stack) || e);
      }
      const evalDone = now();
      const perfData = window.__OC_ZH_PERF_DATA__;
      result.injection = {
        skipped: false,
        fetchMs: round(fetchDone - fetchStart),
        evalMs: round(evalDone - evalStart),
        parseMs: perfData && typeof perfData.parseMs === "number" ? round(perfData.parseMs) : null,
        bytes: code.length,
        error: evalError
      };
    } else {
      result.injection = { skipped: true };
    }

    await sleep(opts.settleMs);

    // 等待页面进入稳定中文状态；首次注入时应已同步完成。
    result.translationReadyMs = await waitFor(
      () => document.documentElement.lang === "zh-CN" && window.__OC_ZH_PERF_DATA__,
      10000
    );

    result.performance = perfSnapshot();
    result.dom = domStats();

    const baseMatch = location.pathname.match(/^\/console\/[^/]+/);
    const base = baseMatch ? baseMatch[0] : "";
    for (const route of (opts.routes || [])) {
      clearPerfWindows();
      const routeStart = now();
      const url = route.path.startsWith("http") ? route.path : base + route.path;
      let navError = null;
      try {
        history.pushState({}, "", url);
        dispatchEvent(new PopStateEvent("popstate"));
      } catch (e) {
        navError = String(e);
      }
      const expect = route.expect ? new RegExp(route.expect) : null;
      let targetPath = "";
      try {
        targetPath = new URL(url, location.origin).pathname;
      } catch (e) {
        targetPath = "";
      }
      const firstHit = expect
        ? await waitFor(
          () => (!targetPath || location.pathname === targetPath) && expect.test(document.body.innerText),
          route.timeoutMs || 15000
        )
        : null;
      await sleep(route.settleMs === undefined ? 1200 : route.settleMs);
      const perf = perfSnapshot();
      result.routes.push({
        name: route.name || route.path,
        path: url,
        firstHitMs: firstHit,
        totalMs: round(now() - routeStart),
        error: navError,
        longTasks: longTasks.slice(),
        fullPass: perf ? perf.fullPass : [],
        flush: perf ? perf.flush : [],
        mutationBatches: perf ? perf.mutationBatches : [],
        title: document.title,
        lang: document.documentElement.lang
      });
    }

    result.longTasks = longTasks.slice();
  } catch (e) {
    result.errors.push(String((e && e.stack) || e));
  } finally {
    if (observer) observer.disconnect();
  }

  if (opts.save) {
    try {
      await fetch("http://127.0.0.1:8788/capture?name=" + encodeURIComponent(opts.name), {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(result)
      });
    } catch (e) {
      result.errors.push("save: " + String(e));
    }
  }

  return result;
})();
