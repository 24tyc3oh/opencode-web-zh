#!/usr/bin/env node
/*
 * inventory-untranslated.js —— 逐页导出「仍是英文（未翻译）」的可见文本，按板块分组
 *
 * 目的：给汉化质量分析提供结构化数据。输出 JSON：pages[].sections[].items[]，
 *       每个 item 带 tag/class/kind（prose|phrase|brand）与是否被译过（translated 节点不计入）。
 *
 * 依赖：本机常驻 CDP 桥 http://127.0.0.1:8797（/targets /attach /cdp），见 audit/ISSUES.md I-008。
 *       只读：不点按钮、不改页面状态；每个路由开一个临时标签页，跑完关掉。
 *
 * 用法：
 *   node audit/tools/inventory-untranslated.js                      # 默认 21 条路由，写 audit/data/captures/
 *   node audit/tools/inventory-untranslated.js --route /console/go --wait 9000
 *   node audit/tools/inventory-untranslated.js --org org_xxx --route /console/org_xxx/models --out x.json
 */
"use strict";

const http = require("http");
const fs = require("fs");
const path = require("path");

const DEFAULTS = {
  endpoint: "http://127.0.0.1:8797",
  origin: "https://opencode.ai",
  wait: 7000,
  out: null,
  org: "org_EXAMPLE",
};

// 品牌 / 产品 / 协议 / 单位 / 模型档位：命中这些词的串默认不算「该翻译却没译」
const KEEP = [
  "opencode","go","claude","anthropic","openai","google","gemini","gpt","azure","aws",
  "bedrock","vertex","xai","grok","meta","llama","mistral","deepseek","qwen","kimi",
  "glm","zhipu","minimax","moonshot","byok","api","sdk","cli","url","http","https",
  "json","html","css","utc","gmt","sso","mcp","ide","vs","code","npm","npx","curl",
  "github","slack","zoom","hubspot","codex","pi","hermes","stripe","visa","mastercard",
  "alipay","wechat","pay","link","upi","id","ids","ai","ml","llm","tokens","token",
  "plus","pro","max","mini","flash","free","preview","contributor","spark","muse",
  "console", "docs", "beam", "anomaly", "youtube", "x", "linkedin",
  // 集成/供应商品牌名：中文界面按惯例保留原名，不算「该译没译」
  "alibaba","baseten","chutes","cohere","nvidia","z.ai","datadog","figma","gmail",
  "linear","notion","sentry","zai","ai-sdk","hy4","hy",
];

// 这些路由由 pages.json 的 scopes 管：只译站壳，正文按设计保留英文，不算缺陷。
// 直接读 pages.json，避免改了 scope 还要手工同步这份清单。
const SCOPE_ROUTES = new Set();
try {
  const pagesJson = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "src", "pages.json"), "utf8"));
  for (const sc of pagesJson.scopes || []) {
    for (const p of sc.paths || []) SCOPE_ROUTES.add(p);
  }
} catch (e) {
  for (const p of ["/console/teams", "/console/enterprise", "/console/support", "/console/integrations", "/console/changelog"]) SCOPE_ROUTES.add(p);
}

function inScopeRoute(p) {
  for (const pat of SCOPE_ROUTES) {
    if (pat === p) return true;
    if (pat.endsWith("/*") && (p + "/").startsWith(pat.slice(0, -1))) return true;
  }
  return false;
}

function parseArgs(argv) {
  const opts = { ...DEFAULTS, routes: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--route") opts.routes.push(argv[++i]);
    else if (a === "--endpoint") opts.endpoint = argv[++i];
    else if (a === "--origin") opts.origin = argv[++i];
    else if (a === "--org") opts.org = argv[++i];
    else if (a === "--wait") opts.wait = Number(argv[++i]);
    else if (a === "--out") opts.out = argv[++i];
    else if (a === "--context") opts.context = argv[++i];
    else if (a === "--merge") opts.merge = argv[++i];
    else if (a === "--help" || a === "-h") opts.help = true;
    else throw new Error("未知参数：" + a);
  }
  return opts;
}

function defaultRoutes(org) {
  const O = "/console/" + org;
  return [
    "/console",
    "/console/models",
    "/console/go",
    "/console/teams",
    "/console/enterprise",
    "/console/support",
    "/console/integrations",
    "/console/changelog",
    "/status",
    O + "/activity",
    O + "/activity/usage",
    O + "/activity/audit",
    O + "/activity/leaderboard",
    O + "/models",
    O + "/providers",
    O + "/controls",
    O + "/settings",
    O + "/settings/billing",
    O + "/settings/security",
    O + "/go",
    O + "/policies/new",
  ];
}

function request(endpoint, p, body) {
  const url = new URL(p, endpoint);
  const payload = body === undefined ? null : Buffer.from(JSON.stringify(body), "utf8");
  return new Promise((resolve, reject) => {
    const req = http.request({
      hostname: url.hostname, port: url.port, path: url.pathname + url.search,
      method: payload ? "POST" : "GET",
      headers: payload ? { "content-type": "application/json", "content-length": payload.length } : {},
    }, (res) => {
      const chunks = [];
      res.on("data", (c) => chunks.push(c));
      res.on("end", () => {
        const text = Buffer.concat(chunks).toString("utf8");
        try { resolve(JSON.parse(text)); } catch { reject(new Error("桥返回非 JSON：" + text.slice(0, 200))); }
      });
    });
    req.on("error", reject);
    if (payload) req.write(payload);
    req.end();
  });
}

// 在页面里执行：按文档顺序收集未翻译文本，按最近的 h1/h2/h3 归入板块
function collect(keepList) {
  const keep = new Set(keepList);
  const SKIP = new Set(["SCRIPT","STYLE","NOSCRIPT","TEMPLATE","CODE","PRE","KBD","SAMP","TEXTAREA","SELECT","OPTION","CANVAS","SVG"]);
  const latin = /[A-Za-z]{2,}/;
  const cjk = /[\u3400-\u4dbf\u4e00-\u9fff]/;
  const idLike = /^[a-z0-9][a-z0-9._:/@-]*$/;
  const valueLike = /^[\s\d.,:%$€£¥+\-–—/×()*]+$/;
  const visible = (el) => (typeof el.checkVisibility === "function" ? el.checkVisibility() : true);
  const sections = new Map();
  const quality = [];
  const cjkSpaced = /[\u4e00-\u9fff]\s+[\u4e00-\u9fff]/;
  let current = "(页首/无标题)";
  let translatedNodes = 0;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
  let node = walker.nextNode();
  while (node) {
    if (node.nodeType === 1) {
      const tag = node.tagName;
      if (tag === "H1" || tag === "H2" || tag === "H3") {
        // h1 里常有 <br>（The cheapest inference<br>on the planet），innerText 会带换行
        const t = (node.innerText || node.textContent || "").replace(/\s+/g, " ").trim();
        if (t) current = t.slice(0, 80);
      }
      node = walker.nextNode();
      continue;
    }
    const el = node.parentElement;
    if (!el || SKIP.has(el.tagName) || el.closest("#oc-zh-web-toggle") || !visible(el)) { node = walker.nextNode(); continue; }
    // 引擎按设计不碰的子树：工作区切换器/菜单里的名称是用户数据（见 main.user.js
    // isHardSkip 的 data-funnel 判断），头像首字母同理。这里同步排除，避免误报。
    if (el.closest('[data-funnel="org-switcher:open"],[data-funnel="org-switcher:workspace"],[data-component="avatar-v2"],[translate=no],[data-oc-zh-web-skip]')) { node = walker.nextNode(); continue; }
    const v = (node.nodeValue || "").replace(/\s+/g, " ").trim();
    const wasTranslated = node.__ocEn !== undefined && node.__ocZh === node.nodeValue;
    if (wasTranslated) translatedNodes++;
    // 译文质量体检：已译节点里出现「汉字被空格拆开」「译文仍夹英文实词」都记为可疑
    if (wasTranslated && typeof node.__ocEn === "string" && latin.test(node.__ocEn) && v.length >= 2) {
      const en = node.__ocEn.replace(/\s+/g, " ").trim();
      let reason = null;
      const enWords = en.split(/\s+/).filter(Boolean);
      // 含数字的短串（11 月 2 日、$6,516.17、2 个用户）中文里本来就会用空格分隔数字与单位，不算毛病
      if (cjkSpaced.test(v) && !cjkSpaced.test(en) && enWords.length <= 4 && !/\d/.test(v)) reason = "cjk-spaced";
      else {
        // 只把「原文里本来就是小写、长度≥4」的实词算作残留：模型名（Beam/Claude…）不误报；
        // 形如 gpt-6-luna-decision / deepseek-v4.1-flash-free 的 slug，其内部小写词也不算残留
        const slugWords = new Set();
        for (const tok of v.match(/[A-Za-z0-9][A-Za-z0-9._-]*[A-Za-z0-9]/g) || []) {
          if (!/[0-9]/.test(tok) && !tok.includes("-")) continue;
          for (const w of tok.toLowerCase().match(/[a-z]{4,}/g) || []) slugWords.add(w);
        }
        const enLower = new Set(en.match(/\b[a-z][a-z']{3,}\b/g) || []);
        const left = (v.match(/\b[a-z][a-z']{3,}\b/g) || []).filter((w) => !keep.has(w) && enLower.has(w) && !slugWords.has(w));
        if (left.length) reason = "residual-english";
      }
      if (reason) quality.push({ section: current, text: v.slice(0, 300), source: en.slice(0, 300), tag: el.tagName, cls: String(el.className || "").slice(0, 60), reason });
    }
    // 命令/斜杠指令（/model、/status）是站点原样展示的输入，不是句子
    const slashCmd = /^\/[a-z][\w-]*$/.test(v);
    // 包名/scope 前缀（@ai-sdk/、@scope/pkg）：技术标识，原样保留
    const pkgLike = /^@[\w.-]+\/?$/.test(v);
    if (wasTranslated || v.length < 3 || !latin.test(v) || cjk.test(v) || slashCmd || pkgLike || idLike.test(v) || valueLike.test(v)) { node = walker.nextNode(); continue; }
    const words = v.toLowerCase().match(/[a-z][a-z.'-]+/g) || [];
    const proseWords = words.filter((w) => !keep.has(w.replace(/[.']/g, "")));
    // 模型名/供应商名常带自造词（Beam、Hy4、Muse），但它们的容器类名固定
    // （console-models-catalog-model、console-go-models-model-name 等），按类名归类更准。
    const modelish = /model/i.test(String(el.className || ""));
    // 型号/产品名（Claude Fable 5、Big Pickle、Gemini 4 Argon）：每个词都以大写或数字
    // 开头（且至少两个词），是名字而不是一句英文。单个大写词（Connect、Docs）不算，
    // 那些是要译的按钮/导航词。
    const toks = v.split(/\s+/).filter(Boolean);
    // 名字而不是句子：每个词都以大写/数字开头，且（多词 或 串里带数字——GPT-5、GLM-5.3 这种单 token 型号）。
    const nameLike = toks.length > 0 && toks.every((t) => /^[A-Z0-9]/.test(t)) && (toks.length >= 2 || /[0-9]/.test(v));
    // 型号名 + 元信息后缀（"Muse Spark 1.3 Contributor: limited regions"）：名字部分是
    // 专名、后缀是模型卡片的地区限制说明，整体按品牌归类，不计入「该译没译」。
    const modelMeta = /:\s*limited regions$/i.test(v);
    const kind = modelish || nameLike || modelMeta ? "brand" : proseWords.length >= 3 ? "prose" : proseWords.length >= 1 ? "phrase" : "brand";
    if (!sections.has(current)) sections.set(current, { section: current, items: [] });
    sections.get(current).items.push({
      text: v.slice(0, 400), tag: el.tagName, cls: String(el.className || "").slice(0, 60),
      kind, words: proseWords.slice(0, 12),
    });
    node = walker.nextNode();
  }
  const attrs = [];
  for (const name of ["placeholder", "aria-label", "title", "alt"]) {
    for (const el of document.querySelectorAll("[" + name + "]")) {
      if (el.closest("#oc-zh-web-toggle") || !visible(el)) continue;
      const v = (el.getAttribute(name) || "").replace(/\s+/g, " ").trim();
      if (v.length < 3 || !latin.test(v) || cjk.test(v) || idLike.test(v)) continue;
      const aWords = (v.toLowerCase().match(/[a-z][a-z.'-]+/g) || []).filter((w) => !keep.has(w.replace(/[.']/g, "")));
      const aToks = v.split(/\s+/).filter(Boolean);
      // title/alt 里的型号名（Claude Fable 5、GPT-5.2 Codex）与正文同一套判定
      const aNameLike = (aToks.length > 0 && aToks.every((t) => /^[A-Z0-9]/.test(t)) && (aToks.length >= 2 || /[0-9]/.test(v)))
        || /:\s*limited regions$/i.test(v);
      attrs.push({
        text: v, tag: el.tagName, cls: String(el.className || "").slice(0, 60),
        kind: aNameLike ? "brand" : aWords.length ? "attr:" + name : "brand", words: aWords.slice(0, 12),
      });
    }
  }
  const out = Array.from(sections.values()).map((s) => ({
    section: s.section,
    count: s.items.length,
    items: s.items.sort((a, b) => a.kind.localeCompare(b.kind) || a.text.localeCompare(b.text)),
  }));
  if (attrs.length) out.push({ section: "(属性)", count: attrs.length, items: attrs });
  let brandCount = 0, total = 0;
  for (const s of out) for (const it of s.items) { total++; if (it.kind === "brand") brandCount++; }
  return JSON.stringify({
    path: location.pathname, title: document.title, lang: document.documentElement.lang,
    textLen: document.body ? document.body.innerText.length : 0,
    translatedNodes,
    untranslated: total,
    brandCount,
    actionable: total - brandCount,
    qualityIssues: quality,
    sections: out,
  });
}

// 本机可能同时开着多个 Chrome 窗口/配置，每个都是独立 browserContext。
// 不指定 context 时 Target.createTarget 会落到「最后聚焦的窗口」，标签页就跑到别的窗口去了。
// 扫描只应该开在「有 opencode.ai 标签页」的那个窗口里；找不到就退回默认（并打日志）。
async function pickContext(endpoint, explicit) {
  if (explicit) return explicit;
  const res = await request(endpoint, "/cdp", { method: "Target.getTargets" });
  const pages = ((res && res.result && res.result.targetInfos) || []).filter((t) => t.type === "page");
  const score = (t) => (/opencode\.ai\/console/.test(t.url) ? 2 : 0) + (/[\u4e00-\u9fa5]/.test(t.title || "") ? 1 : 0);
  const best = pages.filter((t) => t.browserContextId && score(t) > 0).sort((a, b) => score(b) - score(a))[0];
  return best ? best.browserContextId : null;
}

async function openTab(endpoint, url, ctx) {
  const params = { url: "about:blank" };
  if (ctx) params.browserContextId = ctx;
  const created = await request(endpoint, "/cdp", { method: "Target.createTarget", params });
  const targetId = created.result.targetId;
  const attached = await request(endpoint, "/attach", { targetId });
  const sessionId = attached.sessionId || (attached.session && attached.session.sessionId);
  if (!sessionId) throw new Error("attach 失败：" + JSON.stringify(attached).slice(0, 200));
  const cdp = (method, params) => request(endpoint, "/cdp", { method, params: params || {}, sessionId });
  await cdp("Page.enable");
  await cdp("Emulation.setFocusEmulationEnabled", { enabled: true });
  await cdp("Page.navigate", { url });
  return { targetId, cdp };
}

// 复用同一个标签页依次导航：整轮扫描只开 1 个标签、结束时关掉。
// （以前每条路由各开一个标签，扫完 4 页就在用户窗口里留 4 个标签，既占内存又容易认错。）
async function navigateTab(endpoint, targetId, url) {
  const attached = await request(endpoint, "/attach", { targetId });
  const sessionId = attached.sessionId || (attached.session && attached.session.sessionId);
  if (!sessionId) throw new Error("attach 失败：" + JSON.stringify(attached).slice(0, 200));
  const cdp = (method, params) => request(endpoint, "/cdp", { method, params: params || {}, sessionId });
  await cdp("Page.enable");
  try { await cdp("Emulation.setFocusEmulationEnabled", { enabled: true }); } catch {}
  await cdp("Page.navigate", { url });
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// 导航后渲染进程可能整体替换，旧 session 会失效（Session with given id not found），
// 因此每次取值都重新 attach，并在失败时重试。
async function evaluateOn(endpoint, targetId, expression, tries) {
  const max = tries || 3;
  for (let i = 0; i < max; i++) {
    const attached = await request(endpoint, "/attach", { targetId });
    const sessionId = attached.sessionId || (attached.session && attached.session.sessionId);
    if (!sessionId) throw new Error("attach 失败：" + JSON.stringify(attached).slice(0, 200));
    const r = await request(endpoint, "/cdp", { method: "Runtime.evaluate", params: { expression, returnByValue: true }, sessionId });
    const v = r && r.result && r.result.result && r.result.result.value;
    if (typeof v === "string") return v;
    if (i < max - 1) await sleep(2000);
  }
  return null;
}

function writeMarkdown(doc, outPath) {
  const lines = [];
  lines.push("# 未翻译英文清单（按页面 / 板块）", "");
  lines.push("- 生成时间：" + doc.generatedAt);
  lines.push("- 引擎版本：" + doc.engineVersion);
  const scoped = doc.pages.filter((p) => p.scope);
  lines.push("- 页面数：" + doc.totals.pages + "（其中 scope 路由 " + scoped.length + " 条，正文英文按设计保留）");
  lines.push("- 未译条目：" + doc.totals.untranslated + "（品牌/模型名 " + doc.totals.branded + "，需处理 " + doc.totals.actionable + "）；可疑译文：" + doc.totals.quality);
  lines.push("- 计数口径：只统计「可见、未译、含拉丁字母」的文本节点与 placeholder/aria-label/title/alt；");
  lines.push("  引擎按设计不碰的子树（工作区切换器里的工作区名、头像首字母、translate=no）不计入；");
  lines.push("  kind=brand 表示该串的实词全部是品牌/模型/档位名（OpenCode、GLM-5.3、Beam Free），属于有意保留。");
  lines.push("- 数据文件：同名 .json（含 tag / class / kind / words / 可疑原因）", "");
  for (const p of doc.pages) {
    lines.push("## " + p.path + "  —  " + (p.title || "").replace(/\|/g, "/"), "");
    lines.push("未译 " + p.untranslated + " 条（其中品牌/模型名 " + p.brandCount + " 条，需处理 " + p.actionable + " 条）/ 已译节点 " + p.translatedNodes + " / 可疑译文 " + (p.qualityIssues || []).length + (p.scope ? "（scope：只译站壳，正文英文按设计保留）" : ""), "");
    for (const s of p.sections) {
      lines.push("### " + s.section + "（" + s.count + "）", "");
      lines.push("| 类型 | 标签 | 英文原文 |", "| --- | --- | --- |");
      for (const it of s.items) {
        const cls = it.cls ? "." + it.cls.split(" ")[0] : "";
        lines.push("| " + it.kind + " | " + it.tag + cls + " | " + it.text.replace(/\|/g, "\\|").slice(0, 200) + " |");
      }
      lines.push("");
    }
    const q = p.qualityIssues || [];
    if (q.length) {
      lines.push("### 可疑译文（" + q.length + "）", "");
      lines.push("| 原因 | 页面显示 | 原文 |", "| --- | --- | --- |");
      for (const it of q) lines.push("| " + it.reason + " | " + it.text.replace(/\|/g, "\\|") + " | " + it.source.replace(/\|/g, "\\|") + " |");
      lines.push("");
    }
  }
  fs.writeFileSync(outPath, lines.join("\n"), "utf8");
}

function readDistVersion() {
  try {
    const p = path.resolve(__dirname, "..", "..", "dist", "opencode-console-zh.user.js");
    const m = fs.readFileSync(p, "utf8").match(/@version\s+(\S+)/);
    return m ? m[1] : null;
  } catch { return null; }
}

(async () => {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    console.log("用法: node audit/tools/inventory-untranslated.js [--route PATH ...] [--org ORG] [--wait MS] [--out FILE]");
    return;
  }
  const routes = opts.routes.length ? opts.routes : defaultRoutes(opts.org);
  const ctx = await pickContext(opts.endpoint, opts.context);
  console.log("扫描窗口 browserContextId=" + (ctx || "<默认>"));
  const pages = [];
  const tab = await openTab(opts.endpoint, "about:blank", ctx);
  try {
    for (const route of routes) {
      const url = /^https?:/.test(route) ? route : opts.origin + route;
      await navigateTab(opts.endpoint, tab.targetId, url);
      await sleep(opts.wait);
      const value = await evaluateOn(opts.endpoint, tab.targetId, "(" + collect.toString() + ")(" + JSON.stringify(KEEP) + ")");
      let parsed = null;
      try { parsed = JSON.parse(value); } catch { parsed = null; }
      if (!parsed) { console.log("!! " + url + " 无结果"); continue; }
      const scoped = inScopeRoute(parsed.path.replace(/\/$/, ""));
      pages.push({ url, ...parsed, scope: scoped, note: scoped ? "该路由在 pages.json scopes 内：只译站壳，正文英文是有意保留" : undefined });
      console.log("== " + parsed.path + "  lang=" + parsed.lang + "  已译节点=" + parsed.translatedNodes + "  未译=" + parsed.untranslated + "（品牌 " + parsed.brandCount + " / 需处理 " + parsed.actionable + "）  板块=" + parsed.sections.length);
    }
  } finally {
    await request(opts.endpoint, "/cdp", { method: "Target.closeTarget", params: { targetId: tab.targetId } });
  }
  let merged = pages;
  if (opts.merge && fs.existsSync(opts.merge)) {
    // 只补跑若干路由时用 --merge 合并进既有清单，避免整轮 20 多页重跑
    const old = JSON.parse(fs.readFileSync(opts.merge, "utf8"));
    const byPath = new Map(old.pages.map((p) => [p.path, p]));
    for (const p of pages) byPath.set(p.path, p);
    merged = old.pages.map((p) => byPath.get(p.path));
    for (const p of pages) if (!old.pages.some((q) => q.path === p.path)) merged.push(p);
    console.log("[inventory-untranslated] 合并 " + pages.length + " 页进 " + old.pages.length + " 页");
  }
  const doc = {
    generatedAt: new Date().toISOString(),
    engineVersion: readDistVersion(),
    keepWords: KEEP,
    totals: {
      pages: merged.length,
      untranslated: merged.reduce((n, p) => n + p.untranslated, 0),
      branded: merged.reduce((n, p) => n + (p.brandCount || 0), 0),
      actionable: merged.reduce((n, p) => n + (p.actionable || 0), 0),
      scopePages: merged.filter((p) => p.scope).length,
      quality: merged.reduce((n, p) => n + (p.qualityIssues || []).length, 0),
    },
    pages: merged,
  };
  const out = opts.out || path.resolve(__dirname, "..", "data", "captures", "untranslated-" + new Date().toISOString().slice(0, 10) + ".json");
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, JSON.stringify(doc, null, 1), "utf8");
  const md = out.replace(/\.json$/i, ".md");
  writeMarkdown(doc, md);
  console.log("[inventory-untranslated] " + merged.length + " 页 / 未译 " + doc.totals.untranslated + " 条 / 可疑译文 " + doc.totals.quality + " 条 → " + out + " + " + md);
  const notZh = pages.filter((p) => p.lang !== "zh-CN" && p.lang !== "zh-Hans" && !p.scope);
  if (notZh.length) console.log("[inventory-untranslated] 警告：lang 非中文的页面（脚本可能未运行）：" + notZh.map((p) => p.path).join(", "));
})().catch((e) => { console.error("[inventory-untranslated] " + e.message); process.exit(1); });
