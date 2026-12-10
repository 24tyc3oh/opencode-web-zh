// ==UserScript==
// @name         OpenCode Web 汉化
// @name:en      OpenCode Web Chinese UI
// @namespace    oc-zh-web-standalone
// @homepageURL  https://github.com/24tyc3oh/opencode-web-zh
// @supportURL   https://github.com/24tyc3oh/opencode-web-zh/issues
// @updateURL    https://github.com/24tyc3oh/opencode-web-zh/releases/latest/download/opencode-console-zh.user.js
// @downloadURL  https://github.com/24tyc3oh/opencode-web-zh/releases/latest/download/opencode-console-zh.user.js
// @version      0.2.29
// @description    ⚠ 官方现已原生支持简体中文（opencode.ai/zh），本项目为历史保留，仅在官方中文未覆盖的页面作补充。仍可将 opencode.ai/console 与 opencode.ai/status 界面自动翻译为简体中文，支持 SPA 动态渲染与一键中英切换。changelog 只译站壳与日期。词库内置，无远程依赖。
// @description:en ⚠ opencode.ai now ships a native Simplified Chinese UI (opencode.ai/zh); this project is kept for historical reference and only fills pages the official Chinese does not cover. It can still translate the opencode.ai console and status UI into Chinese, with SPA support and a one-key toggle. The dictionary is bundled; no remote dependency.
// @author       op-zh-web contributors
// @copyright    2026, op-zh-web contributors; original dictionary © pooneyy (AGPL-3.0)
// @match        https://opencode.ai/console
// @match        https://opencode.ai/console/*
// @match        https://www.opencode.ai/console
// @match        https://www.opencode.ai/console/*
// @match        https://opencode.ai/changelog
// @match        https://opencode.ai/changelog/*
// @match        https://www.opencode.ai/changelog
// @match        https://www.opencode.ai/changelog/*
// @match        https://opencode.ai/status
// @match        https://opencode.ai/status/*
// @match        https://www.opencode.ai/status
// @match        https://www.opencode.ai/status/*
// @match        https://opencode.ai/
// @match        https://opencode.ai/zh
// @match        https://opencode.ai/zh/*
// @match        https://opencode.ai/brand
// @match        https://opencode.ai/desktop
// @match        https://opencode.ai/mini
// @match        https://opencode.ai/mobile
// @match        https://opencode.ai/press
// @match        https://opencode.ai/sdk
// @match        https://opencode.ai/terminal
// @match        https://opencode.ai/legal
// @match        https://opencode.ai/product*
// @match        https://opencode.ai/data*
// @match        https://www.opencode.ai/
// @match        https://www.opencode.ai/zh
// @match        https://www.opencode.ai/zh/*
// @match        https://www.opencode.ai/brand
// @match        https://www.opencode.ai/desktop
// @match        https://www.opencode.ai/mini
// @match        https://www.opencode.ai/mobile
// @match        https://www.opencode.ai/press
// @match        https://www.opencode.ai/sdk
// @match        https://www.opencode.ai/terminal
// @match        https://www.opencode.ai/legal
// @match        https://www.opencode.ai/product*
// @match        https://www.opencode.ai/data*
// @icon         https://opencode.ai/console/favicon.svg
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM_registerMenuCommand
// @grant        GM_unregisterMenuCommand
// @run-at       document-start
// @license      AGPL-3.0
// ==/UserScript==

(function () {
  "use strict";

  /* ==================== 词库挂载 ==================== */

  // ── 全局状态：词库/规则/预翻译层由构建脚本在此前注入（见 build-all.js），
  // 引擎只读不写。PERF 相关代码仅在 ROOT.__OC_ZH_PERF__ 为真时计时。
  var ROOT = typeof globalThis !== "undefined" ? globalThis : window;
  var DICT_RAW = (ROOT && ROOT.OPENCODE_ZH_DICT) || {};
  var RULES = (ROOT && ROOT.OPENCODE_ZH_RULES) || [];

  // 页面预翻译层：由 build-all.js 注入在词库之后、引擎之前，用于 Status 等
  // 需要按运行时格式处理的页面。未声明 pre 的页面这里是空数组，循环直接跳过。
  var PRE_LIST = (ROOT && ROOT.OPENCODE_ZH_PRE) || null;

  // 页面作用域（白名单）：由 build-all.js 从 pages.json 的 scopes 注入。
  // 命中 paths 的页面只翻译 scope 选择器覆盖的部分（导航/页脚/日期），
  // 其余正文保持英文——/console/changelog 这类长文靠这种方式避开单词级夹生。
  var SCOPES = (ROOT && ROOT.OPENCODE_ZH_SCOPES) || [];

  /* ==================== 性能探针（默认关闭） ==================== */

  // 在页面中先设置 window.__OC_ZH_PERF__ = true，再注入脚本，
  // 即可通过 window.__OC_ZH_PERF_DATA__ 读取各阶段耗时。
  // 正式使用时该分支不执行，不产生额外全局变量。
  var PERF = !!(ROOT && ROOT.__OC_ZH_PERF__);
  var PERF_DATA = null;
  var PERF_NOW = typeof performance !== "undefined" && performance.now
    ? function () { return performance.now(); }
    : function () { return Date.now(); };

  if (PERF) {
    PERF_DATA = {
      startedAt: PERF_NOW(),
      version: "2.1.0",
      parseMs: typeof ROOT.__OC_ZH_PERF_T0__ === "number" ? PERF_NOW() - ROOT.__OC_ZH_PERF_T0__ : null,
      fullPass: [],
      flush: [],
      mutationBatches: [],
      counters: {
        walk: 0,
        translateElement: 0,
        attrElements: 0,
        textNodes: 0,
        transparent: 0,
        transparentHit: 0,
        brGroup: 0,
        runs: 0,
        trCore: 0,
        trCacheHit: 0,
        ruleChecks: 0,
        skipEl: 0
      }
    };
    ROOT.__OC_ZH_PERF_DATA__ = PERF_DATA;
  }

  function perfCount(name, n) {
    if (PERF_DATA) PERF_DATA.counters[name] += n === undefined ? 1 : n;
  }

  function perfSpan(list, startedAt, extra) {
    if (!PERF_DATA) return;
    var item = { at: startedAt, ms: PERF_NOW() - startedAt };
    if (extra) {
      for (var k in extra) {
        if (own(extra, k)) item[k] = extra[k];
      }
    }
    list.push(item);
    if (list.length > 200) list.shift();
  }

  // ── 小工具：自有属性判断、规则大小写变体、文本归一。
  function own(obj, key) {
    return Object.prototype.hasOwnProperty.call(obj, key);
  }

  function makeRuleCaseInsensitive(re) {
    if (!re || re.flags.indexOf("i") !== -1) return re;
    try {
      return new RegExp(re.source, re.flags + "i");
    } catch (e) {
      return re;
    }
  }

  var RULES_CI = [];
  for (var __r = 0; __r < RULES.length; __r++) {
    var __rule = RULES[__r];
    if (!__rule || !__rule[0] || typeof __rule[1] !== "string") continue;
    RULES_CI.push([makeRuleCaseInsensitive(__rule[0]), __rule[1], __rule[2] === 1, __rule[3] === 1]);
  }

  // 规则按锚定前缀分桶。未命中词典的文本只需尝试首字符/前两字符
  // 匹配的规则和无法静态判断前缀的兜底规则，避免为模型名等专有名词
  // 跑完整套 900+ 条正则。
  var RULES_FALLBACK = [];
  var RULES_BY_1 = Object.create(null);
  var RULES_BY_2 = Object.create(null);

  // ── 规则索引：按规则的首 1–2 个字符建桶（RULES_BY_1 / RULES_BY_2 / RULES_FALLBACK），
  // 翻译时只跑能命中的候选规则，避免每条文本都扫全量 982 条正则。
  function ruleLiteralPrefix(source) {
    if (source.charAt(0) !== "^") return "";
    // 顶层或括号内出现 "|" 时，锚定可能只作用于其中一个分支，
    // 静态前缀不可靠，直接归入兜底规则。
    if (source.indexOf("|") !== -1) return "";
    var out = "";
    for (var i = 1; i < source.length && out.length < 2; i++) {
      var c = source.charAt(i);
      if (c === "\\" || c === "." || c === "*" || c === "+" || c === "?" ||
        c === "^" || c === "$" || c === "(" || c === ")" || c === "[" ||
        c === "]" || c === "{" || c === "}" || c === "|") break;
      out += c;
    }
    return out.toLowerCase();
  }

  (function buildRuleIndex() {
    for (var i = 0; i < RULES_CI.length; i++) {
      var prefix = ruleLiteralPrefix(RULES_CI[i][0].source);
      if (prefix.length >= 2) {
        if (!RULES_BY_2[prefix]) RULES_BY_2[prefix] = [];
        RULES_BY_2[prefix].push(i);
      } else if (prefix.length === 1) {
        if (!RULES_BY_1[prefix]) RULES_BY_1[prefix] = [];
        RULES_BY_1[prefix].push(i);
      } else {
        RULES_FALLBACK.push(i);
      }
    }
  })();

  var RULE_SET_CACHE = Object.create(null);

  function mergeIndices(a, b) {
    if (!b || !b.length) return a;
    var out = [];
    var i = 0;
    var j = 0;
    while (i < a.length || j < b.length) {
      if (j >= b.length || (i < a.length && a[i] < b[j])) out.push(a[i++]);
      else out.push(b[j++]);
    }
    return out;
  }

  function textIndexKey(text) {
    var out = "";
    for (var i = 0; i < text.length && out.length < 2; i++) {
      var ch = text.charAt(i);
      out += ch.toLowerCase();
    }
    return out;
  }

  function rulesForText(text) {
    var key = textIndexKey(text);
    if (!key) return RULES_FALLBACK;
    var cached = RULE_SET_CACHE[key];
    if (cached) return cached;

    var extra = RULES_BY_1[key.charAt(0)] || [];
    if (key.length >= 2) extra = mergeIndices(extra, RULES_BY_2[key] || []);
    var merged = mergeIndices(RULES_FALLBACK, extra);
    RULE_SET_CACHE[key] = merged;
    return merged;
  }

  /* ==================== 词典索引 ==================== */

  // ── 词库：DICT 原样匹配，DICT_NORM 压空白，DICT_CI 忽略大小写。
  // 词库优先于规则——词条是人工确认过的整句/术语，规则只做模式化兜底。
  var DICT = Object.create(null);
  for (var __k in DICT_RAW) {
    if (!own(DICT_RAW, __k)) continue;
    var __src = __k.trim();
    var __dst = typeof DICT_RAW[__k] === "string" ? DICT_RAW[__k].trim() : "";
    if (!__src || !__dst || own(DICT, __src)) continue;
    DICT[__src] = __dst;
  }

  var TRAILING_SEP = /^(.*?)((?:\s*[-·•|●/—–－‐‑−]\s*)+)$/;
  var LEADING_SEP = /^([ \u00a0]*[-·•|●/—–－‐‑−][ \u00a0]+)([\s\S]+)$/;

  function normalizeSpace(text) {
    return text.replace(/[\s\u00a0]+/g, " ").trim();
  }

  var DICT_NORM = Object.create(null);
  var DICT_CI = Object.create(null);
  (function buildDictIndex() {
    for (var k in DICT) {
      if (!own(DICT, k)) continue;
      var nk = normalizeSpace(k);
      if (nk && !own(DICT_NORM, nk)) DICT_NORM[nk] = DICT[k];
      var ck = nk.toLowerCase();
      if (ck && !own(DICT_CI, ck)) DICT_CI[ck] = DICT[k];
    }
  })();

  var TR_CACHE = new Map();
  var TR_CACHE_MAX = 6000;

  // ── 翻译主链：trCore（只取文本）→ trCoreEx（带缓存与字母预判）→ trCoreUncached。
  // trCoreUncached 的顺序是刻意的：预翻译层（页面层，可认领）→ 单字母跳过 → 词库 →
  // 分隔符递归 → 值守卫 → 规则。任何改动都要重跑 audit/scripts/test-guards.js。
  function trCore(text) {
    var r = trCoreEx(text);
    return r ? r.text : null;
  }

  function trCoreEx(text) {
    if (!text || !/[A-Za-z]/.test(text)) return null;
    perfCount("trCore");
    var cached = TR_CACHE.get(text);
    if (cached !== undefined) {
      perfCount("trCacheHit");
      return cached;
    }

    var result = trCoreUncached(text);
    if (TR_CACHE.size >= TR_CACHE_MAX) TR_CACHE.clear();
    TR_CACHE.set(text, result);
    return result;
  }

  function trCoreUncached(text) {
    // 头像首字母、图标字母等内容通常只有一个字符，翻译会破坏界面。
    if (/^[A-Za-z]$/.test(text)) return null;

    // 页面预翻译层：Status 等页面的动态格式（日期、时长、速度、标题）无法靠
    // 固定词条覆盖，交由页面层处理。必须早于词库查询，否则动态组合会被词库的
    // 固定词条拆散。返回 string 即采用；返回 null 继续走词库与规则。
    if (PRE_LIST) {
      for (var preI = 0; preI < PRE_LIST.length; preI++) {
        if (typeof PRE_LIST[preI] !== "function") continue;
        var preOut = PRE_LIST[preI](text);
        // 允许返回与原文相同的字符串：这是页面层“认领但保持原文”的语义
        // （例如 Status 页的 GET /api/status，避免落到全局词库被拆译）。
        if (typeof preOut === "string" && preOut !== "") {
          return { text: preOut, normalized: false };
        }
      }
    }

    if (own(DICT, text)) return { text: DICT[text], normalized: false };

    var alt = text.charAt(0).toLowerCase() + text.slice(1);
    if (alt !== text && own(DICT, alt)) return { text: DICT[alt], normalized: false };

    var cap = text.charAt(0).toUpperCase() + text.slice(1);
    if (cap !== text && own(DICT, cap)) return { text: DICT[cap], normalized: false };

    var low = text.toLowerCase();
    if (low !== text && own(DICT, low)) return { text: DICT[low], normalized: false };

    var norm = normalizeSpace(text);
    if (norm && norm !== text) {
      if (own(DICT, norm)) return { text: DICT[norm], normalized: true };
      if (own(DICT_NORM, norm)) return { text: DICT_NORM[norm], normalized: true };
    }

    var ciKey = normalizeSpace(text).toLowerCase();
    if (ciKey && own(DICT_CI, ciKey)) return { text: DICT_CI[ciKey], normalized: true };

    var lead = LEADING_SEP.exec(text);
    if (lead && lead[2]) {
      var lb = trCore(lead[2]);
      if (lb !== null && lb !== lead[2]) return { text: lead[1] + lb, normalized: false };
    }

    var sep = TRAILING_SEP.exec(text);
    if (sep && sep[1]) {
      var base = trCore(sep[1]);
      if (base !== null && base !== sep[1]) return { text: base + sep[2], normalized: false };
    }

    // 面包屑路径列表（"模型 › gemini-x › 已启用, …"）：整串进不了词库，逗号表又会因
    // 某一段译不出而整串放弃。按 " › " 分段、顶层逗号切列表，命中的段用词库译，
    // 名称段原样保留。放在规则之前，避免 "^(Models|Providers) › (.+)$" 这类前缀规则
    // 只换掉开头一段、把状态词留在英文里。
    var pathOut = translatePathList(text);
    if (pathOut !== null) return { text: pathOut, normalized: false, pathList: true };

    // 动态值（金额、编号、slug、邮箱、URL、时间）不进规则，避免被拆开误译。
    // 放在词库之后：像 “Pay-as-you-go” 这种正常词条仍能命中。
    if (looksLikeValue(text)) return null;

    var candidates = rulesForText(text);
    // 命中但捕获槽没译出（uncovered）时不立刻放弃剩余规则：通用规则常抢先命中整句
    // 并吞掉专有模板（"A → B" 对 "In the app, choose X. ... pick Y." 就是这样），
    // 结果是整句保持英文、后面的官方模板永远轮不到。这里先记住首个部分结果，
    // 继续找全覆盖的规则；一个都没有才回退到它，保持旧行为。
    var partial = null;
    for (var ri = 0; ri < candidates.length; ri++) {
      var ruleIndex = candidates[ri];
      var re = RULES_CI[ruleIndex][0];
      var rep = RULES_CI[ruleIndex][1];
      var isTemplate = RULES_CI[ruleIndex][2];
      var preserveCaptures = RULES_CI[ruleIndex][3];
      perfCount("ruleChecks");
      re.lastIndex = 0;
      if (re.test(text)) {
        var rr = applyRuleWithResidual(text, re, rep, preserveCaptures);
        // 官方占位符模板可能过于宽泛（例如 "Add {amount}" 命中整句）。
        // 若译文仍残留小写英文单词，说明占位符吞掉了普通文案，放弃该模板。
        if (isTemplate && (hasResidualLowerEnglish(rr.text) || rr.slotProse)) continue;
        if (rr.uncovered) {
          if (!partial) partial = rr;
          continue;
        }
        return { text: rr.text, normalized: false, rule: true, uncovered: false };
      }
    }
    if (partial) return { text: partial.text, normalized: false, rule: true, uncovered: true };
    return null;
  }

  function hasResidualLowerEnglish(text) {
    var s = text
      .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, " ")
      .replace(/https?:\/\/[^\s]+/g, " ")
      .replace(/\bwww\.[^\s]+/g, " ")
      .replace(/\S+\.(?:json|js|ts|tsx|css|md|png|svg|yml|yaml|toml|lock)\b/gi, " ")
      .replace(/\b[a-z0-9]+(?:[-_.:\/][a-z0-9]+)+\b/gi, " ")
      .replace(/\b[A-Za-z0-9_-]{16,}\b/g, " ");
    return /\b[a-z][a-z0-9_]{1,}\b/.test(s);
  }

  /* ==================== 值守卫（防夹生与误译动态值） ==================== */

  /*@@GUARDS_BEGIN@@*/
  // 品牌与技术词白名单：这些词保留英文是正确的，不算“夹生”。
  var KEEP_WORDS = {
    opencode: 1, go: 1, plus: 1, pro: 1, max: 1, api: 1, apis: 1, sdk: 1, cli: 1,
    json: 1, utc: 1, token: 1, tokens: 1, github: 1, git: 1, npm: 1, npx: 1,
    url: 1, urls: 1, id: 1, ids: 1, http: 1, https: 1, oidc: 1, sso: 1, mcp: 1,
    ai: 1, llm: 1, gpt: 1, claude: 1, codex: 1, gemini: 1, deepseek: 1, hermes: 1,
    pi: 1, openai: 1, anthropic: 1, google: 1, microsoft: 1, slack: 1, zoom: 1,
    hubspot: 1, anomaly: 1, wechat: 1, cdn: 1, css: 1, html: 1, js: 1, ts: 1,
    yaml: 1, v1: 1, v2: 1, v3: 1, kb: 1, mb: 1, gb: 1, ms: 1, tok: 1, sso: 1,
    // HTTP 方法、计费/接入缩写：译文里保留它们是对的（"发送 GET 请求查看所有模型"），
    // 漏掉这些词会让整句译文被夹生守卫拒掉，退回英文原句（I-024 的根因）。
    get: 1, post: 1, put: 1, curl: 1, byok: 1
  };

  function englishWordList(text) {
    var stripped = String(text)
      .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, " ")
      .replace(/https?:\/\/[^\s]+/g, " ")
      .replace(/\bwww\.[^\s]+/g, " ")
      .replace(/\S+\.(?:json|js|ts|tsx|css|md|png|svg|yml|yaml|toml|lock)\b/gi, " ");
    var out = [];
    stripped.replace(/[A-Za-z][A-Za-z0-9_.'\-]*/g, function (w) {
      out.push(w);
      return w;
    });
    return out;
  }

  // 型号/特性名（gemini-decision-1、big-pickle、gpt-6-luna-decision）：
  // 带分隔符或数字、在原文里原样出现，且至少有一段不是词库里的英文单词。
  // 这类词是名字，译文里保留它们不算“该译没译”；Low-cost 这种整段都在词库里的仍按夹生处理。
  function isPreservedIdentifier(word, source) {
    if (!/[0-9\-_.]/.test(word)) return false;
    if (source.indexOf(word) < 0) return false;
    var parts = word.split(/[-_.]+/);
    for (var i = 0; i < parts.length; i++) {
      var part = parts[i];
      if (!part) continue;
      if (/^[0-9]+$/.test(part)) continue;
      if (trDictOnly(part) === null) return true;
    }
    return false;
  }

  // 句中出现的专有名词（"Benefits of models in Console" 里的 Console）在译文里
  // 原样保留是正确做法，不算“该译没译”。只认句子中间、首字母大写且不是全大写的词：
  // 句首大写的词（"Connect your own providers…" 的 Connect）不算，避免把整句
  // 只译了一半的夹生译文放过去。
  function isMidSentenceProperNoun(word, source) {
    if (!/^[A-Z][a-z]/.test(word)) return false;
    // 屈折形态（Enabled、Disabled、Loading）是句中的动词/形容词，不是专名。
    if (/(?:ed|ing|ly)$/.test(word.toLowerCase())) return false;
    var idx = source.indexOf(word);
    if (idx <= 0) return false;
    if (!/[A-Za-z]/.test(source.slice(0, idx))) return false;
    var prev = source.charAt(idx - 1);
    return /[\s\u00a0"'(\[\u201c\u2018\u2014\u2013\-]/.test(prev);
  }

  // 译文里是否还留着“该译没译”的英文词。品牌与技术词（KEEP_WORDS）不算，
  // 原文里原样保留的型号/特性名也不算（传了 source 才启用这条）。
  function hasUntranslatedEnglish(text, source) {
    var src = source ? String(source) : "";
    var words = englishWordList(text);
    for (var i = 0; i < words.length; i++) {
      var word = words[i];
      var low = word.toLowerCase().replace(/[.'\-]+$/, "");
      if (low.length < 2) continue;
      if (own(KEEP_WORDS, low)) continue;
      if (src && isPreservedIdentifier(word, src)) continue;
      if (src && isMidSentenceProperNoun(word, src)) continue;
      return true;
    }
    return false;
  }

  // 模板规则捕获到的槽位能不能安全插回：纯值（金额/编号/slug/邮箱）、
  // 全是保留词（Go、API）、不含英文（中文/数字/符号）都可以；
  // 单个首字母大写的单词（Beam、Personal 这类特性名/产品名）也算安全。
  // 反过来，带连字符的短语、含空白的短语、以小写开头的词、以及 -ed/-ing/-ly
  // 这类屈折形态（Included、Disabled）说明这是句英文而不是名字，插回去就是
  // “Included 模型”“Low-cost 模型”这种夹生译文，应放弃整条模板。
  function unsafeSlot(text) {
    var raw = String(text).trim();
    if (!raw) return false;
    if (looksLikeValue(raw)) return false;
    var words = englishWordList(raw);
    var outside = [];
    for (var i = 0; i < words.length; i++) {
      var low = words[i].toLowerCase().replace(/[.'\-]+$/, "");
      if (low.length < 2) continue;
      if (own(KEEP_WORDS, low)) continue;
      outside.push(low);
    }
    if (!outside.length) return false;
    // 多词但每个词都以大写字母开头（Big Pickle、Claude Fable 5 这类模型名/产品名）
    // 仍当名字处理；屈折形态（Included、Disabled）与含连字符的短语不算。
    if (nameLikeSlot(raw)) return false;
    if (outside.length >= 2) return true;
    if (/[\s\-]/.test(raw)) return true;
    if (/^[a-z]/.test(raw)) return true;
    if (/(?:ed|ing|ly)$/.test(outside[0])) return true;
    return false;
  }

  // 每个词都以大写字母或纯数字开头、且不是 -ed/-ing/-ly 屈折形态、也不含连字符，
  // 说明这串更像模型名/产品名（Big Pickle、Claude Fable 5），而不是一句英文。
  function nameLikeSlot(raw) {
    var toks = String(raw).trim().split(/\s+/);
    for (var i = 0; i < toks.length; i++) {
      var tok = toks[i].replace(/[.,:;!?]+$/, "");
      if (!tok) continue;
      if (!/[A-Za-z]/.test(tok)) {
        // 纯数字或版本号（5、5.1、4.5.2）都算名字的一部分。
        if (!/^[0-9]+(?:\.[0-9]+)*$/.test(tok)) return false;
        continue;
      }
      // 参数量写法（40B、70B、8B）同样属于名字：以数字开头、后缀 1-3 个字母。
      if (/^[0-9]+(?:\.[0-9]+)*[A-Za-z]{1,3}$/.test(tok)) continue;
      if (/[\-\/]/.test(tok)) return false;
      if (!/^[A-Z]/.test(tok)) return false;
      if (/(?:ed|ing|ly)$/.test(tok.toLowerCase())) return false;
    }
    return true;
  }

  // 纯值：金额、编号、slug、邮箱、URL、时间、百分比。这些永远不该被翻译。
  // 注意：必须在词库命中之后调用，否则会挡住 “Pay-as-you-go” 这类正常词条。
  function looksLikeValue(text) {
    var t = String(text).trim();
    if (!t) return false;
    if (/^[$\u00a5\u20ac\u00a3]\s?[\d.,]+(\s*\/\s*[A-Za-z0-9.]+)?$/.test(t)) return true;
    if (/^[\d.,]+\s*(%|x|\u00d7)$/i.test(t)) return true;
    // 必须整串都是“数字+单位”才算值。"52m ago" 这类相对时间要留给规则翻译。
    if (/^[\d.,]+\s*(tok|tokens|k|m|ms|s|min|hr|h|d)$/i.test(t)) return true;
    if (/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(t)) return true;
    if (/^https?:\/\/\S+$/.test(t)) return true;
    if (/^[A-Za-z0-9]+(?:[._-][A-Za-z0-9]+)+$/.test(t) && (/\d/.test(t) || (t.match(/[._-]/g) || []).length >= 2)) return true;
    if (/^(?:org|user|team|ws|agt|req|msg|sess)_[A-Za-z0-9]{8,}$/.test(t)) return true;
    if (/^[A-Za-z0-9]{20,}$/.test(t)) return true;
    if (/^\d{1,2}:\d{2}(:\d{2})?$/.test(t)) return true;
    return false;
  }
  // 粗略统计英文词数，用来判断一段文本是不是成句文案。
  function sentenceLength(text) {
    var parts = String(text).trim().split(/\s+/);
    var n = 0;
    for (var i = 0; i < parts.length; i++) {
      if (/[A-Za-z]{2,}/.test(parts[i])) n++;
    }
    return n;
  }

  // 作用域路径匹配：支持精确路径与结尾 "/*" 前缀两种写法。
  function scopePathMatches(path, pattern) {
    if (!path || !pattern) return false;
    var p = String(pattern);
    if (p.length > 2 && p.slice(-2) === "/*") {
      var base = p.slice(0, -1); // "/console/changelog/"
      return path === base.slice(0, -1) || path.indexOf(base) === 0;
    }
    return path === p;
  }

  // 取当前路径命中的作用域配置；没有命中或配置里 scope 为空时返回 null（＝整页翻译）。
  function activeScope(path, list) {
    if (!list || !list.length) return null;
    for (var i = 0; i < list.length; i++) {
      var item = list[i];
      if (!item || !item.scope || !item.scope.length) continue;
      var pats = item.paths || [];
      for (var j = 0; j < pats.length; j++) {
        if (scopePathMatches(path, pats[j])) return item;
      }
    }
    return null;
  }

  /* ==================== 单实例守卫（TM 与扩展同时启用） ==================== */

  // 同一个页面若被注入两份（Tampermonkey 与 MV3 扩展同时启用，或同一世界重复注入），
  // 会出现两个悬浮按钮、两套观察器与两份开关状态。两个隔离世界的 DOM 是共享的，
  // 所以用 <html> 上的心跳属性做“先到先得”的租约：先启动的实例每 5 秒刷新时间戳，
  // 后来者在 20 秒内看到新鲜心跳就整段不启动（不装标题钩子、不建观察器、不加按钮）。
  // 心跳过期（旧实例已停用或页面被冻结）时后来者可以接管，避免永久锁死。
  var OWNER_BEAT_ATTR = "data-oc-zh-web-beat";
  var HEARTBEAT_MS = 5000;
  var OWNER_STALE_MS = 20000;

  function isOwnerAlive(rawBeat, now) {
    var t = parseInt(rawBeat, 10);
    if (!t || !isFinite(t)) return false;
    return (now - t) < OWNER_STALE_MS;
  }

  /*@@GUARDS_END@@*/

  var RESIDUAL_WORD = /[A-Za-z]{2,}/g;

  // ── 残句处理：整句没命中时，把长段拆成片段逐段译，并用 applyRuleWithResidual 的
  // uncovered 标记判断还有多少英文没被覆盖，覆盖不住就保留原文。
  function trDictOnly(seg) {
    if (own(DICT, seg)) return DICT[seg];

    var alt = seg.charAt(0).toLowerCase() + seg.slice(1);
    if (alt !== seg && own(DICT, alt)) return DICT[alt];

    var cap = seg.charAt(0).toUpperCase() + seg.slice(1);
    if (cap !== seg && own(DICT, cap)) return DICT[cap];

    var low = seg.toLowerCase();
    if (low !== seg && own(DICT, low)) return DICT[low];

    var norm = normalizeSpace(seg);
    if (norm && norm !== seg) {
      if (own(DICT, norm)) return DICT[norm];
      if (own(DICT_NORM, norm)) return DICT_NORM[norm];
    }

    var ciKey = normalizeSpace(seg).toLowerCase();
    if (ciKey && own(DICT_CI, ciKey)) return DICT_CI[ciKey];
    return null;
  }

  function translateResidual(segment) {
    if (!/[A-Za-z]/.test(segment)) return segment;

    var whole = trDictOnly(segment.replace(/^[\s\u00a0]+/, "").replace(/[\s\u00a0]+$/, ""));
    if (whole !== null) {
      var mLead = /^([\s\u00a0]*)([\s\S]*)([\s\u00a0]*)$/.exec(segment);
      if (mLead) return mLead[1] + whole + mLead[3];
    }

    var words = [];
    segment.replace(RESIDUAL_WORD, function (seg, offset) {
      var before = offset > 0 ? segment.charAt(offset - 1) : "";
      var after = offset + seg.length < segment.length ? segment.charAt(offset + seg.length) : "";
      if (/[A-Za-z0-9_-]/.test(before) || /[A-Za-z0-9_-]/.test(after)) return seg;
      words.push({ s: offset, e: offset + seg.length, t: trDictOnly(seg) });
      return seg;
    });
    if (!words.length) return segment;
    for (var i = 0; i < words.length; i++) {
      if (words[i].t === null) return segment;
    }

    var out = "";
    var pos = 0;
    for (var j = 0; j < words.length; j++) {
      out += segment.slice(pos, words[j].s) + words[j].t;
      pos = words[j].e;
    }
    return out + segment.slice(pos);
  }

  function applyRuleWithResidual(text, re, rep, preserveCaptures) {
    var spans = [];
    re.lastIndex = 0;
    var mm;
    while ((mm = re.exec(text)) !== null) {
      spans.push(mm);
      if (!re.global) break;
      if (mm[0].length === 0) re.lastIndex++;
    }

    var out = "";
    var pos = 0;
    var uncovered = false;
    var slotProse = false;
    for (var i = 0; i < spans.length; i++) {
      var m = spans[i];
      if (m.index > pos) {
        var seg = text.slice(pos, m.index);
        var tr = translateResidual(seg);
        if (tr === seg && /[A-Za-z]/.test(seg)) uncovered = true;
        out += tr;
      }
      out += rep.replace(/\$<([A-Za-z0-9_]+)>|\$(\d+)/g, function (ph, name, d) {
        var g;
        if (name) {
          g = m.groups ? m.groups[name] : undefined;
        } else {
          g = d === "0" ? m[0] : m[+d];
        }
        if (g === undefined || g === null) return "";
        // 少数规则捕获的是工作区名、邮箱等用户数据，不能再次翻译。
        if (preserveCaptures) return g;
        var tg = trCore(g);
        if (tg === null) {
          // 槽位没译出来：如果那段是成句文案，插回译文会得到夹生结果，
          // 由调用方放弃这条模板（例如 “Included 模型”“Low-cost 模型”）。
          if (!slotProse && unsafeSlot(g)) slotProse = true;
          return g;
        }
        return tg;
      });
      pos = m.index + m[0].length;
    }
    if (pos < text.length) {
      var tail = text.slice(pos);
      var trTail = translateResidual(tail);
      if (trTail === tail && /[A-Za-z]/.test(tail)) uncovered = true;
      out += trTail;
    }
    return { text: out, uncovered: uncovered, slotProse: slotProse };
  }

  function reapplyLineBreaks(translated, source) {
    var srcLines = source.split(/\r?\n/);
    if (srcLines.length < 2) return translated;

    var zhLines = translated.split(/\r?\n/);
    if (zhLines.length === srcLines.length) return translated;

    var chars = Array.from(translated);
    var punct = /[，。、；：！？,.;:!?）)」』】]/;
    var weights = srcLines.map(function (l) {
      return Math.max(1, l.trim().length);
    });
    var total = weights.reduce(function (a, b) {
      return a + b;
    }, 0);

    var cuts = [];
    var pos = 0;
    for (var i = 0; i < srcLines.length - 1; i++) {
      var ideal = pos + Math.round((chars.length * weights[i]) / total);
      var best = -1;
      for (var d = 0; d <= 6 && best < 0; d++) {
        for (var s = 1; s <= d; s++) {
          var back = ideal - s;
          var fwd = ideal + (d - s + 1);
          if (back > pos && back < chars.length && punct.test(chars[back])) {
            best = back + 1;
            break;
          }
          if (fwd > pos && fwd < chars.length && punct.test(chars[fwd])) {
            best = fwd + 1;
            break;
          }
        }
      }
      if (best < 0 || best <= pos || best >= chars.length) best = ideal;
      if (best < pos) best = pos;
      if (best > chars.length) best = chars.length;
      cuts.push(best);
      pos = best;
    }

    var out = [];
    var prev = 0;
    for (var k = 0; k < cuts.length; k++) {
      out.push(chars.slice(prev, cuts[k]).join(""));
      prev = cuts[k];
    }
    out.push(chars.slice(prev).join(""));
    return out.join("\n");
  }

  // ── 面包屑路径列表：「模型 › gemini-x › 已启用, 模型 › …」这种结构。
  // Console 的审计表把变更项拼成一个文本节点：类型 › 名称 › 状态，用逗号连成列表。
  // 整串进不了词库（名称是动态值），逗号表又会因为某一段译不出而整串放弃，
  // 于是页面长期残留 "Models … › Enabled"。这里按 " › " 和顶层逗号切段：
  // 能命中的段（类型、状态）用词库译，名称段原样保留（与 KEEP 词同义），
  // 只有至少一段译出且确实有变化时才采用，避免把普通文案卷进来。
  function translatePathList(text) {
    if (!text || text.indexOf("›") < 0) return null;
    var end = "";
    var body = text;
    var mEnd = /([.!?。！？])$/.exec(body);
    if (mEnd) {
      end = mEnd[1];
      body = body.slice(0, -1);
    }
    var parts = body.split(/\s*,\s*/);
    if (parts.length < 1) return null;

    var out = [];
    var changed = 0;
    for (var i = 0; i < parts.length; i++) {
      var part = parts[i].trim();
      if (!part) return null;
      var segs = part.split(/\s*›\s*/);
      if (segs.length < 2) {
        // 没有层级分隔符的项（审计标题里的 "Type, Catalog key, Config key"）按普通词条译；
        // 译不出就整串放弃，避免只译一半的夹生标题。
        var solo = trCore(part);
        if (solo === null || solo === part) return null;
        out.push(solo);
        changed++;
        continue;
      }
      var zh = [];
      for (var j = 0; j < segs.length; j++) {
        var t = segs[j] ? trCore(segs[j]) : null;
        if (t === null || t === segs[j]) {
          // 名称段（模型 slug、服务账号 ID）原样保留；但带空格的整句英文不放行，
          // 否则 "Workspace › the model is ready to use" 会被译成夹生句。
          if (/\s/.test(segs[j])) return null;
          zh.push(segs[j]);
        } else {
          zh.push(t);
          changed++;
        }
      }
      out.push(zh.join(" › "));
    }
    if (!changed) return null;
    return out.join("、") + end;
  }

  function translateCommaList(text) {
    if (!text || !/,/.test(text)) return null;
    var end = "";
    var body = text;
    var mEnd = /([.!?。！？])$/.exec(body);
    if (mEnd) {
      end = mEnd[1];
      body = body.slice(0, -1);
    }
    var parts = body.split(/\s*,\s*/);
    if (parts.length < 2) return null;

    var out = [];
    for (var i = 0; i < parts.length; i++) {
      var part = parts[i].trim();
      if (!part) return null;
      var t = trCore(part);
      if (t === null || t === part) return null;
      out.push(t);
    }
    return out.join("、") + end;
  }

  function trTrimmed(text) {
    if (!/[A-Za-z]/.test(text)) return null;
    var m = /^([\s\u00a0]*)([\s\S]*?)([\s\u00a0]*)$/.exec(text);
    if (!m[2]) return null;
    var r = trCoreEx(m[2]);
    var t = r ? r.text : null;
    if (!r || t === m[2]) {
      var list = translateCommaList(m[2]);
      if (list === null) return null;
      t = list;
    }
    // 长句夹生守卫：一段成句的文案如果只译出一半（仍留着该译的英文词），
    // 宁可整段保留英文，也不要输出 “Connect your own providers, 设置 …” 这种半成品。
    // 面包屑路径列表（"模型 › gemini-x › 已启用"）不适用：名称段本来就该保留英文。
    if (!(r && r.pathList) && t && t !== m[2] && sentenceLength(m[2]) >= 5 && hasUntranslatedEnglish(t, m[2])) return null;
    if (r && r.normalized && /\r?\n/.test(m[2])) t = reapplyLineBreaks(t, m[2]);
    return m[1] + t + m[3];
  }

  /* ==================== DOM 过滤 ==================== */

  // ── 遍历：SKIP_TAGS/SKIP 判断哪些节点不碰（代码、输入框、SVG 等），
  // shouldSkipEl 还按 data-component / data-funnel 排除头像、组织切换器等运行时组件。
  var SKIP_TAGS = {
    SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEMPLATE: 1, CODE: 1, PRE: 1,
    KBD: 1, SAMP: 1, TEXTAREA: 1, SELECT: 1, OPTION: 1, CANVAS: 1, SVG: 1, MATH: 1,
    // 标题由 updateTitle / Document.title 钩子统一处理。禁止 walk 直接改
    // <title> 文本，否则会绕过标题状态，关闭汉化时无法还原英文。
    TITLE: 1
  };

  var ATTRS = ["title", "placeholder", "aria-label", "alt", "aria-description", "label", "abbr"];
  var ATTR_SELECTOR = "[title],[placeholder],[aria-label],[alt],[aria-description],[label],[abbr]";

  function shouldSkipEl(el, inheritedSkip) {
    if (!el || el.nodeType !== 1) return true;
    if (inheritedSkip) return true;
    perfCount("skipEl");
    if (SKIP_TAGS[(el.tagName || "").toUpperCase()]) return true;
    if (el.isContentEditable) return true;
    if (el.getAttribute && el.getAttribute("translate") === "no") return true;
    if (el.getAttribute && el.getAttribute("data-oc-zh-web-skip") !== null) return true;
    // 头像内是姓名首字母，不应翻译。
    if (el.getAttribute && el.getAttribute("data-component") === "avatar-v2") return true;
    if (inheritedSkip === undefined && el.closest && el.closest('[data-component="avatar-v2"]')) return true;

    // 名称类元素常用 title 保存完整名称（模型名、工作区名、邮箱等）。
    // title 与可见文本一致时视为专有名词，不翻译正文。
    if (el.getAttribute && el.textContent) {
      var tip = el.getAttribute("title");
      if (tip && tip.length >= 6 && el.textContent.trim() === tip) {
        var probe = trCore(tip);
        if (probe === null || probe === tip) return true;
      }
    }

    if (el.getAttribute && el.getAttribute("aria-hidden") === "true") {
      var hiddenText = el.textContent;
      // 无文本的图标/空容器无需遍历；有文本的 aria-hidden 内容仍然翻译。
      // 这里不读取布局（getBoundingClientRect/checkVisibility 都会触发
      // 样式或布局计算），避免在大量写 DOM 的遍历中造成卡顿。
      if (!hiddenText || !hiddenText.trim()) return true;
    }
    if (inheritedSkip === undefined && el.closest && el.closest("[translate=no],[data-oc-zh-web-skip]")) return true;
    return false;
  }

  // 这类容器及其整个子树都不需要翻译。属性由 processAttrsIn 单独处理。
  function isHardSkip(el) {
    if (!el || el.nodeType !== 1) return true;
    if (SKIP_TAGS[(el.tagName || "").toUpperCase()]) return true;
    if (el.isContentEditable) return true;
    if (el.getAttribute && el.getAttribute("translate") === "no") return true;
    if (el.getAttribute && el.getAttribute("data-oc-zh-web-skip") !== null) return true;
    if (el.getAttribute && el.getAttribute("data-component") === "avatar-v2") return true;
    // 工作区名称是用户数据，不能翻译。顶部团队切换器和菜单项里的名称
    // 必须与“工作区设置 → 名称”输入框保持一致。
    if (el.getAttribute && el.getAttribute("data-funnel") === "org-switcher:open") return true;
    if (el.getAttribute && el.getAttribute("data-funnel") === "org-switcher:workspace") return true;
    if (el.getAttribute && el.getAttribute("aria-hidden") === "true") {
      var text = el.textContent;
      if (!text || !text.trim()) return true;
    }
    return false;
  }

  function shouldSkipAttrEl(el) {
    if (!el || el.nodeType !== 1) return true;
    if (el.isContentEditable) return true;
    if (el.getAttribute && el.getAttribute("translate") === "no") return true;
    if (el.closest && el.closest("[translate=no],[data-oc-zh-web-skip]")) return true;
    var t = (el.tagName || "").toUpperCase();
    if (t === "SCRIPT" || t === "STYLE" || t === "TEMPLATE" || t === "NOSCRIPT") return true;
    return false;
  }

  /* ==================== 文本源管理 ==================== */

  function getSource(node) {
    if (node.__ocZh !== undefined && node.__ocZh === node.nodeValue && node.__ocEn !== undefined) {
      return node.__ocEn;
    }
    return node.nodeValue;
  }

  function markTranslated(node, source, translated) {
    node.__ocEn = source;
    node.__ocZh = translated;
    node.nodeValue = translated;
  }

  function markEnglish(node, source) {
    node.__ocEn = source;
    node.__ocZh = undefined;
  }

  function siblingText(node, dir) {
    var n = dir < 0 ? node.previousSibling : node.nextSibling;
    while (n && n.nodeType === 8) n = dir < 0 ? n.previousSibling : n.nextSibling;
    if (!n) return "";
    if (n.nodeType === 3) return n.nodeValue || "";
    if (n.nodeType === 1) return n.textContent || "";
    return "";
  }

  // 处理被 translate=no / 行内元素隔开的拉丁词与中文边界。
  function ensureSiblingSpacing(node) {
    if (!node || node.nodeType !== 3 || !node.nodeValue) return;
    var before = siblingText(node, -1);
    if (before && !/\s$/.test(before) && /[A-Za-z0-9]$/.test(before) &&
      /^[\u3400-\u9fff]/.test(node.nodeValue)) {
      node.nodeValue = " " + node.nodeValue;
      node.__ocZh = node.nodeValue;
    }
    var after = siblingText(node, 1);
    if (after && !/^\s/.test(after) && /^[A-Za-z0-9]/.test(after) &&
      /[\u3400-\u9fff]$/.test(node.nodeValue)) {
      node.nodeValue = node.nodeValue + " ";
      node.__ocZh = node.nodeValue;
    }
  }

  // 多节点拼接译文中，中英文/数字与汉字之间补一个空格，避免出现
  // "下载 Windows版"、"0/3个必须项"、"第 1步" 这类排版问题。
  function addBoundarySpaces(nodes) {
    var prev = null;
    for (var i = 0; i < nodes.length; i++) {
      var node = nodes[i];
      if (!node || !node.nodeValue) continue;
      if (prev) {
        var a = prev.nodeValue;
        var b = node.nodeValue;
        var at = a.replace(/\s+$/, "");
        var bt = b.replace(/^\s+/, "");
        // 中文与中文之间的空格来自英文分词，显示时应去掉。
        if (at && bt && /[\u3400-\u9fff]$/.test(at) && /^[\u3400-\u9fff]/.test(bt)) {
          if (a !== at) {
            prev.nodeValue = at;
            prev.__ocZh = at;
          }
          if (b !== bt) {
            node.nodeValue = bt;
            node.__ocZh = bt;
          }
          prev = node;
          continue;
        }
        if (!/\s$/.test(a) && !/^\s/.test(b)) {
          if (/[A-Za-z0-9]$/.test(a) && /^[\u3400-\u9fff]/.test(b)) {
            prev.nodeValue = a + " ";
            prev.__ocZh = prev.nodeValue;
          } else if (/[\u3400-\u9fff]$/.test(a) && /^[A-Za-z0-9]/.test(b)) {
            node.nodeValue = " " + b;
            node.__ocZh = node.nodeValue;
          }
        }
      }
      prev = node;
    }
  }

  function finalizeTexts(nodes) {
    addBoundarySpaces(nodes);
    for (var i = 0; i < nodes.length; i++) ensureSiblingSpacing(nodes[i]);
  }

  /* ==================== BR 分组 ==================== */

  // ── 分段：一个元素内可能出现 <br> 分组、连续文本 run、或“text + 内联元素 + text”的整句。
  // 三种形态分别走 processBrGroup / processRuns / processTransparentSentence。
  function collectBrSegments(el) {
    if (!el || el.nodeType !== 1) return null;
    var segs = [];
    var texts = [];
    var node = el.firstChild;
    var hasBr = false;
    while (node) {
      if (node.nodeType === 3) {
        if (node.nodeValue.trim() === "") {
          node = node.nextSibling;
          continue;
        }
        texts.push(node);
        segs.push({ type: "text", node: node });
      } else if (node.nodeType === 1) {
        var t = (node.tagName || "").toUpperCase();
        if (t === "BR") {
          segs.push({ type: "br", node: node });
          hasBr = true;
        } else {
          return null;
        }
      } else if (node.nodeType === 8) {
        // 注释透明
      } else {
        return null;
      }
      node = node.nextSibling;
    }
    if (!hasBr || texts.length < 2) return null;
    return { segs: segs, texts: texts };
  }

  function splitTranslation(translated, texts) {
    var srcLens = texts.map(function (n) {
      return Math.max(1, getSource(n).replace(/^\s+|\s+$/g, "").length);
    });
    var total = srcLens.reduce(function (a, b) {
      return a + b;
    }, 0);
    var chars = Array.from(translated);
    var cuts = [];
    var acc = 0;
    var pos = 0;
    for (var i = 0; i < srcLens.length - 1; i++) {
      acc += srcLens[i];
      var ideal = Math.round((chars.length * acc) / total);
      if (ideal > pos && ideal < chars.length) {
        var best = -1;
        var punct = /[，。、；：！？,.;:!?）)」』】]/;
        for (var d = 0; d <= 8 && best < 0; d++) {
          for (var s = 1; s <= d; s++) {
            var back = ideal - s;
            var fwd = ideal + (d - s + 1);
            if (back > pos && back < chars.length && punct.test(chars[back])) {
              best = back + 1;
              break;
            }
            if (fwd > pos && fwd < chars.length && punct.test(chars[fwd])) {
              best = fwd + 1;
              break;
            }
          }
        }
        if (best < 0) best = ideal;
        cuts.push(best);
        pos = best;
      } else {
        cuts.push(pos);
      }
    }
    var out = [];
    var prev = 0;
    for (var k = 0; k < cuts.length; k++) {
      out.push(chars.slice(prev, cuts[k]).join(""));
      prev = cuts[k];
    }
    out.push(chars.slice(prev).join(""));

    var res = [];
    for (var j = 0; j < texts.length; j++) {
      var m = /^([\s\u00a0]*)([\s\S]*?)([\s\u00a0]*)$/.exec(texts[j].nodeValue);
      var seg = out[j] || "";
      res.push(m[1] + seg + m[3]);
    }
    return res;
  }

  function processBrGroup(el) {
    perfCount("brGroup");
    // BR 分组必须至少有一个 <br> 子元素；纯文本叶子节点直接跳过。
    if (!el.firstElementChild) return false;
    var info = collectBrSegments(el);
    if (!info) return false;

    var allDone = true;
    for (var a = 0; a < info.texts.length; a++) {
      if (info.texts[a].__ocZh === undefined || info.texts[a].__ocZh !== info.texts[a].nodeValue) {
        allDone = false;
        break;
      }
    }
    if (allDone) return false;

    var joined = "";
    for (var i = 0; i < info.texts.length; i++) {
      var v = getSource(info.texts[i]).replace(/[\s\u00a0]+/g, " ").trim();
      joined += v + " ";
    }
    joined = joined.trim();
    if (!joined) return false;

    var t = trCore(joined);
    if (t === null || t === joined) return false;

    var parts = splitTranslation(t, info.texts);
    for (var j = 0; j < info.texts.length; j++) {
      var n = info.texts[j];
      markTranslated(n, getSource(n), parts[j]);
    }
    finalizeTexts(info.texts);
    return true;
  }

  /* ==================== 直接文本 run ==================== */

  function processTextNode(node) {
    if (node.nodeType !== 3) return;
    var parent = node.parentNode;
    if (!parent || shouldSkipEl(parent)) return;

    var cur = node.nodeValue;
    if (node.__ocZh !== undefined && node.__ocZh === cur) return;

    var out = trTrimmed(cur);
    if (out !== null) {
      markTranslated(node, cur, out);
      ensureSiblingSpacing(node);
    } else {
      markEnglish(node, cur);
    }
  }

  function collectTextRuns(el) {
    if (!el || el.nodeType !== 1) return null;
    var runs = [];
    var cur = null;
    var child = el.firstChild;
    while (child) {
      var t = child.nodeType;
      if (t === 3) {
        if (cur === null) {
          cur = [];
          runs.push(cur);
        }
        cur.push(child);
      } else if (t === 8) {
        // 注释透明
      } else {
        cur = null;
      }
      child = child.nextSibling;
    }

    var out = [];
    for (var i = 0; i < runs.length; i++) {
      var hasContent = false;
      for (var j = 0; j < runs[i].length; j++) {
        if (runs[i][j].nodeValue.replace(/[\s\u00a0]+/g, "").length) {
          hasContent = true;
          break;
        }
      }
      if (hasContent) out.push(runs[i]);
    }
    return out.length ? out : null;
  }

  function slotWeight(n) {
    return getSource(n).replace(/^[\s\u00a0]+/, "").replace(/[\s\u00a0]+$/, "").length;
  }

  function splitRunTranslation(translated, nodes) {
    var weights = nodes.map(slotWeight);
    var sub = [];
    var subW = [];
    var origIdx = [];
    for (var i = 0; i < nodes.length; i++) {
      if (weights[i] > 0) {
        sub.push(nodes[i]);
        subW.push(weights[i]);
        origIdx.push(i);
      }
    }

    var res = [];
    for (var z = 0; z < nodes.length; z++) {
      var mz = /^([\s\u00a0]*)([\s\S]*?)([\s\u00a0]*)$/.exec(nodes[z].nodeValue);
      res.push(mz[1] + mz[3]);
    }
    if (!sub.length) return res;

    var total = subW.reduce(function (a, b) {
      return a + b;
    }, 0);
    var chars = Array.from(translated);
    var cuts = [];
    var acc = 0;
    var pos = 0;
    var punct = /[，。、；：！？,.;:!?）)」』】→\s]/;
    for (var i2 = 0; i2 < subW.length - 1; i2++) {
      acc += subW[i2];
      var ideal = Math.round((chars.length * acc) / total);
      if (ideal > pos && ideal < chars.length) {
        var best = -1;
        for (var d = 0; d <= 10 && best < 0; d++) {
          for (var s = 1; s <= d; s++) {
            var back = ideal - s;
            var fwd = ideal + (d - s + 1);
            if (back > pos && back < chars.length && punct.test(chars[back])) {
              best = back + 1;
              break;
            }
            if (fwd > pos && fwd < chars.length && punct.test(chars[fwd])) {
              best = fwd + 1;
              break;
            }
          }
        }
        if (best < 0) {
          var isWord = function (c) { return /[0-9A-Za-z]/.test(c); };
          var isHan = function (c) { return /[\u4e00-\u9fff]/.test(c); };
          for (var d2 = 0; d2 <= 12 && best < 0; d2++) {
            for (var s2 = 1; s2 <= d2; s2++) {
              var b2 = ideal - s2;
              var f2 = ideal + (d2 - s2 + 1);
              if (b2 > pos && b2 < chars.length && isWord(chars[b2 - 1]) && isHan(chars[b2])) {
                best = b2;
                break;
              }
              if (f2 > pos && f2 < chars.length && isHan(chars[f2 - 1]) && isWord(chars[f2])) {
                best = f2;
                break;
              }
              if (b2 > pos && b2 < chars.length && /\s/.test(chars[b2 - 1]) && /\s/.test(chars[b2])) {
                best = b2;
                break;
              }
            }
          }
        }
        if (best < 0) best = ideal;
        cuts.push(best);
        pos = best;
      } else {
        cuts.push(pos);
      }
    }

    var out = [];
    var prev = 0;
    for (var k = 0; k < cuts.length; k++) {
      out.push(chars.slice(prev, cuts[k]).join(""));
      prev = cuts[k];
    }
    out.push(chars.slice(prev).join(""));

    var firstIdx = origIdx[0];
    var lastIdx = origIdx[origIdx.length - 1];
    var isCjk = /[\u3400-\u9fff]/.test(translated);
    for (var j = 0; j < sub.length; j++) {
      var m = /^([\s\u00a0]*)([\s\S]*?)([\s\u00a0]*)$/.exec(sub[j].nodeValue);
      var seg = (out[j] || "").replace(/^[\s\u00a0]+/, "").replace(/[\s\u00a0]+$/, "");
      var lead = m[1];
      var tail = m[3];
      if (isCjk) {
        if (origIdx[j] !== firstIdx) lead = "";
        if (origIdx[j] !== lastIdx) tail = "";
      }
      res[origIdx[j]] = lead + seg + tail;
    }
    return res;
  }

  function translateEachNode(nodes) {
    var parts = [];
    var anyTranslated = false;
    for (var i = 0; i < nodes.length; i++) {
      var raw = getSource(nodes[i]);
      var m = /^([\s\u00a0]*)([\s\S]*?)([\s\u00a0]*)$/.exec(raw);
      if (!m[2]) return null;
      var t = trCore(m[2]);
      if (t === null || t === m[2]) {
        if (!/^[\s\u00a0·•●|/—–\-→.,:;'"()[\]{}]*$/.test(m[2])) return null;
        parts.push(m[1] + m[2] + m[3]);
        continue;
      }
      anyTranslated = true;
      parts.push(m[1] + t + m[3]);
    }
    return anyTranslated ? parts : null;
  }

  function applyRun(nodes, translated) {
    var parts = splitRunTranslation(translated, nodes);
    for (var i = 0; i < nodes.length; i++) {
      markTranslated(nodes[i], getSource(nodes[i]), parts[i]);
    }
    finalizeTexts(nodes);
  }

  function processRuns(el) {
    perfCount("runs");
    // 所有子节点都是元素时不存在直接文本 run。
    if (!el.firstChild || el.childElementCount === el.childNodes.length) return false;
    var runs = collectTextRuns(el);
    if (!runs) return false;
    var any = false;

    for (var i = 0; i < runs.length; i++) {
      var nodes = runs[i];
      var allDone = true;
      for (var j = 0; j < nodes.length; j++) {
        if (nodes[j].__ocZh === undefined || nodes[j].__ocZh !== nodes[j].nodeValue) {
          allDone = false;
          break;
        }
      }
      if (allDone) continue;

      var raw = "";
      for (var k = 0; k < nodes.length; k++) {
        raw += getSource(nodes[k]);
      }
      if (!raw.replace(/[\s\u00a0]+/g, "").length) continue;

      var joined = raw.replace(/[\s\u00a0]+/g, " ").trim();
      if (!joined) continue;

      var each = translateEachNode(nodes);
      if (each) {
        for (var m2 = 0; m2 < nodes.length; m2++) {
          markTranslated(nodes[m2], getSource(nodes[m2]), each[m2]);
        }
        finalizeTexts(nodes);
        any = true;
        continue;
      }

      var t = trCore(joined);
      if (t === null || t === joined) {
        for (var e = 0; e < nodes.length; e++) {
          if (nodes[e].__ocZh !== undefined && nodes[e].__ocZh === nodes[e].nodeValue) continue;
          markEnglish(nodes[e], getSource(nodes[e]));
        }
        continue;
      }
      applyRun(nodes, t);
      any = true;
    }
    return any;
  }

  /* ==================== 行内透明整句 ==================== */

  // ── 整句：把内联元素抽成“槽位”，整句一次性查词库/规则，再按宽度比例把译文切回各槽位。
  // 目的：让 <b> 一个 </b> 这种拆分不影响成句命中，同时保持原文的元素结构。
  var INLINE_TAGS = {
    A: 1, B: 1, STRONG: 1, EM: 1, I: 1, U: 1, S: 1, STRIKE: 1, SPAN: 1,
    SMALL: 1, MARK: 1, ABBR: 1, CITE: 1, Q: 1, TIME: 1, DATETIME: 1,
    VAR: 1, FONT: 1, BIG: 1, TT: 1, NOBR: 1, DATA: 1, OUTPUT: 1, BDI: 1, BDO: 1
  };

  function isInlineTag(el) {
    return !!el && el.nodeType === 1 && INLINE_TAGS[(el.tagName || "").toUpperCase()] === 1;
  }

  function inlineSlotEligible(el) {
    if (!isInlineTag(el)) return false;
    if (shouldSkipEl(el)) return false;
    var kids = el.childNodes;
    for (var i = 0; i < kids.length; i++) {
      var t = kids[i].nodeType;
      if (t === 3 || t === 8) continue;
      if (t === 1 && inlineSlotEligible(kids[i])) continue;
      return false;
    }
    return true;
  }

  function collectDescendantTexts(el, out) {
    var c = el.firstChild;
    while (c) {
      if (c.nodeType === 3) out.push(c);
      else if (c.nodeType === 8) {
        // 注释透明
      } else {
        var sub = [];
        collectDescendantTexts(c, sub);
        for (var i = 0; i < sub.length; i++) out.push(sub[i]);
      }
      c = c.nextSibling;
    }
  }

  function collectInlineSlots(el) {
    if (!el || el.nodeType !== 1) return null;
    var slots = [];
    var hasElSlot = false;
    var child = el.firstChild;
    while (child) {
      var t = child.nodeType;
      if (t === 3) {
        slots.push({ kind: "text", node: child, texts: [child] });
      } else if (t === 8) {
        // 注释透明
      } else if (t === 1) {
        if (!shouldSkipEl(child)) {
          if (!inlineSlotEligible(child)) return null;
          var texts = [];
          collectDescendantTexts(child, texts);
          slots.push({ kind: "el", el: child, texts: texts });
          hasElSlot = true;
        }
      } else {
        return null;
      }
      child = child.nextSibling;
    }
    if (!hasElSlot || slots.length < 2) return null;

    var anyContent = false;
    for (var i = 0; i < slots.length && !anyContent; i++) {
      for (var j = 0; j < slots[i].texts.length; j++) {
        if (slots[i].texts[j].nodeValue.replace(/[\s\u00a0]+/g, "").length) {
          anyContent = true;
          break;
        }
      }
    }
    return anyContent ? slots : null;
  }

  function findBoundaryMatch(tr, cand, from, expected) {
    if (!cand) return -1;
    var pos = from;
    var idx;
    var best = -1;
    var bestDist = -1;
    while ((idx = tr.indexOf(cand, pos)) >= 0) {
      var before = idx > 0 ? tr.charAt(idx - 1) : "";
      var after = idx + cand.length < tr.length ? tr.charAt(idx + cand.length) : "";
      if (!/[A-Za-z0-9]/.test(before) && !/[A-Za-z0-9]/.test(after)) {
        if (expected === undefined) return idx;
        var d = Math.abs(idx - expected);
        if (best < 0 || d < bestDist) {
          best = idx;
          bestDist = d;
        }
      }
      pos = idx + 1;
    }
    return best;
  }

  function findSafeCut(chars, ideal, pos) {
    var SENT_END = /[。！？；]/;
    var PUNCT = /[，。、；：！？,.;:!?）)」』】\s]/;
    if (ideal > pos && ideal < chars.length) {
      if (SENT_END.test(chars[ideal])) return ideal;
      if (PUNCT.test(chars[ideal])) return ideal + 1;
    }
    var d;
    var back;
    var fwd;
    for (d = 1; d <= 10; d++) {
      back = ideal - d;
      fwd = ideal + d;
      if (back > pos && back < chars.length) {
        if (SENT_END.test(chars[back])) return back;
        if (PUNCT.test(chars[back])) return back + 1;
      }
      if (fwd > pos && fwd < chars.length) {
        if (SENT_END.test(chars[fwd])) return fwd;
        if (PUNCT.test(chars[fwd])) return fwd + 1;
      }
    }

    var isWord = function (c) { return /[0-9A-Za-z]/.test(c); };
    var isHan = function (c) { return /[\u4e00-\u9fff]/.test(c); };
    for (d = 1; d <= 12; d++) {
      back = ideal - d;
      fwd = ideal + d;
      if (back > pos && back < chars.length &&
        ((isWord(chars[back - 1]) && isHan(chars[back])) || (isHan(chars[back - 1]) && isWord(chars[back])))) return back;
      if (fwd > pos && fwd < chars.length &&
        ((isWord(chars[fwd - 1]) && isHan(chars[fwd])) || (isHan(chars[fwd - 1]) && isWord(chars[fwd])))) return fwd;
      if (back > pos && back < chars.length && /\s/.test(chars[back - 1]) && /\s/.test(chars[back])) return back;
      if (fwd > pos && fwd < chars.length && /\s/.test(chars[fwd - 1]) && /\s/.test(chars[fwd])) return fwd;
    }
    if (ideal > pos && ideal < chars.length) {
      var cjkB = /[\u3400-\u9fff\uf900-\ufaff]/.test(chars[ideal - 1]);
      var cjkA = /[\u3400-\u9fff\uf900-\ufaff]/.test(chars[ideal]);
      if (cjkB && cjkA) return ideal;
    }
    return -1;
  }

  function splitByRatioSafe(text, weights) {
    var total = 0;
    var i;
    for (i = 0; i < weights.length; i++) total += weights[i];

    var chars = Array.from(text);
    var cuts = [];
    var acc = 0;
    var pos = 0;
    for (i = 0; i < weights.length - 1; i++) {
      acc += weights[i];
      var ideal = Math.round((chars.length * acc) / total);
      if (ideal <= pos || ideal >= chars.length) {
        cuts.push(pos);
        continue;
      }
      var best = findSafeCut(chars, ideal, pos);
      if (best < 0) return null;
      cuts.push(best);
      pos = best;
    }

    var out = [];
    var prev = 0;
    for (var k = 0; k < cuts.length; k++) {
      out.push(chars.slice(prev, cuts[k]).join(""));
      prev = cuts[k];
    }
    out.push(chars.slice(prev).join(""));
    for (var q = 0; q < out.length; q++) {
      if (out[q] === "" && weights[q] > 0) return null;
    }
    return out;
  }

  function cjkRatio(s) {
    var cjk = 0;
    var total = 0;
    for (var i = 0; i < s.length; i++) {
      var ch = s.charAt(i);
      if (/\s/.test(ch)) continue;
      total++;
      if (/[\u4e00-\u9fff\u3400-\u4dbf]/.test(ch)) cjk++;
    }
    return total ? cjk / total : 0;
  }

  function writeSlotText(n, seg) {
    markTranslated(n, getSource(n), seg);
  }

  function writeSlot(slot, seg) {
    var texts = slot.texts;
    if (!texts.length) return;
    if (texts.length === 1) {
      writeSlotText(texts[0], seg);
      return;
    }

    var weights = texts.map(slotWeight);
    var sub = [];
    var subW = [];
    var origIdx = [];
    for (var i = 0; i < texts.length; i++) {
      if (weights[i] > 0) {
        sub.push(texts[i]);
        subW.push(weights[i]);
        origIdx.push(i);
      }
    }

    var segs = [];
    for (var z0 = 0; z0 < texts.length; z0++) segs.push("");
    if (sub.length) {
      var total = subW.reduce(function (a, b) {
        return a + b;
      }, 0);
      var chars = Array.from(seg);
      var cuts = [];
      var acc = 0;
      var pos = 0;
      for (var i2 = 0; i2 < subW.length - 1; i2++) {
        acc += subW[i2];
        var ideal = Math.round((chars.length * acc) / total);
        if (ideal > pos && ideal < chars.length) {
          cuts.push(ideal);
          pos = ideal;
        } else {
          cuts.push(pos);
        }
      }
      var prev = 0;
      for (var k = 0; k < cuts.length; k++) {
        segs[origIdx[k]] = chars.slice(prev, cuts[k]).join("");
        prev = cuts[k];
      }
      segs[origIdx[origIdx.length - 1]] = chars.slice(prev).join("");
    }
    for (var j = 0; j < texts.length; j++) writeSlotText(texts[j], segs[j]);
    finalizeTexts(texts);
  }

  function alignTranslation(joined, parts, slots, tr) {
    var n = slots.length;
    var i;
    var j;

    var bounds = [];
    var pos = 0;
    for (i = 0; i < n; i++) {
      bounds.push({ s: pos, e: pos + parts[i].length });
      pos += parts[i].length;
    }
    var forced = parts.map(function (p) {
      return p.replace(/[\s\u00a0]+/g, "").length === 0;
    });

    var cands = [];
    var re = /[A-Za-z0-9]+(?:[.'’@:_%$\/\\-][A-Za-z0-9]+)*|[$￥€£₹][0-9][0-9,.]*|[→←↑↓·•●|%+#]/g;
    var m;
    while ((m = re.exec(joined))) {
      if (m[0].length === 1 && /[A-Za-z]/.test(m[0])) continue;
      cands.push({ srcS: m.index, srcE: m.index + m[0].length, text: m[0], hint: false });
      var tw = trDictOnly(m[0]);
      if (tw !== null && tw !== m[0]) {
        cands.push({ srcS: m.index, srcE: m.index + m[0].length, text: tw, hint: true });
      }
    }
    for (i = 0; i < n; i++) {
      if (forced[i]) continue;
      var st = parts[i].replace(/^\s+|\s+$/g, "");
      if (!st) continue;
      var h = trCore(st);
      if (h !== null && h !== st) {
        cands.push({ srcS: bounds[i].s, srcE: bounds[i].e, text: h, hint: true });
      }
    }
    cands.sort(function (a, b) {
      if (a.srcS !== b.srcS) return a.srcS - b.srcS;
      return (a.hint ? -1 : 1) - (b.hint ? -1 : 1);
    });

    var anchors = [];
    var lastTr = 0;
    var lastSrc = 0;
    for (i = 0; i < cands.length; i++) {
      var c = cands[i];
      if (c.srcS < lastSrc) continue;
      var owner = -1;
      for (j = 0; j < n; j++) {
        if (c.srcS >= bounds[j].s && c.srcS < bounds[j].e) {
          owner = j;
          break;
        }
      }
      if (owner < 0 || c.srcE > bounds[owner].e) continue;
      var expected = Math.round((tr.length * (c.srcS + c.srcE)) / 2 / joined.length);
      var idx = findBoundaryMatch(tr, c.text, lastTr, expected);
      if (idx < 0) continue;
      anchors.push({ srcS: c.srcS, srcE: c.srcE, trS: idx, trE: idx + c.text.length });
      lastTr = idx + c.text.length;
      lastSrc = c.srcE;
    }

    var hardAnchors = [];
    for (i = 0; i < n; i++) {
      if (forced[i]) continue;
      var ht = parts[i].replace(/^\s+|\s+$/g, "");
      if (ht.length < 2) continue;
      var hp = tr.indexOf(ht);
      if (hp < 0) continue;
      if (hp > 0 && /[A-Za-z0-9]/.test(tr.charAt(hp - 1))) continue;
      if (hp + ht.length < tr.length && /[A-Za-z0-9]/.test(tr.charAt(hp + ht.length))) continue;
      var hs = bounds[i].s + parts[i].indexOf(ht);
      hardAnchors.push({ srcS: hs, srcE: hs + ht.length, trS: hp, trE: hp + ht.length });
    }
    if (hardAnchors.length) {
      var kept = [];
      for (i = 0; i < anchors.length; i++) {
        var overlap = false;
        for (j = 0; j < hardAnchors.length; j++) {
          if (anchors[i].srcE > hardAnchors[j].srcS && anchors[i].srcS < hardAnchors[j].srcE) {
            overlap = true;
            break;
          }
        }
        if (!overlap) kept.push(anchors[i]);
      }
      anchors = kept.concat(hardAnchors);
      anchors.sort(function (a, b) {
        return a.srcS - b.srcS;
      });
    }

    if (!anchors.length) {
      if (n > 4) return null;
      if (cjkRatio(tr) < 0.3) return null;
    }

    var segs = [];
    for (i = 0; i < n; i++) segs.push("");

    function distributeGap(srcFrom, srcTo, trFrom, trTo) {
      if (srcTo <= srcFrom) {
        if (trTo > trFrom) {
          var lead = tr.slice(trFrom, trTo);
          for (var ld = 0; ld < n; ld++) {
            if (!forced[ld]) {
              segs[ld] = lead + segs[ld];
              return true;
            }
          }
          return false;
        }
        return true;
      }

      var idxs = [];
      var i2;
      for (i2 = 0; i2 < n; i2++) {
        if (bounds[i2].e > srcFrom && bounds[i2].s < srcTo) idxs.push(i2);
      }
      if (!idxs.length) return true;

      var real = [];
      for (var q = 0; q < idxs.length; q++) if (!forced[idxs[q]]) real.push(idxs[q]);
      if (!real.length) {
        if (trTo > trFrom) {
          var gapOnly = tr.slice(trFrom, trTo);
          var target = -1;
          for (var gz = 0; gz < n; gz++) {
            if (!forced[gz] && bounds[gz].e <= srcFrom) target = gz;
          }
          if (target < 0) {
            for (var gz2 = 0; gz2 < n; gz2++) {
              if (!forced[gz2] && bounds[gz2].s >= srcTo) {
                target = gz2;
                break;
              }
            }
          }
          if (target >= 0) {
            segs[target] += gapOnly;
            return true;
          }
          return false;
        }
        return true;
      }

      if (trTo <= trFrom) return true;
      var gapTr = tr.slice(trFrom, trTo);
      if (real.length === 1) {
        segs[real[0]] += gapTr;
        return true;
      }

      var weights = real.map(function (ix) {
        var ov = Math.min(bounds[ix].e, srcTo) - Math.max(bounds[ix].s, srcFrom);
        return Math.max(1, ov);
      });
      var subs = splitByRatioSafe(gapTr, weights);
      if (!subs) return false;
      for (var k = 0; k < real.length; k++) segs[real[k]] += subs[k];
      return true;
    }

    var srcPos = 0;
    var trPos = 0;
    for (i = 0; i < anchors.length; i++) {
      var a = anchors[i];
      if (!distributeGap(srcPos, a.srcS, trPos, a.trS)) return null;
      var owner2 = -1;
      for (j = 0; j < n; j++) {
        if (a.srcS >= bounds[j].s && a.srcS < bounds[j].e) {
          owner2 = j;
          break;
        }
      }
      if (owner2 < 0) return null;
      segs[owner2] += tr.slice(a.trS, a.trE);
      srcPos = a.srcE;
      trPos = a.trE;
    }
    if (!distributeGap(srcPos, joined.length, trPos, tr.length)) return null;
    return segs;
  }

  function processTransparentSentence(el) {
    perfCount("transparent");
    // 透明整句至少需要一个文本/元素混合的槽位组合；
    // 叶子节点和单子节点直接跳过，避免无意义的子树扫描。
    if (el.childElementCount === 0 || el.childNodes.length < 2) return false;
    var slots = collectInlineSlots(el);
    if (!slots) return false;

    var allDone = true;
    var i;
    var j;
    for (i = 0; i < slots.length && allDone; i++) {
      for (j = 0; j < slots[i].texts.length; j++) {
        var nn = slots[i].texts[j];
        if (nn.__ocZh === undefined || nn.__ocZh !== nn.nodeValue) {
          allDone = false;
          break;
        }
      }
    }
    if (allDone) return false;

    var rawParts = [];
    for (i = 0; i < slots.length; i++) {
      var src = "";
      for (j = 0; j < slots[i].texts.length; j++) src += getSource(slots[i].texts[j]);
      if (/[\r\n]/.test(src.replace(/^\s+|\s+$/g, ""))) return false;
      rawParts.push(src.replace(/[\s\u00a0]+/g, " "));
    }

    function sentenceHit(s) {
      if (!s) return null;
      var r = trCoreEx(s);
      if (!r) return null;
      if (r.rule && r.uncovered) return null;
      return r.text;
    }

    var parts = rawParts;
    var joined = parts.join("");
    var lookup = joined.replace(/^\s+|\s+$/g, "");

    // 两个相邻的 UI 标签（标题 + 描述）在没有标点时不应被拼成一句，
    // 否则宽泛的模板规则会把 "API key" + "A secret key..." 误当成一句话。
    if (!/[,，.。!?！？;；:：]/.test(lookup) && !own(DICT, lookup)) return false;

    var t = sentenceHit(lookup);
    if (t === null || t === lookup) {
      var spaced = rawParts.map(function (p, ix) {
        return (ix > 0 && !/^\s/.test(p) ? " " : "") + p;
      });
      var joined2 = spaced.join("");
      var lookup2 = joined2.replace(/^\s+|\s+$/g, "");
      t = sentenceHit(lookup2);
      if (t === null || t === lookup2) return false;
      parts = spaced;
      joined = joined2;
    }
    if (!t) return false;

    // 槽位里夹着邮箱、URL、金额这类“值”时，按源长度比例切分译文必然错位：
    // 值会被切进别的槽位，页面上出现重复片段（"没有适用于 a@b.com 的…
    // a@b.com 的策略"）。这类句子交回逐节点翻译。
    for (i = 0; i < parts.length; i++) {
      var pv = parts[i].replace(/^[\s\u00a0]+|[\s\u00a0]+$/g, "");
      if (!pv) continue;
      if (looksLikeValue(pv)) return false;
    }

    var segs = alignTranslation(joined, parts, slots, t);
    if (!segs) return false;
    for (i = 0; i < slots.length; i++) writeSlot(slots[i], segs[i]);

    var allTexts = [];
    for (i = 0; i < slots.length; i++) {
      for (j = 0; j < slots[i].texts.length; j++) allTexts.push(slots[i].texts[j]);
    }
    finalizeTexts(allTexts);
    perfCount("transparentHit");
    return true;
  }

  /* ==================== 属性 ==================== */

  // ── 属性：title / placeholder / aria-label 等（ATTRS）按元素与属性名记录英文源，
  // 关闭汉化时据此恢复，避免覆盖页面在这期间更新的值。
  var attrStore = new WeakMap();

  function processAttrs(el) {
    if (!el || el.nodeType !== 1 || shouldSkipAttrEl(el)) return;
    perfCount("attrElements");

    for (var i = 0; i < ATTRS.length; i++) {
      var name = ATTRS[i];
      if (!el.hasAttribute || !el.hasAttribute(name)) continue;
      var cur = el.getAttribute(name);
      if (!cur || !/[A-Za-z]/.test(cur)) continue;

      // 与元素文本一致的 title 通常是完整专有名称；没有可翻译内容时保留原文。
      if (name === "title" && cur.length >= 6 && el.textContent && el.textContent.trim() === cur) {
        if (trTrimmed(cur) === null) continue;
      }

      var store = attrStore.get(el);
      if (!store) {
        store = { en: Object.create(null), zh: Object.create(null) };
        attrStore.set(el, store);
      }

      if (store.zh[name] !== undefined && store.zh[name] === cur) continue;

      if (store.en[name] === cur) {
        var t = trTrimmed(cur);
        if (t !== null) {
          store.zh[name] = t;
          el.setAttribute(name, t);
        }
        continue;
      }

      var t2 = trTrimmed(cur);
      if (t2 !== null) {
        store.en[name] = cur;
        store.zh[name] = t2;
        el.setAttribute(name, t2);
      } else {
        delete store.en[name];
        delete store.zh[name];
      }
    }
  }

  // 属性数量远少于元素数量；用原生选择器一次性取出，避免每个元素
  // 都做 7 次 hasAttribute/getAttribute 检查。
  function processAttrsIn(root) {
    if (!root) return;
    if (root.nodeType === 1) processAttrs(root);
    if (root.nodeType !== 1 || !root.querySelectorAll) return;
    var els = root.querySelectorAll(ATTR_SELECTOR);
    for (var i = 0; i < els.length; i++) processAttrs(els[i]);
  }

  /* ==================== 元素遍历 ==================== */

  function translateElement(el, inheritedSkip) {
    if (!el || el.nodeType !== 1) return;
    perfCount("translateElement");
    if (shouldSkipEl(el, inheritedSkip)) return;

    var done = processTransparentSentence(el);
    if (!done) done = processBrGroup(el);
    if (!done) processRuns(el);
  }

  function walkElement(el) {
    perfCount("walk");
    if (isHardSkip(el)) return;
    translateElement(el, false);
    var child = el.firstElementChild;
    while (child) {
      walkElement(child);
      child = child.nextElementSibling;
    }
  }

  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) {
      var p = root.parentNode;
      if (p && p.nodeType === 1) translateElement(p);
      return;
    }
    if (root.nodeType !== 1) return;

    processAttrsIn(root);
    walkElement(root);
  }

  /* ==================== 页面作用域（白名单） ==================== */

  // ── 作用域模式：只有 pages.json 里声明了 scopes 且命中 paths 的页面才启用。
  // 启用后只遍历 scope 选择器命中的子树，正文不动；属性同理。
  var ACTIVE_SCOPE = null;
  var SCOPE_SEL = null;
  var SCOPE_PATH = null;

  function refreshScope() {
    var path = (typeof location !== "undefined" && location.pathname) || "";
    if (path === SCOPE_PATH) return;
    SCOPE_PATH = path;
    ACTIVE_SCOPE = activeScope(path, SCOPES);
    SCOPE_SEL = ACTIVE_SCOPE ? ACTIVE_SCOPE.scope.join(",") : null;
  }

  function inScope(el) {
    if (!SCOPE_SEL) return true;
    return !!(el && el.closest && el.closest(SCOPE_SEL));
  }

  // 一个作用域根：自身走属性 + 子树；被别的根包住时跳过，避免重复遍历。
  function walkScopeRoot(root) {
    if (!root || root.nodeType !== 1) return;
    if (root.parentElement && root.parentElement.closest(SCOPE_SEL)) return;
    processAttrsIn(root);
    walkElement(root);
  }

  function walkScope(container) {
    var host = container && container.querySelectorAll ? container : document.documentElement;
    if (!host) return;
    var roots = host.querySelectorAll(SCOPE_SEL);
    for (var i = 0; i < roots.length; i++) walkScopeRoot(roots[i]);
  }

  /* ==================== 页面标题 ==================== */

  // ── 标题：TITLE_BY_PATH / TITLE_ROUTE_RE / TITLE_BY_ACTION 决定优先用哪个标题，
  // decideTitle 负责“英文原文 → 中文”，installTitleBridge 在 document-start 装主世界钩子，
  // 避免页内路由切换时先闪一下英文标题。
  var titleEn = null;
  var titleZh = null;

  // 点击导航后 Console 会先写父页面标题、再写目标页标题。锁定预写值，
  // 避免“动态 → 用量”过程中标签页短暂跳回“动态”。
  var titleLockValue = null;
  var titleLockFrom = null;

  // Console 的路由标题。点击时先按目标路径写入中文标题，避免等 Console
  // 自己更新 document.title 才看到中文；随后 Console 写入英文标题时，
  // 观察器仍会在绘制前把它翻回中文。
  // 路径映射比链接文字可靠：像“用量详情”“查看详情”这类入口的文字
  // 并不等于页面名，但 href 仍然指向明确的路由。
  var TITLE_BY_PATH = {
    "/activity": "动态 | OpenCode 控制台",
    "/activity/usage": "用量 | 动态",
    "/activity/overview": "我的用量 | 动态",
    "/activity/leaderboard": "排行榜 | 动态",
    "/activity/logs": "日志 | 动态",
    "/activity/audit": "审计 | 动态",
    "/go": "Go | OpenCode 控制台",
    "/models": "模型 | OpenCode 控制台",
    "/providers": "提供商 | OpenCode 控制台",
    "/providers/connect": "连接提供商 | 提供商",
    "/controls": "控制 | OpenCode 控制台",
    "/policies/new": "添加策略 | 控制",
    "/reservations/new": "添加预留 | 控制",
    "/settings": "设置 | OpenCode 控制台",
    "/settings/members": "成员 | OpenCode 控制台",
    "/settings/service-accounts": "服务账号 | OpenCode 控制台",
    "/settings/billing": "账单 | OpenCode 控制台",
    "/settings/security": "安全 | OpenCode 控制台",
    "/settings/privacy": "隐私 | OpenCode 控制台",
    "/console/account": "账户 | OpenCode 控制台",
    "/console/changelog": "更新日志 | OpenCode 控制台"
  };
  var TITLE_ROUTE_RE = /\/(?:activity(?:\/(?:overview|usage|leaderboard|logs|audit))?|go|models|providers(?:\/connect)?|controls|policies\/new|reservations\/new|settings(?:\/(?:members|service-accounts|billing|security|privacy))?)$|^\/console\/(?:account|changelog)$/;

  // 少数入口是 button/menuitem，没有 href，但点击后会进入固定路由。
  var TITLE_BY_ACTION = {
    "连接提供商": "/providers/connect",
    "添加策略": "/policies/new",
    "添加预留": "/reservations/new",
    "账户设置": "/console/account",
    "工作区设置": "/settings",
    "更新日志": "/console/changelog"
  };

  // 页面脚本写 document.title 时不会经过沙箱。用 <script> 在主世界安装
  // 一个同步钩子：英文标题先通过 DOM 事件交给本脚本翻译，再调用原生
  // setter。这样浏览器第一次收到的标题就已经是中文，标签页不会闪英文。
  // 事件名和属性名都带 oc-zh-web 前缀，避免和其他脚本冲突。
  var titleBridgeInstalled = false;
  var titleBridgeWaiting = false;
  var TITLE_BRIDGE_EVENT = "oc-zh-web-title-request";
  var TITLE_ATTR_ON = "data-oc-zh-web-title-enabled";
  var TITLE_ATTR_REQ = "data-oc-zh-web-title-req";
  var TITLE_ATTR_RES = "data-oc-zh-web-title-res";

  function writeTitle(title) {
    document.title = title;
  }

  function decideTitle(cur) {
    cur = String(cur);
    // 作用域页面（/console/changelog）正文是英文长文，标签页保持站点原始标题。
    if (SCOPE_SEL) return cur;
    if (titleZh !== null && cur === titleZh) return cur;

    // 预写目标标题后，Console 可能先写父标题、再写目标标题。父标题不提交
    // 到 DOM，目标标题也只提交中文。
    if (titleLockValue !== null) {
      var locked = trCore(cur);
      if (locked === titleLockValue) {
        titleEn = cur;
        titleZh = titleLockValue;
        titleLockValue = null;
        titleLockFrom = null;
        return titleZh;
      }
      if (cur === titleLockFrom || locked === titleLockFrom) {
        titleZh = titleLockValue;
        return titleZh;
      }
      titleLockValue = null;
      titleLockFrom = null;
    }

    if (titleEn !== null && cur === titleEn && titleZh !== null) return titleZh;
    if (!/[A-Za-z]/.test(cur)) {
      titleZh = cur;
      return cur;
    }

    var t = trCore(cur);
    if (t !== null && t !== cur) {
      titleEn = cur;
      titleZh = t;
      return t;
    }
    titleEn = cur;
    titleZh = null;
    return cur;
  }

  function onTitleRequest() {
    if (!enabled) return;
    var root = document.documentElement;
    if (!root) return;
    var en = root.getAttribute(TITLE_ATTR_REQ);
    if (en === null) return;
    var zh;
    try {
      zh = decideTitle(en);
    } catch (e) {
      zh = en;
    }
    root.setAttribute(TITLE_ATTR_RES, zh);
  }

  function setTitleBridgeEnabled(on) {
    var root = document.documentElement;
    if (!root) return;
    if (on) root.setAttribute(TITLE_ATTR_ON, "1");
    else root.removeAttribute(TITLE_ATTR_ON);
  }

  function installTitleBridge() {
    if (titleBridgeInstalled) return;
    var root = document.documentElement;
    if (!root) return;
    if (!document.head) {
      if (!titleBridgeWaiting) {
        titleBridgeWaiting = true;
        var headObserver = new MutationObserver(function () {
          if (!document.head) return;
          headObserver.disconnect();
          titleBridgeWaiting = false;
          installTitleBridge();
        });
        headObserver.observe(document, { childList: true, subtree: true });
      }
      return;
    }
    root.addEventListener(TITLE_BRIDGE_EVENT, onTitleRequest);
    // 这个函数会被序列化后注入页面主世界；只能使用页面全局对象。
    function pageTitleHook() {
      if (window.__ocZhTitleHook) return;
      window.__ocZhTitleHook = true;
      document.documentElement.setAttribute("data-oc-zh-web-title-hook", "1");
      var proto = Document.prototype;
      var desc = Object.getOwnPropertyDescriptor(proto, "title");
      if (!desc || typeof desc.get !== "function" || typeof desc.set !== "function") return;
      var nativeSet = desc.set;
      Object.defineProperty(proto, "title", {
        configurable: true,
        enumerable: desc.enumerable,
        get: function () {
          return desc.get.call(this);
        },
        set: function (value) {
          var raw = String(value);
          var root = document.documentElement;
          if (!root || root.getAttribute("data-oc-zh-web-title-enabled") !== "1" || !/[A-Za-z]/.test(raw)) {
            nativeSet.call(this, raw);
            return;
          }
          root.removeAttribute("data-oc-zh-web-title-res");
          root.setAttribute("data-oc-zh-web-title-req", raw);
          try {
            root.dispatchEvent(new Event("oc-zh-web-title-request"));
          } catch (e) {
            // ignore
          }
          var out = root.getAttribute("data-oc-zh-web-title-res");
          root.removeAttribute("data-oc-zh-web-title-req");
          root.removeAttribute("data-oc-zh-web-title-res");
          nativeSet.call(this, out === null ? raw : out);
        }
      });
    }
    try {
      var script = document.createElement("script");
      script.textContent = "(" + pageTitleHook.toString() + ")();";
      (document.head || root).appendChild(script);
      script.remove();
      if (root.getAttribute("data-oc-zh-web-title-hook") === "1") {
        titleBridgeInstalled = true;
      } else {
        root.removeEventListener(TITLE_BRIDGE_EVENT, onTitleRequest);
      }
    } catch (e) {
      root.removeEventListener(TITLE_BRIDGE_EVENT, onTitleRequest);
    }
  }

  // document-start 时页面还没有加载完。先只盯住 <title>，让初始 HTML 的
  // 英文标题在第一次绘制前就变成中文；正文翻译仍然等 DOMContentLoaded。
  var earlyTitleObserver = null;

  function onEarlyTitleMutations(muts) {
    if (!enabled) return;
    for (var i = 0; i < muts.length; i++) {
      var m = muts[i];
      if (m.type === "characterData") {
        if (m.target.parentNode && m.target.parentNode.nodeName === "TITLE") {
          updateTitle();
          return;
        }
      } else if (m.type === "childList") {
        for (var j = 0; j < m.addedNodes.length; j++) {
          var n = m.addedNodes[j];
          if (n.nodeName === "TITLE" || (n.querySelector && n.querySelector("title"))) {
            updateTitle();
            return;
          }
        }
      }
    }
  }

  function startEarlyTitle() {
    if (earlyTitleObserver || !enabled || !document.documentElement) return;
    installTitleBridge();
    setTitleBridgeEnabled(true);
    // HTML 的 <title> 可能在 document-start 之后才解析出来。先写一个中文
    // 占位标题，避免标签页先显示 “OpenCode Console” 再变成中文。
    if (!document.title && !SCOPE_SEL) {
      // 还没有解析到 <title>：先显示品牌中文名；关闭汉化时可还原英文品牌。
      // 作用域页面（/console/changelog）标题按设计保持英文，不写占位。
      titleEn = "OpenCode Console";
      writeTitle("OpenCode 控制台");
    }
    updateTitle();
    earlyTitleObserver = new MutationObserver(onEarlyTitleMutations);
    earlyTitleObserver.observe(document.head || document.documentElement, {
      childList: true,
      subtree: true,
      characterData: true
    });
  }

  function stopEarlyTitle() {
    if (!earlyTitleObserver) return;
    earlyTitleObserver.disconnect();
    earlyTitleObserver = null;
  }

  function whenDocumentElement(fn) {
    if (document.documentElement) {
      fn();
      return;
    }
    var mo = new MutationObserver(function () {
      if (!document.documentElement) return;
      mo.disconnect();
      fn();
    });
    mo.observe(document, { childList: true, subtree: true });
  }

  function setPreemptedTitle(title) {
    titleLockFrom = document.title;
    titleLockValue = title;
    titleZh = title;
    writeTitle(title);
  }

  function preemptAction(el) {
    if (!enabled || !el) return;
    var text = (el.innerText || "").replace(/\s+/g, " ").trim();
    var path = TITLE_BY_ACTION[text];
    var title = path ? TITLE_BY_PATH[path] : null;
    if (title) setPreemptedTitle(title);
  }

  function preemptTitle(a) {
    if (!enabled || !a || !a.getAttribute) return;
    var href = a.getAttribute("href");
    if (!href || href.charAt(0) === "#") return;
    var url;
    try {
      url = new URL(href, location.href);
    } catch (e) {
      return;
    }
    if (url.origin !== location.origin || !TITLE_ROUTE_RE.test(url.pathname)) return;
    var m = TITLE_ROUTE_RE.exec(url.pathname);
    var title = m ? TITLE_BY_PATH[m[0]] : null;
    if (title) setPreemptedTitle(title);
  }

  function updateTitle() {
    if (!enabled) return;
    var cur = document.title;
    var out = decideTitle(cur);
    if (out !== cur) writeTitle(out);
  }

  /* ==================== 开关与持久化 ==================== */

  // ── 开关与存储：LS_KEY 控制是否汉化，LS_BTN 控制悬浮按钮是否隐藏。
  // 同时装了 Tampermonkey 与扩展时，gmSet 会同时写 GM 存储与 localStorage。
  var LS_KEY = "oc-zh-web-enabled";
  var LS_BTN = "oc-zh-web-btn-hidden";

  function gmGet(key, def) {
    // 以页面 localStorage 为准，GM 存储只做兜底：0.2.19 及之前优先读 GM_getValue，
    // 两边一旦不同步（历史上只写了 GM 或只写了 localStorage），就会出现
    // 「localStorage 是 true、界面却是英文」的长期错位，用户只能靠点一次开关救回来。
    var ls = null;
    try {
      ls = localStorage.getItem(key);
    } catch (e) {
      ls = null;
    }
    if (ls !== null) {
      try {
        if (typeof GM_getValue === "function" && GM_getValue(key, null) !== ls) GM_setValue(key, ls);
      } catch (e2) {
        // ignore
      }
      return ls;
    }
    try {
      if (typeof GM_getValue === "function") return GM_getValue(key, def);
    } catch (e3) {
      // ignore
    }
    return def;
  }

  function gmSet(key, val) {
    // 两个存储都写：Tampermonkey 用 GM_*，扩展侧用 localStorage。
    // 若只写其中一个，同时装着 TM 与扩展时两边状态会不一致
    // （页面已切英文，localStorage 仍是 true）。
    var wrote = false;
    try {
      if (typeof GM_setValue === "function") {
        GM_setValue(key, val);
        wrote = true;
      }
    } catch (e) {
      // ignore
    }
    try {
      localStorage.setItem(key, val);
      wrote = true;
    } catch (e2) {
      // ignore
    }
    return wrote;
  }

  function readBool(key, def) {
    var v = gmGet(key, def);
    if (v === true || v === "true") return true;
    if (v === false || v === "false") return false;
    return def;
  }

  var enabled = readBool(LS_KEY, true);
  var btnHidden = readBool(LS_BTN, false);
  var originalLang = document.documentElement ? document.documentElement.getAttribute("lang") : null;

  function setLanguageTag(on) {
    if (!document.documentElement) return;
    if (on) {
      document.documentElement.setAttribute("lang", "zh-CN");
    } else if (originalLang === null) {
      document.documentElement.removeAttribute("lang");
    } else {
      document.documentElement.setAttribute("lang", originalLang);
    }
  }

  function fullPass() {
    if (!enabled) return;
    var t0 = PERF ? PERF_NOW() : 0;
    var walk0 = PERF ? PERF_DATA.counters.walk : 0;
    var el0 = PERF ? PERF_DATA.counters.translateElement : 0;
    refreshScope();
    if (SCOPE_SEL) {
      walkScope(null);
    } else {
      walk(document.documentElement);
      updateTitle();
    }
    // 作用域页面整体仍是英文，不改 <html lang>，免得读屏软件按中文读音念英文正文。
    setLanguageTag(!SCOPE_SEL);
    ensureTabStyle();
    syncTabIndicators();
    syncNavIndicators();
    if (PERF) {
      perfSpan(PERF_DATA.fullPass, t0, {
        walked: PERF_DATA.counters.walk - walk0,
        elements: PERF_DATA.counters.translateElement - el0
      });
    }
  }

  /* ==================== 标签页指示条 ==================== */

  // Console 的 .tabs 组件按英文标签宽度生成白色指示条。翻译后中文标签变窄，
  // 但按钮宽度和指示条仍沿用英文尺寸，指示条会偏到文字右侧。
  // 这里把已翻译的标签组切到内容宽度，并按当前激活标签的 span 重新放置指示条。
  var TAB_FIT_CLASS = "oc-zh-tabs-fit";

  function ensureTabStyle() {
    if (!document.documentElement || document.getElementById("oc-zh-web-tab-style")) return;
    var style = document.createElement("style");
    style.id = "oc-zh-web-tab-style";
    style.textContent = ".tabs." + TAB_FIT_CLASS + ">button.tab{width:auto !important;}";
    (document.head || document.documentElement).appendChild(style);
  }

  function hasTranslatedText(el) {
    if (!el) return false;
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
    var node;
    while ((node = walker.nextNode())) {
      if (node.__ocZh !== undefined && node.__ocZh === node.nodeValue && node.__ocEn !== undefined) {
        return true;
      }
    }
    return false;
  }

  function syncTabIndicator(tabs) {
    var ind = tabs.querySelector(".tab-indicator");
    if (!ind) return;
    var active = tabs.querySelector('button.tab[aria-selected="true"]') ||
      tabs.querySelector("button.tab[data-selected]");
    if (!active) return;
    var target = active;
    if (tabs.classList.contains(TAB_FIT_CLASS)) {
      var span = active.querySelector("span");
      if (span) target = span;
    }
    var tr = tabs.getBoundingClientRect();
    var ar = target.getBoundingClientRect();
    var left = ar.left - tr.left + (tabs.scrollLeft || 0);
    var width = ar.width;
    if (!(width > 0)) return;
    var prevTransition = ind.style.transition;
    ind.style.transition = "none";
    ind.style.transform = "translateX(" + (Math.round(left * 1000) / 1000) + "px)";
    ind.style.width = (Math.round(width * 1000) / 1000) + "px";
    // 强制结算一次布局，避免恢复 transition 后把这次校正播放成动画。
    if (ind.getBoundingClientRect) ind.getBoundingClientRect();
    ind.style.transition = prevTransition || "";
  }

  function syncTabIndicators() {
    if (!enabled) return;
    var groups = document.querySelectorAll(".tabs");
    for (var i = 0; i < groups.length; i++) {
      var tabs = groups[i];
      var buttons = tabs.querySelectorAll("button.tab");
      if (!buttons.length) continue;
      var translated = false;
      for (var j = 0; j < buttons.length; j++) {
        var b = buttons[j];
        if (b.children.length === 1 && b.firstElementChild &&
          b.firstElementChild.tagName === "SPAN" && hasTranslatedText(b)) {
          translated = true;
          break;
        }
      }
      var hadFit = tabs.classList.contains(TAB_FIT_CLASS);
      if (translated) tabs.classList.add(TAB_FIT_CLASS);
      else if (hadFit) tabs.classList.remove(TAB_FIT_CLASS);
      if (translated || hadFit) syncTabIndicator(tabs);
    }
  }

  // ── Console App 顶部标签（[data-tab-nav-scroll]）是另一套组件：首个
  // span[aria-hidden] 就是指示条，位置由内联 transform:translateX(Npx) scaleX(M)
  // 决定，站点只按英文标签量一次；译文变窄或 SPA 换页后它就停在旧位置。
  // 这里用和站点相同的公式重算：x = 标签 offsetLeft + 内层文字左偏移，宽 = 内层文字宽。
  var NAV_TF_ATTR = "data-oc-zh-nav-tf";

  // 站点的激活标记：aria-current="page" / class="active" 最可靠；只有两者都不存在时
  // 才退回「没有 inactive 类」的旧判定。旧判定在 SPA 切换那一两帧里会同时命中多个标签，
  // 于是直接放弃重算，指示条就停在 SSR 时期的英文宽度上（用户截图里的错位）。
  function navActiveTab(scroll) {
    var tabs = [];
    var i;
    for (i = 0; i < scroll.children.length; i++) {
      if (scroll.children[i].tagName === "A") tabs.push(scroll.children[i]);
    }
    var hits = [];
    for (i = 0; i < tabs.length; i++) {
      if (tabs[i].getAttribute("aria-current") || tabs[i].classList.contains("active")) hits.push(tabs[i]);
    }
    if (hits.length === 1) return hits[0];
    if (hits.length > 1) return null;
    for (i = 0; i < tabs.length; i++) {
      if (!tabs[i].classList.contains("inactive")) hits.push(tabs[i]);
    }
    return hits.length === 1 ? hits[0] : null;
  }

  function parseNavTransform(el) {
    var tf = el.style.transform || "";
    var m = /translateX\(([-\d.]+)px\)\s*scaleX\(([-\d.]+)\)/.exec(tf);
    if (!m) return null;
    return { x: parseFloat(m[1]), w: parseFloat(m[2]) };
  }

  function syncNavIndicator(scroll) {
    var ind = null;
    for (var i = 0; i < scroll.children.length; i++) {
      var c = scroll.children[i];
      if (c.tagName === "SPAN" && c.getAttribute("aria-hidden") === "true") { ind = c; break; }
    }
    var active = navActiveTab(scroll);
    if (!ind || !active) return;
    var aRect = active.getBoundingClientRect();
    if (!(aRect.width > 0)) return;
    // 指示条要贴合“文字”宽度，而不是标签盒宽度（盒子含左右内边距，约多 20px，
    // 某些 DOM 结构里没有内层 span、或内层 span 是块级铺满，直接量盒子就会画成
    // 横跨整个标签的横线——用户截图里的错位）。这里用 Range 量文本内容盒。
    var label = active.querySelector("span");
    var rng = document.createRange();
    rng.selectNodeContents(label || active);
    var lRect = rng.getBoundingClientRect();
    if (!(lRect.width > 0)) return;
    var sRect = scroll.getBoundingClientRect();
    var x = Math.round(((lRect.left - sRect.left) + (scroll.scrollLeft || 0)) * 1000) / 1000;
    var w = Math.round(lRect.width * 1000) / 1000;
    // 站点自己会在我们之后重算一次，数值是小数（157.375 vs 157）。差在 1px 内就认为对，
    // 否则会不停改写、来回抖动。
    var cur = parseNavTransform(ind);
    if (cur && Math.abs(cur.x - x) < 1 && Math.abs(cur.w - w) < 1) return;
    if (!ind.hasAttribute(NAV_TF_ATTR)) ind.setAttribute(NAV_TF_ATTR, ind.style.transform || "");
    ind.style.transform = "translateX(" + x + "px) scaleX(" + w + ")";
  }

  // 站点在 hydration / 路由切换时会在我们之后（rAF 里）再写一次 transform，
  // 若它算的是翻译前的英文宽度，最后一次写入就会盖掉我们的修正。这里在我们的
  // 写入之后补两次 rAF 复核，并在指示条过渡结束时再核一次。
  var navVerifyRaf = 0;

  function scheduleNavVerify() {
    if (navVerifyRaf || typeof requestAnimationFrame !== "function" || !enabled) return;
    navVerifyRaf = requestAnimationFrame(function () {
      navVerifyRaf = requestAnimationFrame(function () {
        navVerifyRaf = 0;
        syncNavIndicators();
      });
    });
  }

  function syncNavIndicators() {
    if (!enabled) return;
    var scrollers = document.querySelectorAll("[data-tab-nav-scroll]");
    for (var i = 0; i < scrollers.length; i++) syncNavIndicator(scrollers[i]);
    scheduleNavVerify();
  }

  function resetNavIndicators() {
    var els = document.querySelectorAll("[" + NAV_TF_ATTR + "]");
    for (var i = 0; i < els.length; i++) {
      els[i].style.transform = els[i].getAttribute(NAV_TF_ATTR) || "";
      els[i].removeAttribute(NAV_TF_ATTR);
    }
  }

  function resetTabIndicators() {
    var groups = document.querySelectorAll(".tabs." + TAB_FIT_CLASS);
    for (var i = 0; i < groups.length; i++) {
      groups[i].classList.remove(TAB_FIT_CLASS);
      syncTabIndicator(groups[i]);
    }
  }

  function restoreAll() {
    var walker = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT, null);
    var node;
    while ((node = walker.nextNode())) {
      if (node.__ocEn === undefined) continue;
      if (node.__ocZh !== undefined && node.__ocZh === node.nodeValue) {
        node.nodeValue = node.__ocEn;
      }
      node.__ocEn = undefined;
      node.__ocZh = undefined;
    }

    var els = document.documentElement.querySelectorAll("[title],[placeholder],[aria-label],[alt],[aria-description],[label]");
    for (var i = 0; i < els.length; i++) {
      var store = attrStore.get(els[i]);
      if (!store) continue;
      for (var name in store.zh) {
        if (!own(store.zh, name)) continue;
        if (els[i].getAttribute(name) === store.zh[name] && store.en[name] !== undefined) {
          els[i].setAttribute(name, store.en[name]);
        }
        delete store.zh[name];
        delete store.en[name];
      }
    }

    // 先关闭桥接，恢复英文时不再被主世界钩子翻译。
    setTitleBridgeEnabled(false);
    if (titleEn !== null && document.title === titleZh) writeTitle(titleEn);
    titleEn = null;
    titleZh = null;
    titleLockValue = null;
    titleLockFrom = null;
    setLanguageTag(false);
    resetTabIndicators();
    resetNavIndicators();
  }

  /* ==================== MutationObserver ==================== */

  // ── 变更观察：DOM 变动先收集到 pending，用 queueMicrotask 合并成一次 flush，
  // 避免 30 秒重建这类批量变更触发成百上千次单独遍历。
  var pending = new Set();
  var scheduled = false;
  var timerId = null;
  var observer = null;

  function rootForTarget(el) {
    while (el && isInlineTag(el) && el.parentElement) el = el.parentElement;
    return el;
  }

  function scheduleEl(el) {
    if (!enabled || !el) return;
    if (el.nodeType === 3) el = el.parentElement;
    if (!el || el.nodeType !== 1) return;
    if (el.closest && el.closest("[data-oc-zh-web-skip]")) return;
    el = rootForTarget(el);
    if (!el) return;

    pending.add(el);
    if (scheduled) return;
    scheduled = true;
    // 40ms 防抖会让路由切换出现可感知的英文残留；改为微任务，
    // 在同一渲染帧绘制前完成翻译，同时仍合并同一批 DOM 变更。
    if (typeof queueMicrotask === "function") {
      queueMicrotask(flush);
    } else {
      Promise.resolve().then(flush);
    }
  }

  function isAncestorInSet(el, set) {
    var p = el.parentElement;
    while (p) {
      if (set.has(p)) return true;
      p = p.parentElement;
    }
    return false;
  }

  function flush() {
    scheduled = false;
    if (timerId !== null) {
      clearTimeout(timerId);
      timerId = null;
    }
    var t0 = PERF ? PERF_NOW() : 0;
    var walk0 = PERF ? PERF_DATA.counters.walk : 0;
    var list = Array.from(pending);
    pending.clear();
    if (!enabled) return;
    var batchSet = new Set(list);
    var tabsTouched = false;

    for (var i = 0; i < list.length; i++) {
      var el = list[i];
      if (!el.isConnected) continue;
      if (isAncestorInSet(el, batchSet)) continue;
      if (SCOPE_SEL && !inScope(el)) {
        if (el.querySelectorAll) {
          var innerRoots = el.querySelectorAll(SCOPE_SEL);
          for (var k = 0; k < innerRoots.length; k++) walkScopeRoot(innerRoots[k]);
        }
        continue;
      }
      walk(el);
      if (!tabsTouched && el.closest && (el.closest(".tabs") || el.querySelector(".tabs"))) {
        tabsTouched = true;
      }
    }
    if (tabsTouched) syncTabIndicators();
    syncNavIndicators();
    updateTitle();
    if (PERF) {
      perfSpan(PERF_DATA.flush, t0, {
        queued: list.length,
        walked: PERF_DATA.counters.walk - walk0
      });
    }
  }

  function onMutations(muts) {
    if (!enabled) return;
    if (PERF) {
      PERF_DATA.mutationBatches.push({ at: PERF_NOW(), count: muts.length });
      if (PERF_DATA.mutationBatches.length > 200) PERF_DATA.mutationBatches.shift();
    }
    for (var i = 0; i < muts.length; i++) {
      var m = muts[i];
      if (m.type === "characterData") {
        var n = m.target;
        if (n.__ocZh !== undefined && n.__ocZh === n.nodeValue) continue;
        scheduleEl(n);
      } else if (m.type === "attributes") {
        var t = m.target;
        var store = attrStore.get(t);
        var name = m.attributeName;
        if (store && store.zh[name] !== undefined && t.getAttribute(name) === store.zh[name]) continue;
        scheduleEl(t);
      } else if (m.type === "childList") {
        for (var j = 0; j < m.addedNodes.length; j++) {
          var an = m.addedNodes[j];
          if (an.nodeType === 3) scheduleEl(an.parentElement);
          else if (an.nodeType === 1) scheduleEl(an);
        }
      }
    }
  }

  function startObserver() {
    if (observer || !document.documentElement) return;
    observer = new MutationObserver(onMutations);
    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ATTRS
    });
  }

  function stopObserver() {
    if (!observer) return;
    observer.disconnect();
    observer = null;
  }

  /* ==================== 悬浮按钮与菜单 ==================== */

  // ── 悬浮按钮：右下角开关，Alt+Shift+Z 切换汉化，Alt+Shift+H 显示/隐藏。
  var btn = null;
  var clickTimer = null;
  var menuToggleId = null;
  var menuBtnId = null;

  function targetLangLabel() {
    return enabled ? "英文" : "中文";
  }

  function registerMenu() {
    if (typeof GM_registerMenuCommand !== "function") return;

    try {
      if (menuToggleId !== null && typeof GM_unregisterMenuCommand === "function") {
        GM_unregisterMenuCommand(menuToggleId);
      }
    } catch (e) {
      // ignore
    }
    try {
      if (menuBtnId !== null && typeof GM_unregisterMenuCommand === "function") {
        GM_unregisterMenuCommand(menuBtnId);
      }
    } catch (e2) {
      // ignore
    }

    menuToggleId = GM_registerMenuCommand("切换为" + targetLangLabel(), function () {
      setEnabled(!enabled);
    });
    menuBtnId = GM_registerMenuCommand(btnHidden ? "显示悬浮按钮" : "隐藏悬浮按钮", function () {
      setBtnHidden(!btnHidden);
    });
  }

  function ensureBtn() {
    if (btn && document.body && document.body.contains(btn)) return btn;
    btn = document.createElement("div");
    btn.id = "oc-zh-web-toggle";
    btn.setAttribute("data-oc-zh-web-skip", "");
    btn.textContent = enabled ? "中" : "EN";
    btn.title = "OpenCode 中文界面：点击切换为" + targetLangLabel() + "（Alt+Shift+Z 切换，Alt+Shift+H 显示/隐藏按钮，双击隐藏）";
    btn.style.cssText = [
      "position:fixed", "right:12px", "bottom:12px", "z-index:2147483647",
      "min-width:34px", "height:34px", "padding:0 8px",
      "display:flex", "align-items:center", "justify-content:center",
      "font:600 13px/1 system-ui,-apple-system,sans-serif",
      "color:#fafafa", "background:rgba(20,20,20,.82)", "border:1px solid rgba(255,255,255,.18)",
      "border-radius:8px", "cursor:pointer", "user-select:none",
      "box-shadow:0 2px 10px rgba(0,0,0,.25)", "backdrop-filter:blur(4px)", "opacity:.85"
    ].join(";");

    btn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      if (clickTimer !== null) return;
      clickTimer = setTimeout(function () {
        clickTimer = null;
        setEnabled(!enabled);
      }, 220);
    });

    btn.addEventListener("dblclick", function (e) {
      e.preventDefault();
      e.stopPropagation();
      if (clickTimer !== null) {
        clearTimeout(clickTimer);
        clickTimer = null;
      }
      setBtnHidden(true);
    });

    return btn;
  }

  function updateBtnLabel() {
    if (!btn) return;
    btn.textContent = enabled ? "中" : "EN";
    btn.title = "OpenCode 中文界面：点击切换为" + targetLangLabel() + "（Alt+Shift+Z 切换，Alt+Shift+H 显示/隐藏按钮，双击隐藏）";
  }

  function showBtn() {
    if (btnHidden) return;
    var b = ensureBtn();
    updateBtnLabel();
    b.style.display = "flex";
    if (document.body && !document.body.contains(b)) document.body.appendChild(b);
  }

  function setBtnHidden(hidden) {
    btnHidden = !!hidden;
    gmSet(LS_BTN, btnHidden);
    if (btnHidden) {
      if (btn) btn.style.display = "none";
    } else {
      showBtn();
    }
    registerMenu();
  }

  /* ==================== 状态切换 ==================== */

  function setEnabled(on) {
    enabled = !!on;
    gmSet(LS_KEY, enabled);
    // 官方中文站与英文站是两个页面：切语言时整页换过去（状态已落盘，不会来回跳）。
    if (routeSiteLanguage(enabled, true)) return;
    if (enabled && !nativeZhPage(location.pathname)) {
      installTitleBridge();
      setTitleBridgeEnabled(true);
      startObserver();
      ensureTabStyle();
      fullPass();
    } else {
      stopEarlyTitle();
      restoreAll();
      stopObserver();
      pending.clear();
      scheduled = false;
      if (timerId !== null) {
        clearTimeout(timerId);
        timerId = null;
      }
    }
    updateBtnLabel();
    showBtn();
    registerMenu();
  }

  /* ==================== 站点语言路由（官方中文站） ==================== */

  // opencode.ai 的营销页有官方简体中文版（`/zh`、`/zh/product/*`、`/zh/data/*` …）。
  // 与其把英文页再翻一遍，不如在中/英两种模式之间把 URL 换成对应语言的官方页面：
  // 中文模式 → `/zh` 版；英文模式 → 去掉 `/zh`。query 与 hash 原样保留，
  // 例：`/data/reflection/beam-1-0-501b-a23b#x` ↔ `/zh/data/reflection/beam-1-0-501b-a23b#x`。
  //
  // 对照表来自 pages.json 的 `pages.site.zhRoutes`（build-all 注入 OPENCODE_ZH_ROUTES）：
  // 只列官方确实有中文的路径，所以命中这些路径时**不翻译**——官方页面本身就是中文。
  // 表里没有的路径（`/changelog`、`/font` 等）保持原样，不跳转。
  /*@@ROUTES_BEGIN@@*/

  var ZH_ROUTES = (ROOT && ROOT.OPENCODE_ZH_ROUTES) || [];

  // 路径是否落在某条路由的英文侧（`prefix` 为真时含子路径）。
  function routeHits(path, route) {
    if (!path || !route || !route.en) return false;
    if (path === route.en) return true;
    return !!route.prefix && path.indexOf(route.en + "/") === 0;
  }

  // 路径是否已经是官方中文侧。
  function isZhPath(path) {
    return path === "/zh" || path.indexOf("/zh/") === 0;
  }

  // 官方中文页：要么路径本身在 /zh 下，要么是官方已提供中文的英文路径。
  // 这两种页面都不翻译（官方已经是中文），只保留开关与语言路由。
  function nativeZhPage(path) {
    return isZhPath(path) || hasNativeZh(path);
  }

  // 有官方中文的英文路径（这些页面不翻译，交给语言路由）。
  function hasNativeZh(path) {
    for (var i = 0; i < ZH_ROUTES.length; i++) {
      if (routeHits(path, ZH_ROUTES[i])) return true;
    }
    return false;
  }

  // 当前路径在目标语言下应去的官方页面；不需要跳转时返回 null。
  function siteLangTarget(path, on) {
    if (!path) return null;
    if (isZhPath(path)) {
      if (on) return null; // 已经在官方中文版，且目标是中文：原地不动
      var rest = path.slice(3); // "/zh" → ""；"/zh/data/x" → "/data/x"
      if (!rest) return "/";
      for (var j = 0; j < ZH_ROUTES.length; j++) {
        var r = ZH_ROUTES[j];
        if (r.zh === path || (r.prefix && path.indexOf(r.zh + "/") === 0)) return r.en + path.slice(r.zh.length);
      }
      return rest; // 表外的官方中文路径（如 /zh/docs）：直接去掉 /zh
    }
    if (!on) return null; // 目标是英文，当前就是英文：原地不动
    for (var i = 0; i < ZH_ROUTES.length; i++) {
      var item = ZH_ROUTES[i];
      if (routeHits(path, item)) return item.zh + path.slice(item.en.length);
    }
    return null;
  }

  /*@@ROUTES_END@@*/

  // 需要换语言页时跳转并返回 true。解析期调用，避免先渲染英文版再跳走。
  function routeSiteLanguage(on, explicit) {
    try {
      if (typeof location === "undefined" || !location.replace) return false;
      var host = location.hostname || "";
      if (host !== "opencode.ai" && host !== "www.opencode.ai") return false;
      // 只在「用户明确切换语言」时把官方中文页换回英文：站点自带的语言选择器
      // 也会跳到 /zh，那种情况下用户就是想看中文，不该被我们弹回英文页。
      if (!explicit && isZhPath(location.pathname)) return false;
      var target = siteLangTarget(location.pathname, typeof on === "boolean" ? on : enabled);
      if (!target || target === location.pathname) return false;
      location.replace(target + (location.search || "") + (location.hash || ""));
      return true;
    } catch (e) {
      // 跳转失败（被拦截等）时保持原页面，不影响翻译流程。
      return false;
    }
  }

  /* ==================== 启动 ==================== */

  // ── 单实例租约：占位成功返回 true；已在心跳期内返回 false，调用方应直接退出。
  function claimInstance() {
    var el = document.documentElement;
    if (!el) return true;
    try {
      if (isOwnerAlive(el.getAttribute(OWNER_BEAT_ATTR), Date.now())) return false;
      el.setAttribute(OWNER_BEAT_ATTR, String(Date.now()));
    } catch (e) {
      return true;
    }
    try {
      setInterval(function () {
        var d = document.documentElement;
        if (d) d.setAttribute(OWNER_BEAT_ATTR, String(Date.now()));
      }, HEARTBEAT_MS);
    } catch (e2) {
      // 定时器不可用时不续租，失效后由新实例接管。
    }
    return true;
  }

  // ── 启动：document-start 先装标题钩子并写占位标题，DOMContentLoaded 做首次全量遍历，
  // 之后交给 MutationObserver；history.pushState/replaceState 被包装以支持页内路由。
  // ── 作用域页（如 /changelog）的落地页会被站点水合重写：解析期翻译的站壳
  // 文本可能与水合写入交错，产出「状态：Degraded performanceS / tatus」这类半句。
  // load 之后 DOM 已稳定，整体回滚再重译一次即可得到与首次扫描一致的干净结果；
  // 两步在同一个任务里完成，浏览器不会绘制中间态，因此不会出现英文闪烁。
  function scheduleScopeSettle() {
    if (!SCOPE_SEL || scopeSettleDone) return;
    var run = function () {
      if (!enabled || scopeSettleDone) return;
      setTimeout(function () {
        if (!enabled || scopeSettleDone) return;
        scopeSettleDone = true;
        restoreAll();
        setTitleBridgeEnabled(true);
        fullPass();
        syncNavIndicators();
        updateTitle();
      }, 800);
    };
    if (document.readyState === "complete") {
      run();
    } else {
      window.addEventListener("load", run, { once: true });
    }
  }

  var scopeSettleDone = false;

  function boot() {
    stopEarlyTitle();
    // 官方已原生支持简体中文：给使用脚本的用户一句明确的提示（只打印一次）。
    if (!boot.noticeShown) {
      boot.noticeShown = true;
      try {
        if (typeof console !== "undefined" && console.info) {
          console.info("[oc-zh-web] 提示：opencode.ai 官方现已原生支持简体中文（https://opencode.ai/zh），可在站点语言菜单切换；本脚本为历史保留，仅在官方中文未覆盖处作补充。");
        }
      } catch (e) {
        // ignore
      }
    }
    originalLang = document.documentElement.getAttribute("lang");
    // 官方中文页（/zh、/zh/data/* …）：不翻译、不接管标题、不挂观察器与路由钩子，
    // 只放一个开关用于切回英文。否则站点自己的 SPA pushState 会触发 fullPass，
    // 把官方中文再翻一遍并把 <html lang> 改成 zh-CN。
    if (nativeZhPage(location.pathname)) {
      showBtn();
      registerMenu();
      return;
    }
    // 官方中文页（/zh、/zh/data/* …）本身就是中文，不翻译，只保留开关与语言路由。
    if (enabled && !nativeZhPage(location.pathname)) {
      installTitleBridge();
      setTitleBridgeEnabled(true);
      startObserver();
      ensureTabStyle();
      fullPass();
      scheduleScopeSettle();
    }
    showBtn();
    registerMenu();

    document.addEventListener("keydown", function (e) {
      if (e.altKey && e.shiftKey && (e.key === "Z" || e.key === "z" || e.code === "KeyZ")) {
        e.preventDefault();
        setEnabled(!enabled);
        return;
      }
      if (e.altKey && e.shiftKey && (e.key === "H" || e.key === "h" || e.code === "KeyH")) {
        e.preventDefault();
        setBtnHidden(!btnHidden);
      }
    });

    // 捕获阶段先写入目标页标题，避免标签页在 Console 自身更新标题前
    // 继续显示旧标题。只处理左键、无修饰键、同源且已知的导航链接。
    document.addEventListener("click", function (e) {
      if (!enabled || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var t = e.target;
      if (!t || !t.closest) return;
      var a = t.closest("a[href]");
      if (a) {
        if (a.target === "_blank" || a.hasAttribute("download")) return;
        preemptTitle(a);
        return;
      }
      var action = t.closest("button,[role='menuitem']");
      if (action) preemptAction(action);
    }, true);

    var navTimer1 = null;
    var navTimer2 = null;
    var fire = function () {
      if (!enabled) return;
      if (navTimer1 !== null) clearTimeout(navTimer1);
      if (navTimer2 !== null) clearTimeout(navTimer2);
      navTimer1 = setTimeout(function () {
        navTimer1 = null;
        if (enabled) fullPass();
      }, 150);
      navTimer2 = setTimeout(function () {
        navTimer2 = null;
        if (enabled) fullPass();
      }, 700);
    };

    ["pushState", "replaceState"].forEach(function (name) {
      var orig = history[name];
      if (typeof orig !== "function") return;
      history[name] = function () {
        var r = orig.apply(this, arguments);
        fire();
        return r;
      };
    });
    window.addEventListener("popstate", fire);

    // 指示条过渡结束（站点重写或我们改写都会触发）时再核一次，确保最后一次写入是中文几何。
    document.addEventListener("transitionend", function (e) {
      var t = e.target;
      if (!enabled || !t || !t.hasAttribute || !t.hasAttribute(NAV_TF_ATTR)) return;
      syncNavIndicators();
    }, true);
  }

  // 解析期先做语言路由：官方有中文版就整页换过去，不再翻译这一份英文页面。
  if (!routeSiteLanguage(enabled)) {
  whenDocumentElement(function () {
    // 单实例守卫必须在任何副作用之前：第二个实例直接退出，页面维持第一个实例的状态。
    if (!claimInstance()) {
      try {
        if (typeof console !== "undefined" && console.info) {
          console.info("[oc-zh-web] 已有实例在运行，本实例跳过（同一页面只保留一个开关）。");
        }
      } catch (e) {
        // ignore
      }
      return;
    }
    refreshScope();
    if (!nativeZhPage(location.pathname)) startEarlyTitle();
    // 解析期就挂上观察器：落地页（/console/models 等）是 SSR 的英文 HTML，
    // 浏览器在 DCL 之前就会绘制首帧。只等 DCL 再翻译，首帧必然先显示英文，
    // 用户看到的就是「英文 → 中文」的闪现（App 页是 SPA 渲染，没这个问题）。
    if (enabled && !nativeZhPage(location.pathname) && document.readyState === "loading") startObserver();
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", boot, { once: true });
    } else {
      boot();
    }
  });
  }
})();
