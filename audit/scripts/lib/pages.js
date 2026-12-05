/**
 * 页面清单读取器。
 *
 * 单一来源：audit/src/pages.json。
 * build-dict 用它加载已启用页面的词条/规则层；build-all 用它生成 manifest.matches；
 * test-metadata 用它校验 userscript 头部 @match 是否同步。
 */
const fs = require("fs");
const path = require("path");

// 本文件位于 audit/scripts/lib，向上三级是仓库根目录。
const root = path.resolve(__dirname, "..", "..", "..");
const pagesFile = path.join(root, "audit", "src", "pages.json");

function loadPages() {
  return JSON.parse(fs.readFileSync(pagesFile, "utf8"));
}

function pageEntries(data) {
  return Object.entries((data && data.pages) || {});
}

function enabledPages(data) {
  return pageEntries(data).filter(([, page]) => page && page.enabled);
}

function enabledMatches(data) {
  const seen = new Set();
  const out = [];
  for (const [, page] of enabledPages(data)) {
    for (const match of page.matches || []) {
      if (!seen.has(match)) {
        seen.add(match);
        out.push(match);
      }
    }
  }
  return out;
}

// 顶层 excludes：整类页面不翻译（teams/enterprise/support/integrations 营销长文）。
// 同时写入 userscript 头部 @exclude 与 MV3 manifest 的 exclude_matches。
function excludedPatterns(data) {
  return ((data && data.excludes) || []).slice();
}

// 顶层 scopes：作用域白名单。命中的 path 只翻译 scope 里列出的选择器，
// 其余正文保持英文（/console/changelog 用它只译导航、页脚、日期）。
function scopeEntries(data) {
  return ((data && data.scopes) || []).map((item) => ({
    label: (item && item.label) || "",
    paths: ((item && item.paths) || []).slice(),
    scope: ((item && item.scope) || []).slice(),
  }));
}

module.exports = {
  root,
  pagesFile,
  loadPages,
  pageEntries,
  enabledPages,
  enabledMatches,
  excludedPatterns,
  scopeEntries,
};
