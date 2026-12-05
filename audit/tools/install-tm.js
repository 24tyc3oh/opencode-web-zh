#!/usr/bin/env node
// 把 dist/ 里的用户脚本覆盖安装到本机 Tampermonkey，并回读「已安装版本」核对。
// 用法：node audit/tools/install-tm.js [--version 0.2.13]
// 依赖：本机 Chrome 的常驻 CDP 桥 http://127.0.0.1:8797（见 ISSUES.md I-008）。
// 行为：8798 起静态服务（端口被占用时直接复用）→ 开标签页到 .user.js → TM 拦截显示安装页
//       → 读「已安装版本」，与 dist 的 @version 不同才点「更新 / 安装」，相同则报告已是最新。
const http = require("http");
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..", "..");
const DIST = path.join(ROOT, "dist");
const SCRIPT = path.join(DIST, "opencode-console-zh.user.js");
const BRIDGE = "http://127.0.0.1:8797";
const PORT = 8798;
// 每次跑用随机端口 + 带时间戳的文件名：TM 的更新页按 URL 走 HTTP 缓存，
// 同一个 URL 会拿到旧内容（表现为「点了更新但装的还是旧版」），换 URL 才真正取到新 dist
let SCRIPT_URL = "";

function bridge(p, body) {
  return new Promise((res, rej) => {
    const u = new URL(p, BRIDGE);
    const payload = body === undefined ? null : Buffer.from(JSON.stringify(body));
    const r = http.request({
      hostname: u.hostname, port: u.port, path: u.pathname,
      method: payload ? "POST" : "GET",
      headers: payload ? { "content-type": "application/json", "content-length": payload.length } : {},
    }, (rs) => {
      const ch = [];
      rs.on("data", (c) => ch.push(c));
      rs.on("end", () => { try { res(JSON.parse(Buffer.concat(ch).toString())); } catch (e) { rej(new Error("non-json: " + Buffer.concat(ch).toString().slice(0, 200))); } });
    });
    r.on("error", rej);
    if (payload) r.write(payload);
    r.end();
  });
}

function serve() {
  const types = { ".js": "text/javascript; charset=utf-8", ".json": "application/json; charset=utf-8", ".zip": "application/zip" };
  const s = http.createServer((req, res) => {
    const p = decodeURIComponent(req.url.split("?")[0]);
    const file = /\.user\.js$/.test(p) ? SCRIPT : path.join(DIST, p === "/" ? "/opencode-console-zh.user.js" : p);
    fs.readFile(file, (err, buf) => {
      if (err) { res.writeHead(404); res.end("not found"); return; }
      res.writeHead(200, {
        "content-type": types[path.extname(file)] || "application/octet-stream",
        "content-length": buf.length,
        "cache-control": "no-store, no-cache, must-revalidate",
        pragma: "no-cache",
      });
      res.end(buf);
    });
  });
  return new Promise((res) => {
    s.on("error", () => res(null));
    s.listen(0, "127.0.0.1", () => {
      const port = s.address().port;
      SCRIPT_URL = "http://127.0.0.1:" + port + "/opencode-console-zh-" + Date.now() + ".user.js";
      res(s);
    });
  });
}

// 本机可能同时开着多个 Chrome 窗口/配置，每个都是独立的 browserContext，装的是不同的 TM。
// 不指定 context 时 Target.createTarget 会落到「最后聚焦的那个窗口」，于是脚本被装进别的窗口的 TM
// （表现为安装页显示「即将降级」并把 installed 读成 2.6.0 —— 那是另一套 TM 里的旧脚本）。
// 这里先找出用户正在用的那个 context（含 opencode.ai 控制台标签页的那个），把安装页开在同一个窗口里。
async function pickContext() {
  const argIdx = process.argv.indexOf("--context");
  if (argIdx > 0 && process.argv[argIdx + 1]) return process.argv[argIdx + 1];
  const res = await bridge("/cdp", { method: "Target.getTargets" });
  const pages = (res.result && res.result.targetInfos || []).filter((t) => t.type === "page");
  const score = (t) => (/opencode\.ai\/console/.test(t.url) ? 2 : 0) + (/[\u4e00-\u9fa5]/.test(t.title || "") ? 1 : 0);
  const best = pages.filter((t) => t.browserContextId && score(t) > 0).sort((a, b) => score(b) - score(a))[0];
  return best ? best.browserContextId : null;
}

async function openAndRead(ctx) {
  const params = { url: SCRIPT_URL };
  if (ctx) params.browserContextId = ctx;
  const created = await bridge("/cdp", { method: "Target.createTarget", params });
  const targetId = created.result.targetId;
  await new Promise((r) => setTimeout(r, 6000));
  const att = await bridge("/attach", { targetId });
  const sid = att.sessionId || att;
  const cdp = (m, p) => bridge("/cdp", { method: m, params: p || {}, sessionId: sid });
  const readPage = async () => {
    const r = await cdp("Runtime.evaluate", {
      expression: "JSON.stringify({href:location.href,title:document.title,text:(document.body?document.body.innerText:'').slice(0,800)})",
      returnByValue: true,
    });
    const raw = (r.result && r.result.result && r.result.result.value) || "null";
    const page = JSON.parse(raw) || { href: "", title: "", text: "" };
    if (!page.text) page.text = "";
    return page;
  };
  // TM 打开安装页是异步的：空页/白屏时重试，最多 4 次
  let page = await readPage();
  for (let i = 0; i < 4 && !page.text; i++) {
    await new Promise((r) => setTimeout(r, 3000));
    page = await readPage();
  }
  if (!page.text) console.log("空页诊断: href=" + page.href + " title=" + page.title);
  return { targetId, sid, cdp, page };
}

(async () => {
  const wantArg = process.argv.indexOf("--version");
  const distText = fs.readFileSync(SCRIPT, "utf8");
  const distVersion = (distText.match(/@version\s+(\S+)/) || [])[1];
  const want = wantArg > 0 ? process.argv[wantArg + 1] : distVersion;
  if (!distVersion) throw new Error("读不到 dist 的 @version");
  if (want !== distVersion) throw new Error("dist 版本 " + distVersion + " 与期望 " + want + " 不一致");

  const ctx = await pickContext();
  if (ctx) console.log("target context=" + ctx);
  else console.log("target context=<default>（没找到 opencode.ai 标签页，按默认窗口开）");
  const srv = await serve();
  const first = await openAndRead(ctx);
  const installed = (first.page.text.match(/已安装版本\s*\nv?([0-9.]+)/) || [])[1] || null;
  // TM 的按钮是 <input class="button install" value="更新">，body 文本里还有「安装」标签页字样，
  // 所以按元素 value 取按钮，不能靠正文文字
  const btnRes = await first.cdp("Runtime.evaluate", {
    expression: "JSON.stringify(Array.from(document.querySelectorAll('input.button,button')).map(function(e){return {tag:e.tagName,value:(e.value||e.textContent||'').replace(/\\s+/g,' ').trim(),cls:String(e.className||'')}}).filter(function(x){return x.value&&!/取消|禁用/.test(x.value)}))",
    returnByValue: true,
  });
  const btnList = JSON.parse((btnRes.result && btnRes.result.result && btnRes.result.result.value) || "[]");
  const buttons = btnList.map((b) => b.value);
  console.log(JSON.stringify({ distVersion, installed, page: first.page.title, buttons }));

  const force = process.argv.includes("--force");
  if (installed === distVersion && !force) {
    console.log("已是最新 " + distVersion + "，不重复安装（避免 TM 重置脚本设置）；改了 dist 但版本号没动时加 --force");
    await bridge("/cdp", { method: "Target.closeTarget", params: { targetId: first.targetId } });
    if (srv) srv.close();
    return;
  }

  // 装到的 TM 里若已有一个「版本号更高」的同名脚本，说明安装页开错了窗口（别的 Chrome 配置/别的 TM）。
  // 这种情况下点「降级」会把那个窗口里的旧脚本顶掉，所以直接报错退出，让人用 --context 指定窗口。
  const vnum = (v) => String(v || "").split(".").map((n) => parseInt(n, 10) || 0);
  const vcmp = (a, b) => {
    const A = vnum(a), B = vnum(b);
    for (let i = 0; i < Math.max(A.length, B.length); i++) { const d = (A[i] || 0) - (B[i] || 0); if (d) return d; }
    return 0;
  };
  if (installed && vcmp(installed, distVersion) > 0 && !process.argv.includes("--allow-downgrade")) {
    await bridge("/cdp", { method: "Target.closeTarget", params: { targetId: first.targetId } });
    if (srv) srv.close();
    throw new Error("安装页落到了别的窗口/别的 TM：那里装的是 " + installed + "，比 dist 的 " + distVersion + " 更新。"
      + "用 --context <browserContextId> 指定窗口（先跑 Target.getTargets 找含 opencode.ai 标签页的那个 context）");
  }

  // --allow-downgrade 时 TM 的安装页只给「降级」按钮（2.6.0 是旧编号，等价于 0.2.6）
  const label = (process.argv.includes("--allow-downgrade") ? ["降级"] : []).concat(["更新", "重新安装", "安装"]).find((t) => buttons.includes(t)) || null;
  if (!label) throw new Error("TM 安装页没有「更新/安装」按钮，页面：" + first.page.title);
  // TM 的 ask.html 按钮里还嵌着 <span>，innerText 会带多余空白，所以按 textContent 归一化匹配
  const clicked = await first.cdp("Runtime.evaluate", {
    expression: "(function(){var t=" + JSON.stringify(label) + ";" +
      "var norm=function(s){return (s||'').replace(/\\s+/g,' ').trim()};" +
      "var inputs=Array.prototype.slice.call(document.querySelectorAll('input.button,button'));" +
      "var ib=inputs.filter(function(e){return norm(e.value)===t})[0];if(ib){ib.click();return 'clicked-input'} " +
      "var els=Array.prototype.slice.call(document.querySelectorAll('button,a,input[type=button],input[type=submit]'));" +
      "var hit=els.filter(function(e){return norm(e.textContent)===t||norm(e.value)===t});" +
      "if(!hit.length){var wrap=Array.prototype.slice.call(document.querySelectorAll('*')).filter(function(e){return e.children.length<=2&&norm(e.textContent)===t});if(wrap.length){hit=wrap}} " +
      "if(!hit.length)return 'no-button';var el=hit[0].closest('button,a')||hit[0];el.scrollIntoView({block:'center'});el.click();return 'clicked:'+t})()",
    returnByValue: true,
  });
  console.log("click=" + JSON.stringify(clicked.result && clicked.result.result && clicked.result.result.value));
  await new Promise((r) => setTimeout(r, 6000));

  // 回读确认：重开安装页应显示「已安装版本 v<want>」
  const second = await openAndRead(ctx);
  const now = (second.page.text.match(/已安装版本\s*\nv?([0-9.]+)/) || [])[1] || null;
  console.log(JSON.stringify({ verifiedInstalled: now, page: second.page.title, ok: now === want }));
  await bridge("/cdp", { method: "Target.closeTarget", params: { targetId: second.targetId } });
  if (srv) srv.close();
  if (now !== want) process.exitCode = 1;
})().catch((e) => { console.log(JSON.stringify({ error: String(e) })); process.exit(1); });