(async () => {
  const opts = Object.assign({
    name: "explore",
    baseUrl: location.href,
    injectUrl: "http://127.0.0.1:8788/test/bundle.user.js",
    waitMs: 12000,
    settleMs: 700,
    maxClicks: 24,
    includeLinks: false,
  }, window.__ocExploreOpts || {});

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
      const text = n.nodeValue.trim();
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
          attr: a,
          value: v,
          tag: el.tagName,
          visible: visible(el),
          path: cssPath(el),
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

  function accentName(el) {
    return (el.getAttribute("aria-label") || el.innerText || el.getAttribute("title") || "")
      .replace(/\s+/g, " ").trim().slice(0, 100);
  }

  const BLOCK = /(delete|remove|revoke|sign out|log out|pay|purchase|subscribe|cancel|leave|transfer|disable|disconnect|reset|rotate|deactivate|suspend|archive|erase|destroy|terminate|refund|downgrade|close account|delete workspace|remove member|unlink|reveal|dismiss|read more|download|copy|back|next|previous|关闭|取消|删除|移除|撤销|退出|支付|购买|订阅|取消|离开|转移|停用|断开|重置|轮换|停用|存档|终止|退款|降级|注销|吊销|显示|忽略|阅读更多|下载|复制|返回|下一步|上一步|完成)/i;
  const NAV = /^(Go|Activity|Models|Providers|Controls|Settings|动态|模型|提供商|控制|设置)$/;

  function candidates() {
    const els = document.querySelectorAll("button,[role=button],[role=tab],[role=menuitem],[role=link],a[href]");
    const out = [];
    const seen = new Set();
    for (const el of els) {
      if (el.closest("[data-oc-zh-web-skip]")) continue;
      if (!visible(el)) continue;
      if (el.disabled) continue;
      if ((el.getAttribute("type") || "").toLowerCase() === "submit") continue;
      const href = el.getAttribute("href") || "";
      if (el.tagName === "A" || el.getAttribute("role") === "link") {
        if (!opts.includeLinks) continue;
        // 只探索 Console 内部链接，避免离开站点。
        if (!href.startsWith("/console") && !href.startsWith(location.origin + "/console")) continue;
        if (el.closest("nav,header,aside")) continue;
      }
      const name = accentName(el);
      if (!name) continue;
      if (BLOCK.test(name)) continue;
      if (NAV.test(name)) continue;
      const key = name + "|" + (el.getAttribute("role") || "") + "|" + el.tagName + "|" + href;
      if (seen.has(key)) continue;
      seen.add(key);
      out.push({ el, name, key });
    }
    return out;
  }

  function findByName(name, key) {
    return candidates().find((c) => c.key === key) || null;
  }

  async function pressEscape() {
    for (const target of [document, window]) {
      target.dispatchEvent(new KeyboardEvent("keydown", {
        key: "Escape", code: "Escape", keyCode: 27, which: 27, bubbles: true, cancelable: true,
      }));
    }
    await sleep(160);
  }

  async function closeOverlays() {
    await pressEscape();
    const dialogs = [...document.querySelectorAll("[role=dialog],[aria-modal=true],[data-state=open]")]
      .filter((d) => visible(d) && d.getBoundingClientRect().width > 120);
    for (const d of dialogs.slice(0, 2)) {
      const btn = [...d.querySelectorAll("button,[role=button]")]
        .filter((b) => visible(b) && /(close|cancel|dismiss|done|back|关闭|取消|完成|返回)/i.test(accentName(b)))[0];
      if (btn) {
        btn.click();
        await sleep(180);
      }
    }
    await pressEscape();
  }

  const latin = (s) => /[A-Za-z]{2,}/.test(s) && !/[\u3400-\u9fff]/.test(s);

  function summarize(state, extra) {
    const untranslated = state.nodes.filter((x) => latin(x.text) && !x.translated);
    const untranslatedAttrs = state.attrs.filter((x) => latin(x.value));
    return Object.assign({
      name: opts.name,
      kind: "click",
      url: state.url,
      title: state.title,
      lang: state.lang,
      dictSize: state.dictSize,
      rulesSize: state.rulesSize,
      counts: {
        text: state.nodes.length,
        untranslated: untranslated.length,
        untranslatedAttrs: untranslatedAttrs.length,
        hidden: state.hidden.length,
      },
      untranslated: untranslated.slice(0, 300),
      untranslatedAttrs: untranslatedAttrs.slice(0, 200),
    }, extra);
  }

  const ready = await waitReady();
  if (!document.getElementById("oc-zh-web-toggle")) {
    try {
      const res = await fetch(opts.injectUrl + (opts.injectUrl.includes("?") ? "&" : "?") + "t=" + Date.now());
      if (!res.ok) throw new Error("HTTP " + res.status);
      (0, eval)(await res.text());
      await sleep(500);
    } catch (e) {
      return { name: opts.name, ready, error: "inject failed: " + String((e && e.message) || e) };
    }
  }

  const results = [];
  const tried = new Set();
  let before = collect();
  let clicks = 0;

  for (let guard = 0; guard < opts.maxClicks * 3 && clicks < opts.maxClicks; guard++) {
    const list = candidates();
    const next = list.find((c) => !tried.has(c.key));
    if (!next) break;

    tried.add(next.key);
    clicks++;

    const target = findByName(next.name, next.key);
    if (!target) continue;

    try {
      target.el.scrollIntoView({ block: "center", inline: "nearest" });
    } catch (e) {
      // ignore
    }
    await sleep(60);

    const urlBefore = location.href;
    try {
      target.el.click();
    } catch (e) {
      results.push({ name: opts.name, clicked: next.name, error: String(e) });
      continue;
    }
    await sleep(opts.settleMs);

    const after = collect();
    const dialogs = [...document.querySelectorAll("[role=dialog],[aria-modal=true]")]
      .filter((d) => visible(d) && d.getBoundingClientRect().width > 120);
    const dialogText = dialogs.map((d) => (d.innerText || "").trim().slice(0, 1200)).filter(Boolean);
    const changed = location.href !== urlBefore || dialogText.length > 0 || after.text !== before.text;

    const summary = summarize(after, {
      clicked: next.name,
      urlBefore,
      dialog: dialogText,
      changed,
    });
    results.push(summary);

    if (changed) {
      const slug = next.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) || "click";
      try {
        const r = await fetch("http://127.0.0.1:8788/capture?name=" +
          encodeURIComponent(`${opts.name}-${String(clicks).padStart(2, "0")}-${slug}`), {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ summary, after }),
        });
        summary.saved = r.ok;
      } catch (e) {
        summary.saved = false;
        summary.saveError = String((e && e.message) || e);
      }
    }

    await closeOverlays();

    if (location.href !== urlBefore) {
      try { history.back(); } catch (e) { /* ignore */ }
      await sleep(900);
      if (location.href !== urlBefore && opts.baseUrl) {
        try { history.pushState({}, "", opts.baseUrl); } catch (e) { /* ignore */ }
        await sleep(500);
      }
    }

    before = collect();
  }

  return {
    name: opts.name,
    ready,
    clicks,
    results: results.map((r) => ({
      clicked: r.clicked,
      changed: r.changed,
      dialog: r.dialog,
      untranslated: (r.untranslated || []).filter((x) => latin(x.text)).slice(0, 20).map((x) => x.text),
      attrs: (r.untranslatedAttrs || []).filter((x) => latin(x.value)).slice(0, 20).map((x) => x.value),
      counts: r.counts,
    })),
  };
})()
