#!/usr/bin/env node
/*
 * scan-residue.js —— 页面残留英文扫描（需要本机常驻 CDP 桥）
 *
 * 作用：在真实浏览器里逐个打开给定路由，收集「仍是英文」的文本与属性，用来判断
 *       某个页面层还缺哪些词条。只读：不点按钮、不提交表单、不改页面状态。
 *
 * 依赖：一个常驻 CDP 桥（本项目开发期用的 daemon 监听 127.0.0.1:8797，
 *       提供 /targets /attach /cdp 三个端点）。桥不是产物的一部分。
 *
 * 用法：
 *   node audit/tools/scan-residue.js --route /activity --route /models
 *   node audit/tools/scan-residue.js --target-url /go --out audit/data/captures/app-residue.json
 *
 * 关键实现细节：
 *   - 后台标签页会被 Chrome 节流，React 应用可能只渲染空壳（innerText 极短）。
 *     因此先 Emulation.setFocusEmulationEnabled(true) + Page.setWebLifecycleState(active)，
 *     不必把标签页切到前台就能拿到完整 DOM。
 *   - 页面切换用 Page.navigate（整页加载），等价于用户直接访问该地址；
 *     单页应用内的路由切换不重跑 document-start 注入，不能用来判断首屏。
 *   - 结束时把标签页导航回 --restore（默认 --target-url 的页面），避免留下测试页面。
 */
"use strict";

const http = require("http");

const DEFAULTS = {
  endpoint: "http://127.0.0.1:8797",
  targetUrl: "/go",
  restore: null,
  wait: 6500,
  out: null,
};

// 品牌、产品、协议、模型名不必翻译，命中这些词的串不算残留
const KEEP = new Set([
  "opencode", "go", "claude", "anthropic", "openai", "google", "gemini", "gpt", "azure", "aws",
  "bedrock", "vertex", "xai", "grok", "meta", "llama", "mistral", "deepseek", "qwen", "kimi",
  "glm", "zhipu", "minimax", "moonshot", "byok", "api", "sdk", "cli", "url", "http", "https",
  "json", "html", "css", "utc", "gmt", "sso", "mcp", "ide", "vs", "code", "npm", "npx", "curl",
  "github", "slack", "zoom", "hubspot", "codex", "pi", "hermes", "stripe", "visa", "mastercard",
  "alipay", "wechat", "pay", "link", "upi", "id", "ids", "ai", "ml", "llm", "tokens", "token",
]);

function parseArgs(argv) {
  const opts = { ...DEFAULTS, routes: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--route") opts.routes.push(argv[++i]);
    else if (a === "--endpoint") opts.endpoint = argv[++i];
    else if (a === "--target-url") opts.targetUrl = argv[++i];
    else if (a === "--restore") opts.restore = argv[++i];
    else if (a === "--wait") opts.wait = Number(argv[++i]);
    else if (a === "--out") opts.out = argv[++i];
    else if (a === "--help" || a === "-h") opts.help = true;
    else throw new Error("未知参数：" + a);
  }
  if (!opts.routes.length) opts.routes.push(opts.targetUrl);
  if (!opts.restore) opts.restore = opts.targetUrl;
  return opts;
}

function request(endpoint, path, body) {
  const url = new URL(path, endpoint);
  const payload = body === undefined ? null : Buffer.from(JSON.stringify(body), "utf8");
  return new Promise((resolve, reject) => {
    const req = http.request(
      {
        hostname: url.hostname,
        port: url.port,
        path: url.pathname + url.search,
        method: payload ? "POST" : "GET",
        headers: payload ? { "content-type": "application/json", "content-length": payload.length } : {},
      },
      (res) => {
        const chunks = [];
        res.on("data", (c) => chunks.push(c));
        res.on("end", () => {
          const text = Buffer.concat(chunks).toString("utf8");
          try {
            resolve(JSON.parse(text));
          } catch {
            reject(new Error("桥返回非 JSON：" + text.slice(0, 200)));
          }
        });
      }
    );
    req.on("error", reject);
    if (payload) req.write(payload);
    req.end();
  });
}

// 收集器：文本节点 + 常见属性；返回 { path, lang, text, items }
const COLLECTOR = `(() => {
  const KEEP = ["opencode","go","claude","anthropic","openai","google","gemini","gpt","azure","aws","bedrock","vertex","xai","grok","meta","llama","mistral","deepseek","qwen","kimi","glm","zhipu","minimax","moonshot","byok","api","sdk","cli","url","http","https","json","html","css","utc","gmt","sso","mcp","ide","vs","code","npm","npx","curl","github","slack","zoom","hubspot","codex","pi","hermes","stripe","visa","mastercard","alipay","wechat","pay","link","upi","id","ids","ai","ml","llm","tokens","token"];
  const keep = new Set(KEEP);
  const skip = new Set(["SCRIPT","STYLE","NOSCRIPT","TEMPLATE","CODE","PRE","KBD","SAMP","TEXTAREA","SELECT","OPTION","CANVAS","SVG"]);
  const latinWord = /[A-Za-z]{2,}/;
  const idLike = /^[a-z0-9][a-z0-9._:/@-]*$/;
  const items = [];
  const push = (kind, value, el) => {
    const v = value.replace(/\\s+/g, " ").trim();
    if (!v || v.length < 3) return;
    if (!latinWord.test(v)) return;
    if (idLike.test(v)) return;
    const words = v.toLowerCase().match(/[a-z][a-z.'-]+/g) || [];
    const prose = words.filter((w) => !keep.has(w.replace(/[.']/g, "")));
    if (!prose.length) return;
    items.push({ kind, value: v, tag: el && el.tagName, cls: el ? String(el.className || "").slice(0, 40) : "" });
  };
  // 只统计用户真正能看到的文本：隐藏的 tab 面板、折叠区不翻译是设计如此
  // （切换过去时 MutationObserver 会补译），把它们算成“残留”会误导排查。
  const visible = (el) => (!el ? true : typeof el.checkVisibility !== "function" ? true : el.checkVisibility());
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = walker.nextNode())) {
    const el = n.parentElement;
    if (!el || skip.has(el.tagName)) continue;
    if (el.closest("#oc-zh-web-toggle")) continue;
    if (!visible(el)) continue;
    push("text", n.nodeValue || "", el);
  }
  for (const attr of ["title", "aria-label", "placeholder", "alt"]) {
    for (const el of document.querySelectorAll("[" + attr + "]")) {
      if (el.closest("#oc-zh-web-toggle")) continue;
      if (!visible(el)) continue;
      push(attr, el.getAttribute(attr) || "", el);
    }
  }
  const seen = new Set();
  const uniq = items.filter((o) => (seen.has(o.value) ? false : (seen.add(o.value), true)));
  return JSON.stringify({ path: location.pathname, lang: document.documentElement.lang, text: document.body ? document.body.innerText.length : 0, items: uniq });
})()`;

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    console.log("用法: node audit/tools/scan-residue.js [--route PATH ...] [--target-url SUBSTR] [--endpoint URL] [--wait MS] [--out FILE]");
    return;
  }
  const targets = await request(opts.endpoint, "/targets");
  const list = Array.isArray(targets) ? targets : targets.targets || [];
  const target = list.find((t) => String(t.url).includes(opts.targetUrl));
  if (!target) throw new Error("没有匹配 " + opts.targetUrl + " 的标签页；请先在浏览器里打开它");
  const attached = await request(opts.endpoint, "/attach", { targetId: target.id });
  const sessionId = attached.sessionId;
  if (!sessionId) throw new Error("attach 失败：" + JSON.stringify(attached).slice(0, 200));

  const cdp = (method, params) => request(opts.endpoint, "/cdp", { method, params, sessionId });
  const evaluate = async (expression) => {
    const r = await cdp("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
    if (!r || !r.result || !r.result.result) throw new Error("evaluate 失败：" + JSON.stringify(r).slice(0, 200));
    return r.result.result.value;
  };

  await cdp("Emulation.setFocusEmulationEnabled", { enabled: true });
  await cdp("Page.setWebLifecycleState", { state: "active" });

  const origin = new URL(target.url).origin;
  const results = [];
  for (const route of opts.routes) {
    const url = /^https?:/.test(route) ? route : origin + route;
    await cdp("Page.navigate", { url });
    await new Promise((r) => setTimeout(r, opts.wait));
    const raw = await evaluate(COLLECTOR);
    const parsed = JSON.parse(raw);
    results.push({ url, ...parsed });
    console.log("== " + parsed.path + "  lang=" + parsed.lang + "  text=" + parsed.text + "  残留=" + parsed.items.length);
    for (const it of parsed.items.slice(0, 40)) {
      console.log("   [" + it.kind + "] " + it.value.slice(0, 200));
    }
  }

  const restoreUrl = /^https?:/.test(opts.restore) ? opts.restore : origin + opts.restore;
  await cdp("Page.navigate", { url: restoreUrl });
  await cdp("Emulation.setFocusEmulationEnabled", { enabled: false });

  if (opts.out) {
    require("fs").writeFileSync(opts.out, JSON.stringify(results, null, 1), "utf8");
    console.log("[scan-residue] 写入 " + opts.out);
  }
}

main().catch((e) => {
  console.error("[scan-residue] " + e.message);
  process.exit(1);
});
