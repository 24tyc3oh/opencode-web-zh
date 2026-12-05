#!/usr/bin/env node
"use strict";

/**
 * Status 页面层测试。
 *
 * 校验三层：
 * 1) src/status.js 预翻译层：标题、状态合并、日期、时长、速度、FAQ 段落；
 * 2) src/status/dict.json 静态词条：导航、服务行、状态词、aria-label；
 * 3) src/status/rules.json 兜底规则：必须 ^...$ 全锚定且用 $1 捕获组。
 *
 * 然后用实页快照 data/captures/status-page-2026-11-21.html 做覆盖率检查：
 * 页面每个含英文的文本节点/属性，必须能被三层之一（或全局词库）处理，
 * 或在 ALLOW 白名单里（品牌、URL、代码按约定保留原文）。
 */

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.resolve(__dirname, "..");
const { translate } = require(path.join(root, "src", "status.js"));

const dict = JSON.parse(fs.readFileSync(path.join(root, "src", "status", "dict.json"), "utf8"));
const rules = JSON.parse(fs.readFileSync(path.join(root, "src", "status", "rules.json"), "utf8"));

const dictLower = {};
for (const key of Object.keys(dict)) dictLower[key.toLowerCase()] = dict[key];

// 全局词库（Console 层）里已有的通用词同样算覆盖，避免页面层重复维护。
const sandbox = { console: { log() {}, warn() {}, error() {} }, globalThis: null };
sandbox.globalThis = sandbox;
vm.runInNewContext(fs.readFileSync(path.join(root, "src", "local.js"), "utf8"), sandbox);
const GLOBAL_DICT = sandbox.OPENCODE_ZH_DICT || {};

// 按 LOCALIZATION-GUIDE：品牌、产品名、URL/命令、状态 API 路径保留原文。
const ALLOW = new Set(["OpenCode", "OpenCode Status", "X", "GitHub", "Anomaly", "©2026", "GET /api/status", "API", "UTC", "Go"]);

const failures = [];
let cases = 0;

function expect(input, expected) {
  cases += 1;
  const got = translate(input);
  if (got !== expected) failures.push({ kind: "case", input, expected, got });
}

// ---- 1. 固定用例：标题 ----
expect("Degraded performance · OpenCode Status", "性能下降 · OpenCode 状态");
expect("All systems operational · OpenCode Status", "所有系统运行正常 · OpenCode 状态");

// ---- 2. 状态合并与日期/时长 ----
expect("Degraded · Ongoing", "性能下降 · 进行中");
expect("Operational · Resolved", "运行正常 · 已解决");
expect("Started Nov 20, 20:46 UTC · 13 hr 14 min", "开始于 11 月 20 日 20:46 UTC · 已持续 13 小时 14 分钟");
expect("Started Nov 21, 09:12 UTC · 3 min so far", "开始于 11 月 21 日 09:12 UTC · 3 分钟至今");
expect("1 hr 20 min", "1 小时 20 分钟");
expect("59 min", "59 分钟");
expect("2 d 4 hr", "2 天 4 小时");
expect("Nov 21, 07:27–08:47 UTC", "11 月 21 日，07:27–08:47 UTC");
expect("Today, 12:00–15:00 UTC", "今天，12:00–15:00 UTC");
expect("Nov 21", "11 月 21 日");

// ---- 3. 事件行 / 方案行 / 服务条 ----
expect("Pay-as-you-go · Nov 21, 07:27–08:47 UTC", "按量付费 · 11 月 21 日，07:27–08:47 UTC");
expect("Go and Pay-as-you-go · Nov 21, 05:07–06:06 UTC", "Go、按量付费 · 11 月 21 日，05:07–06:06 UTC");
expect("Console API, status over the last 7 days", "控制台 API，最近 7 天的状态");
expect("Go models", "Go 模型");
expect("Pay-as-you-go models", "按量付费 模型");

// ---- 4. 速度 / 状态词 ----
expect("1.7 s · 141 tok/s", "1.7 秒 · 141 Token/秒");

// ---- 4b. 当天开始的事件与响应变慢描述 ----
expect("Started 03:01 UTC · 1 min", "开始于 03:01 UTC · 已持续 1 分钟");
expect("Started 03:01 UTC · 1 min so far", "开始于 03:01 UTC · 1 分钟至今");
expect("Responses are taking longer than usual to start.", "响应开始所需时间比平时更长。");
expect("Pay-as-you-go: gemini-4-carbon is seeing slower responses.", "按量付费：gemini-4-carbon 出现响应变慢。");
expect("Operational", "运行正常");
expect("No data", "暂无数据");

// ---- 5. noscript 与页脚碎片 ----
expect("Live updates need JavaScript.", "实时更新需要 JavaScript。");
expect("Read the status API", "改为读取状态 API");
expect("instead.", "。");
expect(". All rights reserved", "。保留所有权利");
expect("Yes.", "可以。");

// ---- 5b. 认领与折行：源码里的换行/弯引号不能让整句漏译 ----
expect("GET /api/status", "GET /api/status");
expect(
  " returns current status, incidents, and the last week’s\n    history in three-hour periods as JSON. No authentication is required.\n  ",
  "返回当前状态、事件，以及最近一周按三小时分段的历史记录，格式为 JSON。无需身份验证。"
);
cases += 1;
if (dict["OpenCode products"] !== "OpenCode 产品") {
  failures.push({ kind: "dict", input: "OpenCode products", expected: "OpenCode 产品", got: dict["OpenCode products"] });
}

// ---- 6. FAQ 段落：整段与折行都要命中 ----
const faq = [
  "Medians over the last five minutes, so half of responses were faster. The first number is the time to the",
  "first token, from when a request reaches us; the second is tokens per second while a response streams. A",
  "plan’s numbers cover the models it follows; open it to see each model’s. They appear once enough responses",
  "were measured. The rate includes reasoning tokens, so it reads higher for models that reason before they",
  "start streaming."
].join(" ");
cases += 1;
if (!translate(faq)) failures.push({ kind: "paragraph", input: "faq-redirect" });
cases += 1;
if (!translate(faq.replace(/ /g, "\n   "))) failures.push({ kind: "paragraph", input: "faq-redirect-wrapped" });

// ---- 7. 不越界：这些必须返回 null，交给引擎 ----
expect("0 models", null);
expect("Console", null);
expect("Settings", null);

// ---- 8. 规则文件格式 ----
if (!Array.isArray(rules) || rules.length === 0) {
  failures.push({ kind: "rules", input: "rules.json", expected: "非空数组" });
}
for (const rule of rules) {
  const src = rule[0];
  const rep = rule[1];
  if (!/^\^.*\$$/.test(src)) failures.push({ kind: "rule", input: src, expected: "全锚定 ^...$" });
  if (typeof rep !== "string" || rep.indexOf("$1") < 0) failures.push({ kind: "rule", input: src, expected: "使用 $1 捕获组" });
  try {
    new RegExp(src);
  } catch (err) {
    failures.push({ kind: "rule", input: src, expected: "正则可编译" });
  }
}

// ---- 9. 实页覆盖率 ----
const capture = path.join(root, "data", "captures", "status-page-2026-11-21.html");
const uncovered = [];
let checked = 0;

if (!fs.existsSync(capture)) {
  failures.push({ kind: "capture", input: capture, expected: "实页快照存在" });
} else {
  const html = fs
    .readFileSync(capture, "utf8")
    .replace(/<script[\s\S]*?<\/script>/gi, "\n")
    .replace(/<style[\s\S]*?<\/style>/gi, "\n")
    // 先把源码里的折行压成空格，再按标签切分，才能还原真实文本节点
    .replace(/[\s\u00a0]+/g, " ");

  const attrs = [];
  const attrRe = /(?:aria-label|title|alt)="([^"]*)"/g;
  let m;
  while ((m = attrRe.exec(html))) {
    if (/[A-Za-z]/.test(m[1])) attrs.push(m[1]);
  }

  const decoded = html
    .replace(/<[^>]+>/g, "\n")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&rsquo;/g, "\u2019")
    .replace(/&lsquo;/g, "\u2018")
    .replace(/&mdash;/g, "\u2014")
    .replace(/&ndash;/g, "\u2013")
    .replace(/&hellip;/g, "\u2026");

  const segments = decoded
    .split("\n")
    .map((line) => line.replace(/[\s\u00a0]+/g, " ").trim())
    .filter((line) => line && /[A-Za-z]/.test(line));

  const seen = new Set();
  for (const item of segments.concat(attrs)) {
    if (seen.has(item)) continue;
    seen.add(item);
    checked += 1;
    if (ALLOW.has(item)) continue;
    if (translate(item)) continue;
    if (dict[item] || dictLower[item.toLowerCase()]) continue;
    if (GLOBAL_DICT[item]) continue;
    if (rules.some((rule) => new RegExp(rule[0]).test(item))) continue;
    uncovered.push(item);
  }
}

for (const item of failures) console.error("[status] FAIL: " + JSON.stringify(item));
if (uncovered.length) {
  console.error("[status] 未覆盖 " + uncovered.length + " 条：");
  for (const item of uncovered) console.error("  - " + JSON.stringify(item));
}
if (failures.length || uncovered.length) {
  console.error("[status] checked=" + checked + " failures=" + failures.length + " uncovered=" + uncovered.length);
  process.exit(1);
}
console.log("[status] ok: cases=" + cases + " rules=" + rules.length + " coverage=" + checked);
