# 术语一致性与可见残留复核（0.2.10）

> 证据型报告：先看"结论"，再看"证据"。数据来源全部可复现（命令写在每节末尾）。
> 上游问题：`../ISSUES.md` I-025（术语漂移）、I-017（`/activity/audit` 可见残留）；任务：`../TASKS.md` P0-10。

## 1. 结论

1. **"8 条术语漂移"已经不是违规。** 这 8 条在 0.2.6 复核时被判定为合法语境变体，写进 `audit/data/terms.json` 的 `also` 字段并清空了 `terms-baseline.json`。0.2.10 之前多处文档（`../TASKS.md`、`../PLAN.md` D2）仍写着"存量 8 条漂移待修 / `violations=8 baseline=8`"，那是过期表述，本版已改。
2. **45 条"未覆盖术语"绝大多数在当前账号下根本不渲染。** 它们分布在账单（`Renew`/`Receipt`/`Tax`）、服务账号（`Workload`/`OIDC issuer`）、用量（`Model usage`/`User usage`）等页面；当前工作区是免费的 Personal 工作区，没有账单、发票、服务账号数据。本版**只补有真机残留证据的那一条**（`Chart grouping` → 图表分组），其余按"无法在当前账号验证"留档，不做无证据的批量加词。
3. **0.2.10 的实际改动由真机残留驱动，而不是由术语清单驱动。** 三处真实缺陷：面包屑路径列表只译开头一段、活动流审计日志整行 `aria-label` 未译、排行榜周期区间未译。修法分别是新引擎函数 `translatePathList`、两条审计规则前移到规则表最前、`Period:` 旧规则收窄。

## 2. 术语门禁实测（8 条"漂移"的真实状态）

```text
node audit/scripts/check-terms.js --verbose
[terms] ok: terms=228 dictHits=183 keep=0 violations=0 baseline=0 new=0
```

`audit/data/terms-baseline.json` 的 `violations` 已是空数组。这 8 条术语与词库现值（`audit/src/local.js` 的 `OPENCODE_ZH_DICT`）：

| 术语 | terms.zh（规范译法） | 词库现值 | 判定 |
| --- | --- | --- | --- |
| `Switch team` | 切换团队 | 切换工作区 | 合法变体：官方已把 team 改称 workspace |
| `Paid` | 付费 | 已支付 | 合法变体：语境是账单状态 |
| `Capabilities` | 功能 | 能力 | 合法变体：模型表表头 |
| `Total` | 总计 | 合计 | 合法变体：用量表合计行 |
| `No requests` | 暂无请求 | 无请求 | 合法变体：图表空态 |
| `System` | 跟随系统 | 系统 | 合法变体：审计日志里的操作者 |
| `Expires` | 到期 | 到期时间 | 合法变体：密钥列表列名 |
| `Loading...` | 正在加载… | 加载中... | 合法变体：按钮内加载态 |

结论：这 8 条不改词库，改的是文档表述；术语表里把它们记成 `also`（同义语境）而不是 `forbid`。

## 3. 45 条未覆盖术语：证据与处置

统计口径：`terms.json` 里的 228 条规范术语中，词库有完全对应键的 175 条、有语境变体（`also`）的 8 条、词库没有对应键的 45 条。

45 条里：

- `Per 1M tokens`、`Open in new tab` 有规则/词条覆盖（前者译"每 100 万 Token"，后者是探针伪影），不算缺陷。
- 其余 43 条按页面归组，逐条用真机扫描（`audit/tools/scan-residue.js`）确认是否渲染：

| 页面组 | 术语 | 当前账号是否渲染 | 处置 |
| --- | --- | --- | --- |
| 用量/图表 | `Chart grouping` | **是**（`aria-label`） | **0.2.10 补词条**：图表分组 |
| 用量/图表 | `No usage`、`Model usage`、`User usage`、`UTC` | 否（无用量数据） | 留档，无法验证 |
| 账单 | `Renew`、`Receipt`、`Tax`、`Before tax`、`Flat-rate`、`Downgrade`、`Trial` | 否（免费工作区） | 留档，无法验证 |
| API 密钥 | `Token (auth)`、`Identity token`、`Expiry`、`Never expires` | 否（该路由当前无密钥） | 留档，无法验证 |
| 服务账号 | `Workload`、`OIDC issuer`、`Token exchange`、`Identity provider`、`SSO` | 否（无服务账号） | 留档，无法验证 |
| 控制 | `Control template`、`Allow`、`Block`、`Restrict`、`Everyone except`、`Member tag` | 否（`/policies/new` 只渲染模板标题） | 留档，无法验证 |
| 模型 | `Performance degraded`、`Context size`、`Price per 1M tokens`、`Tool use`、`Fine-tuning` | 否（模型详情抽屉未展开） | 留档，无法验证 |
| 通用 | `Upload`、`Finish`、`Skip`、`Select`、`Basic`、`Summary`、`Documentation`、`Always`、`Optional`、`Required`、`Per-service-account budget`、`Personal (workspace name)` | 否 | 留档；`Personal` 是工作区名，**永远保留原文** |

写报告时只写"无法在当前账号验证"，不写"不存在"——它们可能在其他工作区/付费账号下出现。补词的正确顺序永远是：看到真机残留 → 记录元素与上下文 → 加词条或规则 → 复扫确认消失。

## 4. 0.2.10 真机缺陷与修法

### 4.1 面包屑路径列表只译开头一段（I-017 主体）

- 现象：`/activity/audit` 的行文本 `Models › gemini-decision-1 › Enabled, Models › … › Enabled` 只把开头的 `Models` 译成"模型"，状态词 `Enabled` 留英文，形成夹生串。
- 根因：规则表里的 `^Models › (.+)$` → `模型 › $1` 只换开头一段；夹生守卫本应拒掉，但它只作用于 `trTrimmed` 的最终结果，规则输出里"模型 ›"开头已经算命中，后续英文没被继续处理。
- 修法：新引擎函数 `translatePathList`（`audit/src/main.user.js`）——文本含 `›` 时按顶层逗号切列表、每项按 ` › ` 切段，每段单独走 `trCore`；译不出的段若含空格（是句子）就整串放弃，否则原样保留；至少一段译出才采用，用"、"连接、保留末尾标点。无 `›` 的项也回退到 `trCore`（`Type, Catalog key, Config key` → `类型、目录键、配置键`）。
- 同时删掉 `^Models › (.+)$` 与 `^Providers › (.+)$` 两条只换开头的规则。

### 4.2 活动流审计日志整行 `aria-label` 未译

- 现象：`Updated Provider OpenCode: Models › … and 8 more, by kiznd@outlook.com, Nov 20, 11:27` 整串英文。
- 根因（两层）：① 通用规则 `^Updated (.+)$` → `更新了 $1` / `^Created (.+)$` → `创建了 $1` 排在前面，先命中整串；② 即使新规则命中，译文里保留的型号 slug（`gemini-decision-1`、`big-pickle`）会被夹生守卫判成"还没译完"，整条退回英文。
- 修法：① 两条审计规则移到 `audit/src/rules.extra.json` **最前面**（规则表按顺序命中，先到先得）；② 夹生守卫新增 `isPreservedIdentifier(word, source)`——带 `-`/`_`/`.`/数字、且原文里原样出现、且至少有一段不在词库里的词，算型号名不算未译英文；`Low-cost` 这种整段都在词库里的仍按夹生拦截。
- 真机结果：`已更新提供商 OpenCode：模型 › gemini-decision-1 › 已启用、… 等 8 项，由 kiznd@outlook.com，11 月 20 日 11:27`。

### 4.3 排行榜周期区间未译

- 现象：`Period: This week, Nov 16 → Nov 22` 整串英文。
- 根因：旧规则 `^Period: (.+)$` 先命中，输出"周期：This week, …"，被夹生守卫拒掉后整串退回英文。
- 修法：旧规则收窄成 `^Period: ([^,→]+)$`（只处理无逗号无箭头的短值），新增 `^Period: (?<p0>.+?), (?<p1>.+)$` → `周期：$<p0>，$<p1>`，并配 12 条短日期规则（`Nov 16` → `11 月 16 日`）与通用箭头规则。
- 真机结果：`周期：本周，11 月 16 日 → 11 月 22 日`。

## 5. 复扫结果（0.2.10 构建 + 真机 Tampermonkey）

扫描器：`node audit/tools/scan-residue.js --target-url <路由> --route <完整路径> --restore <同一路由> --out <文件>`。只统计可见内容，隐藏 tab 面板不计。

| 路由 | 残留条数 | 明细 |
| --- | --- | --- |
| `/console/<org>/activity/audit` | 8 | 4 条是中文句里保留的型号 slug（扫描器按英文 token 计数，非缺陷）；`Personal`（工作区名）、`切换工作区：Personal`、`搜索控制台（Ctrl K）`、`通知 alt+T` |
| `/console/<org>/policies/new?template=workspace` | 2 | `21 models · Big Pickle, Grok Imagine Image 2.0, …`（模型名列表，逐词翻译会造成夹生，保留）、`通知 alt+T` |
| `/console/<org>/activity/leaderboard` | 4 | `Personal`、`切换工作区：Personal`、`搜索控制台（Ctrl K）`、`通知 alt+T` |
| `/console/<org>/activity/usage?range=mtd` | 4 | 同上 |
| `/console/<org>/activity/overview?range=mtd` | 4 | 同上 |

对照 0.2.9：`/activity` 25 → 11 条、`/models` 105 → 5 条；本版在 `/activity` 子路由上把审计日志整行与图表分组两条清零，剩余全部是"按设计保留"的四类：工作区名 `Personal`、品牌/模型名、`通知 alt+T`（快捷键提示）、`搜索控制台（Ctrl K）`。

## 6. 复现命令

```powershell
node audit/scripts/check-terms.js --verbose      # 术语门禁
node audit/scripts/build.js                      # 构建（dictBytes / totalBytes）
node audit/scripts/test-all.js                   # 7 个测试脚本
node audit/tools/scan-residue.js --target-url /console/<org>/activity/audit `
  --route /console/<org>/activity/audit --restore /console/<org>/activity/audit `
  --out audit/data/captures/z-console_org_activity_audit.json
```

注意：`--target-url` 必须是浏览器里**当前已打开**标签页的 URL 片段，`--restore` 传完整路径（不是布尔开关）；顺序扫多条路由时，每条都要先把标签页导航回目标路由。
