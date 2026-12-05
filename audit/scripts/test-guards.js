/**
 * 值守卫 / 夹生守卫单元测试（无浏览器）。
 *
 * 从 src/main.user.js 的 /*@@GUARDS_BEGIN@@* / /*@@GUARDS_END@@* 之间抽出纯函数，
 * 在 vm 里跑断言；同时做静态接线检查，防止守卫被误删或挪到错误的位置。
 *
 * 背景：单词级词库 + 模板规则会把成句文案译成夹生结果
 * （"Low-cost models" → "Low-cost 模型"，"Display more" → "还有 Display 个"）。
 * 守卫的职责是：宁可整段保留英文，也不输出半成品。
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.resolve(__dirname, "..", "..");
const mainFile = path.join(root, "audit", "src", "main.user.js");
const source = fs.readFileSync(mainFile, "utf8");

const begin = source.indexOf("/*@@GUARDS_BEGIN@@*/");
const end = source.indexOf("/*@@GUARDS_END@@*/");
if (begin < 0 || end < begin) {
  console.error("[guards] FAIL: main.user.js 缺少 GUARDS 区间标记");
  process.exit(1);
}
const block = source.slice(begin, end);

const sandbox = {
  own: function (obj, key) {
    return Object.prototype.hasOwnProperty.call(obj, key);
  },
  // isPreservedIdentifier 需要查词库：只有 low/cost 这类普通词会命中，
  // 这样“Low-cost 模型”仍被拦，而 gemini-decision-1 这类型号名被放过。
  trDictOnly: function (word) {
    const stub = { low: "低", cost: "成本", models: "模型", enabled: "已启用" };
    const hit = stub[String(word).trim().toLowerCase()];
    return hit === undefined ? null : hit;
  },
};
vm.createContext(sandbox);
vm.runInContext(
  block +
    "\n;this.G = { englishWordList, hasUntranslatedEnglish, unsafeSlot, looksLikeValue, sentenceLength, isOwnerAlive, scopePathMatches, activeScope, OWNER_STALE_MS, HEARTBEAT_MS, KEEP_WORDS };",
  sandbox,
);
const G = sandbox.G;

// —— 站点语言路由：英文路径 ↔ 官方中文路径的纯函数 ——
const rBegin = source.indexOf("/*@@ROUTES_BEGIN@@*/");
const rEnd = source.indexOf("/*@@ROUTES_END@@*/");
if (rBegin < 0 || rEnd < rBegin) {
  console.error("[guards] FAIL: main.user.js 缺少 ROUTES 区间标记");
  process.exit(1);
}
const ROUTE_LIST = [
  { en: "/", zh: "/zh" },
  { en: "/brand", zh: "/zh/brand" },
  { en: "/legal", zh: "/zh/legal" },
  { en: "/product", zh: "/zh/product", prefix: true },
  { en: "/data", zh: "/zh/data", prefix: true },
];
const rSandbox = { ROOT: { OPENCODE_ZH_ROUTES: ROUTE_LIST }, Object: Object, String: String, Number: Number };
vm.createContext(rSandbox);
vm.runInContext(
  source.slice(rBegin, rEnd) + "\n;this.R = { routeHits, isZhPath, hasNativeZh, nativeZhPage, siteLangTarget };",
  rSandbox,
);
const R = rSandbox.R;

let cases = 0;
const failures = [];
function expect(name, actual, wanted) {
  cases += 1;
  const a = JSON.stringify(actual);
  const w = JSON.stringify(wanted);
  if (a !== w) failures.push(name + ": got " + a + " want " + w);
}

// —— hasUntranslatedEnglish：译文里是否还留着该译的英文 ——
expect("夹生 Low-cost", G.hasUntranslatedEnglish("Low-cost 模型"), true);
expect("夹生 Display", G.hasUntranslatedEnglish("还有 Display 个"), true);
expect("正常 Beam", G.hasUntranslatedEnglish("Beam 已启用"), true);
expect("保留词 Go", G.hasUntranslatedEnglish("Go 模型"), false);
expect("保留词 API", G.hasUntranslatedEnglish("控制台 API 的部分请求失败。"), false);
expect("纯中文", G.hasUntranslatedEnglish("所有系统运行正常"), false);
expect("句号尾巴", G.hasUntranslatedEnglish("©2026 Anomaly。保留所有权利"), false);
expect("未译长句", G.hasUntranslatedEnglish(". All rights reserved"), true);
// I-024 根因回归：译文里保留 HTTP 方法与 BYOK 属于正确译法，不能当成夹生。
expect("保留方法 GET", G.hasUntranslatedEnglish("发送 GET 请求查看所有模型"), false);
expect("保留方法 POST", G.hasUntranslatedEnglish("发送 POST 请求"), false);
expect("保留 BYOK", G.hasUntranslatedEnglish("Go 之外的推理支出（包括 BYOK）。"), false);
expect("仍拦小写散文", G.hasUntranslatedEnglish("发送 get 请求"), false);

// —— hasUntranslatedEnglish + source：原文里原样保留的型号/特性名不算夹生 ——
const SRC = "Models › gemini-decision-1 › Enabled, Models › big-pickle › Enabled, Models › gpt-6-luna-decision › Enabled and 8 more";
expect("型号名保留", G.hasUntranslatedEnglish("模型 › gemini-decision-1 › 已启用", SRC), false);
expect("特性名 big-pickle 保留", G.hasUntranslatedEnglish("模型 › big-pickle › 已启用", SRC), false);
expect("型号名带点 gpt-6-luna-decision", G.hasUntranslatedEnglish("模型 › gpt-6-luna-decision › 已启用", SRC), false);
expect("原文没有的英文仍算夹生", G.hasUntranslatedEnglish("模型 › gemini-decision-1 › Enabled", SRC), true);
expect("Low-cost 整段在词库仍拦", G.hasUntranslatedEnglish("Low-cost 模型", "Low-cost models"), true);
expect("不传 source 时行为不变", G.hasUntranslatedEnglish("模型 › gemini-decision-1 › 已启用"), true);
// 句中大写专有名词（Console）原样保留不算夹生；句首大写词不算专名。
expect("句中专名 Console 保留", G.hasUntranslatedEnglish("Console 中模型的优势", "Benefits of models in Console"), false);
expect("句首大写不算专名", G.hasUntranslatedEnglish("Connect 提供商", "Connect your own providers"), true);
expect("整句未译仍拦", G.hasUntranslatedEnglish("Benefits of models in Console", "Benefits of models in Console"), true);
expect("句中但译文属品牌保留", G.hasUntranslatedEnglish("在 OpenCode 中使用 Go 模型", "Use Go models in OpenCode"), false);

// —— unsafeSlot：模板槽位能否安全插回 ——
expect("槽位 Low-cost", G.unsafeSlot("Low-cost"), true);
expect("槽位 Included", G.unsafeSlot("Included"), true);
expect("槽位 特性名 Beam", G.unsafeSlot("Beam"), false);
expect("槽位 名称 Personal", G.unsafeSlot("Personal"), false);
expect("槽位 屈折 Included", G.unsafeSlot("Included"), true);
expect("槽位 屈折 Disabled", G.unsafeSlot("Disabled"), true);
expect("槽位 小写开头", G.unsafeSlot("lower case"), true);
expect("槽位 保留词 Go", G.unsafeSlot("Go"), false);
expect("槽位 API", G.unsafeSlot("API"), false);
expect("槽位 纯数字", G.unsafeSlot("1,234"), false);
expect("槽位 组织 ID", G.unsafeSlot("org_0123456789"), false);
expect("槽位 中文", G.unsafeSlot("工作区"), false);
expect("槽位 空", G.unsafeSlot("   "), false);
expect("槽位 两词模型名 Big Pickle", G.unsafeSlot("Big Pickle"), false);
expect("槽位 三词模型名 Claude Fable 5", G.unsafeSlot("Claude Fable 5"), false);
expect("槽位 大写散文 Elevated Error Rates", G.unsafeSlot("Elevated Error Rates"), true);
expect("槽位 大写散文 Included Models", G.unsafeSlot("Included Models"), true);
expect("槽位 名字+数字 V2 Turbo", G.unsafeSlot("V2 Turbo"), false);
expect("槽位 版本号模型 Claude Fable 5.1", G.unsafeSlot("Claude Fable 5.1"), false);
expect("槽位 版本号模型 Claude Haiku 4.5", G.unsafeSlot("Claude Haiku 4.5"), false);
expect("槽位 参数量模型 Flint 40B", G.unsafeSlot("Flint 40B"), false);
expect("槽位 参数量模型 Llama 70B", G.unsafeSlot("Llama 70B"), false);
expect("槽位 参数量单位 40B", G.unsafeSlot("40B"), false);

// —— looksLikeValue：动态值不该进规则 ——
expect("金额", G.looksLikeValue("$12.50"), true);
expect("百分比", G.looksLikeValue("12%"), true);
expect("速度", G.looksLikeValue("1.5 s"), true);
expect("邮箱", G.looksLikeValue("user@example.com"), true);
expect("URL", G.looksLikeValue("https://opencode.ai/status"), true);
expect("日期", G.looksLikeValue("2026-11-22"), true);
expect("时间", G.looksLikeValue("13:14"), true);
expect("普通句子", G.looksLikeValue("Saved changes"), false);
expect("单词", G.looksLikeValue("Requests"), false);

// —— sentenceLength：成句判定用的词数 ——
expect("词数 1", G.sentenceLength("Included"), 1);
expect("词数 5", G.sentenceLength("Connect your own providers now"), 5);

// —— isOwnerAlive：单实例租约的心跳判定 ——
const NOW = 1774000000000;
expect("租约 新鲜心跳", G.isOwnerAlive(String(NOW - 1000), NOW), true);
expect("租约 刚续租", G.isOwnerAlive(String(NOW), NOW), true);
expect("租约 过期", G.isOwnerAlive(String(NOW - G.OWNER_STALE_MS - 1), NOW), false);
expect("租约 边界", G.isOwnerAlive(String(NOW - G.OWNER_STALE_MS), NOW), false);
expect("租约 空属性", G.isOwnerAlive(null, NOW), false);
expect("租约 空串", G.isOwnerAlive("", NOW), false);
expect("租约 非数字", G.isOwnerAlive("abc", NOW), false);
expect("租约 心跳小于失效期", G.HEARTBEAT_MS < G.OWNER_STALE_MS, true);

// —— scopePathMatches / activeScope：作用域白名单的路径判定 ——
expect("作用域 精确命中", G.scopePathMatches("/console/changelog", "/console/changelog"), true);
expect("作用域 前缀命中子页", G.scopePathMatches("/console/changelog/send-identity", "/console/changelog/*"), true);
expect("作用域 通配命中根路径", G.scopePathMatches("/console/changelog", "/console/changelog/*"), true);
expect("作用域 不误伤 /console/changelogs", G.scopePathMatches("/console/changelogs", "/console/changelog/*"), false);
expect("作用域 不误伤 /console", G.scopePathMatches("/console", "/console/changelog/*"), false);
expect("作用域 精确模式不做前缀", G.scopePathMatches("/console/changelog/x", "/console/changelog"), false);
expect("作用域 空参数", G.scopePathMatches("", "/console/changelog"), false);

const SCOPE_LIST = [
  { label: "changelog", paths: ["/console/changelog", "/console/changelog/*"], scope: ["header.console-landing-nav"] },
];
expect("作用域 选中 changelog", (G.activeScope("/console/changelog/a", SCOPE_LIST) || {}).label, "changelog");
expect("作用域 其它页面返回 null", G.activeScope("/console/models", SCOPE_LIST), null);
expect("作用域 空列表返回 null", G.activeScope("/console/changelog", []), null);
expect("作用域 scope 为空不启用", G.activeScope("/console/changelog", [{ label: "x", paths: ["/console/changelog"], scope: [] }]), null);

// —— 站点语言路由：中文模式去官方中文页，英文模式去英文页 ——
expect("路由 根路径→/zh", R.siteLangTarget("/", true), "/zh");
expect("路由 根路径英文侧不动", R.siteLangTarget("/", false), null);
expect("路由 /data→/zh/data", R.siteLangTarget("/data", true), "/zh/data");
expect("路由 /data 子路径保留", R.siteLangTarget("/data/reflection/beam-1-0", true), "/zh/data/reflection/beam-1-0");
expect("路由 /product/browse 保留", R.siteLangTarget("/product/browse", true), "/zh/product/browse");
expect("路由 /brand 精确", R.siteLangTarget("/brand", true), "/zh/brand");
expect("路由 表外路径不动", R.siteLangTarget("/changelog", true), null);
expect("路由 /font 不动", R.siteLangTarget("/font", true), null);
expect("路由 中文页中文模式不动", R.siteLangTarget("/zh/data", true), null);
expect("路由 /zh→/ 英文模式", R.siteLangTarget("/zh", false), "/");
expect("路由 /zh/data→/data 英文模式", R.siteLangTarget("/zh/data/x", false), "/data/x");
expect("路由 /zht 不算 /zh", R.isZhPath("/zht"), false);
expect("路由 /zh 是中文页", R.isZhPath("/zh"), true);
expect("路由 /data 有官方中文", R.hasNativeZh("/data"), true);
expect("路由 /database 不误伤", R.hasNativeZh("/database"), false);
expect("路由 /legal/privacy 不在表内", R.hasNativeZh("/legal/privacy-policy"), false);
expect("路由 官方中文页判定 /zh/product", R.nativeZhPage("/zh/product"), true);
expect("路由 官方中文页判定 /product", R.nativeZhPage("/product"), true);
expect("路由 官方中文页判定 /console/models", R.nativeZhPage("/console/models"), false);
expect("路由 prefix 精确匹配", R.routeHits("/data", { en: "/data", prefix: true }), true);
expect("路由 prefix 不匹配拼接词", R.routeHits("/datax", { en: "/data", prefix: true }), false);

// —— 静态接线检查：守卫必须接在管线上，位置不能靠猜 ——
function wire(name, needle) {
  expect("接线 " + name, source.includes(needle), true);
}
wire("值守卫在规则之前", "if (looksLikeValue(text)) return null;\n\n    var candidates = rulesForText(text);");
wire("值守卫注释说明位置", "放在词库之后");
wire("模板槽位守卫", "hasResidualLowerEnglish(rr.text) || rr.slotProse");
wire("槽位标记回传", "slotProse: slotProse");
wire("长句夹生守卫", "sentenceLength(m[2]) >= 5 && hasUntranslatedEnglish(t, m[2])) return null;");
wire("预翻译层在词库之前", "PRE_LIST");
wire("存储双写", "localStorage.setItem(key, val);\n      wrote = true;");
wire("单实例租约在启动最前", "if (!claimInstance()) {");
wire("租约先于标题钩子", "if (!claimInstance()) {\n      try {");
wire("租约续租定时器", "}, HEARTBEAT_MS);");
wire("作用域只走白名单子树", "if (SCOPE_SEL) {\n      walkScope(null);");
wire("作用域页不改标题", "if (SCOPE_SEL) return cur;");
wire("作用域过滤变更队列", "if (SCOPE_SEL && !inScope(el)) {");
// 站点语言路由（0.2.19）：官方中文页不翻译，只在解析期做一次跳转。
wire("语言路由在解析期", "if (!routeSiteLanguage(enabled)) {");
wire("官方中文页只留开关", "if (nativeZhPage(location.pathname)) {\n      showBtn();");
wire("解析期观察器跳过官方中文页", "if (enabled && !nativeZhPage(location.pathname) && document.readyState === \"loading\") startObserver();");
wire("切语言先落盘再跳", "gmSet(LS_KEY, enabled);\n    // 官方中文站与英文站是两个页面");
wire("作用域启动前先取配置", "refreshScope();\n    if (!nativeZhPage(location.pathname)) startEarlyTitle();");

if (failures.length) {
  console.error("[guards] FAIL: " + failures.length + "/" + cases + " 失败");
  for (const item of failures) console.error("  - " + item);
  process.exit(1);
}
console.log("[guards] ok: cases=" + cases);
