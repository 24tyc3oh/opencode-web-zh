# 09 · 登录后路径覆盖探测（I-012）

记录日期：2026-11-22　工具：常驻 CDP 桥（`127.0.0.1:8797`）+ Tampermonkey 0.2.7/0.2.8　账号：用户本人的 Personal 工作区（`org_EXAMPLE`）

> 用户授权范围（m02860）：可以点击查看显示内容，包括支付类入口，但不实际付款；**若跳到支付中转页/支付界面，不要注入翻译**（避免风控）。本文所有结论都来自只读读取 DOM 与被授权的点击，没有提交任何表单、没有发起支付、没有删除任何对象。

## 1. 方法与边界

- 复用用户已登录的一个标签页做导航，不新开标签（用户要求 m01161）。
- 每页读取：`document.title`、`document.documentElement.lang`、开关按钮数量、以及去掉 `SCRIPT/STYLE/CODE/PRE` 后的拉丁文本清单；必要时读文本节点的 `__ocEn`（引擎记录的英文原文）做对照。
- 点击统一走 `element.click()`：本项目的 React 组件对 `Input.dispatchMouseEvent` 的 press/release **不响应**（实测点了没反应），而对 `element.click()` 正常。
- 支付流程只走到“看到支付方式选择”，**没有进入 Stripe 表单、没有提交**。

## 2. 覆盖结果

| 路由 | 标题 | lang | 开关 | 结论 |
| --- | --- | --- | --- | --- |
| `/console/settings/billing` | 账单 \| OpenCode 控制台 | zh-CN | 1 | 全中文 |
| `/console/settings` | 设置 \| OpenCode 控制台 | zh-CN | 1 | 全中文 |
| `/console/settings/members` | 成员 \| OpenCode 控制台 | zh-CN | 1 | 全中文 |
| `/console/settings/service-accounts` | 服务账号 \| OpenCode 控制台 | zh-CN | 1 | 全中文 |
| `/console/settings/security` | 安全 \| OpenCode 控制台 | zh-CN | 1 | 全中文 |
| `/console/settings/privacy` | 隐私 \| OpenCode 控制台 | zh-CN | 1 | 全中文 |
| `/console/account?from=…` | 账户 \| OpenCode 控制台 | zh-CN | 1 | 全中文 |
| `/console/workspace` → `/console/org_…` | 动态 \| OpenCode 控制台 | zh-CN | 1 | 基本全中文，见 §3 缺陷 1/2/3 |
| `/console/org_…/activity` | 动态 \| OpenCode 控制台 | zh-CN | 1 | 基本全中文，见 §3 |
| `/console/org_…/providers` | 提供商 \| OpenCode 控制台 | zh-CN | 1 | 仅剩品牌名（Anthropic/OpenAI/Google/Azure/AWS Bedrock/Google Vertex AI）与工作区名 Personal |
| `/console/org_…/controls` | 控制 \| OpenCode 控制台 | zh-CN | 1 | 仅剩 Personal、Ctrl K |
| `/console/org_…/models` | 模型 \| OpenCode 控制台 | zh-CN | 1 | 见 0.2.6 回归：只剩模型名/ID |
| `/console/org_…/go` | Go \| OpenCode 控制台 | zh-CN | 1 | 只剩模型名/ID |
| `/console/teams`、`/console/changelog` | 英文 | en | 0 | `@exclude` 生效，按用户决定不翻译 |

侧栏导航（`动态/模型/提供商/控制/设置/工作区/常规/成员/服务账号/账单/安全/隐私/个人/账户`）与账单页可见文案（充值额度、额度、一次性额度、添加额度前需要先添加支付方式。、自动充值、可用额度、付款、支付方式、账单详情、发票、暂无账单详情、发票和收据会显示在这里。…）均已中文；aria-label（打开账单抽屉、搜索控制台、搜索设置、清除搜索、额度、付款、账单详情、发票）也已中文。

## 3. 发现并修复的缺陷（0.2.8）

1. **活动流动作句被倒装**：英文 `Updated OpenCode` → 译文 `更新于 OpenCode`，`Created kiznd@outlook.com` → `kiznd@outlook.com创建`。
   - 原因一：`rules.extra.json` 里 `^Updated (.+)$ → 更新于 $1` 分不清“动作 + 对象”和“更新于 + 日期”。
   - 原因二：官方词库里 `agents.detail`（`Created {date}` → `{date}创建`）与 `scim.created`（`Created {date}` → `创建于{date}`）**生成同一条锚定正则**，替换文案相反，谁先命中谁赢。
   - 修复：日期形态单独一条规则（`更新于/创建于`），其余走动作句（`更新了/创建了`）；`build-dict.js` 增加“同一正则来源只保留最先出现的一条”，官方模板遇到已存在来源直接跳过（本次跳过 58 条死规则，规则总数 982 → 970）。
   - 实测（TM 0.2.8，真实账号）：`Updated OpenCode` → `更新了 OpenCode`，`Created kiznd@outlook.com` → `创建了 kiznd@outlook.com`。
2. **`test-rules.js` 只是打印样例**：改成带期望值的回归用例（9 条，含上述两条），不匹配即退出码 1，避免同类倒装再次溜进来。

## 4. 仍未覆盖 / 未验证

| 项 | 状态 | 说明 |
| --- | --- | --- |
| 通知中心面板 | 未打开 | `[aria-label="通知 alt+T"]` 的矩形点击与 `Alt+T` 键盘事件都没让面板出现（弹层可能需要 hover 或另有挂载点）。不猜结构，留作未验证项。 |
| `/console/login` | 未验证 | 匿名抓取只有 `OpenCode Console` 引导壳（JS 渲染），要验证必须登出，会破坏用户当前会话，不做。 |
| 支付界面 | **不注入** | 点“添加支付方式”后控制台内先出现自绘弹窗（银行卡 / Link / 支付宝 / UPI / 微信支付），选“银行卡”会跳到 `https://checkout.stripe.com/g/pay/cs_live_…`。脚本 `@match` 只有 `opencode.ai`，**不会**在 Stripe 页面注入；Stripe 支付表单本身是跨域 iframe，脚本也读写不到。未提交任何支付表单。 |
| tooltip 长句 | 未翻译 | 例：`title="Inference spend outside Go, including BYOK. Free models and hosted services are excluded, matching policy budgets."`。长散文没有词条命中，引擎对属性只做词条/规则翻译，因此保留英文（hover 才可见）。 |
| 品牌残留 | 有意 | 句中出现 `Console` 时（如“连接后，你就可以访问 Console 中提供的所有内容。”）按术语表保留品牌名。 |
| `Personal` | 有意 | 工作区名，位于 `org-switcher` 内，被 `isHardSkip` 跳过（用户名/工作区名不译）。 |

## 5. 复现步骤（下次接手可直接照做）

1. 常驻桥：`node <home>\AppData\Local\Temp\oczh-cdp\daemon.mjs`（单实例，`127.0.0.1:8797`）。
2. 取目标：`node cdpx.mjs targets`；读页面：`node cdpx.mjs eval '<url 片段>' <表达式文件>`。
3. 导航：`node cdpx.mjs nav '<当前 url 片段>' '<目标 url>'`（导航后 targetId 会变，后续用 URL 片段定位）。
4. 点击：先 `eval` 给元素打 `data-oczh-probe="1"`，再用 `click '<url 片段>' <选择器文件>`；**按钮类优先在页面内 `element.click()`**。
5. 采样残留：去掉 `SCRIPT/STYLE/CODE/PRE` 后统计含 3+ 连续拉丁字母的文本。

## 6. 0.2.9 复扫（2026-11-22，TM 0.2.9 + `audit/tools/scan-residue.js`）

第 4 节里的“tooltip 长句 未翻译”已在 0.2.9 修掉，且根因与最初判断不同：**那两句原文在官方词库里本来就有中文**，卡在残留英文守卫——译文里的 `GET`/`BYOK` 不在 `KEEP_WORDS`，被判成“还没译完”，`trTrimmed` 于是整句退回英文。

采样方式：`node audit/tools/scan-residue.js --route /console/<org>/activity`（默认走 `127.0.0.1:8797` 常驻桥，落盘 `data/captures/app-residue-after-029.json`）。采样前需 `Emulation.setFocusEmulationEnabled` + `Page.setWebLifecycleState('active')`，否则后台标签被节流只渲染空壳；统计只算 `checkVisibility()` 为真的节点。

| 路由 | 0.2.8 可见残留 | 0.2.9 | 说明 |
| --- | --- | --- | --- |
| `/console/<org>/activity` | 25 | 11 | 工作区用量卡片 tooltip 已译：`Go 之外的推理支出（包括 BYOK）。不含免费模型和托管服务，与策略预算口径一致。`；余下 11 条是工作区名 `Personal`、命令 `/models`、中文句里保留的品牌（Claude Code / Codex / Pi / DeepSeek Harness / Hermes Agent）、邮箱日期、已中文化的 tooltip |
| `/console/<org>/models` | 105 | 5 条非模型名 | `List price` → 标价、`Model type` → 模型类型、`Flint 40B enabled` → `Flint 40B 已启用`；其余为模型名 + `已启用`、`Personal`、两条 tooltip |
| `/status` | — | 回归通过 | title「性能下降 · OpenCode 状态」、`lang=zh-CN`、h1「性能下降」、CJK 434、开关 1 个 |

**假阳性教训**：`See all models with GET…` 一直显示英文，探针发现其父链是 `DIV#tabs-cl-13-content-sdk[hidden]`（`checkVisibility()=false`、rect 0×0）——隐藏的 SDK tab 面板不翻译是设计如此（切过去 MutationObserver 会补译），不该算残留。扫描器已按可见性过滤。
