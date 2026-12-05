/**
 * 元数据一致性检查（无浏览器）。
 *
 * 校验：
 * - package.json / userscript @version / dist manifest 版本一致；
 * - pages.json 中已启用页面的 matches 与 userscript 头部 @match 完全一致；
 * - dist manifest 的 matches 与 pages.json 一致；
 * - 页面层声明的 dict/rules/pre 文件存在。
 *
 * 改 @match 或 pages.json 后，先 npm run build，再 npm test。
 */
const fs = require("fs");
const path = require("path");
const { root, loadPages, pageEntries, enabledMatches, excludedPatterns, scopeEntries } = require("./lib/pages");

function fail(message) {
  console.error(`[metadata] FAIL: ${message}`);
  process.exit(1);
}

function sameSet(a, b) {
  if (a.length !== b.length) return false;
  const set = new Set(a);
  return b.every((value) => set.has(value));
}

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

// 把 @match / @exclude 的 URL 通配模式换成 pathname 上的正则，
// 用来判断某条作用域 path 是否真的会被脚本接管。
function wildcardToRegExp(text) {
  const escaped = text.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*");
  return new RegExp("^" + escaped + "$");
}

function pathSamples(pattern) {
  if (pattern.endsWith("/*")) return [pattern.slice(0, -1), pattern.slice(0, -2) + "/x"];
  return [pattern];
}

function patternCoversPath(pattern, pathPattern) {
  const parsed = /^https?:\/\/[^/]+(\/.*)?$/.exec(pattern);
  const pathPart = (parsed && parsed[1]) || "/";
  const re = wildcardToRegExp(pathPart);
  return pathSamples(pathPattern).some((sample) => re.test(sample));
}

const pkg = readJson(path.join(root, "package.json"));
const pages = loadPages();
const mainFile = path.join(root, "audit", "src", "main.user.js");
const main = fs.readFileSync(mainFile, "utf8");
const headerEnd = main.indexOf("// ==/UserScript==");
if (headerEnd < 0) fail("main.user.js 缺少 UserScript 元数据块");
const header = main.slice(0, headerEnd);

const version = (header.match(/^\/\/ @version\s+(.+)$/m) || [])[1];
const matches = [...header.matchAll(/^\/\/ @match\s+(.+)$/gm)].map((m) => m[1].trim());
const expectedMatches = enabledMatches(pages);
const excludes = [...header.matchAll(/^\/\/ @exclude\s+(.+)$/gm)].map((m) => m[1].trim());
const expectedExcludes = excludedPatterns(pages);

if (!version) fail("main.user.js 缺少 @version");
if (version.trim() !== pkg.version) {
  fail(`版本不一致：package.json=${pkg.version}，userscript=${version.trim()}`);
}
if (matches.length !== new Set(matches).size) fail("userscript @match 存在重复项");
if (!sameSet(matches, expectedMatches)) {
  fail(
    `@match 与 pages.json 不一致。\n  userscript: ${matches.join(", ")}\n  pages.json: ${expectedMatches.join(", ")}`,
  );
}

if (excludes.length !== new Set(excludes).size) fail("userscript @exclude 存在重复项");
if (!sameSet(excludes, expectedExcludes)) {
  fail(
    `@exclude 与 pages.json 不一致。\n  userscript: ${excludes.join(", ")}\n  pages.json: ${expectedExcludes.join(", ")}`,
  );
}

// 作用域白名单：paths 必须被 @match 覆盖、不能被 @exclude 吃掉，
// 否则规则永远不生效（0.2.10 的 changelog 教训就是这个优先级）。
const scopes = scopeEntries(pages);
const scopeLabels = new Set();
for (const scope of scopes) {
  if (!scope.label) fail("pages.json 的 scopes 有条目缺少 label");
  if (scopeLabels.has(scope.label)) fail(`pages.json 的 scopes label 重复：${scope.label}`);
  scopeLabels.add(scope.label);
  if (!scope.paths.length) fail(`scope ${scope.label} 没有 paths`);
  if (!scope.scope.length) fail(`scope ${scope.label} 没有 scope 选择器`);
  for (const p of scope.paths) {
    if (!p.startsWith("/")) fail(`scope ${scope.label} 的 path 必须以 / 开头：${p}`);
    if (!matches.some((m) => patternCoversPath(m, p))) {
      fail(`scope ${scope.label} 的 path 没有 @match 覆盖：${p}`);
    }
    if (excludes.some((e) => patternCoversPath(e, p))) {
      fail(`scope ${scope.label} 的 path 被 @exclude 覆盖，规则永远不生效：${p}`);
    }
  }
  for (const sel of scope.scope) {
    if (typeof sel !== "string" || !sel.trim()) fail(`scope ${scope.label} 有空白选择器`);
  }
}

// 语言路由：pages.json 的 pages.site.zhRoutes 是「英文路径 ↔ 官方中文路径」对照表。
// 命中这些路径时引擎不翻译，只把 URL 换成当前语言对应的官方页面。0.2.19 起营销站
// 允许被 @match 覆盖（为了跳转与开关），前提是必须由这张表接管。
const sitePage = (pages.pages && pages.pages.site) || null;
const zhRoutes = (sitePage && sitePage.zhRoutes) || [];
if (sitePage && sitePage.enabled) {
  if (!zhRoutes.length) fail("pages.site 已启用但 zhRoutes 为空");
  for (const route of zhRoutes) {
    if (!route.en || !route.zh) fail("pages.site.zhRoutes 有条目缺少 en/zh");
    if (!matches.some((m) => patternCoversPath(m, route.en))) {
      fail(`zhRoutes 的英文路径没有 @match 覆盖：${route.en}`);
    }
    const zhPattern = route.zh + (route.prefix ? "/*" : "");
    if (!matches.some((m) => patternCoversPath(m, zhPattern))) {
      fail(`zhRoutes 的中文路径没有 @match 覆盖：${route.zh}`);
    }
  }
}

function isZhPath(path) {
  return path === "/zh" || path.startsWith("/zh/");
}

function routedPath(path) {
  return zhRoutes.some(
    (route) => path === route.en || (!!route.prefix && path.startsWith(route.en + "/")),
  );
}

// 自带简体中文的站点（/zh/... 官方中文站、/data 等）：允许被 @match 覆盖，但必须
// 由 zhRoutes 接管（这些路径上只做语言跳转/开关，不翻译）；否则会把官方中文再翻一遍。
const NATIVE_ZH_SAMPLES = [
  "https://opencode.ai/zh",
  "https://opencode.ai/zh/data",
  "https://opencode.ai/zh/data/thinkingmachines/inkling-2-small",
  "https://www.opencode.ai/zh/data",
  "https://opencode.ai/data",
];
for (const sample of NATIVE_ZH_SAMPLES) {
  const parsed = /^https?:\/\/[^/]+(\/.*)?$/.exec(sample);
  const samplePath = (parsed && parsed[1]) || "/";
  const hit = matches.find((m) => {
    const p = /^https?:\/\/[^/]+(\/.*)?$/.exec(m);
    return wildcardToRegExp((p && p[1]) || "/").test(samplePath);
  });
  if (!hit) continue; // 不注入就谈不上重复翻译
  if (!isZhPath(samplePath) && !routedPath(samplePath)) {
    fail(`自带中文的页面不能被 @match 覆盖（除非由 zhRoutes 语言路由接管）：${sample} 命中了 ${hit}`);
  }
}

const distFile = path.join(root, "dist", "opencode-console-zh.user.js");
if (scopes.length && fs.existsSync(distFile)) {
  const dist = fs.readFileSync(distFile, "utf8");
  if (!dist.includes("OPENCODE_ZH_SCOPES")) fail("dist 缺少作用域注入，请运行 npm run build");
  for (const scope of scopes) {
    if (!dist.includes(`"label": "${scope.label}"`)) fail(`dist 里没有 scope ${scope.label}，请运行 npm run build`);
  }
}

for (const [id, page] of pageEntries(pages)) {
  for (const key of ["dict", "rules", "pre"]) {
    if (!page[key]) continue;
    const file = path.join(root, "audit", "src", page[key]);
    if (!fs.existsSync(file)) fail(`页面 ${id} 的 ${key} 文件不存在：${file}`);
  }
}

const manifestFile = path.join(root, "dist", "extension", "manifest.json");
if (fs.existsSync(manifestFile)) {
  const manifest = readJson(manifestFile);
  const manifestMatches = (manifest.content_scripts || []).flatMap((item) => item.matches || []);
  if (manifest.version !== pkg.version) {
    fail(`dist manifest 版本过期：${manifest.version}，期望 ${pkg.version}；请运行 npm run build`);
  }
  if (!sameSet(manifestMatches, expectedMatches)) {
    fail("dist manifest matches 与 pages.json 不一致；请运行 npm run build");
  }
  const manifestExcludes = (manifest.content_scripts || []).flatMap((item) => item.exclude_matches || []);
  if (!sameSet(manifestExcludes, expectedExcludes)) {
    fail("dist manifest exclude_matches 与 pages.json 不一致；请运行 npm run build");
  }
}

const enabled = pageEntries(pages).filter(([, page]) => page.enabled).map(([id]) => id);
console.log(
  `[metadata] ok: version=${pkg.version}, pages=${enabled.join(",")}, matches=${matches.length}, excludes=${excludes.length}, scopes=${scopes.length}`,
);
