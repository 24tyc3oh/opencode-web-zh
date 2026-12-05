/*
 * 页面侧真实加载观测器 v2（CDP Page.addScriptToEvaluateOnNewDocument）。
 *
 * 记录：
 *   - 首个由脚本产生的中文文本变更（近似 fullPass 开始）
 *   - lang 变为 zh-CN / 标题变中文 / 悬浮按钮出现（近似 fullPass 结束）
 *   - 顶部导航和主内容首次出现、首次变中文
 *   - 导航、DCL、load、paint、FCP、LCP、长任务
 *
 * 结果保存在 window.__OC_ZH_MEASURE__。
 */
(() => {
  const M = (window.__OC_ZH_MEASURE__ = {
    start: Math.round(performance.now()),
    phase: "running",
    events: [],
    nav: null,
    paints: [],
    lcp: [],
    longTasks: [],
    firstMutationAt: null,
    firstZhMutationAt: null,
    firstZhText: "",
    firstZhTag: "",
    mutationBatches: 0,
    mutationCount: 0,
    toggleAt: null,
    langAt: null,
    titleAt: null,
    navContentAt: null,
    navZhAt: null,
    mainContentAt: null,
    mainZhAt: null,
    bodyContentAt: null,
    bodyZhAt: null,
    title: "",
    navText: "",
    mainText: "",
    bodyTextLen: 0,
  });

  const now = () => Math.round(performance.now());
  const isZh = (s) => /[\u4e00-\u9fff]/.test(s || "");
  const mark = (name, extra) => {
    M.events.push(Object.assign({ name, t: now() }, extra || {}));
  };

  addEventListener("DOMContentLoaded", () => mark("dcl"), { once: true });
  addEventListener("load", () => {
    const n = performance.getEntriesByType("navigation")[0];
    if (n) {
      M.nav = {
        resp: Math.round(n.responseEnd),
        dcl: Math.round(n.domContentLoadedEventEnd),
        load: Math.round(n.loadEventEnd),
      };
    }
    mark("load");
  }, { once: true });

  try {
    new PerformanceObserver((list) => {
      for (const e of list.getEntries()) {
        M.paints.push({ name: e.name, t: Math.round(e.startTime) });
      }
    }).observe({ type: "paint", buffered: true });
  } catch (e) { /* ignore */ }

  try {
    new PerformanceObserver((list) => {
      const e = list.getEntries()[list.getEntries().length - 1];
      if (e) M.lcp.push({ t: Math.round(e.startTime), size: e.size, tag: e.element && e.element.tagName });
    }).observe({ type: "largest-contentful-paint", buffered: true });
  } catch (e) { /* ignore */ }

  try {
    new PerformanceObserver((list) => {
      for (const e of list.getEntries()) {
        M.longTasks.push({ start: Math.round(e.startTime), dur: Math.round(e.duration) });
      }
    }).observe({ type: "longtask", buffered: true });
  } catch (e) { /* ignore */ }

  const isIgnoredNode = (node) => {
    let el = node && node.nodeType === 1 ? node : node && node.parentElement;
    while (el) {
      const tag = el.tagName;
      if (tag === "SCRIPT" || tag === "STYLE" || tag === "NOSCRIPT") return true;
      if (el.id === "oc-zh-web-toggle") return true;
      el = el.parentElement;
    }
    return false;
  };

  const noteZhMutation = (node, text) => {
    if (M.firstZhMutationAt !== null) return;
    if (!isZh(text)) return;
    if (isIgnoredNode(node)) return;
    M.firstZhMutationAt = now();
    M.firstZhText = String(text).replace(/\s+/g, " ").slice(0, 120);
    M.firstZhTag = node && node.nodeType === 1 ? node.tagName : (node && node.parentElement ? node.parentElement.tagName : "");
    mark("first-zh-mutation", { text: M.firstZhText, tag: M.firstZhTag });
  };

  const check = () => {
    if (!M.toggleAt && document.getElementById("oc-zh-web-toggle")) {
      M.toggleAt = now();
      mark("toggle");
    }
    const root = document.documentElement;
    if (!M.langAt && root && root.lang === "zh-CN") {
      M.langAt = now();
      mark("lang");
    }
    if (!M.titleAt && isZh(document.title)) {
      M.titleAt = now();
      M.title = document.title;
      mark("title");
    }

    const nav = document.querySelector("nav");
    if (nav) {
      const text = nav.textContent || "";
      if (!M.navContentAt && text.length > 20) {
        M.navContentAt = now();
        mark("nav-content", { len: text.length });
      }
      if (!M.navZhAt && isZh(text)) {
        M.navZhAt = now();
        M.navText = (nav.innerText || "").replace(/\s+/g, " ").slice(0, 160);
        mark("nav-zh");
      }
    }

    const main = document.querySelector("main");
    if (main) {
      const text = main.textContent || "";
      if (!M.mainContentAt && text.length > 100) {
        M.mainContentAt = now();
        mark("main-content", { len: text.length });
      }
      if (!M.mainZhAt && isZh(text)) {
        M.mainZhAt = now();
        M.mainText = (main.innerText || "").replace(/\s+/g, " ").slice(0, 160);
        mark("main-zh");
      }
    }

    const body = document.body;
    if (body) {
      const text = body.textContent || "";
      if (!M.bodyContentAt && text.length > 200) {
        M.bodyContentAt = now();
        mark("body-content", { len: text.length });
      }
      if (!M.bodyZhAt && (M.navZhAt || M.mainZhAt)) {
        M.bodyZhAt = now();
        M.bodyTextLen = text.length;
        mark("body-zh", { len: text.length });
      }
    }

    if (M.langAt && M.navZhAt && M.mainZhAt) M.phase = "done";
  };

  const mo = new MutationObserver((muts) => {
    M.mutationBatches += 1;
    M.mutationCount += muts.length;
    if (M.firstMutationAt === null) M.firstMutationAt = now();
    for (const m of muts) {
      if (m.type === "characterData") {
        noteZhMutation(m.target, m.target.nodeValue || "");
      } else if (m.type === "childList") {
        for (const n of m.addedNodes) {
          if (n.nodeType === 1 || n.nodeType === 3) noteZhMutation(n, n.textContent || "");
        }
      }
    }
  });
  // document 在 document-start 一定存在；documentElement 可能还没有创建。
  mo.observe(document, {
    childList: true,
    subtree: true,
    characterData: true,
  });

  const timer = setInterval(check, 30);
  setTimeout(() => {
    clearInterval(timer);
    check();
    if (M.phase !== "done") M.phase = "timeout";
    mark("end");
  }, 45000);
  check();
})();
