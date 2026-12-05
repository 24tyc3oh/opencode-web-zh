# 08 全站必要汉化范围分析（排除 /docs）

日期：2026-11-22 · 证据：`audit/data/captures/site-scan-2026-11-22/`（`route-groups.json`、`page-samples.json`、`console-marketing-residue.json`）

## 结论先行

1. **官方自带简体中文**：`opencode.ai/zh` 是完整的 zh-Hans 站点，覆盖首页、Product、Desktop、Terminal、Mobile、Mini、SDK、Brand、Press、Data（含厂商/模型详情）与 Legal 的导航层。**这些页面不该再叠一层我们的翻译**，`@match` 也不该扩过去。
2. **官方中文的三个缺口**：`/zh/changelog`（含 206 个版本页）、`/zh/font`、`/zh/console`（整个 Console 站，含营销页与 App）都回退成英文（`lang=en`）。Console App 由本脚本负责，剩下的是 changelog 与 font。
3. **当前最该修的不是"没覆盖"，而是"覆盖了一半"**：Console 营销页（`/console/models`、`/go`、`/teams`、`/enterprise`、`/support`、`/integrations/*`、`/changelog/*`）已在 `@match` 内，实测中英夹杂（例：`The cheapest inference on the planet` 保留英文，`Low-cost 模型`、`已关闭 GLM 5.`、`Integration · Early访问权限` 是碎片化误译）。这比整页英文更影响观感。
4. Console App 本体质量良好：实测 `/activity` 剩 35 条英文串，其中绝大多数是模型名/品牌（`Claude Fable 5.1`、`big-pickle`、`npm`、`Go`），真正的漏词只有 `Personal`、`Embeddings` 这类个别标签。

## 方法

- 抓 `sitemap.xml`（索引）→ `sitemap-pages.xml`（391）→ `console/sitemap.xml`（27）→ `data/sitemap.xml`（1622），合计 2040 条 URL，按路由归组（`route-groups.json`）。
- 对 29 个代表页面抓 HTML，记录 `lang`、`title`、拉丁字符行数与文本量（`page-samples.json`）。
- 在真实 Chrome（TM 2.4.0 已装）逐页实测残留英文文本节点数（`console-marketing-residue.json`），排除 `SCRIPT/CODE/PRE` 等跳过标签。

## 站点盘点

| 路由 | 数量 | 官方 zh-Hans | 是否需登录 | 现状 |
| --- | --- | --- | --- | --- |
| `/` 首页 + 10 个产品/品牌路由（product、desktop、mobile、mini、terminal、sdk、brand、press、product/browse） | 15 个英文 + 17 语言 | 有（`/zh/*` 全译） | 否 | 不归本脚本 |
| `/legal`、`/legal/privacy-policy`、`/legal/terms-of-service` | 3 | 仅导航层中文，正文英文 | 否 | 建议保留英文 |
| `/changelog` + `/changelog/<id>` | 1 + 206 | **无**（`/zh/changelog` 也是 `lang=en`） | 否 | 未覆盖 |
| `/font` | 1 | **无** | 否 | 未覆盖，低价值（字体展示页） |
| `/data` + 厂商 + 模型 | 1 + 81 + 1540 | 有（`/zh/data` 中文） | 否 | 不归本脚本 |
| `/console` 营销页（models、go、teams、enterprise、support、integrations×9、changelog×12） | 27 | **无** | 否 | 已 `@match`，半译 |
| `/console/<org>/*` App（activity、models、providers、controls、settings、go 等） | 不入 sitemap | **无** | 是 | 已 `@match`，质量好 |
| `/status` | 1 | 无 | 否 | 2.4.0 已完成 |
| `/docs` | 另一套 sitemap | 有 | 否 | 用户明确排除 |

## 实测残留（浏览器内，2.4.0 / TM）

| 页面 | 语言标签 | 残留唯一英文串 | 中英夹杂串 |
| --- | --- | --- | --- |
| `/console/models` | zh-CN | 83 | 5 |
| `/console/go` | zh-CN | 114 | 4 |
| `/console/teams` | zh-CN | 124 | 9 |
| `/console/enterprise` | zh-CN | 36 | 3 |
| `/console/support` | zh-CN | 36 | 1 |
| `/console/integrations` | zh-CN | 28 | 1 |
| `/console/integrations/slack` | zh-CN | 107 | 5 |
| `/console/changelog` | zh-CN | 22 | 9 |
| `/console/changelog/wechat-pay-go` | zh-CN | 30 | 2 |
| App `/activity` | zh-CN | 35（多为模型名/品牌） | 0 |
| App `/models` | zh-CN | 155（模型名、模型 ID） | 0 |
| App `/settings/billing` | zh-CN | 2 | 0 |

典型碎片：`Low-cost 模型`、`for everyone`、`Included 模型`、`已关闭 GLM 5.`、`Integration · Early访问权限`、`包含 Go 的全部权益`、`Look for a 月度订阅?`。原因是 Console 营销页是长句营销文案，现有词库只有单词级条目、规则也只有 Console App 的模板，整句必然被拆开。

标题无问题：`/console/models` → `模型 | OpenCode 控制台`，`/console/teams` → `工作区 | OpenCode 控制台`，`/console/changelog` → `更新日志 | OpenCode 控制台`。实测中 `/console/models` 有一次首次加载后 `<title>` 为空、刷新即恢复，未复现稳定，仅记录为观察项。

## 三档分类

### A 必译（不做就是功能缺陷）

- Console App 路由（已完成）：`/console/<org>/*`。
- Status（已完成）。
- 少量漏词：`Personal`、`Embeddings`、`Subscriptions`（导航里出现）、`Open Console` 片段等，归到 2.5.0 的词条补漏。
- 登录页、支付/订阅页、成员菜单、通知中心（ISSUES I-012）：未登录/未触发场景没实测过，属同一批 App 覆盖，需真实账号路径确认。

### B 该定方案（已 `@match`，现状半译）

Console 营销页 27 个路由，两条互斥路线：

1. **补全**：新建 `console-mkt` 页面层（`src/console-mkt/{dict.json,rules.json,pre.js}`），长句走预翻译整句表、标签走词条。按实测规模估：营销主页面 7 个约 400–600 条整句，integrations 9 页约 200 条，changelog 11 篇约 150 条；再加 JS 侧动态串。工作量大，但可分批（先 `/console/models` 与 `/console/go` 两个定价决策页）。
2. **排除**：在 `@match` 保持 `/console/*` 的前提下用 `@exclude` 排除 `/console/models`、`/console/go`、`/console/teams`、`/console/enterprise`、`/console/support`、`/console/integrations*`、`/console/changelog*`，让这些页面保持纯净英文，避免半译。

不改的代价：中文用户看到"中文标题 + 英文正文 + 碎片误译"。建议至少二选一，别维持中间态。

### C 可选

- `/changelog` 与 206 个版本页：官方 `/zh/changelog` 也回退英文。可只译导航/页脚/日期/版本标签（约 60 条），正文保留英文（含命令与代码，按既有规则不译）。
- `/free`?（未在 sitemap 出现，跳过）、`/font`：字体展示页，价值低。

### D 保留英文

`/docs`（用户明确排除）、`/legal/*` 正文（法律文本，翻译有合规风险，官方 zh 也只译导航）、`/data`（官方中文已在）、首页/产品/品牌/媒体（官方 zh 已全译）、模型名/厂商名/价格单位/命令/代码/URL/邮箱。

## 建议顺序

1. 先定 B 的路线（补全 vs 排除）——这是唯一"现状有害"的一块。
2. 2.5.0 顺带补 A 的漏词（`Personal`、`Embeddings` 等）与计划里的 8 条术语漂移。
3. C 的 changelog 导航层可作为一个低成本小页面层，等 B 定案后再评估。
4. D 不动，也不需要扩 `@match`；任何扩 `@match` 都先改 `audit/src/pages.json` 再同步，并让 `test-metadata.js` 兜住。

## 风险

- 与官方 zh 重叠：脚本一旦匹配 `/zh/*`，会把官方译文再"翻"一次。当前 `@match` 不含 `/zh`，保持现状。
- 营销页文案更新频繁，整句表会过期：需要在 `test-status.js` 之外加"营销页残留扫描"作为可选检查，否则补全后很快回落到半译。
- `@exclude` 与 `@match` 顺序：TM 侧 `@exclude` 优先于 `@match`，MV3 的 `content_scripts.exclude_matches` 同理，需要两边同时写并由 `test-metadata.js` 校验一致性。
