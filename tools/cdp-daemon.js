/*
 * 常驻 CDP 调试通道。
 *
 * 连接一次 Chrome 远程调试端口，保持 WebSocket，对外提供本地 HTTP 接口：
 *   GET  /health
 *   GET  /targets
 *   POST /cdp     { targetId?, method, params? }
 *   POST /eval    { targetId, expression }
 *   POST /reload  { targetId, ignoreCache? }
 *
 * 只绑定 127.0.0.1:8790。该文件只用于本地审计，不进入 dist。
 */
"use strict";

const http = require("http");
const { CDP } = require("./cdp.js");

const PORT = Number(process.env.OC_CDP_DAEMON_PORT || 8791);
let cdp = null;
let connecting = null;
const sessions = new Map();

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getCdp() {
  if (cdp && cdp.ws && cdp.ws.readyState === 1) return cdp;
  if (connecting) return connecting;
  connecting = (async () => {
    let lastErr = null;
    for (let i = 0; i < 8; i++) {
      try {
        const next = new CDP();
        await next.connect();
        if (cdp) {
          try { cdp.close(); } catch (e) { /* ignore */ }
        }
        cdp = next;
        sessions.clear();
        next.ws.on("close", () => {
          if (cdp === next) cdp = null;
          sessions.clear();
        });
        return next;
      } catch (e) {
        lastErr = e;
        await sleep(500);
      }
    }
    throw lastErr || new Error("CDP connect failed");
  })();
  try {
    return await connecting;
  } finally {
    connecting = null;
  }
}

async function attach(targetId) {
  if (sessions.has(targetId)) return sessions.get(targetId);
  const client = await getCdp();
  const sessionId = await client.attach(targetId);
  sessions.set(targetId, sessionId);
  return sessionId;
}

async function runCdp(targetId, method, params) {
  const client = await getCdp();
  if (!targetId) return client.send(method, params);
  const sessionId = await attach(targetId);
  try {
    return await client.send(method, params, sessionId);
  } catch (e) {
    // 页面切换/导航后 session 可能失效，重建一次。
    sessions.delete(targetId);
    const retrySession = await attach(targetId);
    return client.send(method, params, retrySession);
  }
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > 2 * 1024 * 1024) {
        reject(new Error("body too large"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      const raw = Buffer.concat(chunks).toString("utf8");
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch (e) {
        reject(new Error("invalid JSON body"));
      }
    });
    req.on("error", reject);
  });
}

function sendJson(res, code, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(code, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
    "content-length": Buffer.byteLength(body),
  });
  res.end(body);
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, "http://127.0.0.1");
    if (req.method === "GET" && url.pathname === "/health") {
      const connected = !!(cdp && cdp.ws && cdp.ws.readyState === 1);
      return sendJson(res, 200, { ok: true, connected, port: PORT });
    }
    if (req.method === "GET" && url.pathname === "/targets") {
      const client = await getCdp();
      const targets = await client.listTargets();
      return sendJson(res, 200, {
        ok: true,
        targets: targets.map((t) => ({
          targetId: t.targetId,
          type: t.type,
          title: t.title,
          url: t.url,
          browserContextId: t.browserContextId,
        })),
      });
    }
    if (req.method === "POST" && url.pathname === "/cdp") {
      const body = await readBody(req);
      if (!body.method) throw new Error("method required");
      const result = await runCdp(body.targetId, body.method, body.params || {});
      return sendJson(res, 200, { ok: true, result });
    }
    if (req.method === "POST" && url.pathname === "/eval") {
      const body = await readBody(req);
      if (!body.targetId || !body.expression) throw new Error("targetId and expression required");
      const client = await getCdp();
      const sessionId = await attach(body.targetId);
      const result = await client.evaluate(sessionId, body.expression);
      return sendJson(res, 200, { ok: true, result });
    }
    if (req.method === "POST" && url.pathname === "/reload") {
      const body = await readBody(req);
      if (!body.targetId) throw new Error("targetId required");
      const result = await runCdp(body.targetId, "Page.reload", { ignoreCache: !!body.ignoreCache });
      return sendJson(res, 200, { ok: true, result });
    }
    return sendJson(res, 404, { ok: false, error: "not found" });
  } catch (e) {
    return sendJson(res, 500, { ok: false, error: String((e && e.stack) || e) });
  }
});

server.listen(PORT, "127.0.0.1", () => {
  console.log("CDP daemon listening on http://127.0.0.1:" + PORT);
});

process.on("SIGTERM", () => {
  if (cdp) cdp.close();
  server.close(() => process.exit(0));
});
