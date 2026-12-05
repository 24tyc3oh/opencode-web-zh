/*
 * 本地 Chrome DevTools Protocol 小工具。
 *
 * 用途：直接连接已经开启远程调试的 Chrome，附着到指定 target，
 * 在真实页面/真实 Tampermonkey 环境下执行脚本、重载和采样。
 *
 * 依赖：ws。优先使用工作区 node_modules，其次使用
 * %TEMP%\opencode\cdp\node_modules\ws。
 *
 * 环境变量：
 *   OC_CDP_USER_DATA_DIR  Chrome user-data-dir，默认
 *                         D:\Program Files\Chrome\x64\Data
 *
 * CLI：
 *   node audit/tools/cdp.js targets
 *   node audit/tools/cdp.js eval <targetId> "<expression>"
 *   node audit/tools/cdp.js reload <targetId>
 */
"use strict";

const fs = require("fs");
const os = require("os");
const path = require("path");

function loadWs() {
  try {
    return require("ws");
  } catch (e) {
    const fallback = path.join(os.tmpdir(), "opencode", "cdp", "node_modules", "ws");
    return require(fallback);
  }
}

const WebSocket = loadWs();

function getUserDataDir() {
  return process.env.OC_CDP_USER_DATA_DIR || "D:\\Program Files\\Chrome\\x64\\Data";
}

function getBrowserWsUrl() {
  const file = path.join(getUserDataDir(), "DevToolsActivePort");
  const lines = fs.readFileSync(file, "utf8").trim().split(/\r?\n/);
  if (!lines[0] || !lines[1]) throw new Error("Invalid DevToolsActivePort: " + file);
  return "ws://127.0.0.1:" + lines[0] + lines[1];
}

class CDP {
  constructor(url) {
    this.url = url || getBrowserWsUrl();
    this.ws = null;
    this.nextId = 0;
    this.pending = new Map();
  }

  connect() {
    return new Promise((resolve, reject) => {
      const ws = new WebSocket(this.url);
      this.ws = ws;
      const timer = setTimeout(() => reject(new Error("CDP connect timeout")), 8000);
      ws.on("open", () => {
        clearTimeout(timer);
        resolve(this);
      });
      ws.on("message", (data) => {
        let msg;
        try {
          msg = JSON.parse(String(data));
        } catch (e) {
          return;
        }
        if (!msg.id) return;
        const entry = this.pending.get(msg.id);
        if (!entry) return;
        this.pending.delete(msg.id);
        if (msg.error) entry.reject(new Error(msg.error.message || JSON.stringify(msg.error)));
        else entry.resolve(msg.result);
      });
      ws.on("error", (err) => {
        clearTimeout(timer);
        reject(err);
      });
    });
  }

  send(method, params, sessionId) {
    const id = ++this.nextId;
    const payload = { id, method, params: params || {} };
    if (sessionId) payload.sessionId = sessionId;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify(payload));
    });
  }

  async listTargets() {
    const r = await this.send("Target.getTargets");
    return r.targetInfos;
  }

  async attach(targetId, flatten) {
    const r = await this.send("Target.attachToTarget", {
      targetId,
      flatten: flatten !== false,
    });
    return r.sessionId;
  }

  async evaluate(sessionId, expression, opts) {
    const r = await this.send("Runtime.evaluate", {
      expression,
      awaitPromise: true,
      returnByValue: true,
      userGesture: true,
      ...(opts || {}),
    }, sessionId);
    if (r.exceptionDetails) {
      throw new Error(r.exceptionDetails.text || "Runtime.evaluate failed");
    }
    return r.result ? r.result.value : undefined;
  }

  async reload(sessionId, ignoreCache) {
    await this.send("Page.reload", { ignoreCache: !!ignoreCache }, sessionId);
  }

  close() {
    if (this.ws) {
      try { this.ws.close(); } catch (e) { /* ignore */ }
    }
  }
}

function findPageTarget(targets, match) {
  const pages = targets.filter((t) => t.type === "page");
  if (typeof match === "function") return pages.find(match);
  if (typeof match === "string") {
    return pages.find((t) => t.targetId === match) ||
      pages.find((t) => t.url.includes(match)) ||
      pages.find((t) => t.title.includes(match));
  }
  return pages[0];
}

async function main() {
  const [cmd, arg1, arg2] = process.argv.slice(2);
  const cdp = new CDP();
  await cdp.connect();
  try {
    if (!cmd || cmd === "targets") {
      const targets = await cdp.listTargets();
      console.log(JSON.stringify(targets.map((t) => ({
        targetId: t.targetId,
        type: t.type,
        title: t.title,
        url: t.url,
        browserContextId: t.browserContextId,
      })), null, 2));
      return;
    }
    if (cmd === "eval") {
      if (!arg1 || !arg2) throw new Error("usage: cdp.js eval <targetId> <expression>");
      const sessionId = await cdp.attach(arg1);
      console.log(JSON.stringify(await cdp.evaluate(sessionId, arg2), null, 2));
      return;
    }
    if (cmd === "reload") {
      if (!arg1) throw new Error("usage: cdp.js reload <targetId>");
      const sessionId = await cdp.attach(arg1);
      await cdp.reload(sessionId, true);
      console.log("reloading", arg1);
      return;
    }
    throw new Error("unknown command: " + cmd);
  } finally {
    cdp.close();
  }
}

if (require.main === module) {
  main().catch((e) => {
    console.error(e && e.stack || e);
    process.exit(1);
  });
}

module.exports = { CDP, getBrowserWsUrl, findPageTarget };
