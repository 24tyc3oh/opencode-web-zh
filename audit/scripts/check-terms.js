#!/usr/bin/env node
"use strict";

/**
 * 术语一致性检查（棘轮）。
 *
 * 数据源：
 * - data/terms.json           术语表：zh 首选、also 允许的语境变体、keep 保留原文、forbid 禁止译法
 * - data/terms-baseline.json  存量豁免：只记录“当前已知、暂不修”的漂移，只能随修正收缩
 * - src/local.js              最终词库（DICT）与规则（RULES）
 *
 * 判定：
 * - 词库键与术语表 en 完全相等时，值必须在 [zh, ...also] 之内；否则记为漂移。
 * - keep 条目跳过比较（品牌名、缩写、保留原文的键）。
 * - forbid 是“明确不要用的译法”，命中时在漂移行里标注，方便判断该改词条还是该补 also。
 *
 * 用法：
 *   node audit/scripts/check-terms.js                     只检查；有新增漂移则退出码 1
 *   node audit/scripts/check-terms.js --update-baseline   把当前漂移写进基线（只在修正后收缩时用）
 *   node audit/scripts/check-terms.js --verbose           打印每条漂移
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.resolve(__dirname, "..");
const termsPath = path.join(root, "data", "terms.json");
const baselinePath = path.join(root, "data", "terms-baseline.json");
const localPath = path.join(root, "src", "local.js");

const updateBaseline = process.argv.includes("--update-baseline");
const verbose = process.argv.includes("--verbose");

function loadLocal() {
  const ctx = { globalThis: {} };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(localPath, "utf8"), ctx);
  return {
    dict: ctx.globalThis.OPENCODE_ZH_DICT || {},
    rules: ctx.globalThis.OPENCODE_ZH_RULES || [],
  };
}

const { terms } = JSON.parse(fs.readFileSync(termsPath, "utf8"));
const dict = loadLocal().dict;
const keyOf = (en, got) => en + " => " + got;

const violations = [];
let dictHits = 0;
let skippedKeep = 0;

for (const term of terms) {
  if (term.keep) { skippedKeep++; continue; }
  if (!Object.prototype.hasOwnProperty.call(dict, term.en)) continue;
  dictHits++;
  const got = dict[term.en];
  const allowed = [term.zh].concat(term.also || []);
  if (!allowed.includes(got)) violations.push({ en: term.en, got, want: term.zh, also: term.also || [], forbid: term.forbid || [] });
}

const baseline = fs.existsSync(baselinePath)
  ? JSON.parse(fs.readFileSync(baselinePath, "utf8"))
  : { $comment: "", violations: [] };
const known = new Set(baseline.violations || []);
const current = violations.map((v) => keyOf(v.en, v.got));
const fresh = current.filter((k) => !known.has(k));
const fixed = [...known].filter((k) => !current.includes(k));

if (updateBaseline) {
  const next = {
    $comment: "术语检查的存量豁免清单，由 node audit/scripts/check-terms.js --update-baseline 生成。只应随修正而收缩，不应手工新增。",
    violations: current.sort(),
  };
  fs.writeFileSync(baselinePath, JSON.stringify(next, null, 2) + "\n", "utf8");
  console.log("[terms] baseline 已更新：" + current.length + " 条");
  process.exit(0);
}

if (verbose || fresh.length) {
  for (const v of violations) {
    const mark = known.has(keyOf(v.en, v.got)) ? "  known " : "  NEW   ";
    const bad = v.forbid.includes(v.got) ? "，命中禁用译法" : "";
    console.log(mark + v.en + " => " + v.got + "（期望 " + v.want + (v.also.length ? " / " + v.also.join(" / ") : "") + bad + "）");
  }
}

if (fresh.length) {
  console.error("[terms] FAIL: 新增 " + fresh.length + " 条术语漂移：" + fresh.join("；"));
  console.error("[terms] 修正词条后运行 --update-baseline 收缩基线；确认是语境差异则写进 also。");
  process.exit(1);
}

if (fixed.length) {
  console.log("[terms] 有 " + fixed.length + " 条已修正，可运行 --update-baseline 收缩基线：" + fixed.join("；"));
}

console.log("[terms] ok: terms=" + terms.length + " dictHits=" + dictHits + " keep=" + skippedKeep +
  " violations=" + violations.length + " baseline=" + known.size + " new=" + fresh.length);
