# 17. 营销版 `/changelog` 站壳复核 + Console 站壳最后 3 条（0.2.22）

> 版本：0.2.22 ｜ 日期：2026-11-25 ｜ 真机：Tampermonkey 0.2.22 ｜ 相关：`versions/v0.2.22-shell-gaps/VERSION.md`、`audit/TASKS.md` P0-22、`audit/REQUIREMENTS.md` R-043、`audit/PLAN.md` D20

## 1. 为什么要做这一轮

0.2.18 给营销版 `/changelog` 与 206 个版本页加了站壳作用域（`pages.json` 的 scope `changelog-marketing`，10 个根，正文/`lang`/标题保持英文）。之后 `audit/reports/16-en-source-text-export.md` 的采集里，`/changelog` 一页就有 223 条未译，是被记成「按设计保留」的最大一块。需求记录/m11648 要求「回顾上下文 继续完成」，按既定顺序第 ③ 项收尾，所以这一轮先回答一个问题：**这 223 条里有没有真缺口？**

## 2. 审计方法

不看整页文本，只看站点壳：用 `audit/src/pages.json` 里 scope 的 10 个根，逐根取文本节点核对 `/changelog`（列表页）与 `/changelog/v2.4.1`（版本页）：

| # | scope 根 | 内容 |
| --- | --- | --- |
| 1 | `header[data-component="topbar"]` | 顶栏、语言切换器、GitHub 链接 |
| 2 | `header[data-component="sidebar"]` | 侧栏目录 |
| 3 | `[data-component="site-menu-sheet"]` | 移动端抽屉菜单 |
| 4 | `div[data-component="changelog-toolbar"]` | 工具栏（搜索/筛选） |
| 5 | `nav[data-slot="entry-nav"]` | 条目内目录 |
| 6 | `nav[data-component="changelog-neighbours"]` | 上一条/下一条 |
| 7 | `footer[data-slot="meta"]` | 卡片底部元信息 |
| 8 | `footer[data-component="site-footer"]` | 页脚（含字母拖拽小游戏） |
| 9 | `time[datetime]` | 日期 |
| 10 | `nav[data-component="changelog-pages"]` | 分页 |

## 3. 结论：站壳无真缺口

scope 内剩下的英文只有三类，全部属于「按设计保留」：

| 类别 | 实例 | 处置 |
| --- | --- | --- |
| 语言名 | English / Deutsch / Español / Français / Italiano / Dansk / Polski / Norsk / Português (Brasil) / Türkçe | 保留 — 语言切换器必须显示目标语言原名 |
| 品牌与产品名 | GitHub、Anomaly、SDK | 保留 — 品牌与产品名不译 |
| 版本号 | v2.4.1 等 | 保留 — 版本号不译 |

另外两条 0.2.20 清单里的疑似缺口（`Like letters?`、`Check out the OpenCode font`）**已不存在**：站点页脚改版成字母拖拽小游戏，引擎已译出「拖动字母即可移动。使用键盘时，按空格拾起字母…」，所以它们属于「站点改版后清单过期」，不是缺口。

## 4. Console 站壳的最后 3 条

采集 JSON 与真机双向确认，Marketing 站壳干净之后，Console 侧只剩 3 条非专名英文：

| 页面 | 位置 | 原文 | 译文 |
| --- | --- | --- | --- |
| `/console/models` | 数据管控段 `a[href="https://opencode.ai/v2/docs/console/models/#privacy"]` | exceptions | 例外 |
| `/console/enterprise` | 卡片 `h3` | Security Review | 安全审查 |
| `/console/enterprise` | 正文 `a[href="https://trust.opencode.ai"]` | Trust Center | 信任中心 |

三条都是**普通名词**，之前被当成专名留在英文里（`/console/models` 那句读起来是「…默认零保留， exceptions.」）。改法是把它们补进 `audit/src/dict.extra.json`（1,011 → 1,014），不需要动规则。

## 5. 改动与验证

- 词条：`exceptions`→例外、`Security Review`→安全审查、`Trust Center`→信任中心；版本号 0.2.21 → 0.2.22。
- 构建：词条 5,244 / 规则 1,030 / `matches 38` / `scopes ['changelog-marketing']` / `routes 11` / `dictBytes 405,093` / `totalBytes 543,940`。
- 测试（`node audit/scripts/test-all.js`，7 脚本全绿）：`[metadata] ok: version=0.2.22 … scopes=1`、`[guards] cases=114`、`[terms] terms=231 violations=0`、`[test-rule-index] checks 6190300 failures []`、`[status] cases=37 coverage=218`。
- 真机（TM 0.2.22）：

| 页面 | 断言 | 结果 |
| --- | --- | --- |
| `/console/models` | 链接文本 = 例外 | 通过（`lang=zh-CN`、CJK 521） |
| `/console/enterprise` | 卡片标题 = 安全审查、链接 = 信任中心 | 通过（句中「…浏览我们的 信任中心 ，查看安全文档和资源。」、CJK 547） |
| `/changelog` | 回归：`lang=en`、标题英文、导航中文 | 通过（CJK 300） |

## 6. 已知边界与后续

- `/changelog` body 顶部有一个 `Skip to content` 链接，在 10 个 scope 根之外，按当前设计保持英文。要译它需要把 scope 根扩到 `body` 的直接子节点，会让正文也进遍历范围，**不做**。
- 站壳内的语言名、品牌、版本号不译；这是「一次判断长期有效」的类别，不要每轮重新讨论。
- 下次再遇到「页面有英文」，按 `audit/ISSUES.md` I-037 的顺序排查：先看 `scopes`/`excludes` 是否把该页收进白名单，再看词库，最后才怀疑时序；不要直接加词条。
