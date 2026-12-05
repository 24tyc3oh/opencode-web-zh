/**
 * 产物生成：npm run build 的第 3 步。
 *
 * 输入：
 * - src/local.js            build-dict.js 合并好的词库/规则
 * - src/main.user.js         引擎（头部 ==UserScript== 与本体重组）
 * - src/pages.json           已启用页面：决定 @match、manifest matches、预翻译层
 * - src/<page>.pre 声明的文件 页面预翻译层（当前是 status.js）
 * - data/dict-stats.json     词条/规则计数（仅用于日志与文档核对）
 *
 * 输出：
 * - dist/opencode-console-zh.user.js      自包含油猴脚本
 * - dist/extension/{content.js,manifest.json}  MV3 扩展
 * - dist/opencode-console-zh-extension.zip（PowerShell 压缩，哈希每次可能不同）
 * - audit/build/ 同名副本，供本地测试服务器使用
 *
 * 顺序约定：预翻译层必须排在 local.js 之后、main.user.js 之前——
 * 引擎在 trCoreUncached 的词库查询前遍历全局 OPENCODE_ZH_PRE，
 * 页面层才能“认领”动态组合文本（日期/时长/状态拼接），不被通用词库拆碎。
 */
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");
const { loadPages, enabledPages, enabledMatches, excludedPatterns, scopeEntries } = require("./lib/pages");

const root = path.resolve(__dirname, "..", "..");
const srcDir = path.join(root, "audit", "src");
const distDir = path.join(root, "dist");
const extDir = path.join(distDir, "extension");
const stats = JSON.parse(fs.readFileSync(path.join(root, "audit", "data", "dict-stats.json"), "utf8"));
const pages = loadPages();
const enabled = enabledPages(pages);
const matches = enabledMatches(pages);
const excludes = excludedPatterns(pages);
const scopes = scopeEntries(pages);
if (matches.length === 0) throw new Error("pages.json 没有启用任何页面，无法生成 manifest");

// 页面预翻译层：只有 enabled=true 且声明了 pre 的页面才打包。
// 放在 local.js 之后、main.user.js 之前；引擎接入后会在词库查询前调用。
const preScripts = enabled
  .filter(([, page]) => page.pre)
  .map(([id, page]) => ({
    id,
    code: fs.readFileSync(path.join(srcDir, page.pre), "utf8").replace(/\r\n?/g, "\n").trimEnd(),
  }));
const preBundle = preScripts.length
  ? `\n\n/* ==================== 页面预翻译层 ==================== */\n${preScripts
      .map((item) => `/* --- ${item.id} --- */\n${item.code}`)
      .join("\n\n")}\n`
  : "";

// 页面作用域：命中 paths 的页面只译 scope 选择器覆盖的部分。
// 注入到词库之后、引擎之前；引擎从 globalThis.OPENCODE_ZH_SCOPES 读取。
// 站点语言路由：pages.json 的 pages.site.zhRoutes（英文路径 ↔ 官方中文路径）。
// 注入到词库之后、引擎之前；引擎从 globalThis.OPENCODE_ZH_ROUTES 读取。
const zhRoutes = (enabledPages(pages).find(([id]) => id === "site") || [])[1];
const routeList = (zhRoutes && zhRoutes.zhRoutes) || [];
const routeBundle = routeList.length
  ? `\n\n/* ==================== 站点语言路由 ==================== */\n// 由 pages.json 的 pages.site.zhRoutes 生成：命中这些路径时整页换成官方中文版，不翻译。\nglobalThis.OPENCODE_ZH_ROUTES = ${JSON.stringify(routeList, null, 2)};\n`
  : "";

const scopeBundle = scopes.length
  ? `\n\n/* ==================== 页面作用域（白名单） ==================== */\n// 由 pages.json 的 scopes 生成：命中的 path 只翻译 scope 选择器，其余正文保持英文。\nglobalThis.OPENCODE_ZH_SCOPES = ${JSON.stringify(scopes, null, 2)};\n`
  : "";

const local = fs.readFileSync(path.join(srcDir, "local.js"), "utf8").replace(/\r\n?/g, "\n").trimEnd();
const main = fs.readFileSync(path.join(srcDir, "main.user.js"), "utf8").replace(/\r\n?/g, "\n");
const headerEnd = main.indexOf("// ==/UserScript==");
if (headerEnd < 0) throw new Error("userscript metadata block not found");
const header = main.slice(0, headerEnd + "// ==/UserScript==".length);
const body = main.slice(headerEnd + "// ==/UserScript==".length).trim();

const version = (header.match(/@version\s+([^\s]+)/) || [])[1] || "0.0.0";
const description =
  "独立重写版（非原版更新）：将 opencode.ai/console 与 opencode.ai/status 界面自动翻译为简体中文，覆盖导航、按钮、表单、提示、动态内容与弹窗，支持 SPA 动态渲染，可随时一键切换中英文。词库已内置，无远程依赖。";

const banner = `/*!
 * OpenCode Console 中文界面（独立版） v${version}
 * 独立重写版，不是 pooneyy 原版的更新。
 * 词库与翻译引擎已打包在本文件中，不依赖任何远程脚本。
 * 词库来源：pooneyy 原版词库（AGPL-3.0）与 Console 官方 zh-CN 词条。
 */
`;

const userscript = `${header}

${banner}
/* ==================== 内置词库 ==================== */
${local}${routeBundle}${scopeBundle}${preBundle}

/* ==================== 翻译引擎 ==================== */
${body}
`;

const contentScript = `${banner}
/* ==================== 内置词库 ==================== */
${local}${routeBundle}${scopeBundle}${preBundle}

/* ==================== 翻译引擎 ==================== */
${body}
`;

const manifest = {
  manifest_version: 3,
  name: "OpenCode Console 中文界面（独立版）",
  short_name: "OC 中文独立版",
  version: version.replace(/[^0-9.]/g, "") || "2.1.0",
  description,
  content_scripts: [
    {
      // matches 由 audit/src/pages.json 生成；不要在这里手写，避免与 userscript @match 漂移。
      matches,
      // exclude_matches 由 pages.json 顶层 excludes 生成。
      ...(excludes.length ? { exclude_matches: excludes } : {}),
      js: ["content.js"],
      run_at: "document_start",
      all_frames: false,
    },
  ],
};

fs.mkdirSync(extDir, { recursive: true });
fs.writeFileSync(path.join(distDir, "opencode-console-zh.user.js"), userscript, "utf8");
fs.writeFileSync(path.join(extDir, "content.js"), contentScript, "utf8");
fs.writeFileSync(path.join(extDir, "manifest.json"), JSON.stringify(manifest, null, 2) + "\n", "utf8");

const readme = `# OpenCode Console 中文界面（独立版） v${version}

本目录包含独立重写版的两种安装包，共用同一翻译引擎和词库（${stats.finalDict} 条词条、${stats.finalRules} 条动态规则）。本版不是 pooneyy 原版的更新，使用独立名称、命名空间、存储键和按钮 ID，可与原版同时安装。

## 与原版共存 / 对比测试

- 油猴脚本在管理器中显示为“OpenCode Console 中文界面（独立版）”，不会覆盖或更新原版。
- 存储键为 \`oc-zh-web-enabled\` 和 \`oc-zh-web-btn-hidden\`，与原版隔离。
- 两个脚本同时启用会重复翻译同一页面；做 A/B 对比时请只启用其中一个。

## 功能

- 自动翻译导航、按钮、表格、表单、提示、报错、空状态、抽屉、弹窗和路由切换。
- 支持动态内容：成员/请求/Token/模型数量、相对时间、金额、额度、预算、进度和状态。
- 保留品牌、模型 ID、邮箱、API 地址和代码命令的英文原文。
- 右下角悬浮按钮一键切换中英文；可双击隐藏，或按 Alt+Shift+H 显示/隐藏。
- Alt+Shift+Z 切换中英文；切换回英文时只恢复仍处于译文状态的文本，不覆盖页面新内容。
- 词库内置，不发起任何网络请求。
- v2.1.0 优化：移除远程词库等待、规则前缀索引、属性批处理和观察器合批去重；模型页首次全量翻译约 50–78ms，单次大 batch 约 46ms。
- v2.3.9 起在 \`document-start\` 安装页面主世界标题钩子：页内路由切换的标签页标题不再先显示英文；整页重载仍可能看到一次 HTML 自带的英文标题窗口（约 0.2–0.3 秒）。
- v2.3.10 修复“连接客户端”等标签组的中文标签变窄后，白色活动指示条仍按英文宽度显示的问题：已翻译标签组改为内容宽度，指示条按当前标签文字重新测量并对齐。

## 1. 油猴脚本

文件：\`opencode-console-zh.user.js\`

- 安装 Tampermonkey / Violentmonkey。
- 打开脚本文件，或把文件拖入扩展的脚本管理页面。
- 打开 https://opencode.ai/console 后自动生效。
- 脚本已内置词库与规则，不再使用 \`@require\` 远程依赖。

## 2. Chromium 扩展（Manifest V3）

目录：\`extension/\`，压缩包：\`opencode-console-zh-extension.zip\`

开发/侧载：

1. 打开 \`chrome://extensions\`（Edge 为 \`edge://extensions\`）。
2. 开启“开发者模式”。
3. 选择“加载已解压的扩展程序”，指向本目录下的 \`extension/\`。
4. 打开或刷新 OpenCode Console。

说明：扩展只声明 Console 页面的内容脚本，不申请额外的主机权限、后台服务或存储权限。Chrome 应用商店之外分发的 CRX 会被浏览器限制，直接双击 CRX 通常无法安装；请使用“加载已解压的扩展程序”，或自行用企业策略/商店上架。

## 翻译范围

已验证页面：动态、用量、排行榜、日志、审计、Go、模型、提供商、控制、策略/预留创建、设置（常规、成员、服务账号、账单、安全、隐私）及账单抽屉、支付方式、邀请成员、SSO、服务账号创建、搜索面板等弹窗。

以下内容按设计保留英文：OpenCode、Go / Go Plus / Go Teams、提供商与模型名称、模型 ID、邮箱、API 地址、代码与命令、第三方品牌。

## 调试

- 页面原始英文保存在文本节点内部，用于切回英文。
- 翻译失败时不会写入半成品；动态内容、弹窗、抽屉和路由切换均由 MutationObserver 处理。
- 切换按钮双击隐藏后，可用 Alt+Shift+H 或油猴菜单“显示悬浮按钮”恢复。
- 重新构建：\`npm run build\`。
`;
fs.writeFileSync(path.join(distDir, "README.md"), readme, "utf8");

// 供审计服务器/本地回归测试使用的副本
const buildDir = path.join(root, "audit", "build");
fs.mkdirSync(buildDir, { recursive: true });
fs.writeFileSync(path.join(buildDir, "opencode-console-zh.user.js"), userscript, "utf8");
fs.writeFileSync(path.join(buildDir, "content.js"), contentScript, "utf8");
fs.writeFileSync(path.join(buildDir, "manifest.json"), JSON.stringify(manifest, null, 2) + "\n", "utf8");

try {
  const zip = path.join(distDir, "opencode-console-zh-extension.zip");
  if (fs.existsSync(zip)) fs.unlinkSync(zip);
  execFileSync("powershell", [
    "-NoProfile",
    "-Command",
    `Compress-Archive -Path '${extDir.replace(/'/g, "''")}\\*' -DestinationPath '${zip.replace(/'/g, "''")}' -Force`,
  ], { stdio: "inherit" });
} catch (e) {
  console.warn("zip skipped:", e.message);
}

console.log("built", {
  version,
  pages: enabledPages(pages).map(([id]) => id),
  matches: matches.length,
  excludes: excludes.length,
  scopes: scopes.map((item) => item.label),
  routes: routeList.length,
  userscript: path.join(distDir, "opencode-console-zh.user.js"),
  content: path.join(extDir, "content.js"),
  manifest: path.join(extDir, "manifest.json"),
  dictBytes: Buffer.byteLength(local, "utf8"),
  totalBytes: Buffer.byteLength(userscript, "utf8"),
});
