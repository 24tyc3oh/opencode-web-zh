#!/usr/bin/env node
/**
 * export-source-text.js —— 把 audit/data/captures/source-text-<date>.json 导出成可浏览的表格。
 *
 * 用法：
 *   node audit/tools/export-source-text.js [json路径] [--out 目录]
 * 默认输入 audit/data/captures/source-text-2026-11-23.json，
 * 输出同名 .md（分页表格，带总览与未译清单）与 .csv（UTF-8 BOM，Excel 可直接开）。
 */
"use strict";
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "../..");
const args = process.argv.slice(2);
const opts = { input: null, out: null };
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === "--out") opts.out = args[++i];
  else if (!a.startsWith("--")) opts.input = a;
}
const input = path.resolve(root, opts.input || "audit/data/captures/source-text-2026-11-23.json");
const outDir = path.resolve(root, opts.out || path.dirname(input));
const doc = JSON.parse(fs.readFileSync(input, "utf8"));

const esc = (s) => String(s == null ? "" : s).replace(/\|/g, "\\|").replace(/\r?\n/g, " ");
const csvCell = (s) => {
  const v = String(s == null ? "" : s);
  return /[",\r\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v;
};

const pages = doc.pages.filter((p) => !p.error);
const totals = pages.reduce(
  (a, p) => {
    for (const s of p.sections) for (const it of s.items) {
      a.items++;
      if (!it.zh) a.untranslated++;
    }
    return a;
  },
  { items: 0, untranslated: 0 }
);

const md = [];
md.push("# 英文原文 / 当前译文对照（" + doc.engine + "）");
md.push("");
md.push("- 生成时间：" + doc.generatedAt);
md.push("- 采集页数：" + pages.length + "，条目 " + totals.items + "，其中仍未翻译 " + totals.untranslated);
md.push("- 说明：" + doc.note);
md.push("- 机器可读版本：同目录 source-text-2026-11-23.json；Excel 版：同目录 source-text-2026-11-23.csv");
md.push("");
md.push("## 总览");
md.push("");
md.push("| 页面 | 标题 | 条目 | 未译 | 板块数 |");
md.push("| --- | --- | ---: | ---: | ---: |");
for (const p of pages) {
  const n = p.sections.reduce((a, s) => a + s.items.length, 0);
  md.push("| \`" + p.path + "\` | " + esc(p.title) + " | " + n + " | " + p.untranslated + " | " + p.sections.length + " |");
}
md.push("");
md.push("## 未翻译清单（按页面）");
md.push("");
let anyUntranslated = false;
for (const p of pages) {
  const rows = [];
  for (const s of p.sections) for (const it of s.items) if (!it.zh) rows.push({ s, it });
  if (!rows.length) continue;
  anyUntranslated = true;
  md.push("### " + p.path + "（" + rows.length + "）");
  md.push("");
  md.push("| 板块 | 标签 | 英文原文 |");
  md.push("| --- | --- | --- |");
  for (const { s, it } of rows) md.push("| " + esc(s.name) + " | " + it.tag + " | " + esc(it.en) + " |");
  md.push("");
}
if (!anyUntranslated) md.push("（无）");
md.push("");
md.push("## 全量对照（按页面）");
md.push("");
for (const p of pages) {
  const n = p.sections.reduce((a, s) => a + s.items.length, 0);
  md.push("### " + p.path + "（" + n + " 条，未译 " + p.untranslated + "）");
  md.push("");
  md.push("页面标题：" + esc(p.title) + "　语言：" + p.lang);
  md.push("");
  md.push("| 板块 | Landmark | 标签 | 类型 | 英文原文 | 当前译文 | 状态 |");
  md.push("| --- | --- | --- | --- | --- | --- | --- |");
  for (const s of p.sections) {
    for (const it of s.items) {
      md.push(
        "| " + esc(s.name) + " | " + s.landmark + " | " + it.tag + " | " + it.kind + " | " + esc(it.en) +
        " | " + esc(it.zh) + " | " + (it.zh ? "已译" : "**未译**") + " |"
      );
    }
  }
  md.push("");
}
const mdPath = path.join(outDir, path.basename(input, ".json") + ".md");
fs.writeFileSync(mdPath, md.join("\n"), "utf8");

const csv = ['"页面","板块","Landmark","标签","类型","英文原文","当前译文","状态","enSource"'];
for (const p of pages) {
  for (const s of p.sections) {
    for (const it of s.items) {
      csv.push(
        [p.path, s.name, s.landmark, it.tag, it.kind, it.en, it.zh, it.zh ? "已译" : "未译", it.enSource || ""]
          .map(csvCell).join(",")
      );
    }
  }
}
const csvPath = path.join(outDir, path.basename(input, ".json") + ".csv");
fs.writeFileSync(csvPath, "\ufeff" + csv.join("\r\n"), "utf8");

const lines = fs.readFileSync(mdPath, "utf8").split("\n").length;
console.log("[export-source-text] pages=" + pages.length + " items=" + totals.items + " untranslated=" + totals.untranslated);
console.log("  " + path.relative(root, mdPath) + "  (" + lines + " 行)");
console.log("  " + path.relative(root, csvPath) + "  (" + csv.length + " 行)");
