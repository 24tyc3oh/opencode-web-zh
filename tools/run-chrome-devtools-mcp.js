/*
 * chrome-devtools-mcp 启动包装器。
 *
 * 本机使用的是便携版 Chrome，user-data-dir 不是 Chrome 默认目录，
 * 而且 Chrome 154 的 chrome://inspect 远程调试只暴露浏览器 WebSocket
 * 端点，/json/version 返回 404，因此不能用 --autoConnect 或 --browserUrl。
 *
 * 这里从 DevToolsActivePort 读取当前端口和浏览器 WS 路径，再用
 * --wsEndpoint 启动 chrome-devtools-mcp。Chrome 每次重启远程调试后
 * 浏览器 ID 会变化，重启 MCP 客户端即可。
 *
 * 环境变量：
 *   OC_CDP_USER_DATA_DIR  Chrome user-data-dir，默认
 *                         D:\Program Files\Chrome\x64\Data
 *   OC_CDP_MCP_BIN        chrome-devtools-mcp 可执行文件，默认用 npx
 */
"use strict";

const { spawn } = require("child_process");
const fs = require("fs");
const path = require("path");

function getBrowserWsUrl() {
  const dir = process.env.OC_CDP_USER_DATA_DIR || "D:\\Program Files\\Chrome\\x64\\Data";
  const file = path.join(dir, "DevToolsActivePort");
  if (!fs.existsSync(file)) {
    throw new Error("DevToolsActivePort not found: " + file + " (open chrome://inspect/#remote-debugging first)");
  }
  const lines = fs.readFileSync(file, "utf8").trim().split(/\r?\n/);
  if (!lines[0] || !lines[1]) throw new Error("Invalid DevToolsActivePort: " + file);
  return "ws://127.0.0.1:" + lines[0] + lines[1];
}

let wsUrl;
try {
  wsUrl = getBrowserWsUrl();
} catch (e) {
  console.error("[oc-zh] " + e.message);
  process.exit(1);
}

const extraArgs = process.argv.slice(2);
const args = [
  "--yes",
  "chrome-devtools-mcp@latest",
  "--wsEndpoint=" + wsUrl,
  "--no-usage-statistics",
  ...extraArgs,
];

console.error("[oc-zh] chrome-devtools-mcp -> " + wsUrl);

const child = spawn(
  process.env.OC_CDP_MCP_BIN || (process.platform === "win32" ? "npx.cmd" : "npx"),
  args,
  {
    stdio: "inherit",
    windowsHide: true,
    shell: process.platform === "win32",
  }
);

child.on("error", (e) => {
  console.error("[oc-zh] failed to start chrome-devtools-mcp: " + e.message);
  process.exit(1);
});
child.on("exit", (code, signal) => {
  if (signal) process.kill(process.pid, signal);
  else process.exit(code == null ? 0 : code);
});

for (const sig of ["SIGINT", "SIGTERM"]) {
  process.on(sig, () => {
    try { child.kill(sig); } catch (e) { /* ignore */ }
  });
}
