/**
 * 词库与规则合并：npm run build 的第 1 步。
 *
 * 输入：
 * - src/base/local.js         v1.3.0 原始词库/规则（只读基线，不改）
 * - data/oc-catalog-en-zh.json 官网自带的 en -> zh-CN 词条
 * - src/dict.extra.json       人工词条（优先级高于官方）
 * - src/rules.extra.json      人工规则（带 template 标记的走占位符模板）
 * - src/pages.json            已启用页面的 dict/rules 层（按页面 id 排序合并）
 *
 * 输出：
 * - src/local.js              最终词库与规则（构建产物，勿手改）
 * - data/dict-stats.json      词条/规则计数与各页面层统计，供 build-all.js 和报告使用
 *
 * 合并优先级（后者覆盖前者）：
 * 基础词库 < 官方 zh-CN < dict.extra.json < 页面层 dict < 人工规则 < 页面层规则
 *   < 官方占位符模板 < 基础规则；最后统一把“您”改成“你”。
 *
 * 关键约定：
 * - 官方词条里单字母、含占位符、超过 260 字符的条目跳过，避免误伤模型名和长段落。
 * - normalizeOfficial 把“团队”改成“工作区”、“服务商”改成“提供商”，与 Console 术语一致；
 *   “Go Teams”是产品名，不做替换。
 * - fixes 里删除的几条旧规则是有意为之（例如 "(.+) · (.+)" 会吞掉 Status 的事件行）。
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { loadPages, enabledPages } = require("./lib/pages");

const root = path.resolve(__dirname, "..");
const srcDir = path.join(root, "src");
const baseDir = path.join(srcDir, "base");
const dataDir = path.join(root, "data");

function loadBaseLocal() {
  const code = fs.readFileSync(path.join(baseDir, "local.js"), "utf8");
  const ctx = { globalThis: {} };
  vm.createContext(ctx);
  vm.runInContext(code, ctx);
  return {
    dict: ctx.globalThis.OPENCODE_ZH_DICT || {},
    rules: ctx.globalThis.OPENCODE_ZH_RULES || [],
  };
}

function normalizeOfficial(source, zh) {
  let out = zh;
  // Console 把 team 改称 workspace；但 "Go Teams" 是产品名，不能改。
  if (/workspace|team/i.test(source) && !/Go Teams/i.test(source)) out = out.replace(/团队/g, "工作区");
  out = out.replace(/服务商/g, "提供商");
  return out;
}

function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function placeholderNames(text) {
  const names = [];
  for (const match of text.matchAll(/\{([A-Za-z0-9_]+)\}/g)) names.push(match[1]);
  return names;
}

// 把带 {name} 占位符的官方词条转换成锚定正则。
// 同一个占位符出现多次时使用反向引用，保证两处值一致。
function templateToRule(en, zh) {
  const zhNames = new Set(placeholderNames(zh));
  const enNames = new Set(placeholderNames(en));
  for (const name of zhNames) if (!enNames.has(name)) return null;

  const order = [];
  let pattern = "^";
  let last = 0;
  for (const match of en.matchAll(/\{([A-Za-z0-9_]+)\}/g)) {
    pattern += escapeRegExp(en.slice(last, match.index));
    const name = match[1];
    const existing = order.indexOf(name);
    if (existing === -1) {
      order.push(name);
      pattern += `(?<p${order.length - 1}>.+?)`;
    } else {
      pattern += `\\k<p${existing}>`;
    }
    last = match.index + match[0].length;
  }
  pattern += escapeRegExp(en.slice(last)) + "$";

  let replacement = "";
  last = 0;
  for (const match of zh.matchAll(/\{([A-Za-z0-9_]+)\}/g)) {
    replacement += zh.slice(last, match.index);
    const idx = order.indexOf(match[1]);
    if (idx < 0) return null;
    replacement += `$<p${idx}>`;
    last = match.index + match[0].length;
  }
  replacement += zh.slice(last);
  return [pattern, replacement];
}

function main() {
  const base = loadBaseLocal();
  const catalog = JSON.parse(fs.readFileSync(path.join(dataDir, "oc-catalog-en-zh.json"), "utf8"));
  const extras = JSON.parse(fs.readFileSync(path.join(srcDir, "dict.extra.json"), "utf8"));
  const extraRules = JSON.parse(fs.readFileSync(path.join(srcDir, "rules.extra.json"), "utf8"));

  // 页面层：pages.json 中 enabled=true 的页面才会进入构建。
  // Console 仍使用上面的 dict.extra/rules.extra；Status 等新页面使用自己的层，
  // 避免把新页面词条混进 Console，也方便单独启用/回退。
  const pageLayers = [];
  for (const [id, page] of enabledPages(loadPages())) {
    const layer = { id, dict: {}, rules: [] };
    if (page.dict) layer.dict = JSON.parse(fs.readFileSync(path.join(srcDir, page.dict), "utf8"));
    if (page.rules) layer.rules = JSON.parse(fs.readFileSync(path.join(srcDir, page.rules), "utf8"));
    pageLayers.push(layer);
  }

  const dict = Object.create(null);
  for (const [k, v] of Object.entries(base.dict)) {
    if (typeof k === "string" && typeof v === "string" && k.trim() && v.trim()) dict[k] = v;
  }

  let addedOfficial = 0;
  for (const key of Object.keys(catalog.en)) {
    const en = catalog.en[key];
    const zh = catalog.zh[key];
    if (typeof en !== "string" || typeof zh !== "string") continue;
    if (!en.trim() || !/[\u3400-\u9fff]/.test(zh)) continue;
    // 单字母词条（如时间单位 "s"）会误伤头像首字母等界面内容。
    if (/^[A-Za-z]$/.test(en)) continue;
    if (/\{[^}]+\}/.test(en) || /\{[^}]+\}/.test(zh)) continue;
    if (en.length > 260) continue;
    if (Object.prototype.hasOwnProperty.call(dict, en)) continue;
    dict[en] = normalizeOfficial(en, zh);
    addedOfficial++;
  }

  let addedExtra = 0;
  let overriddenExtra = 0;
  for (const [k, v] of Object.entries(extras)) {
    if (typeof k !== "string" || typeof v !== "string" || !k.trim() || !v.trim()) continue;
    if (Object.prototype.hasOwnProperty.call(dict, k) && dict[k] !== v) overriddenExtra++;
    dict[k] = v;
    addedExtra++;
  }

  let pageEntries = 0;
  const pageStats = {};
  for (const layer of pageLayers) {
    let count = 0;
    for (const [k, v] of Object.entries(layer.dict)) {
      if (typeof k !== "string" || typeof v !== "string" || !k.trim() || !v.trim()) continue;
      dict[k] = v;
      count++;
    }
    pageEntries += count;
    pageStats[layer.id] = { dict: count, rules: 0 };
  }

  // Rule fixes identified in the audit.
  const fixes = new Map([
    ["(.+) · (.+)", { remove: true }],
    [
      "This will permanently remove the SSO connection\\. Users who authenticated via this connection will need to use another login method\\.(.*)",
      {
        source: "This will permanently remove the SSO connection\\. Users who authenticated via this connection will need to use another login method\\.(.*)",
        replacement: "此操作将永久移除 SSO 连接。通过此连接登录的用户将需要使用其他登录方式。$1",
      },
    ],
    [
      "Joined (\\d+)?",
      { source: "^Joined (\\d+)$", replacement: "加入于 $1" },
    ],
    [
      "Recorded since (.+).",
      { source: "^Recorded since (.+)\\.$", replacement: "自 $1 起记录。" },
    ],
    [
      "We'll reply by email to (.+).",
      { source: "^We'll reply by email to (.+)\\.$", replacement: "我们将通过电子邮件回复 $1。" },
    ],
    [
      "(\\d+) integrations available.",
      { source: "(\\d+) integrations available\\.?", replacement: "提供 $1 种集成" },
    ],
  ]);

  const rules = [];
  const seen = new Set();
  // 同一个正则来源只能保留一条规则：官方词库中不同词条可能生成完全相同的锚定正则
  // （例如 "Created {date}" 同时存在于 agents.detail 与 scim.created），
  // 替换文案却相反，命中顺序会决定译文，产生 "X创建" 这类倒装。
  // 先出现的规则（人工/页面层）优先，官方模板遇到已存在的来源直接跳过。
  const seenSources = new Set();
  let removedRules = 0;
  function addRule(re, rep, template, preserveCaptures) {
    if (typeof rep === "string" && rep.includes("您")) rep = rep.replace(/您/g, "你");
    const key = re.source + "\u0000" + re.flags + "\u0000" + rep + "\u0000" + (preserveCaptures ? "1" : "0");
    if (seen.has(key)) return;
    seen.add(key);
    seenSources.add(re.source);
    if (preserveCaptures) rules.push([re, rep, template ? 1 : 0, 1]);
    else rules.push(template ? [re, rep, 1] : [re, rep]);
  }

  for (const [source, rep, options] of extraRules) {
    // 这些规则捕获任意前缀；若捕获部分仍有未翻译的小写英文，
    // 宁可保留英文，也不要生成“Foo bar 已启用”这类中英混排。
    const template = source === "^(.+?) enabled$" || source === "^(.+?) disabled$" || source === "^(.+?) used$";
    const preserveCaptures = !!(options && options.preserve);
    addRule(new RegExp(source, "i"), rep, template, preserveCaptures);
  }

  // 页面层规则排在 Console 人工规则之后、官方模板/基础规则之前，
  // 这样新页面规则能优先命中，又不会改变现有 Console 规则顺序。
  for (const layer of pageLayers) {
    for (const entry of layer.rules) {
      if (!Array.isArray(entry) || typeof entry[0] !== "string" || typeof entry[1] !== "string") continue;
      const options = entry[2] || {};
      addRule(new RegExp(entry[0], "i"), entry[1], !!options.template, !!options.preserve);
      pageStats[layer.id].rules++;
    }
  }

  // 旧版 Console 统一用“工作区”；官方新布局把 team/workspace 改称“团队”。
  // `Switch workspace: {name}` 生成的“切换团队：{name}”会与人工规则冲突，
  // 且人工规则带有 preserve 标记，能保留工作区名称，因此跳过这个官方模板。
  const skipTemplateSources = new Set(["Switch workspace: {name}"]);

  let addedTemplates = 0;
  let skippedTemplateDup = 0;
  for (const key of Object.keys(catalog.en)) {
    const en = catalog.en[key];
    const zh = catalog.zh[key];
    if (typeof en !== "string" || typeof zh !== "string") continue;
    if (skipTemplateSources.has(en)) continue;
    if (!/\{[A-Za-z0-9_]+\}/.test(en)) continue;
    if (!/[\u3400-\u9fff]/.test(zh)) continue;
    if (en.length > 400 || zh.length > 400) continue;
    const rule = templateToRule(en, zh);
    if (!rule) continue;
    if (seenSources.has(rule[0])) {
      skippedTemplateDup++;
      continue;
    }
    addRule(new RegExp(rule[0], "i"), rule[1], true);
    addedTemplates++;
  }

  for (const [re, rep] of base.rules) {
    const fix = fixes.get(re.source);
    if (fix && fix.remove) {
      removedRules++;
      continue;
    }
    if (fix) {
      addRule(new RegExp(fix.source, re.flags), fix.replacement);
      removedRules++;
      continue;
    }
    addRule(re, rep);
  }

  dict["Joined"] = dict["Joined"] || "已加入";
  dict["We'll reply by email to"] = dict["We'll reply by email to"] || "我们会通过电子邮件回复";

  // Console 官方 zh-CN 词库统一使用“你”，不使用“您”。
  // 旧词库和人工词条里混用的“您”在构建时统一，避免同一页面口吻不一致。
  for (const key of Object.keys(dict)) {
    if (typeof dict[key] === "string" && dict[key].includes("您")) {
      dict[key] = dict[key].replace(/您/g, "你");
    }
  }

  const sorted = {};
  for (const k of Object.keys(dict).sort((a, b) => (a < b ? -1 : a > b ? 1 : 0))) sorted[k] = dict[k]; // 码点序：跨平台稳定，避免 localeCompare 在 Windows/Linux 排序不同导致 CI diff

  const header = `/**
 * OpenCode Console 中文界面（独立版）词库
 *
 * 该文件由 audit/scripts/build-dict.js 生成：
 *   - 保留 pooneyy 原版 v1.3.0 词库与规则（AGPL-3.0）
 *   - 合并 Console 自带的 zh-CN 官方词条（无占位符）
 *   - 从官方带占位符词条生成动态内容规则
 *   - 修复审查中发现的错误规则与占位符
 *   - 补充页面实测缺失文案与动态数值格式
 *
 * 结构：{ "英文原文": "简体中文" }
 */

`;
  const ruleLines = rules.map(([re, rep, template, preserveCaptures]) => {
    if (preserveCaptures) {
      return `  [${re.toString()}, ${JSON.stringify(rep)}, ${template ? 1 : 0}, 1],`;
    }
    return template ? `  [${re.toString()}, ${JSON.stringify(rep)}, 1],` : `  [${re.toString()}, ${JSON.stringify(rep)}],`;
  }).join("\n");
  const output = `${header}var OPENCODE_ZH_DICT = ${JSON.stringify(sorted, null, 2)};\n\nvar OPENCODE_ZH_RULES = [\n${ruleLines}\n];\n\nif (typeof globalThis !== "undefined") {\n  globalThis.OPENCODE_ZH_DICT = OPENCODE_ZH_DICT;\n  globalThis.OPENCODE_ZH_RULES = OPENCODE_ZH_RULES;\n}\n`;
  fs.writeFileSync(path.join(srcDir, "local.js"), output, "utf8");

  const pageRules = Object.values(pageStats).reduce((sum, item) => sum + item.rules, 0);
  const stats = {
    baseDict: Object.keys(base.dict).length,
    addedOfficial,
    addedExtra,
    extraEntries: Object.keys(extras).length,
    overriddenExtra,
    addedTemplates,
    pageEntries,
    pageRules,
    pageStats,
    finalDict: Object.keys(sorted).length,
    baseRules: base.rules.length,
    extraRules: extraRules.length,
    addedTemplateRules: addedTemplates,
    skippedTemplateDup,
    removedRules,
    finalRules: rules.length,
  };
  fs.writeFileSync(path.join(dataDir, "dict-stats.json"), JSON.stringify(stats, null, 2), "utf8");
  console.log(stats);
}

main();
