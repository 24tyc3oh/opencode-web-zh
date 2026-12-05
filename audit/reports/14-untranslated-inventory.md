# 14. 未翻译英文清单与 0.2.14 / 0.2.15 修复（2026-11-23）

> 证据报告。当前任务清单看 `../TASKS.md`，开放问题看 `../ISSUES.md`。
> 上一版：`13-app-defects-0.2.13.md`。本版交付两样东西：可重复运行的**未译清单工具**，以及它暴露出来的两类缺陷（计数句/按钮乱码、模型名+状态不译）的修复。

## 1. 起因

用户要求（原话）：「汉化的质量问题，等会给我一份表格（或者其他类型文件），存放 所有没有英文原文文本（按 页面分板块），可以的话 搞成 json 格式化输出，方便分析等等」。同一轮里用户还要求把 `/console/models` 与 `/console/go` 两张功能性页面**补齐中文**（这两页不是纯营销页，含定价、模型目录与 FAQ，收进 `scope` 只留英文不可接受）。

## 2. 交付：`audit/tools/inventory-untranslated.js`

```
node audit/tools/inventory-untranslated.js                      # 默认 21 条路由，写 audit/data/captures/untranslated-<日期>.json + .md
node audit/tools/inventory-untranslated.js --route /console/go --wait 9000
node audit/tools/inventory-untranslated.js --org org_xxx --route /console/org_xxx/models --out x.json
node audit/tools/inventory-untranslated.js --merge 旧.json        # 只复扫几条路由再合并回旧清单
```

口径（脚本注释里也写了）：

- 逐路由开临时标签页（CDP 常驻桥 `127.0.0.1:8797`：`Target.createTarget` → `/attach` → `Page.enable` → `Page.navigate` → 等 `--wait` → `Runtime.evaluate` 注入收集函数 → `Target.closeTarget`），导航后渲染进程替换会让旧 session 失效，`evaluateOn` 每次重新 `/attach` 并重试 3 次。
- 「未译」判定：节点的 `nodeValue` 含拉丁字母、不含 CJK、不是 id/值形态，且 `node.__ocEn`/`node.__ocZh` 不成立（引擎译过的节点两者相等）。
- 只收可见元素（`checkVisibility()`），跳过 `SCRIPT/STYLE/CODE/PRE/KBD/SELECT/OPTION` 与 `#oc-zh-web-toggle`；同步排除引擎按设计不碰的子树（`org-switcher`、`avatar-v2`、`translate=no`、`data-oc-zh-web-skip`）。
- 板块 = 最近的 `h1/h2/h3` 文本；属性（`placeholder`/`aria-label`/`title`/`alt`）单列「(属性)」板块。
- `kind` 三分：`brand`（品牌/型号/档位名，有意保留）· `prose`（实词 ≥3）· `phrase`（实词 1–2）。判定顺序：容器类名含 `model` → brand；每个词都大写/数字开头且（多词 或 串内带数字，如 `GPT-5`、`GLM-5.3`）→ brand；否则按实词数。`KEEP` 词表含 `opencode/go/claude/gpt/glm/deepseek/...` 与 `console/docs/beam/anomaly/youtube`。
- 汇总指标：每页 `brandCount` / `actionable`，全局 `totals.branded` / `totals.actionable` / `totals.scopePages`；`scope` 路由（`pages.json` 的 `scopes[].paths`，含 `/*` 前缀）的正文英文按设计保留，不计缺陷。
- 译文质量体检 `qualityIssues`：对已译节点比 `__ocEn`，`cjk-spaced`（汉字被空格拆开且原文 ≤4 词）与 `residual-english`（译文仍留着原文的小写实词，slug 内的词不算）。

## 3. 清单暴露的两类缺陷

### 3.1 计数句与按钮乱码（0.2.14）

| 现象 | 根因 | 修法 |
| --- | --- | --- |
| `View more` 显示成「还有 视图 个」 | 基础规则 `^(?<p0>.+?) more$` → 「还有 $<p0> 个」抢先把 `View more` 当「数量 + more」 | `rules.extra.json` 顶部加 `^View more$` → 查看更多、`^(?<p0>[\d,]+) more$` → 还有 $<p0> 个（收窄成纯数字） |
| `Showing 6 of 29 models` 显示成「显示 6 / 条 模型」 | 站点把这句拆成「Showing 」「6」「 of 」「29」「 models」多个节点，整句规则拆不回去，逐节点又缺 `of` 的中文 | 两个整句规则（`/` 分隔与 `of` 两种写法）+ 词条 `Showing`→显示、`of`→`/`，逐节点拼出「显示 6 / 29 模型」 |
| `Looking for a subscription?` 变「Looking for a 月度订阅?」 | 规则 `(.+) monthly subscription` 只吃后半段 | 整句规则 `^Looking for a monthly subscription\?$` → 想找按月订阅？ |
| `Other models` 与每行价格句 | 通用价格规则先命中 | `^Other models: (\$[\d,.]+) \(([\d.]+)%\)\.$`、`^(.+): (\$[\d,.]+) \(([\d.]+)%\)\.$`，`Other models` 一条排在最前 |

### 3.2 模型名 + 状态不译（0.2.15）

`/console/<org>/models` 上 60 余条 `sr-only` 标签 `GPT-5 Codex enabled` 一直是英文，而同一张表的 `Beam enabled` 能译成「Beam 已启用」。

- 规则其实早就有：`^(.+?) enabled$` → `$1 已启用`。
- 卡在 `applyRuleWithResidual`（`main.user.js:616`）：捕获段 `GPT-5 Codex` 交给 `translateResidual` 逐词查库，模型名译不动 → `tr === seg && /[A-Za-z]/` 记 `uncovered` → `sentenceHit` 拒绝整条规则 → 整句保持英文。`Beam` 恰好在词库里，所以只有它成功。
- 修法：给规则加 preserve 标志（规则数组第 4 位，`RULES_CI[ruleIndex][3]`，`applyRuleWithResidual` 里 `if (preserveCaptures) return g;` 直接原样保留捕获段，不再记 uncovered）。新增两条**只吃型号**的规则放最前：

```json
["^((?=[A-Za-z .\\-]*[A-Z])[\\w.\\- ]*\\d[\\w.\\- ]*) enabled$", "$1 已启用", { "preserve": true }]
["^((?=[A-Za-z .\\-]*[A-Z])[\\w.\\- ]*\\d[\\w.\\- ]*) disabled$", "$1 已禁用", { "preserve": true }]
```

带数字 + 至少一个大写字母才算型号，`Two-factor authentication enabled` 这类普通句子不受影响（夹具已验证仍是英文，交给别的词条）。

另外修了长句夹生守卫的误判：`Benefits of models in Console` 这类译文里保留品牌词（`Console`）会被判成「还没译完」，新增 `isMidSentenceProperNoun(word, source)`——句中首字母大写、且不是 `-ed/-ing/-ly` 屈折形态的词，原文里就是这么写的不算残留。`test-guards.js` 补 4 条断言（`cases=85 → 89`）。

### 3.3 `/console/go` 一条 FAQ 半中半英

正文段落 `Yes. Go works with OpenCode … See the [Client setup requirements]`：站点只把最后一句做链接，前面整段是一个文本节点；词库里有其中的 `Apps that don't send a session ID can't use Go models.`，于是规则/残句只译了那半句 → 「Apps that don't send a session ID 无法使用 Go models.」。修法是给整个文本节点加一条词条（含结尾的 `See the `），译文：「可以。Go 适用于 OpenCode，以及其他会发送典型编码智能体流量、以自身 user agent 标识自己并发送会话 ID 的编码智能体。Claude Code、Codex、Hermes 与 Pi 已验证。不发送会话 ID 的应用无法使用 Go 模型。它们可以使用按量付费模型，从余额中扣费。见」+ 链接「客户端配置要求」。词库 864 → 865 键。

## 4. 结果（2026-11-23 全量 21 页，`--wait 9000`）

| 页面 | 未译 | 品牌/型号 | 需处理 | 备注 |
| --- | --- | --- | --- | --- |
| `/console/<org>` | 2 | 2 | 0 |  |
| `/console/models` | 40 | 40 | 0 |  |
| `/console/go` | 65 | 62 | 3 |  |
| `/console/teams` | 231 | 51 | 180 | scope 路由：只译站壳，正文按设计保留 |
| `/console/enterprise` | 38 | 9 | 29 | scope 路由：只译站壳，正文按设计保留 |
| `/console/support` | 39 | 9 | 30 | scope 路由：只译站壳，正文按设计保留 |
| `/console/integrations` | 29 | 11 | 18 | scope 路由：只译站壳，正文按设计保留 |
| `/console/changelog` | 49 | 6 | 43 | scope 路由：只译站壳，正文按设计保留 |
| `/status/` | 4 | 4 | 0 |  |
| `/console/<org>/activity` | 2 | 2 | 0 |  |
| `/console/<org>/activity/usage` | 0 | 0 | 0 |  |
| `/console/<org>/activity/audit` | 24 | 24 | 0 |  |
| `/console/<org>/activity/leaderboard` | 0 | 0 | 0 |  |
| `/console/<org>/models` | 101 | 101 | 0 |  |
| `/console/<org>/providers` | 6 | 6 | 0 |  |
| `/console/<org>/controls` | 0 | 0 | 0 |  |
| `/console/<org>/settings` | 0 | 0 | 0 |  |
| `/console/<org>/settings/billing` | 0 | 0 | 0 |  |
| `/console/<org>/settings/security` | 0 | 0 | 0 |  |
| `/console/<org>/go` | 19 | 17 | 2 |  |
| `/console/<org>/policies/new` | 0 | 0 | 0 |  |

合计：**649 条未译**，其中品牌/型号 344 条、**需处理 305 条**；可疑译文 1 条。5 条 scope 路由贡献了 300 条「需处理」，按设计保留（营销/更新日志正文是英文写作，翻译会改变语气并失去官方文案）。

非 scope 页面**只剩 5 条需要处理**，全是型号/供应商名出现在 `aria-label`/`alt` 里的情况：`Hy4 flash Free`（`/console/go` 与 `/console/org/<org>/go` 的额度表）、`Z.AI`/`Alibaba`（`/console/go` 的模型供应商 `alt`）、`Muse Spark 1.3 Contributor: limited regions`（`/console/org/<org>/go` 的链接 `aria-label`，型号 + 「有限地区」注记）。这些串整条都是名字，逐段翻译只会得到夹生结果，保持原样。

### 4.1 与 0.2.13 的对比（同口径）

| 页面 | 0.2.13 未译 | 0.2.15 未译 | 需处理 0.2.13 → 0.2.15 |
| --- | --- | --- | --- |
| `/console/models` | 77 | 40 | 10 → 0 |
| `/console/go` | 102 | 65 | 12 → 3 |
| `/console/org/<org>/models` | 113 | 101 | 98 → 0 |
| 全库 | 757 | 649 | — |

剩下的未译条目几乎全是模型名（`Claude Fable 5`、`Gemini 4 Argon`、`GLM-5.3`、`GPT-5.4 Pro` …）与供应商名，属有意保留。

## 5. 复现与坑

- 全量 21 页约 5–6 分钟（`--wait 9000`）。`run_code` 里的 `pwsh` 会因为 120 s 上限被提升成后台 job：直接用 `run_in_background: true` 起，再用 `job_output` 收结果。
- 扫描读的是**当前浏览器里真实运行的实例**（本机 TM 装的版本），所以改完词条要先 `node audit/scripts/build.js` + `node audit/tools/install-tm.js --force`，否则扫的是旧版。
- `/console/models`、`/console/go` 这类 landing 页首次渲染慢，`--wait` 低于 6 s 会漏扫模型表。
- 桥被终止后要重开 `C:\\Users\\user\\AppData\\Local\\Temp\\oczh-cdp\\daemon.mjs`（同目录的 `serve.mjs` 是 8799 静态服务，不是桥）。

## 6. 结论

1. 用户要的「按页面/板块的未译清单」以 JSON + Markdown 双份落盘（`audit/data/captures/untranslated-2026-11-23.*`），可随时重跑比对。
2. `/console/models` 与 `/console/go` 的功能性文案（hero、三卡片、目录、额度表、FAQ 六问六答、条款尾句）已全部中文；剩余英文是型号、供应商与 scope 页正文。
3. 计数句/按钮的乱码来自「通用规则比专有规则先命中」：`rules.extra.json` 越靠前越优先，加规则时先看有没有更泛的模板会抢。
4. 型号 + 状态的组合从此有通用解（preserve 规则），后续再遇到 `<型号> enabled/disabled` 不必逐条加词条。

## 7. 本版快照

- 快照：`versions/v0.2.15-inventory/`（385 个文件，`SHA256SUMS.txt` 386 条）。
- ZIP：`versions/v0.2.15-inventory.zip`，SHA-256 `E9AFDEDDD4E7A15AA58BA9A8D36AC7BDD37C980627B5588717EA11A0D7AA0E05`（387 个条目，2,837,399 字节）。
- 回退：把上一版 `versions/v0.2.13-app-defects/dist/opencode-console-zh.user.js` 重新装回 Tampermonkey。
