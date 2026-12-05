(async () => {
  const opts = Object.assign({
    name: "capture",
    injectUrl: "http://127.0.0.1:8788/test/bundle.user.js",
    waitMs: 15000,
    settleMs: 2200,
  }, window.__ocCaptureOpts || {});
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  async function waitReady() {
    const started = Date.now();
    while (Date.now() - started < opts.waitMs) {
      const text = document.body ? document.body.innerText : "";
      if (document.readyState !== "loading" && text.length > 80 &&
          !/Loading workspace…|Loading workspace\.\.\.|Loading models?|Loading providers?|Loading audit|Loading request logs|正在加载工作区|正在加载模型|正在加载提供商|正在加载审计/i.test(text)) return true;
      await sleep(100);
    }
    return false;
  }

  const visible = (el) => {
    if (!el) return false;
    const s = getComputedStyle(el);
    if (s.display === "none" || s.visibility === "hidden" || Number(s.opacity) === 0) return false;
    const r = el.getBoundingClientRect();
    return r.width > 1 && r.height > 1;
  };

  function cssPath(el) {
    const parts = [];
    let e = el;
    for (let i = 0; i < 5 && e && e.nodeType === 1; i++, e = e.parentElement) {
      let part = e.tagName.toLowerCase();
      if (e.id) part += "#" + e.id;
      else if (e.getAttribute("role")) part += "[role=" + e.getAttribute("role") + "]";
      else if (e.getAttribute("data-testid")) part += "[testid=" + e.getAttribute("data-testid") + "]";
      parts.push(part);
    }
    return parts.join("<");
  }

  function contextOf(node) {
    const p = node.parentElement;
    if (!p) return "";
    const host = p.closest("button,a,label,h1,h2,h3,h4,h5,h6,[role=menuitem],[role=tab],[role=button],[role=alert],[role=dialog]");
    return (host || p).innerText.replace(/\s+/g, " ").trim().slice(0, 220);
  }

  function collect() {
    const nodes = [];
    const hidden = [];
    const seen = new Set();
    const w = document.createTreeWalker(document.body || document.documentElement, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = w.nextNode())) {
      const raw = n.nodeValue;
      const text = raw.trim();
      if (!text || !n.parentElement) continue;
      if (n.parentElement.closest("script,style,noscript,template,code,pre,kbd,samp,textarea,select,svg,canvas")) continue;
      const isVis = visible(n.parentElement);
      const item = {
        text,
        en: n.__ocEn ?? null,
        zh: n.__ocZh ?? null,
        translated: n.__ocEn !== undefined && n.__ocZh === n.nodeValue,
        tag: n.parentElement.tagName,
        path: cssPath(n.parentElement),
        context: contextOf(n),
      };
      if (isVis) {
        const key = text + "\u0000" + item.path;
        if (!seen.has(key)) { seen.add(key); nodes.push(item); }
      } else if (hidden.length < 400) {
        hidden.push(item);
      }
    }

    const attrs = [];
    for (const el of document.querySelectorAll("[title],[placeholder],[aria-label],[alt],[aria-description],[label],[abbr]")) {
      for (const a of ["title", "placeholder", "aria-label", "alt", "aria-description", "label", "abbr"]) {
        const v = el.getAttribute(a);
        if (!v || v.length > 260) continue;
        if (!/[A-Za-z]{2,}/.test(v)) continue;
        attrs.push({
          attr: a, value: v, tag: el.tagName, visible: visible(el), path: cssPath(el),
          context: visible(el) ? contextOf(el) : "",
        });
      }
    }
    return {
      url: location.href,
      title: document.title,
      lang: document.documentElement.lang,
      text: (document.body ? document.body.innerText : "").slice(0, 60000),
      nodes,
      hidden,
      attrs,
      dictSize: window.OPENCODE_ZH_DICT ? Object.keys(window.OPENCODE_ZH_DICT).length : 0,
      rulesSize: window.OPENCODE_ZH_RULES ? window.OPENCODE_ZH_RULES.length : 0,
      hasToggle: !!document.getElementById("oc-zh-web-toggle"),
    };
  }

  const ready = await waitReady();
  const before = collect();
  const inject = { attempted: false, ok: false, error: null };
  if (!document.getElementById("oc-zh-web-toggle")) {
    inject.attempted = true;
    try {
      const res = await fetch(opts.injectUrl + (opts.injectUrl.includes("?") ? "&" : "?") + "t=" + Date.now());
      if (!res.ok) throw new Error("HTTP " + res.status);
      const code = await res.text();
      (0, eval)(code);
      inject.ok = true;
      await sleep(opts.settleMs);
    } catch (e) {
      inject.error = String((e && e.message) || e);
    }
  }
  const after = collect();

  const latin = (s) => /[A-Za-z]{2,}/.test(s) && !/[\u3400-\u9fff]/.test(s);
  const untranslated = after.nodes.filter((x) => latin(x.text) && !x.translated);
  const untranslatedAttrs = after.attrs.filter((x) => latin(x.value));
  const summary = {
    name: opts.name,
    url: after.url,
    title: after.title,
    ready,
    lang: after.lang,
    inject,
    dictSize: after.dictSize,
    rulesSize: after.rulesSize,
    counts: {
      beforeText: before.nodes.length,
      afterText: after.nodes.length,
      beforeAttrs: before.attrs.length,
      untranslated: untranslated.length,
      untranslatedAttrs: untranslatedAttrs.length,
      hidden: after.hidden.length,
    },
    untranslated: untranslated.slice(0, 400),
    untranslatedAttrs: untranslatedAttrs.slice(0, 300),
    beforeTitle: before.title,
  };

  try {
    const r = await fetch("http://127.0.0.1:8788/capture?name=" + encodeURIComponent(opts.name), {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ summary, before, after }),
    });
    summary.saved = r.ok;
  } catch (e) {
    summary.saved = false;
    summary.saveError = String((e && e.message) || e);
  }
  return summary;
})()
