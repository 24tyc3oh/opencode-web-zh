# 翻译覆盖报告

## 1. 词库与规则

| 项目 | 数量 |
| --- | --- |
| 最终词条 | 4,696 |
| 最终规则 | 980 |
| 原始 v1.3.0 词条 | 2,831 |
| 合并 Console 官方词条 | 1,591 |
| 人工校对/覆盖词条 | 498（其中 66 条覆盖既有词条） |
| 官方占位符生成的模板规则 | 690 |
| 人工动态/修正规则 | 90 |
| 被替换/删除的问题规则 | 6 |

词库来源按优先级：

1. `src/base/local.js`：原始词库。
2. `data/oc-catalog-en-zh.json`：Console 自带 `zh-CN` 词条，统一术语（如 `workspace` → 工作区、`provider` → 提供商）。
3. `src/dict.extra.json`：人工校对和覆盖，优先级最高。
4. `src/rules.extra.json`：数量、时间、金额、状态、标题等动态规则。

## 2. 页面覆盖

最终巡检使用 `final8-*` 快照，每页注入后等待 3.2 秒。下表的“残留”已过滤品牌、模型名、模型 ID、邮箱和命令：

| 页面 | 路由 | 结果 |
| --- | --- | --- |
| 动态 | `/activity` | 仅 `/model` 命令保留英文 |
| 我的用量 | `/activity/overview?range=mtd` | 无业务文案残留 |
| 用量 | `/activity/usage?range=mtd` | 无业务文案残留 |
| 排行榜 | `/activity/leaderboard` | 无业务文案残留 |
| 日志 | `/activity/logs` | 无业务文案残留 |
| 审计 | `/activity/audit` | 无业务文案残留 |
| Go | `/go` | 仅 Go 产品名、模型名保留英文 |
| 模型 | `/models` | 仅模型名/模型 ID/品牌保留英文 |
| 提供商 | `/providers` | 仅提供商品牌保留英文 |
| 连接提供商 | `/providers/connect` | 无业务文案残留；标题已预写 |
| 控制 | `/controls` | 无业务文案残留 |
| 策略创建 | `/policies/new` | 无残留 |
| 预留创建 | `/reservations/new` | 无残留 |
| 设置-常规 | `/settings` | 无业务文案残留 |
| 设置-成员 | `/settings/members` | 无业务文案残留 |
| 设置-服务账号 | `/settings/service-accounts` | 无业务文案残留 |
| 设置-账单 | `/settings/billing` | 无业务文案残留 |
| 设置-安全 | `/settings/security` | 无业务文案残留 |
| 设置-隐私 | `/settings/privacy` | 无业务文案残留 |
| 账户 | `/console/account` | 无业务文案残留；`Manage your profile...` 已补 |
| 更新日志 | `/console/changelog` | 标题、摘要、日期均为中文；11 条可见更新已翻译 |

2026-11-20 2.3.9 复核：21 个 Console 路由（19 个 org 路由 + `/console/account`、`/console/changelog`）的 `document.title` 均为中文，渲染文本中未出现“您”；每个页面只有 1 个 `<title>`，主世界标题钩子 `data-oc-zh-web-title-hook="1"` 和启用标记均为 1。顶部工作区名称保持 `Personal`，切换器提示为 `切换工作区：Personal`，菜单动作为 `新建工作区…`。逐路由结果见 `audit/data/captures/sweep-v239-2026-11-20.json`。

页面标题也已翻译，例如：

- `动态 | OpenCode 控制台`
- `用量 | 动态`
- `我的用量 | 动态`
- `添加策略 | 控制`
- `添加预留 | 控制`
- `连接提供商 | 提供商`
- `账户 | OpenCode 控制台`
- `更新日志 | OpenCode 控制台`

2.3.9 在点击导航时按目标路径预写标题，按钮/菜单项按文字映射，并由页面主世界钩子同步翻译 Console 的 `document.title` 写入。实测“提供商 → 连接提供商”的 3 次标题事件全部是“连接提供商 | 提供商”，“动态 → 模型”的 3 次事件全部是“模型 | OpenCode 控制台”，不再出现 `Connect provider | Providers` 或 `Models | OpenCode Console`。标题事件与 rAF 帧证据见 `audit/data/captures/title-bridge-239-2026-11-20.json`。

2026-11-20 2.3.10 复核“连接客户端”标签组：中文标签为“桌面端、终端、无头 / CI、其他智能体、SDK”。修复前按钮和指示条沿用英文宽度（“终端”按钮 76px、文字 47.927px）；修复后标签组按内容宽度布局，五个标签逐一点击时指示条相对文字的最大偏差为 `leftDiff` 0.46875px、`widthDiff` 0.34375px，路由返回后小于 0.001px。证据见 `audit/data/captures/tab-indicator-2310-2026-11-20.json`，截图见 `audit/data/captures/tab-indicator-2310.png`。

## 3. 弹窗、抽屉与菜单

已实测并确认翻译：

- 账单抽屉：额度、自动充值、可用额度、付款、支付方式、账单详情、发票、快捷键。
- 充值/添加支付方式：支付宝、微信支付、银行卡、Link、UPI（品牌保留）。
- 账单详情：公司名称、地址、国家/地区、邮政编码、城市、州/省、税号类型、税号。
- 邀请成员/创建工作区：工作区名称、之后可以更改、消费上限、每人每月、取消/保存；输入框 `aria-label` 和 `placeholder` 同步翻译。
- 服务账号创建：名称、运行位置、GitHub Actions、自定义 OIDC、API 密钥及说明。
- SSO 配置：OpenID Connect、SAML 2.0、发行者 URL、客户端 ID、客户端密钥、ACS、Entity ID、IdP 元数据。
- 提供商连接抽屉：选择提供商、添加自定义提供商、连接、模型数量。
- 搜索面板：工作区、页面、提供商、成员、帮助分组标题。
- 策略/预留创建页：预留内容、预留对象、提供商、标签、预算、模型、工具、目标。
- 账户/工作区菜单、设置侧边栏、Go 订阅卡片、限额表格。
- 账户设置页、主题子菜单（系统/浅色/深色）、更新日志页。
- 个人 API 密钥创建对话框：密钥名称、到期、权限（自定义/只读/完全访问）及各资源权限。
- 用量日期选择器：今天/周/本月/最近 7 天/最近 30 天/近 6 个月/全部时间、月份标题、星期表头（含 `abbr` 无障碍属性）、“已选择 N 天。”、“按 UTC 计算的天数”。

未测试或不可用：

- 成员操作菜单：当前账号是唯一所有者，自己的操作菜单没有可执行项。
- 通知中心：当前账号没有可见通知内容。
- 订阅 Go 后的专属页面：未完成真实订阅，只验证了 Go 订阅页和限额展示。
- 支付/退款流程：出于安全考虑未执行真实支付。

## 4. 动态内容规则

已覆盖并通过浏览器探针验证：

| 类型 | 示例输入 | 输出 |
| --- | --- | --- |
| 金额 + 预测 | `Spent $1,234.56. Forecast $2,345.67 by month end.` | `已花费 $1,234.56。预计月底达到 $2,345.67。` |
| 周期金额 | `Spent $1,234.56 this week.` | `本周已花费 $1,234.56。` |
| 单价 | `per 1M tokens` | `每 100 万 Token` |
| 用量比例 | `1,000 / 10,000 tokens` | `1,000 / 10,000 个 Token` |
| 成员比例 | `3 of 10 members` | `3 / 10 位成员` |
| 相对时间 | `Updated 2 hours ago` | `更新于 2 小时前` |
| 周期 | `Period: Nov 1 – Nov 30` | `周期：11 月 1 日 – 11 月 30 日` |
| 计数 | `5 members` / `12 models` | `5 位成员` / `12 个模型` |
| 状态 | `Beam enabled` | `Beam 已启用` |
| 额度 | `1,234 credits` | `1,234 点额度` |
| 百分比 | `50% used` | `已用 50%` |
| 标题 | `Add policy \| Controls` | `添加策略 \| 控制` |
| 更新日志日期 | `NOVEMBER 14, 2026` | `2026 年 11 月 14 日` |

额外处理：

- `a.m.`/`p.m.` 等时间片段、`1d ago`/`2h ago`/`30m ago`/`45s ago` 等缩写时间。
- `0/3 required`、`0/2 optional`、`Step 1` 等多节点拼接。
- 金额千分位、负数、货币符号。
- 中文与数字/英文之间的排版空格。

## 5. 保留英文的内容

以下内容按设计不翻译：

- 品牌/产品名：OpenCode、Go、Go Plus、Go Teams、OpenAI、Anthropic、Google、Azure、AWS Bedrock 等。
- 模型名与模型 ID：Claude、GPT、Gemini、GLM、Qwen、Kimi、DeepSeek、MiMo、MiniMax、Muse、Beam、Big Pickle、Nano Banana、`gemini-3.1-pro` 等。
- 邮箱、URL、API 地址、代码、命令：`kiznd@outlook.com`、`@ai-sdk/*`、`npx ...`、`/model`、`npm`。
- 协议/标准缩写：SAML 2.0、OIDC、SCIM、SSO、SDK、CLI、MCP、API。
- 支付品牌：Link、UPI、支付宝、微信支付。
- 用户数据：工作区名称、成员名称、API 密钥名称、用户输入内容。顶部工作区名称 `Personal` 保持原样；设置侧边栏的 `Personal` 分区标题仍译“个人”。

## 6. 已知限制

1. 首屏正文可能短暂显示英文：脚本在 `document_end` 注入，异步表格/图表挂载后由观察器在下一帧翻译。标签页标题已在点击导航时预写，不受此限制。
2. 极长的复合句如果被拆成多个无标点的文本节点，可能按片段翻译；当前通过 BR 分组、透明行内句子和逗号列表处理了常见情况。
3. 页面改版会新增文案；用 `list-untranslated.js` 扫描对应前缀的 captures 即可定位。
4. 更新日志属于编辑内容，当前 11 条可见条目已按 2026-11-20 的线上文本翻译；以后新增条目需要补词库。官方 `zh-CN` 词库本身不包含更新日志正文。
5. 品牌与普通英文词的边界需要人工判断；例如 `Go` 既是产品名也是普通动词，当前按 Console 语境保留为产品名。
