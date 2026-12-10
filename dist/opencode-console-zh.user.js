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

/*!
 * OpenCode Web 汉化 v0.2.29
 * 词库与翻译引擎已打包在本文件中，不依赖任何远程脚本。
 * 词库来源：pooneyy 原版词库（AGPL-3.0）与 Console 官方 zh-CN 词条。
 */

/* ==================== 内置词库 ==================== */
/**
 * OpenCode Web 汉化词库
 *
 * 该文件由 audit/scripts/build-dict.js 生成：
 *   - 保留 pooneyy 原版 v1.3.0 词库与规则（AGPL-3.0）
 *   - 合并 Console 自带的 zh-CN 官方词条（无占位符）
 *   - 从官方带占位符词条生成动态内容规则
 *   - 修复审查中发现的错误规则与占位符
 *   - 补充页面实测缺失文案与动态数值格式
 *
 * 结构：{ "英文原文": "简体中文" }
 */

var OPENCODE_ZH_DICT = {
  " on you": "你",
  " or ": " 或 ",
  " release on GitHub": " 在 GitHub 发布",
  " this month": "（本月）",
  "$0.01 per successful search, billed to the workspace balance and counted toward applicable all-spend budget policies.": "每次成功搜索 $0.01，从工作区余额扣费，并计入适用的全量支出预算策略。",
  "(Optional)": "（可选）",
  "(already added)": "（已添加）",
  "(leave blank to keep current)": "（留空则保持不变）",
  "(opens in a new tab)": "（在新标签页中打开）",
  "(you)": "（你）",
  ", and ": "，且 ",
  ". All rights reserved": "。保留所有权利",
  ". Any app can use pay-as-you-go models, paid from your balance.": "。任何应用都可以使用按量付费模型，费用从你的余额中扣除。",
  ". Each integration's guide says what that deletes.": ". 每个集成的指南都会说明会删除哪些内容。",
  ". Once connected, each agent uses your workspace's models and checks your Tools rules before every tool call.": ". 连接后，每个智能体都使用你工作区的模型，并在每次工具调用前检查你的工具规则。",
  ". Your browser opens; approve the sign-in and pick": "。浏览器会打开；批准登录并选择",
  "/ 1M input": "/ 每百万输入",
  "/member/month": "/人/月",
  "/member/month + applicable tax": "/人/月，另加适用税费",
  "/month": "/月",
  "/month + applicable tax": "/月，另加适用税费",
  "1 change": "1 项变更",
  "1 connection": "1 个连接",
  "1 day selected.": "已选择 1 天。",
  "1 invoice": "1 张账单",
  "1 key": "1 个密钥",
  "1 member": "1 位成员",
  "1 member is": "1 位成员",
  "1 model": "1 个模型",
  "1 request": "1 条请求",
  "1 rule": "1 条规则",
  "1 service account": "1 个服务账号",
  "1 tag": "1 个标签",
  "1 token": "1 个 Token",
  "1 workspace": "1 个工作区",
  "1 year": "1 年",
  "1-hour cache write price": "1 小时缓存写入价格",
  "10K": "10000",
  "1K": "1000",
  "2× input": "输入的 2 倍",
  "4× Go's limits": "4 倍 Go 额度",
  "5-hour": "5 小时",
  "5-hour window": "5 小时窗口",
  "7 days ago": "7 天前",
  "@OpenCode in Slack": "Slack 中的 @OpenCode",
  "A $10,000 monthly workspace cap is confirmed, then the default member cap is lowered from $2,000 to $1,000.": "工作区每月上限 $10,000 已确认，随后默认成员上限从 $2,000 下调至 $1,000。",
  "A Models rule can't keep models from everyone except some. Reserve them for those people in Controls instead, or choose Limited to.": "模型规则无法让除部分人以外的所有人都不能使用模型。请改为在“控制”中为这些人预留，或选择“仅限于”。",
  "A Models rule reserves models for specific members or service accounts, so it can't cover everyone": "模型规则会为特定成员或服务账号预留模型，因此无法覆盖所有人",
  "A curated list includes GLM 5.3 and DeepSeek V4.1 Flash, both 60% off, with GPT-6.1 Sol, Gemini 3.8 Flash, Claude Fable 5.1, and Claude Opus 5.5. Example access switches show which models are enabled in a workspace.": "精选列表包含 GLM 5.3 与 DeepSeek V4.1 Flash（均六折），以及 GPT-6.1 Sol、Gemini 3.8 Flash、Claude Fable 5.1 和 Claude Opus 5.5。示例开关展示工作区中启用了哪些模型。",
  "A group": "一个群组",
  "A member": "一位成员",
  "A member's Go Teams payment needs attention.": "有成员的 Go Teams 付款需要处理。",
  "A new email arrived. Read it before you reply or close the thread.": "收到一封新邮件。回复或关闭对话前请先阅读。",
  "A newer payment came in. Check the amount and confirm again.": "有一笔新的付款到账。请核对金额后再次确认。",
  "A newer top-up came in. Check the amount and confirm again.": "有一笔更新的充值。请核对金额后再次确认。",
  "A payment is in progress. Try again in a few minutes.": "正在处理付款。请稍后重试。",
  "A person reviews every email reply before it's sent": "每封邮件回复，发送前都由人审核",
  "A person reviews the email replies it isn't sure of before they're sent": "没把握的邮件回复，发送前由人审核",
  "A provider and all its models": "一个提供商及其所有模型",
  "A renewal payment is already processing and may still go through.": "一笔续费付款已在处理中，仍可能扣款成功。",
  "A reservation starts with a resource and says who can use it. A policy starts with people and restricts what they can do.": "预留从资源开始，说明谁可以使用它。策略从人员开始，限制他们可以做什么。",
  "A secret key for anywhere else": "可在其他任何环境中使用的密钥",
  "A skill can be limited to groups or to people, not both.": "技能只能限定给群组或成员，不能同时限定两者。",
  "A tax ID needs both a type and a number. Use 3 to 32 letters, digits, spaces, dots, dashes, or slashes in the number.": "税号需要同时填写类型和号码。号码请使用 3 到 32 个字母、数字、空格、点、短横线或斜杠。",
  "A teammate signs in with Google Workspace, their identity is verified, and the Anomaly workspace is ready.": "一位队友使用 Google Workspace 登录，身份通过验证，Anomaly 工作区随即就绪。",
  "A workspace needs at least one owner.": "工作区至少需要一位所有者。",
  "A workspace owner or admin needs to approve the payment for your membership with the bank.": "需要工作区所有者或管理员向银行批准你的成员付款。",
  "A workspace-wide budget always counts everyone together": "覆盖整个工作区的预算始终将所有人合并计算",
  "ACS URL (Callback)": "ACS URL（回调）",
  "AI disclaimer": "AI 免责声明",
  "API": "API",
  "API ID": "API ID",
  "API Key": "API 密钥",
  "API Keys": "API 密钥",
  "API URL": "API URL",
  "API endpoint": "API 端点",
  "API endpoints": "API 端点",
  "API key": "API 密钥",
  "API key expired": "API 密钥已过期",
  "API key expiring": "API 密钥即将过期",
  "API key header": "API 密钥请求头",
  "API key name is required.": "API 密钥名称不能为空。",
  "API keys": "API 密钥",
  "API keys and invitations will be revoked.": "API 密钥和邀请将被撤销。",
  "API request": "API 请求",
  "API token": "API 令牌",
  "Aarav is assigned the Admin role, granting access to manage members, providers, and workspace budgets.": "Aarav 被指派为管理员角色，获得管理成员、提供商和工作区预算的权限。",
  "About Vertex regions": "关于 Vertex 区域",
  "About instructions": "关于指令",
  "About this page": "关于本页",
  "About this refund": "关于此退款",
  "Accept": "Accept",
  "Accepted": "已接受",
  "Accepted at": "接受时间",
  "Accepted by user ID": "接受者用户 ID",
  "Access": "访问权限",
  "Access ended at": "访问结束时间",
  "Access every model in a single interface through the world's largest provider of open source models. Serving 600 trillion tokens a month.": "通过全球最大的开源模型提供商，在一个界面里访问所有模型。每月处理 600 万亿 token。",
  "Access token": "访问令牌",
  "Account": "账户",
  "Account ID": "账户 ID",
  "Account changes": "账号变更",
  "Account mode": "账户模式",
  "Account settings": "账户设置",
  "Accounts in this organizational directory only": "仅限此组织目录中的账户",
  "Across all of these models": "在所有这些模型中",
  "Across all spend": "所有支出",
  "Action": "操作",
  "Action is blocked": "操作已被阻止",
  "Action needed": "需要处理",
  "Actions": "操作",
  "Activate SSO": "启用 SSO",
  "Active": "活跃",
  "Active end": "生效结束",
  "Active filters": "已启用的筛选条件",
  "Active keys": "活跃密钥",
  "Active service key count": "有效的服务密钥数量",
  "Active start": "生效开始",
  "Activity": "动态",
  "Activity breadcrumb": "动态面包屑",
  "Activity log": "动态日志",
  "Activity logs": "动态日志",
  "Activity tab in the Anomaly workspace, with this month's usage and forecast above My usage, Leaderboard, and Billing": "Anomaly 工作区中的「动态」标签页，本月用量和预测显示在「我的用量」「排行榜」和「账单」上方",
  "Actor": "操作者",
  "Actor ID": "操作者 ID",
  "Actor label": "操作者标签",
  "Acts as": "身份",
  "Acts as you for most of what you can do here. It can't pay, change billing or member roles, invite people or create keys.": "以你的身份执行你在这里能做的大部分操作，但不能付款、更改账单或成员角色、邀请成员或创建密钥。",
  "Actual name": "实际名称",
  "Add": "添加",
  "Add API Key": "添加 API 密钥",
  "Add API key": "添加 API 密钥",
  "Add API key dialog with the Anomaly workspace selected": "添加 API 密钥对话框，已选中 Anomaly 工作区",
  "Add Alipay & buy": "使用支付宝充值并购买",
  "Add Alipay to buy credits.": "使用支付宝充值额度。",
  "Add Credential": "添加凭据",
  "Add Custom Provider": "添加自定义提供商",
  "Add IP addresses": "添加 IP 地址",
  "Add Model": "添加模型",
  "Add Policy": "添加策略",
  "Add Route": "添加路由",
  "Add Service Account": "添加服务账号",
  "Add Y to the total workspace credits": "将 Y 添加到工作区总额度",
  "Add a card to buy credits.": "添加银行卡以购买额度。",
  "Add a company name, address, and tax ID to show on your invoices.": "添加公司名称、地址和税号，以便显示在你的发票上。",
  "Add a fallback": "添加备用提供商",
  "Add a model to make it available to your team.": "添加模型后，你的工作区就能使用它。",
  "Add a payment method before you can add credits.": "添加额度前需要先添加支付方式。",
  "Add a payment method before you can add this rule.": "添加此规则前需要先添加支付方式。",
  "Add a payment method to use for billing.": "添加用于账单扣费的支付方式。",
  "Add a person or group": "添加成员或群组",
  "Add a person or group.": "请添加成员或群组。",
  "Add a provider key": "添加提供商密钥",
  "Add a provider to continue.": "请添加提供商以继续。",
  "Add a rule": "添加规则",
  "Add a rule to continue.": "请添加规则以继续。",
  "Add a service account for CI and automations.": "为 CI 和自动化添加服务账号。",
  "Add a skill from the workspace, or write one of its own.": "从工作区添加技能，或为它编写专属技能。",
  "Add a subagent": "添加子智能体",
  "Add a tag to see who this applies to.": "添加标签以查看适用对象。",
  "Add a tool to continue.": "请添加工具以继续。",
  "Add all of your AI providers in one place. Everyone on your team signs in with SSO and gets access to the models you allow, with no API keys to hand out and every request tracked against your budgets.": "在一个地方添加你所有的 AI 提供商。团队每个人通过 SSO 登录，即可访问你允许的模型，无需分发 API key，每次请求都会计入你的预算。",
  "Add an API key for its commands to use.": "添加一个 API 密钥供它的命令使用。",
  "Add an integration": "添加集成",
  "Add an integration to continue.": "请添加集成以继续。",
  "Add another integration": "添加其他集成",
  "Add at least one condition.": "请至少添加一个条件。",
  "Add at least one person.": "请至少添加一位成员。",
  "Add auto-recharge": "添加自动充值",
  "Add card": "添加银行卡",
  "Add card & buy": "添加银行卡并购买",
  "Add comment": "添加评论",
  "Add company details to your invoice": "在发票上添加公司信息",
  "Add condition": "添加条件",
  "Add context for this change": "为此变更添加上下文",
  "Add context price": "添加上下文价格",
  "Add cost tier": "添加成本档位",
  "Add credit": "充值余额",
  "Add credit or use another payment method.": "请充值余额或使用其他付款方式。",
  "Add credits": "充值额度",
  "Add credits to start using paid models. Free models work without credits.": "添加额度即可开始使用付费模型。免费模型无需额度即可使用。",
  "Add details": "添加详情",
  "Add domain": "添加域名",
  "Add effort levels": "添加推理强度级别",
  "Add fallback": "添加回退",
  "Add family": "添加系列",
  "Add filter": "添加筛选条件",
  "Add funds or use another card.": "请往卡中存入资金或使用其他卡。",
  "Add funds or use another payment method.": "请补充资金或使用其他付款方式。",
  "Add image": "添加图片",
  "Add images and files": "添加图片和文件",
  "Add input types": "添加输入类型",
  "Add integration": "添加集成",
  "Add invoice details": "添加发票信息",
  "Add it again in Billing, or use another card.": "请在账单页面重新添加，或使用其他卡。",
  "Add it again in Billing, or use another payment method.": "请在账单页面重新添加，或使用其他付款方式。",
  "Add key": "添加密钥",
  "Add limit": "添加限额",
  "Add maximum": "添加上限",
  "Add members": "添加成员",
  "Add members or service accounts": "添加成员或服务账号",
  "Add minimum": "添加下限",
  "Add model": "添加模型",
  "Add other providers": "添加其他提供商",
  "Add output types": "添加输出类型",
  "Add payment method": "添加支付方式",
  "Add peak hours": "添加高峰时段",
  "Add policy": "添加策略",
  "Add price": "添加价格",
  "Add provider": "添加提供商",
  "Add provider details": "添加提供商详情",
  "Add provider key": "添加提供商密钥",
  "Add reservation": "添加预留",
  "Add route": "添加路由",
  "Add route controls": "添加路由控制",
  "Add rule": "添加规则",
  "Add service account": "添加服务账号",
  "Add service accounts": "添加服务账号",
  "Add service tier": "添加服务等级",
  "Add size": "添加大小",
  "Add skill": "添加技能",
  "Add space separated emails to invite": "输入以空格分隔的邮箱以发送邀请",
  "Add tag": "添加标签",
  "Add the Callback URL shown below to \"Authorized redirect URIs\".": "将下方的 Callback URL 添加到“Authorized redirect URIs”。",
  "Add them from the card in Slack.": "请通过 Slack 中的卡片添加。",
  "Add this URL to your app's allowed redirect URIs in your identity provider.": "在身份提供商中，将此 URL 添加到应用允许的 Redirect URIs。",
  "Add this URL to your app's redirect URIs in your identity provider.": "将此 URL 添加到你身份提供商中应用的重定向 URI。",
  "Add to Slack": "添加到 Slack",
  "Add to group": "添加到群组",
  "Add to invoice": "添加到发票",
  "Add to it instead": "改为添加到其中",
  "Add to your workflow": "添加到你的工作流",
  "Add tool": "添加工具",
  "Add value": "添加值",
  "Add your provider's API key, then connect an app.": "先添加提供商的 API 密钥，再连接应用。",
  "Add-ons": "附加组件",
  "Added": "已添加",
  "Added to balance": "充入余额",
  "Added to every OpenCode session here.": "会添加到这里的每个 OpenCode 会话中。",
  "Adding your payment method…": "正在添加你的付款方式…",
  "Address": "地址",
  "Address line 2": "地址第二行",
  "Adds the Console MCP server to every member’s OpenCode configuration, so they can manage Console from their agent. Each member signs in to it once from OpenCode.": "将 Console MCP 服务器添加到每位成员的 OpenCode 配置中，以便他们可以通过智能体管理 Console。每位成员只需在 OpenCode 中登录一次。",
  "Adds web search to every member’s managed OpenCode configuration. Members can search the public web from their agent.": "为每位成员的受管 OpenCode 配置添加网页搜索功能。成员可以让其智能体搜索公共网页。",
  "Admin": "管理员",
  "Admins": "管理员",
  "Advanced": "高级",
  "Advanced controls": "高级控制",
  "Advice code": "建议代码",
  "Affected services": "受影响的服务",
  "Afghanistan": "阿富汗",
  "After": "之后",
  "After activation, assign users in your provider and add approved email domains below.": "启用后，在身份提供商中分配用户，并在下方添加已批准的邮箱域名。",
  "After creation, copy the Application (client) ID and Directory (tenant) ID.": "创建后，复制应用程序（客户端）ID 和目录（租户）ID。",
  "After saving, download the Google IdP metadata or copy the metadata URL back into the next step.": "保存后，下载 Google IdP 元数据，或将元数据 URL 复制回下一步。",
  "Agent": "智能体",
  "Agent model": "智能体模型",
  "Agent not found": "未找到该智能体",
  "Agent secret": "智能体密钥",
  "Agent trigger": "智能体触发器",
  "Agent waiting for review": "智能体等待审核",
  "Agents": "智能体",
  "Agents stop answering it and its email triggers turn off. Its emails, drafts and ratings are deleted.": "智能体将停止回复此邮箱，它的邮件触发器也会关闭。其邮件、草稿和评分将被删除。",
  "Agreement": "协议",
  "Agreement ID": "协议 ID",
  "Agreement revision": "协议版本",
  "Albania": "阿尔巴尼亚",
  "Algeria": "阿尔及利亚",
  "Alipay": "支付宝",
  "All": "全部",
  "All API keys": "全部 API 密钥",
  "All activity": "所有动态",
  "All areas": "全部",
  "All but these": "除这些外全部",
  "All changes": "全部变更",
  "All fibers interrupted without error": "所有纤程已中断，且未发生错误",
  "All invoices": "全部发票",
  "All labels": "所有标签",
  "All matching": "所有匹配项",
  "All matching models": "所有匹配的模型",
  "All members": "所有成员",
  "All members and service accounts combined": "所有成员和服务账号合计",
  "All members combined": "所有成员合计",
  "All members except": "除以下成员外的所有成员",
  "All members except these members": "除这些成员外的所有成员",
  "All members except those tagged": "除带有以下标签的成员外的所有成员",
  "All models": "所有模型",
  "All models & tools": "全部模型与工具",
  "All providers": "所有提供商",
  "All requests": "全部请求",
  "All rules": "全部规则",
  "All runs": "全部运行记录",
  "All service accounts combined": "所有服务账号合计",
  "All service accounts except": "除以下项外的所有服务账号",
  "All service accounts except these": "除这些外的所有服务账号",
  "All spend": "全部支出",
  "All systems operational": "所有系统运行正常",
  "All team keys": "全部工作区密钥",
  "All team keys except some": "除部分外的所有工作区密钥",
  "All the features in Console are provided at no charge. You only pay if you choose to use inference hosted by OpenCode, or buy a Go subscription for yourself or your team.": "控制台的所有功能均免费提供。只有在你选择使用 OpenCode 托管的推理，或为自己或团队购买 Go 订阅时才需要付费。",
  "All time": "全部时间",
  "All tools and skills": "全部工具与技能",
  "All updates": "全部更新",
  "All versions": "所有版本",
  "All workspaces": "所有工作区",
  "Allow": "允许",
  "Allow Go models that require consent to train on your requests.": "允许需要同意才能使用你的请求进行训练的 Go 模型。",
  "Allow always": "始终允许",
  "Allow any IP address": "允许任何 IP 地址",
  "Allow each": "允许每位",
  "Allow free endpoints that train on request data": "允许使用请求数据训练的免费端点",
  "Allow members to use free models from this provider.": "允许成员使用此提供商的免费模型。",
  "Allow once": "仅允许一次",
  "Allow paid endpoints that train on request data": "允许使用请求数据训练的付费端点",
  "Allow unverified email": "允许未验证邮箱",
  "Allow workspace administrators to install and manage the OpenCode Slack agent.": "允许工作区管理员安装和管理 OpenCode Slack 智能体。",
  "Allowed": "已允许",
  "Allowed Callback URLs": "允许的回调 URL",
  "Allowed IP addresses": "允许的 IP 地址",
  "Allowed IPs": "允许的 IP 地址",
  "Allowed regions": "允许的区域",
  "Already have an account?": "已经有账户了？",
  "Already notified": "已通知过",
  "Always loads": "始终加载",
  "Always on": "始终开启",
  "Always reasons": "始终进行推理",
  "American Samoa": "美属萨摩亚",
  "Amount": "金额",
  "Amount (USD)": "金额（美元）",
  "Amount dollars": "金额（美元）",
  "Amount in USD": "美元金额",
  "Amount minor": "金额（最小单位）",
  "Amount paid": "已付金额",
  "An empty list removes every IP address.": "清空列表会移除所有 IP 地址。",
  "An invoice is overdue. Requests are paused until it's paid.": "有一张发票已逾期。付清前请求将暂停。",
  "An unexpected error occurred": "发生意外错误",
  "Andorra": "安道尔",
  "Angola": "安哥拉",
  "Anguilla": "安圭拉",
  "Another app": "其他应用",
  "Another rule already decides what serves some of these models.": "其中部分模型的提供方已由另一条规则决定。",
  "Answer in this channel": "在此频道中回复",
  "Answers in": "回复范围",
  "Antarctica": "南极洲",
  "Anthropic": "Anthropic",
  "Anthropic Compatible": "Anthropic 兼容",
  "Anthropic bills your Claude organization for usage on this provider. An owner, admin, or billing admin of that organization must approve. Connecting replaces the provider's API key and keeps its models and settings.": "Anthropic 会向你的 Claude 组织收取此提供商的用量费用，需要该组织的所有者、管理员或账单管理员批准。连接后会替换此提供商的 API 密钥，并保留其模型和设置。",
  "Anthropic, OpenAI, and Google connect in sequence, making their 88 models available in the workspace.": "Anthropic、OpenAI 和 Google 依次连接，使它们的 88 个模型可在工作区中使用。",
  "Antigua & Barbuda": "安提瓜和巴布达",
  "Any": "任意",
  "Any Ping user with an email address and access to this app in PingOne can now sign in.": "在 PingOne 中有邮箱地址且可访问此应用的 Ping 用户，现在都可以登录了。",
  "Any app can use pay-as-you-go models, paid from your balance.": "任何应用都可以使用按量付费模型，费用从你的余额中扣除。",
  "Any branch or tag": "任意分支或标签",
  "Any input price": "任意输入价格",
  "Any model": "任意模型",
  "Any models": "任意模型",
  "Any price": "任意价格",
  "Any time": "不限时间",
  "Any vendor": "任意提供商",
  "Anyone can use every provider, model and extension until you reserve one.": "在你预留之前，所有人都可以使用所有提供商、模型和扩展。",
  "Anyone can use every provider, model and integration until you reserve one.": "在你预留之前，任何人都可以使用所有提供商、模型和集成。",
  "Anyone who signs in with SSO from a verified domain joins this team as a member.": "使用已验证域名通过 SSO 登录的人，都会以成员身份加入此工作区。",
  "App": "应用",
  "App referrer": "应用来源",
  "App sign-in": "应用登录",
  "App title": "应用标题",
  "Appearance": "外观",
  "Application": "应用",
  "Applies to": "适用于",
  "Applies to every agent.": "适用于所有智能体。",
  "Applies to future invoices": "适用于之后的发票",
  "Applies to the providers picked here, as this workspace's OpenCode config names them, in OpenCode v2.": "适用于在此处选择的提供商，名称与该工作区 OpenCode 配置中的一致（OpenCode v2）。",
  "Apply": "应用",
  "Approval": "审批",
  "Approval needed": "需要审批",
  "Approval reason": "审批原因",
  "Approvals": "审批",
  "Approve": "批准",
  "Approve in Tailscale": "在 Tailscale 中批准",
  "Approve sign-in": "批准登录",
  "Approved": "已批准",
  "Approved by email": "审批人邮箱",
  "Approved by user ID": "审批人用户 ID",
  "Approved, but its outcome is unknown": "已批准，但结果未知",
  "Approved, but the call failed": "已批准，但调用失败",
  "Apps that don't send a session ID can't use Go models.": "不发送会话 ID 的应用无法使用 Go 模型。",
  "Apr": "4 月",
  "April": "4 月",
  "Argentina": "阿根廷",
  "Armenia": "亚美尼亚",
  "Artifact not found": "未找到 Artifact",
  "Artifacts are HTML pages your team shares for comments. Ask OpenCode to share a folder, or run this in a terminal.": "Artifacts 是工作区共享出来收集评论的 HTML 页面。让 OpenCode 分享一个文件夹，或在终端中运行此命令。",
  "Aruba": "阿鲁巴",
  "As of": "截至",
  "Ascending": "升序",
  "Ascension Island": "阿森松岛",
  "Ask": "提问",
  "Ask OpenCode anything. Usage and logs show up here within seconds.": "有任何问题，尽管问 OpenCode。使用情况和日志将在几秒钟内显示在这里。",
  "Ask a question": "输入问题",
  "Ask a workspace admin to add a payment method in Billing.": "请让工作区管理员在账单中添加付款方式。",
  "Ask an admin to add it.": "请让管理员添加它。",
  "Ask couldn't answer right now.": "暂时无法回答。",
  "Ask them if a model you need isn't available.": "如果你需要的模型不可用，请咨询他们。",
  "Ask us anything. We'll reply by email.": "有任何问题尽管问。我们会通过邮件回复。",
  "Ask your admin to remove you, or contact": "请让管理员移除你，或联系",
  "Ask your coding agent anything. Usage and logs show up here within seconds.": "向你的编码智能体提出任何问题。用量和日志会在几秒内显示在这里。",
  "Asks": "审批",
  "Assign Owner, Admin, or Member. Admins manage models, providers, and budgets; members use what's been enabled for them.": "指派所有者、管理员或成员。管理员管理模型、提供商和预算；成员使用为其启用的内容。",
  "At": "时间",
  "At least 10 characters": "至少 10 个字符",
  "Attachment": "附件",
  "Attachments": "附件",
  "Attempt": "尝试",
  "Attempt ID": "尝试 ID",
  "Attempt type": "尝试类型",
  "Attempt › Amount": "尝试 › 金额",
  "Attempt › Attempt type": "尝试 › 尝试类型",
  "Attempt › Caller idempotency key": "尝试 › 调用方幂等键",
  "Attempt › Client secret": "尝试 › 客户端密钥",
  "Attempt › Collection strategy": "尝试 › 催收策略",
  "Attempt › Created at": "尝试 › 创建时间",
  "Attempt › Failure reason": "尝试 › 失败原因",
  "Attempt › ID": "尝试 › ID",
  "Attempt › Invoice number": "尝试 › 账单编号",
  "Attempt › Lifecycle applied at": "尝试 › 生命周期生效时间",
  "Attempt › Org ID": "尝试 › 组织 ID",
  "Attempt › Payment amount minor": "尝试 › 支付金额（最小单位）",
  "Attempt › Payment currency": "尝试 › 支付货币",
  "Attempt › Payment flow": "尝试 › 支付流程",
  "Attempt › Payment method ID": "尝试 › 支付方式 ID",
  "Attempt › Product revision": "尝试 › 产品版本",
  "Attempt › Receipt URL": "尝试 › 收据 URL",
  "Attempt › Refunded amount minor": "尝试 › 退款金额（最小单位）",
  "Attempt › Refunded at": "尝试 › 退款时间",
  "Attempt › Renewal failure applied at": "尝试 › 续订失败生效时间",
  "Attempt › Settled at": "尝试 › 结算时间",
  "Attempt › Status": "尝试 › 状态",
  "Attempt › Stripe checkout session ID": "尝试 › Stripe 结账会话 ID",
  "Attempt › Stripe credit note ID": "尝试 › Stripe 贷记单 ID",
  "Attempt › Stripe invoice ID": "尝试 › Stripe 账单 ID",
  "Attempt › Stripe payment intent ID": "尝试 › Stripe 支付意图 ID",
  "Attempt › Stripe refund ID": "尝试 › Stripe 退款 ID",
  "Attempt › Tax minor": "尝试 › 税费（最小单位）",
  "Attempt › Updated at": "尝试 › 更新时间",
  "Attempts": "尝试次数",
  "Attempts per connection must be between 1 and 10.": "每个连接的尝试次数必须在 1 到 10 之间。",
  "Audience": "受众",
  "Audio": "音频",
  "Audit": "审计",
  "Audit details": "审计详情",
  "Audit log": "审计日志",
  "Audit logs": "审计日志",
  "Audit recording has not started.": "审计录制尚未开始。",
  "Aug": "8 月",
  "August": "8 月",
  "Australia": "澳大利亚",
  "Austria": "奥地利",
  "Auth": "认证",
  "Auth header name": "认证请求头名称",
  "Auth mode": "认证模式",
  "Auth0 Domain": "Auth0 域",
  "Authentication": "认证",
  "Authentication > Authentication Policies": "身份验证 > 身份验证策略",
  "Authentication history": "认证记录",
  "Authentication history…": "认证记录…",
  "Author": "作者",
  "Authorization endpoint": "授权端点",
  "Authorization response iss parameter supported": "支持授权响应 iss 参数",
  "Authorize payment": "授权付款",
  "Authorized redirect URIs": "已授权的重定向 URI",
  "Auto": "自动",
  "Auto recharge": "自动充值",
  "Auto recharge amount": "自动充值金额",
  "Auto recharge disabled": "自动充值已禁用",
  "Auto recharge enabled": "自动充值已启用",
  "Auto recharge failure reason": "自动充值失败原因",
  "Auto recharge pending": "自动充值待处理",
  "Auto recharge recharge amount dollars": "自动充值充值金额（美元）",
  "Auto recharge threshold": "自动充值阈值",
  "Auto recharge threshold dollars": "自动充值阈值（美元）",
  "Auto recharge › Enabled": "自动充值 › 已启用",
  "Auto recharge › Failure reason": "自动充值 › 失败原因",
  "Auto recharge › Pending": "自动充值 › 待处理",
  "Auto recharge › Recharge amount dollars": "自动充值 › 充值金额（美元）",
  "Auto recharge › Threshold dollars": "自动充值 › 阈值（美元）",
  "Auto top-up": "自动充值",
  "Auto top-up amount in USD": "自动充值金额（美元）",
  "Auto top-up charges this default payment method. If you remove it, auto top-up moves to your next saved payment method, or turns off if none can top up.": "自动充值会从这个默认付款方式扣款。移除后，自动充值会改用你下一个已保存的付款方式，若都无法充值则会关闭。",
  "Auto top-up failed": "自动充值失败",
  "Auto top-up failed. Check your payment method.": "自动充值失败。请检查你的付款方式。",
  "Auto top-up is off.": "自动充值已关闭。",
  "Auto top-up trigger in USD": "自动充值触发余额（美元）",
  "Auto-recharge": "自动充值",
  "Auto-recharge amount in USD": "自动充值金额（美元）",
  "Auto-recharge disabled": "自动充值已禁用",
  "Auto-recharge enabled": "自动充值已启用",
  "Auto-recharge failed": "自动充值失败",
  "Auto-recharge off": "自动充值关闭",
  "Auto-recharge trigger in USD": "自动充值触发值（美元）",
  "Auto-recharging…": "正在自动充值…",
  "Auto-reload": "自动充值",
  "Automatic": "自动",
  "Automatic top-up": "自动充值",
  "Automatically enable models added to this provider in the future.": "自动启用此提供商将来添加的模型。",
  "Automatically enable new models": "自动启用新模型",
  "Available": "可用额度",
  "Available balance": "可用余额",
  "Available count": "可用数量",
  "Available credit": "可用额度",
  "Available credits": "可用额度",
  "Available with pay-as-you-go billing.": "适用于按量付费计费。",
  "Available workspaces": "可用的工作区",
  "Avatar": "头像",
  "Avatar URL": "头像 URL",
  "Avatar actions": "头像操作",
  "Avatar key": "头像标识",
  "Avatar not updated": "头像未更新",
  "Average": "平均",
  "Average cost": "平均成本",
  "Average daily use so far, extrapolated to when the allowance resets": "按目前平均每日用量推算至限额重置时的用量",
  "Azerbaijan": "阿塞拜疆",
  "Back": "返回",
  "Back soon.": "即将恢复。",
  "Back to latest": "返回最新",
  "Back to log in": "返回登录",
  "Back to workspace": "返回工作区",
  "Backspace": "退格键",
  "Bad gateway": "网关错误",
  "Bad request": "请求错误",
  "Bahamas": "巴哈马",
  "Bahrain": "巴林",
  "Balance": "余额",
  "Balance empty": "余额已用完",
  "Balance top-up": "余额充值",
  "Balance topped up": "余额已充值",
  "Bangladesh": "孟加拉国",
  "Bank approval needed": "需要银行批准",
  "Barbados": "巴巴多斯",
  "Base": "基础",
  "Base URL": "基础 URL",
  "Base URL input": "基础 URL 输入",
  "Base URL input path cannot contain a query or fragment": "基础 URL 的输入路径不能包含查询参数或片段",
  "Baseline": "基准值",
  "Basic SAML Configuration.": "基本 SAML 配置。",
  "Before": "之前",
  "Before deletion": "删除前",
  "Belarus": "白俄罗斯",
  "Belgium": "比利时",
  "Belize": "伯利兹",
  "Benefits of models in Console": "Console 中模型的优势",
  "Benin": "贝宁",
  "Bermuda": "百慕大",
  "Bhutan": "不丹",
  "Billed on your invoice": "计入你的发票",
  "Billing": "账单",
  "Billing & invoices": "账单与发票",
  "Billing / Credits": "账单 / 额度",
  "Billing / Payment": "账单 / 付款",
  "Billing detail": "账单详情",
  "Billing details": "账单详情",
  "Billing drawer": "账单抽屉",
  "Billing drawer available": "账单面板可用",
  "Billing is handled by your admin": "计费由你的管理员负责",
  "Billing mode": "计费模式",
  "Billing mode, Leaderboard visible to members, Member skill publishing": "计费模式、排行榜对成员可见、成员技能发布",
  "Billing settings": "账单设置",
  "Billing source": "计费来源",
  "Billing unavailable": "账单不可用",
  "Billing › Available": "账单 › 可用额度",
  "Billing › Balance": "账单 › 余额",
  "Billing › Billing mode": "账单 › 账单模式",
  "Billing › Can enable auto recharge": "账单 › 可启用自动充值",
  "Billing › Can purchase credits": "账单 › 可购买额度",
  "Billing › Credit limit": "账单 › 额度上限",
  "Billing › Mode": "账单 › 模式",
  "Binary content": "二进制内容",
  "Binary file": "二进制文件",
  "Block for…": "禁止…使用",
  "Block models": "禁用模型",
  "Block models…": "禁用模型…",
  "Blocked": "已阻止",
  "Blocked at": "封禁时间",
  "Blocked by policy": "已被策略禁止",
  "Blocked by policy, so OpenCode can't use it.": "已被策略禁止，OpenCode 无法使用。",
  "Blocked by policy.": "已被策略禁止。",
  "Body": "正文",
  "Body override": "正文覆盖",
  "Bolivia": "玻利维亚",
  "Bosnia & Herzegovina": "波斯尼亚和黑塞哥维那",
  "Botswana": "博茨瓦纳",
  "Bouvet Island": "布韦岛",
  "Box actions": "Box 操作",
  "Branch": "分支",
  "Branch changes": "分支变更",
  "Brand": "品牌",
  "Brazil": "巴西",
  "Breadcrumb": "面包屑",
  "Breakdown by user for the selected range.": "所选时间范围内按用户的明细。",
  "Bring the agents your team already uses": "接入团队已在用的智能体",
  "Bring your own provider": "使用自己的提供商",
  "British Indian Ocean Territory": "英属印度洋领地",
  "British Virgin Islands": "英属维尔京群岛",
  "Browse add-ons": "浏览附加组件",
  "Browse models": "浏览模型",
  "Brunei": "文莱",
  "Bucket": "桶",
  "Budget": "预算",
  "Budget limits must be a whole number of cents": "预算限额必须是整数美分",
  "Budget policies": "预算策略",
  "Budget reached": "已达到预算",
  "Budgets": "预算",
  "Building": "生成中",
  "Building image": "正在构建镜像",
  "Built for larger, demanding projects": "为更大、要求更高的项目而生",
  "Built in": "内置",
  "Built-in connections cannot be modified": "内置连接无法修改",
  "Built-in tools": "内置工具",
  "Bulgaria": "保加利亚",
  "Burkina Faso": "布基纳法索",
  "Burundi": "布隆迪",
  "Business reference": "业务参考号",
  "Buy credits": "购买额度",
  "By day": "按天",
  "By model": "按模型",
  "By person": "按成员",
  "By person or by model": "按成员或按模型",
  "By signing up, you agree to our": "注册即表示你同意我们的",
  "By signing up, you agree to our ": "注册即表示你同意我们的 ",
  "CI Pipeline": "CI 流水线",
  "Cache": "缓存",
  "Cache Read": "缓存读取",
  "Cache Write": "缓存写入",
  "Cache read": "缓存读取",
  "Cache read price": "缓存读取价格",
  "Cache read tokens": "缓存读取 token 数",
  "Cache write": "缓存写入",
  "Cache write (1h)": "缓存写入（1 小时）",
  "Cache write price": "缓存写入价格",
  "Cache write1h tokens": "1 小时缓存写入 Token",
  "Cache write5m tokens": "5 分钟缓存写入 Token",
  "Cached tokens": "缓存 Token",
  "Calculating": "计算中",
  "Callback URL": "回调 URL",
  "Caller": "调用方",
  "Caller idempotency key": "调用方幂等键",
  "Caller › Email": "调用方 › 电子邮箱",
  "Caller › Permissions": "调用方 › 权限",
  "Caller › Role": "调用方 › 角色",
  "Caller › User ID": "调用方 › 用户 ID",
  "Caller › Workspace": "调用方 › 工作区",
  "Caller › Workspace › ID": "调用方 › 工作区 › ID",
  "Caller › Workspace › Name": "调用方 › 工作区 › 名称",
  "Cambodia": "柬埔寨",
  "Cameroon": "喀麦隆",
  "Can I cancel?": "可以随时取消吗？",
  "Can I get a refund?": "可以退款吗？",
  "Can I read this status programmatically?": "能否通过程序读取此状态页？",
  "Can I top up credit?": "可以充值额度吗？",
  "Can I use Go with other coding agents?": "可以在其他编码智能体里使用 Go 吗？",
  "Can change spend limits and providers, call MCP servers, and read members, usage and the audit log. It can't create keys, manage members or change billing.": "可以更改消费上限和提供商、调用 MCP 服务器，并查看成员、用量和审计日志。不能创建密钥、管理成员或更改账单。",
  "Can enable auto recharge": "可启用自动充值",
  "Can invite members and manage plan, credit, payments, and billing.": "可以邀请成员，并管理套餐、额度、付款和账单。",
  "Can purchase credits": "可购买额度",
  "Can use": "可使用",
  "Can use OpenCode.": "可以使用 OpenCode。",
  "Can we keep our existing providers, and do we have to use OpenCode's inference?": "我们能保留现有的提供商吗？必须使用 OpenCode 的推理吗？",
  "Can't leave as owner": "作为所有者不能离开",
  "Can't run": "无法运行",
  "Can't use": "无法使用",
  "Canada": "加拿大",
  "Canary Islands": "加纳利群岛",
  "Cancel": "取消",
  "Cancel Setup": "取消设置",
  "Cancel and refund": "取消并退款",
  "Cancel and request a refund": "取消并申请退款",
  "Cancel any time": "随时取消",
  "Cancel at period end": "周期末取消",
  "Cancel now and refund your payment": "立即取消并退还你的付款",
  "Cancel renewal": "取消续订",
  "Cancel renewal…": "取消续订…",
  "Cancel subscription": "取消订阅",
  "Cancel subscription…": "取消订阅…",
  "Cancel this box's renewal?": "取消这个 Box 的续订？",
  "Cancelled": "已取消",
  "Cancelled by support": "已被支持团队取消",
  "Cannot assign a role that exceeds your own": "不能分配高于你自身角色的权限",
  "Cannot change a member whose role exceeds your own": "不能修改角色高于你自身的成员",
  "Cannot remove the last owner": "不能移除唯一的所有者",
  "Canonical": "规范名称",
  "Cap spend for the workspace or each member.": "工作空间或每位成员的容量开销",
  "Capabilities": "能力",
  "Capabilities › Attachment": "能力 › 附件",
  "Capabilities › Input types": "能力 › 输入类型",
  "Capabilities › Output types": "能力 › 输出类型",
  "Capabilities › Reasoning": "能力 › 推理",
  "Capabilities › Temperature": "能力 › 温度",
  "Capabilities › Tool call": "能力 › 工具调用",
  "Cape Verde": "佛得角",
  "Card": "银行卡",
  "Card authorization failed": "银行卡授权失败",
  "Card exp month": "卡片有效期（月）",
  "Card exp year": "卡片有效期（年）",
  "Caribbean Netherlands": "荷属加勒比区",
  "Case-insensitive match": "不区分大小写匹配",
  "Catalog key": "目录键",
  "Catalog slug": "目录标识",
  "Cayman Islands": "开曼群岛",
  "Central African Republic": "中非共和国",
  "Cents": "美分",
  "Certificate": "证书",
  "Ceuta & Melilla": "休达及梅利利亚",
  "Chad": "乍得",
  "Challenge token": "验证令牌",
  "Change": "更改",
  "Change details": "更改详情",
  "Change password": "修改密码",
  "Change payment method": "更改付款方式",
  "Change percent": "变化百分比",
  "Change role": "更改角色",
  "Change the password you use to log in.": "更改你用于登录的密码。",
  "Change the password you use to sign in.": "更改你用于登录的密码。",
  "Changed": "已更改",
  "Changed at": "更改时间",
  "Changed by": "更改人",
  "Changelog": "更新日志",
  "Changes": "变更",
  "Changes apply right away to every key on this account.": "更改将立即应用于此账户上的每个密钥。",
  "Changes apply right away to every key.": "更改会立即应用到所有密钥。",
  "Changing your password signs you out on your other devices and browsers.": "更改密码将使你在其他设备和浏览器上的登录状态失效。",
  "Channel settings": "频道设置",
  "Charge": "扣款",
  "Charged to": "扣费对象",
  "Chart grouping": "图表分组",
  "Chart legend": "图表图例",
  "Chart metric": "图表指标",
  "Chat": "对话",
  "Chat Completions": "Chat Completions",
  "Check again": "再次检查",
  "Check it matches your app.": "请确认与应用中显示的一致。",
  "Check it matches your terminal.": "请确认与终端中显示的一致。",
  "Check the details, then activate SSO.": "请检查详情，然后启用 SSO。",
  "Check the link, or open the group from People.": "请检查链接，或从成员页面打开该群组。",
  "Check who a policy covers and what they’ve spent.": "查看策略覆盖了哪些对象及其支出情况。",
  "Check your current password and try again.": "请检查当前密码并重试。",
  "Check your invoice details and try again.": "请检查账单详情并重试。",
  "Check your payment method so your balance doesn't run out.": "请检查付款方式，以免余额用完。",
  "Checked on every request, from any client or API key.": "每次请求都会检查，无论来自哪个客户端或 API 密钥。",
  "Checking limits…": "正在检查限额…",
  "Checking one-time credit availability.": "正在检查一次性额度是否可用。",
  "Checking progress…": "正在检查进度…",
  "Checking who this affects…": "正在检查影响范围…",
  "Checkout URL": "结账 URL",
  "Checkout cancelled. No credits were purchased.": "结账已取消。未购买任何额度。",
  "Checkout cancelled. Your balance didn't change.": "已取消结账。你的余额没有变化。",
  "Chile": "智利",
  "China": "中国",
  "Choose Restricted (Models: Request) for inference-only keys.": "对于仅用于推理的密钥，请选择 Restricted（模型：请求）。",
  "Choose a GitHub account": "选择 GitHub 账号",
  "Choose a connection to continue.": "请选择连接以继续。",
  "Choose a model": "选择模型",
  "Choose a new password": "选择新密码",
  "Choose a payment method to keep renewing.": "选择用于继续续订的支付方式。",
  "Choose a protocol first, then pick your identity provider.": "请先选择协议，然后选择你的身份提供商。",
  "Choose a provider": "选择提供商",
  "Choose a target to see the members this policy affects": "选择目标以查看受此策略影响的成员",
  "Choose a workspace.": "请选择工作区。",
  "Choose access to at least one resource.": "请至少选择一个资源的访问权限。",
  "Choose agent": "选择智能体",
  "Choose at least one model": "请至少选择一个模型",
  "Choose built-in tools": "选择内置工具",
  "Choose connection": "选择连接",
  "Choose fewer than everyone and every team key.": "请选择少于所有人和所有工作区密钥的范围。",
  "Choose from the providers this workspace links.": "从此工作区关联的提供商中选择。",
  "Choose group": "选择群组",
  "Choose groups or people": "选择群组或成员",
  "Choose how to pay": "选择支付方式",
  "Choose integrations": "选择集成",
  "Choose integrations dialog with GitHub, Hosted Web Search, and Linear selected": "选择集成对话框，已选中 GitHub、Hosted Web Search 和 Linear",
  "Choose members": "选择成员",
  "Choose members to preview this policy.": "选择成员以预览此策略。",
  "Choose members to see who this applies to.": "选择成员以查看适用对象。",
  "Choose model": "选择模型",
  "Choose model variant": "选择模型变体",
  "Choose models": "选择模型",
  "Choose models and a connection to preview this route.": "选择模型和连接以预览此路由。",
  "Choose models dialog listing six models that cost $3 or more per million input tokens": "选择模型对话框，列出了六个每百万输入 Token 成本 3 美元及以上的模型",
  "Choose only groups, or only people.": "只能选择群组，或只能选择成员。",
  "Choose payment method": "选择付款方式",
  "Choose people": "选择成员",
  "Choose providers": "选择提供商",
  "Choose service accounts": "选择服务账号",
  "Choose service accounts to preview this policy.": "选择服务账号以预览此策略。",
  "Choose service accounts to see who this applies to.": "选择服务账号以查看适用对象。",
  "Choose tags to preview this policy.": "选择标签以预览此策略。",
  "Choose team keys": "选择工作区密钥",
  "Choose the integration to reserve.": "选择要预留的集成。",
  "Choose the models to reserve.": "选择要预留的模型。",
  "Choose the provider to reserve.": "选择要预留的提供商。",
  "Choose the team this sign-in is for.": "选择这次登录要用的工作区。",
  "Choose tools and skills": "选择工具和技能",
  "Choose whether Console follows the system, light, or dark theme.": "选择控制台跟随系统、浅色还是深色主题。",
  "Choose whether models can train on your requests.": "选择模型是否可以用你的请求进行训练。",
  "Choose which models can train on your requests and where they run.": "选择哪些模型可以用你的请求进行训练，以及模型在哪里运行。",
  "Choose which regions your requests run in and whether any model can train on your data. Zero retention by default, with some": "可选择请求在哪些区域运行，以及是否允许模型用你的数据训练。默认零保留，",
  "Choose who": "选择对象",
  "Choose who a policy applies to, then limit or block the models they can use, cap what they can spend, or restrict what their OpenCode may use.": "选择策略适用的对象，然后限制或阻止其可使用的模型，设定其消费上限，或限制其 OpenCode 可使用的内容。",
  "Choose who a policy applies to, then reserve models for them, cap what they can spend, or limit what their OpenCode may use.": "选择策略适用的成员，然后为其预留模型、设置消费上限，或限制其 OpenCode 可使用的内容。",
  "Choose who can use these models. Anyone named by a reservation covering them can use them; no one else can, however they reach them.": "选择谁可以使用这些模型。被预留覆盖的成员可以使用它们；其他人无论通过何种方式都无法使用。",
  "Choose who can use this provider's models. Anyone named by one of its reservations can use them; no one else can.": "选择谁可以使用该提供商的模型。任何被其某项预留指定的人都可以使用它们，除此之外其他任何人都不能。",
  "Choose who can use this provider. With no one chosen, everyone can use it.": "选择可以使用这个提供商的人。如果不选择任何人，所有人都可以使用。",
  "Choose who it applies to.": "请选择适用对象。",
  "Choose who these models are reserved for.": "选择为哪些成员预留这些模型。",
  "Choose who this applies to and add a rule to preview it.": "选择适用对象并添加规则以预览。",
  "Choose who this extension is reserved for.": "选择为哪些成员预留此扩展。",
  "Choose who this integration is reserved for.": "选择为哪些成员预留此集成。",
  "Choose…": "选择…",
  "Christmas Island": "圣诞岛",
  "City": "城市",
  "Claim conditions": "声明条件",
  "Claude Code, Codex, Pi, DeepSeek Harness and Hermes Agent connect to your workspace with one command. Each developer's agent then uses the models you allow, counts against your budgets and checks your Tools rules before every tool call. Member pages show which agent each person runs and which rules it enforces.": "Claude Code、Codex、Pi、DeepSeek Harness 和 Hermes Agent 用一条命令即可连接到你的工作区。之后每位开发者的智能体都会使用你允许的模型、计入你的预算，并在每次工具调用前检查你的工具规则。成员页面会显示每个人运行哪个智能体、执行哪些规则。",
  "Claude organizations billed through AWS, Google Cloud, or Azure can't connect; use an API key instead.": "通过 AWS、Google Cloud 或 Azure 计费的 Claude 组织无法连接，请改用 API 密钥。",
  "Clear": "清除",
  "Clear filter": "清除筛选条件",
  "Clear filters": "清除筛选条件",
  "Clear model selection": "清除模型选择",
  "Clear search": "清除搜索",
  "Cleared": "已清除",
  "Click \"Create Credentials\" > \"OAuth client ID\".": "点击 \"Create Credentials\" > \"OAuth client ID\"",
  "Click \"New application\" > \"Create your own application\" > select \"Non-gallery\".": "点击“New application” > “Create your own application”，选择“Non-gallery”。",
  "Click \"New registration\".": "点击“New registration”。",
  "Client": "客户端",
  "Client ID": "客户端 ID",
  "Client ID issued at": "客户端 ID 颁发时间",
  "Client Secret": "客户端密钥",
  "Client Secret Post": "Client Secret Post（客户端密钥回传）",
  "Client name": "客户端名称",
  "Client secret": "客户端密钥",
  "Client status unavailable": "客户端状态不可用",
  "Client uri": "客户端 URI",
  "Clients": "客户端",
  "Clipperton Island": "克利珀顿岛",
  "Close": "关闭",
  "Close billing drawer": "关闭账单抽屉",
  "Close integration entry": "关闭集成条目",
  "Close member preview": "关闭成员预览",
  "Close member search": "关闭成员搜索",
  "Close panel": "关闭面板",
  "Close search": "关闭搜索",
  "Close tab": "关闭标签页",
  "Close toast": "关闭提示",
  "Close without copying": "不复制直接关闭",
  "Close without reply": "不回复直接关闭",
  "Closed": "已关闭",
  "Cloud config": "云配置",
  "Cocos (Keeling) Islands": "科科斯（基林）群岛",
  "Code": "代码",
  "Code challenge": "代码挑战",
  "Code challenge method": "代码挑战方法",
  "Code challenge methods supported": "支持的代码挑战方法",
  "Code mode": "代码模式",
  "Code verifier": "代码验证器",
  "Coding agent": "编码智能体",
  "Collapse": "收起",
  "Collapse all": "全部收起",
  "Collapse guide": "折叠指南",
  "Collapse message": "收起消息",
  "Collapse sections": "收起各节",
  "Collection strategy": "催收策略",
  "Colombia": "哥伦比亚",
  "Color scheme": "配色方案",
  "Commands": "命令",
  "Comment": "评论",
  "Comment on ": "评论 ",
  "Commenting on ": "正在评论 ",
  "Community": "社区",
  "Comoros": "科摩罗",
  "Company SSO": "公司 SSO",
  "Company details": "公司信息",
  "Company email": "公司邮箱",
  "Company name": "公司名称",
  "Compare limits": "比较额度",
  "Compatibility": "兼容性",
  "Competitive pricing": "有竞争力的价格",
  "Complete these PingOne steps, then save the connection.": "完成以下 PingOne 步骤，然后保存连接。",
  "Complete these PingOne steps, then save.": "完成以下 PingOne 步骤，然后保存。",
  "Complete this policy to check limits.": "完善此策略以检查限额。",
  "Completed": "已完成",
  "Config": "配置",
  "Config key": "配置键",
  "Config › API ID": "配置 › API ID",
  "Config › Capabilities": "配置 › 能力",
  "Config › Capabilities › Attachment": "配置 › 能力 › 附件",
  "Config › Capabilities › Input": "配置 › 能力 › 输入",
  "Config › Capabilities › Interleaved": "配置 › 能力 › 交错",
  "Config › Capabilities › Output": "配置 › 能力 › 输出",
  "Config › Capabilities › Reasoning": "配置 › 能力 › 推理",
  "Config › Capabilities › Temperature": "配置 › 能力 › 温度",
  "Config › Capabilities › Tools": "配置 › 能力 › 工具",
  "Config › Cost tiers": "配置 › 成本层级",
  "Config › Enabled": "配置 › 已启用",
  "Config › Family": "配置 › 系列",
  "Config › Limits": "配置 › 限额",
  "Config › Limits › Context": "配置 › 限额 › 上下文",
  "Config › Limits › Input": "配置 › 限额 › 输入",
  "Config › Limits › Output": "配置 › 限额 › 输出",
  "Config › Name": "配置 › 名称",
  "Config › Request": "配置 › 请求",
  "Config › Request › Body": "配置 › 请求 › 正文",
  "Config › Request › Default variant": "配置 › 请求 › 默认变体",
  "Config › Request › Headers": "配置 › 请求 › 标头",
  "Config › Status": "配置 › 状态",
  "Config › Variants": "配置 › 变体",
  "Configuration": "配置",
  "Configuration actions": "配置操作",
  "Configuration changes will appear here.": "配置变更将显示在这里。",
  "Configure SSO": "配置 SSO",
  "Configure SSO to let your identity provider add and remove members automatically.": "配置单点登录（SSO），让你的身份提供商自动添加和移除成员。",
  "Configure Slack for this workspace.": "为此工作区配置 Slack。",
  "Configure provider endpoints and credentials for this workspace.": "为此工作区配置提供商端点和凭据。",
  "Configured": "已配置",
  "Confirm": "确认",
  "Confirm and pay": "确认并付款",
  "Confirm deletion": "确认删除",
  "Confirm new password": "确认新密码",
  "Confirm payment": "确认付款",
  "Confirm switch": "确认切换",
  "Confirm team deletion": "确认删除工作区",
  "Confirm upgrade": "确认升级",
  "Confirm workspace deletion": "确认删除工作区",
  "Confirming payment": "正在确认付款",
  "Conflict": "冲突",
  "Congo - Brazzaville": "刚果（布）",
  "Congo - Kinshasa": "刚果（金）",
  "Connect": "连接",
  "Connect CLI": "连接 CLI",
  "Connect OpenCode": "连接 OpenCode",
  "Connect OpenCode CLI": "连接 OpenCode CLI",
  "Connect Provider": "连接提供商",
  "Connect Slack, GitHub, Linear and more once, and give your team's agents secure access to the tools they need.": "一次连接 Slack、GitHub、Linear 等，让团队的智能体安全访问所需的工具。",
  "Connect Tailscale": "连接 Tailscale",
  "Connect a client": "连接客户端",
  "Connect a provider to use its models with your own keys.": "连接提供商以使用你自己的密钥来调用其模型。",
  "Connect a support address so agents can answer its email.": "连接一个支持邮箱，让智能体回复它收到的邮件。",
  "Connect an app": "连接应用",
  "Connect another app": "连接其他应用",
  "Connect inbox": "连接收件箱",
  "Connect it first.": "请先连接。",
  "Connect other coding agents": "连接其他编码智能体",
  "Connect provider": "连接提供商",
  "Connect providers with your own keys. OpenCode's managed models are on Models.": "使用你自己的密钥连接提供商。OpenCode 的托管模型在模型页面。",
  "Connect the workspace account in Add-ons first.": "请先在附加组件中连接工作区账号。",
  "Connect third-party tools and agents to this workspace.": "将第三方工具和智能体连接到此工作区。",
  "Connect this workspace": "连接此工作区",
  "Connect your Claude organization to OpenCode": "将你的 Claude 组织连接到 OpenCode",
  "Connect your account on its page first.": "请先在对应页面连接你的账号。",
  "Connect your identity provider": "连接你的身份提供商",
  "Connect your own providers, set up single sign-on, set budgets and control model access for your whole team in a central place. Connect integrations to give your agents secure access to useful tools like Slack or Email.": "集中一处连接你自己的提供商、设置单点登录、设置预算并掌控整个团队的模型访问权限。连接集成，让你的智能体安全访问 Slack、Email 等实用工具。",
  "Connect your providers": "连接你的提供商",
  "Connect your scripts and tools.": "连接你的脚本和工具。",
  "Connect your team's tools to OpenCode Console, so each member's OpenCode coding agent can use them with that member's own account.": "把团队的工具连接到 OpenCode Console，让每位成员的 OpenCode 编码智能体都能用该成员自己的账号使用这些工具。",
  "Connect your workspace to Okta, Microsoft Entra ID, or Google Workspace. Members sign in with the identity provider your organization already uses.": "将工作区连接到 Okta、Microsoft Entra ID 或 Google Workspace。成员使用组织已有的身份提供商登录。",
  "Connected": "已连接",
  "Connected accounts": "已连接账号",
  "Connected to your identity provider": "已连接到你的身份提供商",
  "Connected workspaces": "已连接的工作区",
  "Connecting": "正在连接",
  "Connection": "连接",
  "Connection ID": "连接 ID",
  "Connection access available": "连接访问可用",
  "Connection enabled": "连接已启用",
  "Connection failed": "连接失败",
  "Connection failed.": "连接失败。",
  "Connection limit reached": "已达到连接数上限",
  "Connection name": "连接名称",
  "Connection not tested": "连接未测试",
  "Connection successful": "连接成功",
  "Connection type": "连接类型",
  "Connections": "连接",
  "Connects to a LiteLLM proxy you host. Every chat model the proxy exposes to your key is imported.": "连接到你自建的 LiteLLM 代理。代理向你的密钥暴露的每个对话模型都会被导入。",
  "Considering next steps": "正在考虑后续步骤",
  "Console": "控制台",
  "Console API": "控制台 API",
  "Console API URL": "控制台 API URL",
  "Console MCP": "控制台 MCP",
  "Console creates this connection's exact callback URL when you save, in this form. Once saved, copy it into your app's allowed redirect URIs; sign-in fails until you do.": "保存时，Console 会按此格式生成此连接的确切回调 URL。保存后，请将它复制到应用允许的重定向 URI 列表中；在此之前登录会失败。",
  "Console docs": "控制台文档",
  "Console home": "控制台首页",
  "Console makes the exact callback URL when you save, in this form. Once saved, copy it into your app's allowed redirect URIs; sign-in fails until you do.": "保存时 Console 会按此格式生成确切的回调 URL。保存后，请将它复制到应用允许的 Redirect URIs 中，否则登录会失败。",
  "Console management from OpenCode. Members see the workspace and their own usage and budget policies; owners and admins also manage providers and models and review members’ usage.": "从 OpenCode 管理控制台。成员可查看工作区以及自己的用量和预算策略；所有者和管理员还可以管理提供商和模型，并查看成员的用量。",
  "Console serves OpenAI, Anthropic and Gemini-compatible APIs. Swap the base URL in your existing client.": "Console 提供兼容 OpenAI、Anthropic 和 Gemini 的 API。在你现有的客户端中替换基础 URL 即可。",
  "Constraints": "限制",
  "Consumed by user ID": "使用者用户 ID",
  "Contact our team": "联系我们的团队",
  "Contact our team with your requirements. We can discuss your team's needs, any required agreements, and the enterprise options that may fit your organization.": "把需求告诉我们团队。我们可以讨论你团队的需要、所需的任何协议，以及适合你组织的企业版方案。",
  "Contact support": "联系支持团队",
  "Contact us": "联系我们",
  "Contact your bank or use another card.": "请联系你的银行或使用其他卡。",
  "Contact your bank or use another payment method.": "请联系你的银行或使用其他付款方式。",
  "Content": "内容",
  "Context": "上下文",
  "Context limit": "上下文限制",
  "Context over 200k": "上下文超过 20 万",
  "Continue": "继续",
  "Continue on workspace credits after reaching Go limits": "达到 Go 限额后继续使用工作区额度",
  "Continue to payment": "继续付款",
  "Continue with email": "使用电子邮箱继续",
  "Control": "控制",
  "Control access and spending for members and service accounts in this workspace, and for OpenCode v2 connected to it.": "控制此工作区中成员和服务账号的访问与支出，以及连接到它的 OpenCode v2。",
  "Control characters are not allowed": "不允许包含控制字符",
  "Control how members sign in, sync them from your directory, and set how long API keys last.": "控制成员登录方式、从目录同步成员，并设置 API 密钥有效期。",
  "Control spending and access with Policies": "使用策略控制支出和访问权限",
  "Control templates": "控制模板",
  "Control templates panel with four budget templates": "控制模板面板，包含四个预算模板",
  "Controls": "控制",
  "Controls in the Anomaly workspace, with a reservation for GPT-5.5 Pro and Claude Opus 5.5 above four policies": "Anomaly 工作区中的「控制」，在四条策略上方有 GPT-5.5 Pro 和 Claude Opus 5.5 的预留",
  "Controls page listing seven policies, from workspace budgets to tool limits": "「控制」页面列出七条策略，从工作区预算到工具限额",
  "Conversations": "对话",
  "Cook Islands": "库克群岛",
  "Copied": "已复制",
  "Copied!": "已复制！",
  "Copy": "复制",
  "Copy API URL": "复制 API URL",
  "Copy API key": "复制 API 密钥",
  "Copy Callback URL": "复制 Callback URL",
  "Copy Console API URL": "复制控制台 API URL",
  "Copy JSON": "复制 JSON",
  "Copy address": "复制地址",
  "Copy base URL": "复制 API 地址",
  "Copy callback URL": "复制 Callback URL",
  "Copy command": "复制命令",
  "Copy error": "复制错误",
  "Copy failed": "复制失败",
  "Copy install command": "复制安装命令",
  "Copy it now. It won't be shown again.": "请现在复制，它不会再显示。",
  "Copy key ID": "复制密钥 ID",
  "Copy link": "复制链接",
  "Copy message": "复制消息",
  "Copy model": "复制模型名称",
  "Copy model ID": "复制模型 ID",
  "Copy provider ID": "复制提供商 ID",
  "Copy request ID": "复制请求 ID",
  "Copy resource ID": "复制资源 ID",
  "Copy response": "复制响应",
  "Copy setup command": "复制设置命令",
  "Copy sign-in command": "复制登录命令",
  "Copy snippet": "复制代码片段",
  "Copy team key ID": "复制工作区密钥 ID",
  "Copy the Client ID and Client Secret from the app's General Settings into the fields below.": "从应用的“常规设置”中复制客户端 ID 和客户端密钥，粘贴到下方字段。",
  "Copy the Client ID and Client Secret into the fields below.": "将客户端 ID 和客户端密钥复制到下方字段。",
  "Copy the IdP Metadata URL, Entity ID, SSO URL, and X.509 Certificate into the fields below.": "将 IdP 元数据 URL、Entity ID、SSO URL 和 X.509 证书复制到下方字段。",
  "Copy this key now. It won't be shown again.": "请立即复制此密钥。它不会再次显示。",
  "Copy to clipboard": "复制到剪贴板",
  "Copy user ID": "复制用户 ID",
  "Core": "核心",
  "Cost": "成本",
  "Cost Tiers": "成本档位",
  "Cost and token usage for the selected range.": "所选时间范围内的成本和 Token 用量。",
  "Cost by project": "按项目统计费用",
  "Cost or tokens": "费用或 tokens",
  "Cost order": "成本排序",
  "Cost tiers": "成本档位",
  "Costa Rica": "哥斯达黎加",
  "Could not add credits. Try again in a moment.": "无法充值余额，请稍后重试。",
  "Could not cancel your subscription. Try again.": "无法取消你的订阅，请重试。",
  "Could not delete this skill.": "无法删除此技能。",
  "Could not export changes. Try again.": "无法导出变更，请重试。",
  "Could not export usage": "无法导出用量",
  "Could not export usage. Try again.": "无法导出用量，请重试。",
  "Could not load Go subscription status.": "无法加载 Go 订阅状态。",
  "Could not load changes. Refresh to try again.": "无法加载变更。请刷新重试。",
  "Could not load older changes. Try again.": "无法加载更早的变更。请重试。",
  "Could not load the authentication history.": "无法加载认证记录。",
  "Could not load this change.": "无法加载此变更。",
  "Could not move this skill.": "无法移动此技能。",
  "Could not open this payment document. Please try again.": "无法打开此付款单据。请重试。",
  "Could not parse SAML metadata.": "无法解析 SAML 元数据。",
  "Could not refund your payment. Try again.": "无法为你的付款退款，请重试。",
  "Could not remove model": "无法移除模型",
  "Could not remove the domain. Try again.": "无法移除域名，请重试。",
  "Could not remove your key. Try again.": "无法移除你的密钥，请重试。",
  "Could not restore model": "无法恢复模型",
  "Could not resume your subscription. Try again.": "无法恢复你的订阅，请重试。",
  "Could not revoke the key. Try again.": "无法撤销密钥，请重试。",
  "Could not revoke the token. Try again.": "无法撤销令牌，请重试。",
  "Could not save leaderboard visibility. Try again.": "无法保存排行榜可见性。请重试。",
  "Could not save member publishing. Try again.": "无法保存成员发布设置。请重试。",
  "Could not save model": "无法保存模型",
  "Could not save privacy settings. Try again.": "无法保存隐私设置。请重试。",
  "Could not save the name. Try again.": "无法保存名称。请重试。",
  "Could not send your request. Try again.": "无法发送你的请求，请重试。",
  "Could not update extra usage. Try again.": "无法更新额外用量。请重试。",
  "Could not update your name. Try again.": "无法更新你的名字。请重试。",
  "Could not use that payment method. Try another or add a new one.": "无法使用该付款方式。请换一种，或添加新的付款方式。",
  "Couldn't add the key. Try again.": "无法添加密钥，请重试。",
  "Couldn't add the payment method. Try again.": "无法添加付款方式。请重试。",
  "Couldn't add this model. Try again.": "无法添加模型，请重试。",
  "Couldn't add this provider. Try again.": "无法添加此提供商，请重试。",
  "Couldn't approve the call. Try again.": "无法批准这个调用。请重试。",
  "Couldn't approve this sign-in. Try again.": "无法批准这次登录。请重试。",
  "Couldn't change the box's renewal.": "无法更改 Box 的续订。",
  "Couldn't change the default payment method. Try again.": "无法更改默认付款方式。请重试。",
  "Couldn't change the forwarding address. Try again.": "无法更改转发地址。请重试。",
  "Couldn't change the label. Try again.": "无法更改标签。请重试。",
  "Couldn't change the sandbox. Try again.": "无法更改沙箱。请重试。",
  "Couldn't change the thread. Try again.": "无法更改此邮件对话。请重试。",
  "Couldn't change the trigger. Try again.": "无法更改触发器。请重试。",
  "Couldn't change your password. Try again.": "无法更改你的密码。请重试。",
  "Couldn't check this code right now. Try again.": "暂时无法验证此代码。请重试。",
  "Couldn't check whether your account can be deleted.": "无法检查你的账号能否删除。",
  "Couldn't close the thread. Try again.": "无法关闭邮件对话。请重试。",
  "Couldn't confirm your payment. Check again before you top up again.": "无法确认你的付款。请先再次检查，再进行充值。",
  "Couldn't connect GitHub. Try again.": "无法连接 GitHub。请重试。",
  "Couldn't connect Slack. Try again.": "无法连接 Slack。请重试。",
  "Couldn't connect Tailscale. Try again.": "无法连接 Tailscale，请重试。",
  "Couldn't copy the link.": "无法复制链接。",
  "Couldn't create a box. Try again.": "无法创建 Box，请重试。",
  "Couldn't create a token. Try again.": "无法创建令牌。请重试。",
  "Couldn't create the API key. Try again.": "无法创建 API 密钥，请重试。",
  "Couldn't create the group. Try again.": "无法创建群组，请重试。",
  "Couldn't create the key. Try again.": "无法创建密钥，请重试。",
  "Couldn't create the service account. Try again.": "无法创建服务账号，请重试。",
  "Couldn't decline this invitation. Try again.": "无法拒绝此邀请，请重试。",
  "Couldn't decline. Try again.": "无法拒绝，请重试。",
  "Couldn't delete it. Try again.": "无法删除。请重试。",
  "Couldn't delete the artifact.": "无法删除该 Artifact。",
  "Couldn't delete the box.": "无法删除 Box。",
  "Couldn't delete the team. Try again.": "无法删除工作区。请重试。",
  "Couldn't delete the trigger. Try again.": "无法删除触发器。请重试。",
  "Couldn't delete the workspace. Try again.": "无法删除工作区。请重试。",
  "Couldn't delete your account. Try again.": "无法删除你的账户。请重试。",
  "Couldn't deny the call. Try again.": "无法拒绝这个调用。请重试。",
  "Couldn't deny this sign-in. Try again.": "无法拒绝这次登录。请重试。",
  "Couldn't discard the SAML setup. Try again.": "无法放弃 SAML 设置，请重试。",
  "Couldn't disconnect @OpenCode. Try again.": "无法断开 @OpenCode。请重试。",
  "Couldn't disconnect GitHub.": "无法断开 GitHub。",
  "Couldn't disconnect GitHub. Try again.": "无法断开 GitHub。请重试。",
  "Couldn't disconnect Slack. Try again.": "无法断开 Slack。请重试。",
  "Couldn't disconnect the inbox. Try again.": "无法断开收件箱。请重试。",
  "Couldn't download the email. Try again.": "无法下载邮件。请重试。",
  "Couldn't download your data. Try again.": "无法下载你的数据，请重试。",
  "Couldn't duplicate this model. Try again.": "无法复制模型，请重试。",
  "Couldn't export the rules. Try again.": "无法导出规则，请重试。",
  "Couldn't find an entity ID, SSO URL, or certificate in that XML. Check it's your identity provider's SAML metadata, or enter the values below.": "在该 XML 中找不到 Entity ID、SSO URL 或证书。请确认它是身份提供商的 SAML 元数据，或在下方手动填写。",
  "Couldn't join this workspace. Try again.": "无法加入此工作区，请重试。",
  "Couldn't join. Try again.": "无法加入，请重试。",
  "Couldn't leave the workspace. Try again.": "无法离开工作区。请重试。",
  "Couldn't load API keys.": "无法加载 API 密钥。",
  "Couldn't load GitHub.": "无法加载 GitHub。",
  "Couldn't load MCP servers.": "无法加载 MCP 服务器。",
  "Couldn't load Slack.": "无法加载 Slack。",
  "Couldn't load agents.": "无法加载智能体。",
  "Couldn't load artifacts.": "无法加载 Artifacts。",
  "Couldn't load balance changes.": "无法加载余额变动。",
  "Couldn't load changes.": "无法加载变更。",
  "Couldn't load channels.": "无法加载频道。",
  "Couldn't load conversations.": "无法加载对话。",
  "Couldn't load cost by project.": "无法加载按项目统计的费用。",
  "Couldn't load directory groups.": "无法加载目录群组。",
  "Couldn't load email.": "无法加载邮件。",
  "Couldn't load everyone's usage.": "无法加载所有人的用量。",
  "Couldn't load groups.": "无法加载群组。",
  "Couldn't load inboxes.": "无法加载收件箱。",
  "Couldn't load models": "无法加载模型",
  "Couldn't load models.": "无法加载模型。",
  "Couldn't load monthly invoices.": "无法加载月度发票。",
  "Couldn't load payment methods.": "无法加载付款方式。",
  "Couldn't load people.": "无法加载成员。",
  "Couldn't load policies.": "无法加载策略。",
  "Couldn't load purchase receipts.": "无法加载购买收据。",
  "Couldn't load requests.": "无法加载请求。",
  "Couldn't load requests. Try a shorter time range or refresh.": "无法加载请求。请缩短时间范围或刷新页面。",
  "Couldn't load route coverage.": "无法加载路由覆盖情况。",
  "Couldn't load routes.": "无法加载路由。",
  "Couldn't load runs.": "无法加载运行记录。",
  "Couldn't load secrets.": "无法加载密钥。",
  "Couldn't load sessions.": "无法加载会话。",
  "Couldn't load single sign-on.": "无法加载单点登录。",
  "Couldn't load skills.": "无法加载技能。",
  "Couldn't load tags.": "无法加载标签。",
  "Couldn't load the agent's MCP servers.": "无法加载智能体的 MCP 服务器。",
  "Couldn't load the agent's skills.": "无法加载智能体的技能。",
  "Couldn't load the calls waiting for approval.": "无法加载等待审批的调用。",
  "Couldn't load the changes.": "无法加载更改。",
  "Couldn't load the content.": "无法加载内容。",
  "Couldn't load the history.": "无法加载历史记录。",
  "Couldn't load the instructions.": "无法加载指令。",
  "Couldn't load the monthly spend limit.": "无法加载每月消费上限。",
  "Couldn't load the monthly spend limit. Try again.": "无法加载每月消费上限，请重试。",
  "Couldn't load the pairing code.": "无法加载配对码。",
  "Couldn't load the people you can choose.": "无法加载可选择的人员。",
  "Couldn't load the rules.": "无法加载规则。",
  "Couldn't load the spend limit.": "无法加载消费上限。",
  "Couldn't load the team's keys.": "无法加载工作区的密钥。",
  "Couldn't load their API keys.": "无法加载其 API 密钥。",
  "Couldn't load this agent.": "无法加载该智能体。",
  "Couldn't load this group.": "无法加载该群组。",
  "Couldn't load this key.": "无法加载该密钥。",
  "Couldn't load this list.": "无法加载此列表。",
  "Couldn't load this member's configuration. Try refreshing.": "无法加载此成员的配置。请尝试刷新。",
  "Couldn't load this month's spend.": "无法加载本月消费。",
  "Couldn't load this person.": "无法加载该成员。",
  "Couldn't load this provider.": "无法加载此提供商。",
  "Couldn't load this request. Try again.": "无法加载这条请求，请重试。",
  "Couldn't load this session.": "无法加载此会话。",
  "Couldn't load this team. Try again.": "无法加载此工作区。请重试。",
  "Couldn't load this thread.": "无法加载此邮件对话。",
  "Couldn't load this workspace. Try again.": "无法加载此工作区。请重试。",
  "Couldn't load triggers.": "无法加载触发器。",
  "Couldn't load usage.": "无法加载用量。",
  "Couldn't load what it asks.": "无法加载审批设置。",
  "Couldn't load what starts it.": "无法加载触发方式。",
  "Couldn't load what they can use.": "无法加载可使用的内容。",
  "Couldn't load what this deletes. Try again.": "无法加载将被删除的内容。请重试。",
  "Couldn't load who can approve. Try again.": "无法加载审批人，请重试。",
  "Couldn't load who spent on this project.": "无法加载此项目的使用者。",
  "Couldn't load workspaces. Try again.": "无法加载工作区，请重试。",
  "Couldn't load your API keys.": "无法加载你的 API 密钥。",
  "Couldn't load your box.": "无法加载你的 Box。",
  "Couldn't load your plan.": "无法加载你的套餐。",
  "Couldn't load your projects.": "无法加载你的项目。",
  "Couldn't open checkout. Try again.": "无法打开付款页面，请重试。",
  "Couldn't open the box. Try again.": "无法打开 Box，请重试。",
  "Couldn't open this artifact": "无法打开此 Artifact",
  "Couldn't open this document. Try again.": "无法打开此文件。请重试。",
  "Couldn't preview this change.": "无法预览此变更。",
  "Couldn't reach GitHub.": "无法连接 GitHub。",
  "Couldn't reconnect GitHub. Try again.": "无法重新连接 GitHub，请重试。",
  "Couldn't refresh monthly invoices.": "无法刷新月度发票。",
  "Couldn't refresh purchase receipts.": "无法刷新购买收据。",
  "Couldn't refresh requests. Try again.": "无法刷新请求，请重试。",
  "Couldn't refresh single sign-on.": "无法刷新单点登录。",
  "Couldn't refund your Go payment. Try again.": "无法退还你的 Go 付款。请重试。",
  "Couldn't refund your top-up. Try again.": "无法退还你的充值。请重试。",
  "Couldn't remove the invitation. Try again.": "无法移除邀请，请重试。",
  "Couldn't remove the limit. Try again.": "上限移除失败，请重试。",
  "Couldn't remove the payment method. Try again.": "无法移除付款方式。请重试。",
  "Couldn't remove the tag. Try again.": "无法移除标签。请重试。",
  "Couldn't remove the team key. Try again.": "无法移除工作区密钥，请重试。",
  "Couldn't remove this policy.": "无法移除此策略。",
  "Couldn't remove this route.": "无法移除此路由。",
  "Couldn't rename the agent. Try again.": "无法重命名智能体，请重试。",
  "Couldn't rename the box.": "无法重命名 Box。",
  "Couldn't rename the provider. Try again.": "无法重命名提供商，请重试。",
  "Couldn't request the review.": "无法请求审阅。",
  "Couldn't resend the invitation. Try again.": "无法重新发送邀请，请重试。",
  "Couldn't revoke the key. Try again.": "无法撤销密钥。请重试。",
  "Couldn't revoke the token. Try again.": "无法撤销令牌。请重试。",
  "Couldn't run the schedule. Try again.": "无法运行定时任务。请重试。",
  "Couldn't save auto top-up. Try again.": "自动充值设置保存失败，请重试。",
  "Couldn't save invoice details. Try again.": "无法保存发票信息。请重试。",
  "Couldn't save single sign-on. Try again.": "无法保存单点登录，请重试。",
  "Couldn't save tags.": "无法保存标签。",
  "Couldn't save that. Try again.": "保存失败，请重试。",
  "Couldn't save the group's tag. Try again.": "无法保存群组标签。请重试。",
  "Couldn't save the group. Try again.": "无法保存群组，请重试。",
  "Couldn't save the instructions.": "无法保存指令。",
  "Couldn't save the key lifetime. Try again.": "无法保存密钥有效期。请重试。",
  "Couldn't save the limit. Try again.": "无法保存上限，请重试。",
  "Couldn't save the project name. Try again.": "无法保存项目名称。请重试。",
  "Couldn't save these changes. Try again.": "无法保存这些更改，请重试。",
  "Couldn't save this change.": "无法保存此更改。",
  "Couldn't save this change. Reload the page and try again.": "无法保存此更改。请刷新页面后重试。",
  "Couldn't save this change. Try again.": "无法保存此更改，请重试。",
  "Couldn't save this model. Try again.": "无法保存模型，请重试。",
  "Couldn't save this policy.": "无法保存此策略。",
  "Couldn't save this route.": "无法保存此路由。",
  "Couldn't save this. Try again.": "无法保存，请重试。",
  "Couldn't save who can approve. Try again.": "无法保存审批人，请重试。",
  "Couldn't save who can see this. Try again.": "无法保存可见设置，请重试。",
  "Couldn't send the invitation again. Try again.": "无法重新发送邀请，请重试。",
  "Couldn't send the reply. Try again.": "无法发送回复。请重试。",
  "Couldn't send this. Try again.": "发送失败，请重试。",
  "Couldn't send your request. Try again.": "无法发送你的申请。请重试。",
  "Couldn't set the vendor.": "无法设置提供商。",
  "Couldn't set up single sign-on. Try again.": "无法设置单点登录，请重试。",
  "Couldn't sign out. Try again.": "无法退出登录，请重试。",
  "Couldn't start adding a payment method. Try again.": "无法开始添加付款方式。请重试。",
  "Couldn't start connecting to Claude. Try again.": "无法开始连接 Claude，请重试。",
  "Couldn't start the box. Try again.": "无法启动 Box。请重试。",
  "Couldn't stop syncing the group. Try again.": "无法停止同步该群组，请重试。",
  "Couldn't stop the session. Try again.": "无法停止会话。请重试。",
  "Couldn't switch to your balance. Try again.": "无法切换到余额，请重试。",
  "Couldn't test it. Try again.": "无法测试，请重试。",
  "Couldn't top up your balance. Try again in a moment.": "无法充值余额，请稍后重试。",
  "Couldn't turn on auto top-up. Try again in Billing.": "无法开启自动充值，请在账单页面重试。",
  "Couldn't turn on auto-recharge. Try again in Billing.": "无法开启自动充值，请在账单页面重试。",
  "Couldn't turn on the trigger. Try again.": "无法开启触发器。请重试。",
  "Couldn't turn this skill off.": "无法关闭此技能。",
  "Couldn't turn this skill on.": "无法开启此技能。",
  "Couldn't update IP addresses. Try again.": "无法更新 IP 地址，请重试。",
  "Couldn't update the key. Try again.": "无法更新密钥，请重试。",
  "Couldn't update the provider. Try again.": "无法更新提供商，请重试。",
  "Couldn't verify this code. Check it and try again.": "无法验证此代码。请检查后重试。",
  "Count": "数量",
  "Counters": "计数器",
  "Country": "国家/地区",
  "Country or region": "国家/地区",
  "Counts": "计数",
  "Coverage": "覆盖范围",
  "Coverage started at": "覆盖开始时间",
  "Covered by the git policy": "由 Git 策略管理",
  "Covers only you": "仅限你本人",
  "Create": "创建",
  "Create API key": "创建 API 密钥",
  "Create Account": "创建账户",
  "Create Credentials": "创建凭据",
  "Create Git repository": "创建 Git 仓库",
  "Create Workspace": "创建工作区",
  "Create a PingOne OIDC Web App.": "创建 PingOne OIDC Web 应用。",
  "Create a key": "创建密钥",
  "Create a key to call models from your scripts and tools.": "创建密钥后，即可在你的脚本和工具中调用模型。",
  "Create a regular web app in Auth0, then paste the client credentials here.": "在 Auth0 中创建常规 Web 应用，然后将客户端凭据粘贴到此处。",
  "Create a service account for CI and automations.": "创建用于 CI 和自动化的服务账号。",
  "Create a service account for your app or CI, then add a key to it. The key is shown once and only works in this workspace.": "为你的应用或 CI 创建服务账号，然后向其添加一个密钥。该密钥仅显示一次，且仅在此工作区中有效。",
  "Create a web OAuth app in Google Cloud, then paste the client credentials here.": "在 Google Cloud 中创建 Web OAuth 应用，然后将客户端凭据粘贴到此处。",
  "Create a web OIDC app in Okta, then paste the client credentials here.": "在 Okta 中创建 Web OIDC 应用，然后将客户端凭据粘贴到此处。",
  "Create account": "创建账户",
  "Create an API key": "创建 API 密钥",
  "Create an API key to authenticate this service account.": "创建 API 密钥以验证此服务账号的身份。",
  "Create an API key, or let GitHub Actions or another OIDC issuer sign in with short-lived tokens.": "创建 API 密钥，或让 GitHub Actions 等 OIDC 签发方使用短期令牌登录。",
  "Create an app registration in Entra ID, then paste the client credentials here.": "在 Entra ID 中创建应用注册，然后将客户端凭据粘贴到此处。",
  "Create another workspace to delete this one.": "请先创建另一个工作区，才能删除此工作区。",
  "Create another workspace, then come back to delete this one.": "请先创建另一个工作区，再回来删除此工作区。",
  "Create box": "创建 Box",
  "Create budget policy": "创建预算策略",
  "Create group": "创建群组",
  "Create key": "创建密钥",
  "Create new workspace...": "新建工作区…",
  "Create team": "创建工作区",
  "Create workspace": "创建工作区",
  "Create your own API keys": "创建你自己的 API 密钥",
  "Create your own application": "创建你自己的应用",
  "Created": "已创建",
  "Created API key": "已创建 API 密钥",
  "Created Billing details": "已创建 账单详情",
  "Created Billing settings": "已创建 账单设置",
  "Created Budget": "已创建 预算",
  "Created Credit agreement": "已创建 额度协议",
  "Created Domain": "已创建 域名",
  "Created Go paid period": "已创建 Go 付费期",
  "Created Go subscription": "已创建 Go 订阅",
  "Created Inference settings": "已创建 推理设置",
  "Created Integration": "已创建 集成",
  "Created Invitation": "已创建 邀请",
  "Created Member": "已创建 成员",
  "Created Model vendor": "已创建 模型提供商",
  "Created OpenCode": "已创建 OpenCode",
  "Created Payment method": "已创建 支付方式",
  "Created Policy": "已创建 策略",
  "Created Policy rule": "已创建 策略规则",
  "Created Provider": "已创建 提供商",
  "Created Reservation": "已创建 预留",
  "Created Route": "已创建 路由",
  "Created SCIM group": "已创建 SCIM 群组",
  "Created SCIM group member": "已创建 SCIM 群组成员",
  "Created SCIM token": "已创建 SCIM 令牌",
  "Created SCIM user": "已创建 SCIM 用户",
  "Created SSO connection": "已创建 SSO 连接",
  "Created Service account": "已创建 服务账号",
  "Created Slack": "已创建 Slack",
  "Created Vendor settings": "已创建 提供商设置",
  "Created Workspace": "已创建 工作区",
  "Created at": "创建时间",
  "Created by": "创建者",
  "Created by user ID": "创建者用户 ID",
  "Created just now": "刚刚创建",
  "Created via": "创建方式",
  "Created with": "创建工具",
  "Creating Git repository...": "正在创建 Git 仓库...",
  "Creating personal workspace...": "正在创建个人工作区...",
  "Credential": "凭据",
  "Credential hint": "凭据提示",
  "Credential label": "凭据标签",
  "Credentials": "凭据",
  "Credit": "额度",
  "Credit added": "已添加额度",
  "Credit agreement": "额度协议",
  "Credit balance": "额度余额",
  "Credit keeps Go running": "额度让 Go 持续运行",
  "Credit limit": "额度上限",
  "Credit limit ": "额度上限 ",
  "Credit note": "贷记通知单",
  "Credit past a Go limit": "超出 Go 限额的额度",
  "Credit purchase": "额度购买",
  "Credit remaining": "剩余额度",
  "Credit used": "已用额度",
  "Credits": "额度",
  "Credits added": "已添加额度",
  "Credits added and adjusted": "已添加和调整的额度",
  "Credits available for managed inference usage.": "可用于受管推理用量的额度。",
  "Credits remaining": "剩余额度",
  "Credits used": "已用额度",
  "Croatia": "克罗地亚",
  "Cuba": "古巴",
  "Curated models in Console": "Console 精选模型",
  "Curated, affordable models": "精选的高性价比模型",
  "Curaçao": "库拉索",
  "Currency": "货币",
  "Current": "当前",
  "Current password": "当前密码",
  "Current plan": "当前套餐",
  "Cursor": "游标",
  "Custom": "自定义",
  "Custom Large": "自定义 - 大",
  "Custom OIDC": "自定义 OIDC",
  "Custom SAML": "自定义 SAML",
  "Custom audience": "自定义受众",
  "Custom header": "自定义请求头",
  "Custom header name is required.": "自定义请求头名称不能为空。",
  "Custom minimum input price": "自定义最低输入价格",
  "Custom price": "自定义价格",
  "Custom range": "自定义范围",
  "Customer": "客户",
  "Customer Agreement": "客户协议",
  "Customer Terms": "客户条款",
  "Customize a channel": "自定义频道",
  "Custom…": "自定义…",
  "Cut off": "截止",
  "Cyprus": "塞浦路斯",
  "Czechia": "捷克",
  "Côte d’Ivoire": "科特迪瓦",
  "DMs": "私信",
  "DMs and unclaimed channels": "私信和未分配的频道",
  "DNS record not found. Check that the TXT record is published. DNS changes can take up to 72 hours to propagate.": "未找到 DNS 记录。请确认 TXT 记录已发布。DNS 更改最多可能需要 72 小时才能生效。",
  "DPA": "数据处理协议（DPA）",
  "Daily": "每天",
  "Daily Cost": "每日成本",
  "Daily average": "日均",
  "Daily limit": "每日上限",
  "Daily personal spend this month": "本月每日个人支出",
  "Daily spend": "当日花费",
  "Daily spend limit": "每日消费上限",
  "Daily usage export for organization admins and service accounts.": "供组织管理员和服务账号导出的每日用量。",
  "Dark": "深色",
  "Dashboard, workspaces, and keys": "仪表盘、工作区与密钥",
  "Data": "数据",
  "Data Processing Addendum": "数据处理附录",
  "Data Processing Agreement": "数据处理协议",
  "Data and privacy": "数据与隐私",
  "Data controls": "数据管控",
  "Data handling": "数据处理",
  "Data through": "数据截至",
  "Date": "日期",
  "Day (UTC)": "日期（UTC）",
  "Days in UTC": "按 UTC 计算的天数",
  "Days until expiration": "到期天数",
  "Deactivated": "已停用",
  "Debug": "调试",
  "Dec": "12 月",
  "December": "12 月",
  "Decide what a group of members or service accounts can use and spend.": "决定一组成员或服务账号可以使用什么以及可以花费多少。",
  "Decide which connections serve each model and in what order": "决定每个模型由哪些连接提供服务及其顺序",
  "Decide which providers, tools, integrations, MCP servers, skills and plugins OpenCode can use, for the whole workspace or chosen members.": "决定 OpenCode 可以使用哪些提供商、工具、集成、MCP 服务器、技能和插件，可针对整个工作区或指定成员。",
  "Decide who can use a model and under what limit": "决定谁可以使用某个模型及其限额",
  "Decision": "决策",
  "Decisions": "决策",
  "Decline": "拒绝",
  "Decline code": "拒绝代码",
  "Decrease amount": "减少金额",
  "Decrease custom minimum input price": "降低自定义最低输入价格",
  "Decrease monthly limit in dollars": "降低月度限额",
  "Decrease spend limit": "降低消费上限",
  "Default": "默认",
  "Default variant": "默认变体",
  "Degraded": "性能下降",
  "Degraded performance": "性能下降",
  "Delegating work": "正在委派任务",
  "Delete": "删除",
  "Delete SSO Connection": "删除 SSO 连接",
  "Delete account": "删除账户",
  "Delete policy": "删除策略",
  "Delete route": "删除路由",
  "Delete single sign-on?": "删除单点登录？",
  "Delete team": "删除工作区",
  "Delete this GitHub trigger?": "删除这个 GitHub 触发器？",
  "Delete this Slack trigger?": "删除这个 Slack 触发器？",
  "Delete this email trigger?": "删除这个邮件触发器？",
  "Delete this policy": "删除此策略",
  "Delete this route": "删除此路由",
  "Delete this schedule?": "删除这个定时任务？",
  "Delete this webhook?": "删除这个 Webhook？",
  "Delete workspace": "删除工作区",
  "Delete your account": "删除你的账户",
  "Delete your box?": "删除你的 Box？",
  "Deleted": "已删除",
  "Deleted API key": "已删除 API 密钥",
  "Deleted Billing details": "已删除 账单详情",
  "Deleted Billing settings": "已删除 账单设置",
  "Deleted Budget": "已删除 预算",
  "Deleted Credit agreement": "已删除 额度协议",
  "Deleted Domain": "已删除 域名",
  "Deleted Go paid period": "已删除 Go 付费期",
  "Deleted Go subscription": "已删除 Go 订阅",
  "Deleted Inference settings": "已删除 推理设置",
  "Deleted Integration": "已删除 集成",
  "Deleted Invitation": "已删除 邀请",
  "Deleted Member": "已删除 成员",
  "Deleted Model vendor": "已删除 模型提供商",
  "Deleted OpenCode": "已删除 OpenCode",
  "Deleted Payment method": "已删除 支付方式",
  "Deleted Policy": "已删除 策略",
  "Deleted Policy rule": "已删除 策略规则",
  "Deleted Provider": "已删除 提供商",
  "Deleted Reservation": "已删除 预留",
  "Deleted Route": "已删除 路由",
  "Deleted SCIM group": "已删除 SCIM 群组",
  "Deleted SCIM group member": "已删除 SCIM 群组成员",
  "Deleted SCIM token": "已删除 SCIM 令牌",
  "Deleted SCIM user": "已删除 SCIM 用户",
  "Deleted SSO connection": "已删除 SSO 连接",
  "Deleted Service account": "已删除 服务账号",
  "Deleted Slack": "已删除 Slack",
  "Deleted Vendor settings": "已删除 提供商设置",
  "Deleted Workspace": "已删除 工作区",
  "Deleted at": "删除时间",
  "Deletes the keys, usage and settings here. Your account and your other teams stay.": "删除这里的密钥、用量和设置。你的账号和其他工作区都会保留。",
  "Delete…": "删除…",
  "Deleting my account can't be undone.": "删除账户的操作无法撤销。",
  "Deleting this account immediately ends\naccess and stops all future charges.": "删除此账号会立即终止\n访问，并停止所有后续扣费。",
  "Deleting this account immediately ends access and stops all future charges.": "删除此账户将立即终止访问权限，并停止所有未来费用。",
  "Deleting this policy…": "正在删除此策略…",
  "Deleting this team can't be undone.": "删除此工作区后无法撤销。",
  "Deleting this team immediately ends\naccess and stops all future charges.": "删除此工作区会立即终止\n访问，并停止所有后续扣费。",
  "Deleting this workspace can't be undone.": "删除此工作区的操作无法撤销。",
  "Deleting this workspace immediately ends\naccess and stops all future charges.": "删除此工作区会立即终止\n访问，并停止所有后续扣费。",
  "Deleting this workspace immediately ends access and stops all future charges.": "删除此工作区将立即终止访问权限，并停止所有未来费用。",
  "Delivery attempted at": "投递尝试时间",
  "Delivery attempts": "投递尝试次数",
  "Delivery failure reason": "投递失败原因",
  "Demo": "演示",
  "Denied": "已拒绝",
  "Denied by": "拒绝人",
  "Denied by reservation": "因预留被拒绝",
  "Denmark": "丹麦",
  "Deny": "拒绝",
  "Dependencies": "依赖",
  "Deploy script": "部署脚本",
  "Deployment and Infrastructure": "部署与基础设施",
  "Deployment recommendation (default)": "部署建议（默认）",
  "Descending": "降序",
  "Description": "描述",
  "Deselect all": "取消全选",
  "Desktop": "桌面端",
  "Detail": "详情",
  "Detailed request activity for the selected range.": "所选时间范围内的详细请求活动。",
  "Details": "详情",
  "Device code": "设备代码",
  "Didn't send": "未发送",
  "Didn't start": "未能启动",
  "Diego Garcia": "迪戈加西亚岛",
  "Diff too large to render": "差异过大，无法渲染",
  "Diff view": "差异视图",
  "Direct message": "私信",
  "Directories": "目录",
  "Directory groups": "目录群组",
  "Directory sync": "目录同步",
  "Directory sync decides who's on this team, so signing in with SSO doesn't add anyone.": "此工作区的成员由目录同步决定，因此通过 SSO 登录不会自动添加任何人。",
  "Directory sync status is unavailable.": "暂时无法获取目录同步状态。",
  "Disable": "禁用",
  "Disable Provider": "禁用提供商",
  "Disable all": "全部禁用",
  "Disable instead": "改为禁用",
  "Disabled": "已禁用",
  "Disabled at": "禁用时间",
  "Disabled providers": "已禁用的提供商",
  "Disable…": "禁用…",
  "Discard": "放弃",
  "Discard changes": "放弃更改",
  "Discard setup": "放弃设置",
  "Discarding deletes this SAML setup. Your provider's app keeps any values you entered there.": "放弃会删除此 SAML 设置。你在身份提供商应用中填写的值会保留。",
  "Discard…": "放弃…",
  "Disconnect": "断开连接",
  "Disconnect @OpenCode?": "要断开 @OpenCode 吗？",
  "Disconnect GitHub?": "断开 GitHub？",
  "Disconnect Slack": "断开 Slack 连接",
  "Disconnect Slack?": "断开 Slack？",
  "Disconnected": "已断开连接",
  "Disconnect…": "断开连接…",
  "Discovery endpoint": "发现端点",
  "Discuss existing gateways, private networks, and the deployment options your organization needs.": "讨论现有网关、私有网络，以及你组织需要的部署方式。",
  "Discuss volume pricing, inference commitments, and contract terms that fit your team.": "讨论适合你团队的批量价格、推理承诺和合同条款。",
  "Dismiss": "忽略",
  "Dismiss OpenCode CLI connection command": "忽略 OpenCode CLI 连接命令",
  "Dismiss guide": "关闭指南",
  "Dismiss what's new": "忽略“新功能”提示",
  "Display Name": "显示名称",
  "Display name": "显示名称",
  "Display name is required": "显示名称不能为空",
  "Djibouti": "吉布提",
  "Docs": "文档",
  "Document": "单据",
  "Does": "任务",
  "Does Console work with coding agents other than OpenCode?": "控制台能配合 OpenCode 以外的编码智能体吗？",
  "Dollars": "美元",
  "Dollars must be finite": "美元金额必须为有限数值",
  "Domain": "域名",
  "Domain count": "域名数量",
  "Domain is already in use": "该域名已被使用",
  "Domain verified": "域名已验证",
  "Domains": "域名列表",
  "Dominica": "多米尼克",
  "Dominican Republic": "多米尼加共和国",
  "Done": "完成",
  "Done. Use the arrows to look back or ahead.": "完成。使用箭头向前或向后查看。",
  "Don’t have an account yet?": "还没有账户？",
  "Download": "下载",
  "Download .eml": "下载 .eml",
  "Download Customer Terms": "下载客户条款",
  "Download Data Processing Agreement": "下载数据处理协议",
  "Download JSON": "下载 JSON",
  "Download OpenCode": "下载 OpenCode",
  "Download XML": "下载 XML",
  "Download credit note": "下载贷记通知单",
  "Download for Windows": "下载 Windows 版",
  "Download for Windows (x64)": "下载 Windows 版（x64）",
  "Download invoice": "下载账单",
  "Download my data": "下载我的数据",
  "Download the Certificate (Base64) and copy the Login URL, Azure AD Identifier into the fields below.": "下载证书（Base64），并将登录 URL 和 Azure AD 标识符复制到下方字段。",
  "Draft": "草稿",
  "Drag a letter to move it. With the keyboard, press Space to pick up a letter, the arrow keys to move it and Space to drop it, or Alt and an arrow key to move it at once.": "拖动字母即可移动。使用键盘时，按空格拾起字母、用方向键移动、再按空格放下；也可以按住 Alt 加方向键一次移动。",
  "Drop files to attach": "拖放文件以添加附件",
  "Due at": "到期时间",
  "Due today": "今天应付",
  "Due today before tax": "今天应付（税前）",
  "Duplicate": "复制",
  "Duplicate Model": "复制模型",
  "Duplicate or delete this policy": "复制或删除此策略",
  "Duplicate…": "复制…",
  "Durable balance treatment": "余额保留方式",
  "Duration": "耗时",
  "Duration at least": "最短耗时",
  "E.g workspace-wide limits or per-user caps.": "例如工作区范围的限制或按用户设置的上限。",
  "E.g. premium models or per-member caps.": "例如高级模型或按成员设置的上限。",
  "Each account can have one Go subscription.": "每个账户只能有一个 Go 订阅。",
  "Each full page has a breadcrumb back to Activity.": "每个完整页面都有返回“动态”的面包屑。",
  "Each member": "每位成员",
  "Each member then signs in with their own account. Console keeps their tokens encrypted and never gives them to OpenCode: their OpenCode reaches the integration through Console, which adds their credentials on the way and passes the results back without storing them.": "之后每位成员用自己的账号登录。控制台会加密保存他们的令牌，绝不交给 OpenCode：他们的 OpenCode 通过控制台访问集成，控制台在途中补上凭证，并把结果回传而不存储。",
  "Each model can appear only once": "每个模型只能出现一次",
  "Each model's training and retention terms are listed in the docs. Owners and admins choose in Settings › Privacy whether models can train on your requests.": "每个模型的训练和保留条款见文档。所有者和管理员可在「设置 › 隐私」中选择模型能否用你的请求进行训练。",
  "Each one goes back to being served by its own provider.": "每个模型都将重新由它自己的提供商提供。",
  "Each person": "每人",
  "Each rule gets its own card.": "每条规则都有自己的卡片。",
  "Each service account": "每个服务账号",
  "Each workspace has its own members, billing, and settings.": "每个工作区都有自己的成员、账单和设置。",
  "Ecuador": "厄瓜多尔",
  "Edit": "编辑",
  "Edit OIDC Connection": "编辑 OIDC 连接",
  "Edit Policy": "编辑策略",
  "Edit Route": "编辑路由",
  "Edit SAML Connection": "编辑 SAML 连接",
  "Edit details": "编辑详情",
  "Edit file": "编辑文件",
  "Edit invoice details": "编辑发票信息",
  "Edit key": "编辑密钥",
  "Edit limit": "编辑上限",
  "Edit provider name": "编辑提供商名称",
  "Edit route": "编辑路由",
  "Edit sandbox…": "编辑沙箱…",
  "Edit single sign-on": "编辑单点登录",
  "Edit spend limit": "编辑消费上限",
  "Editing files": "编辑文件",
  "Edit…": "编辑…",
  "Effect": "效果",
  "Effective ends at": "生效结束时间",
  "Effective starts at": "生效开始时间",
  "Effort": "推理强度",
  "Effort levels": "推理强度级别",
  "Egypt": "埃及",
  "El Salvador": "萨尔瓦多",
  "Elevated error rates": "错误率升高",
  "Eligible": "符合条件",
  "Email": "电子邮箱",
  "Email address": "电子邮箱地址",
  "Email at link": "关联时邮箱",
  "Email domain": "邮箱域名",
  "Email domains": "邮箱域名",
  "Email domains are unavailable.": "暂时无法获取邮箱域名。",
  "Email inbox": "邮件收件箱",
  "Email inboxes": "邮件收件箱",
  "Email replies": "邮件回复",
  "Email thread": "邮件对话",
  "Email threads": "邮件会话",
  "Email to its inbox stops reaching the agent. The inbox stays connected.": "发送到它的邮箱的邮件将不再到达智能体。邮箱仍保持连接。",
  "Email verified at": "邮箱验证时间",
  "Emails": "电子邮箱",
  "Emails endpoint": "邮箱端点",
  "Emails to invite": "要邀请的邮箱",
  "Embeddings": "嵌入",
  "Empty": "空",
  "Enable": "启用",
  "Enable all": "全部启用",
  "Enable free models": "启用免费模型",
  "Enable the app.": "启用该应用。",
  "Enable the unmetered OpenAI Images preview for the Anomaly workspace only.": "仅为 Anomaly 工作区启用不计量的 OpenAI Images 预览功能。",
  "Enabled": "已启用",
  "Enabled / total models": "已启用 / 模型总数",
  "Enabled at": "启用时间",
  "Enabled model count": "已启用模型数量",
  "Enabled providers": "已启用的提供商",
  "Encoding is not supported": "不支持该编码",
  "End": "结束",
  "Ended": "已结束",
  "Ended: cancelled": "已结束：已取消",
  "Ended: cancelled by support": "已结束：已被支持团队取消",
  "Ended: no payment method": "已结束：无支付方式",
  "Ended: payment failed": "已结束：付款失败",
  "Ended: payment method removed": "已结束：支付方式已移除",
  "Ended: reauthorization needed": "已结束：需要重新授权",
  "Ended: refunded": "已结束：已退款",
  "Ended: workspace blocked": "已结束：工作区被封禁",
  "Endpoint": "端点",
  "Endpoints": "端点",
  "Ends": "结束",
  "Ends at": "结束时间",
  "Ends on ": "结束于 ",
  "Enforced on every request to this workspace": "对此工作区的每个请求强制执行",
  "Enforced only on OpenCode v2": "仅在 OpenCode v2 上强制执行",
  "Enforcing": "强制执行中",
  "Enter": "进入",
  "Enter API key": "输入 API 密钥",
  "Enter a dollar amount, such as 500 or 49.99.": "请输入美元金额，例如 500 或 49.99。",
  "Enter a monthly limit in whole cents to continue.": "请输入以整数美分表示的月度限额以继续。",
  "Enter a monthly limit to continue.": "请输入月度限额以继续。",
  "Enter a pattern for each tool to continue.": "请为每个工具输入匹配模式以继续。",
  "Enter a valid HTTP header name.": "请输入有效的 HTTP 请求头名称。",
  "Enter a whole-dollar amount from $5 to $10,000.": "请输入 $5 至 $10,000 之间的整数美元金额。",
  "Enter a whole-dollar trigger from $1 to $10,000.": "请输入 $1 至 $10,000 之间的整数美元触发金额。",
  "Enter a workspace name.": "请输入工作区名称。",
  "Enter an amount above $0, or leave it empty for no limit.": "请输入大于 0 的金额，或留空表示不限。",
  "Enter an amount above $0.": "请输入大于 $0 的金额。",
  "Enter an amount such as 50 or 49.99.": "请输入金额，例如 50 或 49.99。",
  "Enter at most 64 addresses or ranges.": "最多填写 64 个地址或范围。",
  "Enter credential again": "重新输入凭据",
  "Enter shell command...": "输入 Shell 命令...",
  "Enter the branch name, or choose Any branch or tag.": "请填写分支名称，或选择“任意分支或标签”。",
  "Enter the credential again to change where this provider sends it": "重新输入凭据以更改此提供商的发送目标",
  "Enter the email address associated with your account to reset your password.": "请输入与你的账户关联的电子邮箱地址以重置密码。",
  "Enter the environment name, or choose Any branch or tag.": "请填写环境名称，或选择“任意分支或标签”。",
  "Enter the issuer as a public https:// URL, with no port, query or fragment. For a private cluster, paste its keys under Advanced.": "请填写以 https:// 开头的公开签发方 URL，不能包含端口、查询参数或片段。私有集群请在“高级”中粘贴其密钥。",
  "Enter the issuer as an https:// URL, with no credentials, query or fragment.": "请填写以 https:// 开头的签发方 URL，不能包含凭据、查询参数或片段。",
  "Enter the repository as owner/name.": "请按 owner/name 格式填写仓库。",
  "Enter the repository owner's numeric GitHub ID.": "请填写仓库所有者的 GitHub 数字 ID。",
  "Enter the tag name, or choose Any branch or tag.": "请填写标签名称，或选择“任意分支或标签”。",
  "Enter up to 64 valid IP addresses or CIDRs.": "最多可输入 64 个有效的 IP 地址或 CIDR。",
  "Enter your issuer URL and client credentials.": "请输入发行者 URL 和客户端凭据。",
  "Enter your password": "请输入密码",
  "Enterprise": "企业版",
  "Entire workspace": "整个工作区",
  "Entitlement": "权益",
  "Entity ID": "实体 ID",
  "Entry type": "条目类型",
  "Env": "环境变量",
  "Environment": "环境",
  "Equals": "等于",
  "Equatorial Guinea": "赤道几内亚",
  "Eritrea": "厄立特里亚",
  "Error": "错误",
  "Error description": "错误描述",
  "Error rate": "错误率",
  "Error tag": "错误标签",
  "Escape": "Esc 键",
  "Est. requests / 5 hr": "估算请求数 / 5 小时",
  "Estimated requests": "估算请求数",
  "Estimated requests / 5h": "估算请求数 / 5 小时",
  "Estimated requests per 5 hours and monthly usage limits by model": "按模型估算的每 5 小时请求数和每月用量限额",
  "Estonia": "爱沙尼亚",
  "Eswatini": "斯威士兰",
  "Ethiopia": "埃塞俄比亚",
  "Europe & United States": "欧洲和美国",
  "Europe and United States are always enabled. Global also allows Go models hosted in other regions. This does not change your API endpoint or guarantee data residency.": "欧洲和美国始终启用。选择全球后，还可以使用托管在其他地区的 Go 模型。这不会改变你的 API 端点，也不保证数据驻留。",
  "European Union": "欧盟",
  "Eurozone": "欧元区",
  "Event": "事件",
  "Event ID": "事件 ID",
  "Event type": "事件类型",
  "Every MCP server in this workspace is already added.": "这个工作区的所有 MCP 服务器都已添加。",
  "Every branch, tag and in-repository pull request workflow can sign in.": "任意分支、标签以及仓库内拉取请求的工作流都可以登录。",
  "Every change to this workspace's configuration, newest first.": "此工作区配置的每一次变更，最新在前。",
  "Every condition must hold; separate several values with commas.": "必须满足所有条件；多个值用逗号分隔。",
  "Every console API request in this organization, newest first. Kept for 30 days.": "本组织中所有控制台 API 请求，按最新优先排列。数据保留30天。",
  "Every console API request in this workspace, newest first. Kept for 30 days.": "此工作区中的每个控制台 API 请求，最新在前。保留 30 天。",
  "Every day": "每天",
  "Every inference request in this organization, newest first. Kept for 30 days.": "本组织所有推理请求，按最新优先排列。保留30天",
  "Every inference request in this workspace, newest first. Kept for 30 days.": "此工作区中的每个推理请求，最新在前。保留 30 天。",
  "Every member can now create personal API keys for scripts and other tools. Usage counts against their own budgets.": "现在每位成员都可以为脚本和其他工具创建个人 API 密钥。用量计入各自的预算。",
  "Every member gets their own Go limits": "每位成员都有自己的 Go 限额",
  "Every service tier is charged the base prices.": "所有服务等级都按基础价格计费。",
  "Every settings change, newest first.": "所有设置变更，最新的在前。",
  "Every skill in this workspace is already added.": "这个工作区的所有技能都已添加。",
  "Every step is done. Dismiss the checklist below, or it hides itself after a week.": "所有步骤已完成。关闭下方的清单，否则一周后它会自动隐藏。",
  "Everyone": "所有人",
  "Everyone and every team key, together": "所有人和所有工作区密钥合计",
  "Everyone can use every model and tool.": "所有人都可以使用全部模型和工具。",
  "Everyone except some people": "除部分成员外的所有人",
  "Everyone except…": "所有人，除了…",
  "Everyone in a directory group joins the group you choose, and leaves it when they leave the directory group. Anyone you add by hand stays.": "目录群组中的每个人都会加入你选择的群组，并在离开目录群组时随之离开。你手动添加的成员会保留。",
  "Everything else": "其他",
  "Everything included in Go": "包含 Go 的全部权益",
  "Everything you need to work with AI, in one place. Leading models, simple subscriptions, and team controls like budgets, policies, and SSO.": "AI 工作所需，一处齐备。领先模型、简单订阅，以及预算、策略、SSO 等团队管控。",
  "Exact match": "精确匹配",
  "Example model usage for October 2026": "2026 年 10 月的示例模型用量",
  "Exceeded": "已超出",
  "Exchange your workload's token": "交换工作负载的令牌",
  "Exit": "退出",
  "Expand": "展开",
  "Expand all": "全部展开",
  "Expand guide": "展开指南",
  "Expand message": "展开消息",
  "Expand or collapse diff": "展开或收起差异",
  "Expand sections": "展开各节",
  "Expected a JSON object": "应为 JSON 对象",
  "Expected a Uint8Array": "应为 Uint8Array",
  "Expected a non-reserved provider credential header": "应为非保留的提供商凭据请求头",
  "Expected a record": "应为记录（对象）",
  "Expected a string": "应为字符串",
  "Expected a valid value": "应为有效值",
  "Expected agreement ID": "预期协议 ID",
  "Expected an HTTP(S) URL without embedded credentials, query, or fragment": "应为不带内嵌凭据、查询参数或片段的 HTTP(S) URL",
  "Expected an HTTPS URL without credentials": "应为不带凭据的 HTTPS URL",
  "Expected an uppercase ISO 3166-1 alpha-2 country code": "应为大写 ISO 3166-1 alpha-2 国家/地区代码",
  "Expected each connection to appear in one tier": "每个连接只能出现在一个档位中",
  "Expected exactly one member to match": "应恰好匹配一位成员",
  "Expected issuer / entity value from your IdP.": "应为来自你 IdP 的发行者 / 实体值。",
  "Expected name": "预期名称",
  "Expected no excess property": "不应包含多余的属性",
  "Expected the first-byte timeout to be within the total timeout": "首字节超时应小于总超时",
  "Expected the weights in a tier to add up to 100": "同一档位中的权重总和应为 100",
  "Experimental": "实验性",
  "Expiration": "到期",
  "Expired": "已过期",
  "Expired and revoked invitations": "已过期和已撤销的邀请",
  "Expired before anyone decided": "在有人处理之前已过期",
  "Expires": "到期时间",
  "Expires at": "过期时间",
  "Expires in": "有效期",
  "Expiry must be in the future": "到期时间必须在将来",
  "Explore the Console": "浏览控制台",
  "Explored": "已探索",
  "Exploring": "探索中",
  "Export": "导出",
  "Export CSV": "导出 CSV",
  "Export all matching changes": "导出所有匹配的变更",
  "Export daily usage as CSV": "以 CSV 导出每日用量",
  "Export failed": "导出失败",
  "Export up to 1,000 matching requests": "最多导出 1,000 条匹配的请求",
  "Export usage": "导出用量",
  "Exposure limit": "敞口上限",
  "Extension": "扩展",
  "Extensions": "扩展",
  "External configs": "外部配置",
  "External customer ID": "外部客户 ID",
  "External event ID": "外部事件 ID",
  "Extra instructions": "额外指令",
  "Extra usage": "额外用量",
  "Extra usage with per-member budgets": "额外用量，支持按成员设置预算",
  "Fail": "失败",
  "Failed": "失败",
  "Failed to activate SAML SSO.": "启用 SAML SSO 失败。",
  "Failed to add domain. Try again.": "添加域名失败。请重试。",
  "Failed to create API key": "创建 API 密钥失败",
  "Failed to create SSO connection.": "创建 SSO 连接失败。",
  "Failed to create service account": "创建服务账号失败",
  "Failed to create workspace. Try again.": "创建工作区失败。请重试。",
  "Failed to fetch SAML metadata.": "获取 SAML 元数据失败。",
  "Failed to find a reliable PRNG": "无法找到可靠的随机数生成器",
  "Failed to load SAML setup.": "加载 SAML 设置失败。",
  "Failed to load directory sync.": "无法加载目录同步。",
  "Failed to load email domains.": "无法加载邮箱域名。",
  "Failed to load members.": "加载成员失败。",
  "Failed to load pending invitations.": "加载待处理邀请失败。",
  "Failed to load the SSO connection.": "加载 SSO 连接失败。",
  "Failed to load the saved SAML setup.": "加载已保存的 SAML 设置失败。",
  "Failed to load workspaces.": "加载工作区失败。",
  "Failed to remove service account": "移除服务账号失败",
  "Failed to remove the SSO domain. Try again.": "移除 SSO 域名失败。请重试。",
  "Failed to remove the payment method.": "移除支付方式失败。",
  "Failed to revoke API key": "撤销 API 密钥失败",
  "Failed to save billing details.": "保存账单详情失败。",
  "Failed to save billing details. Please try again.": "保存账单详情失败。请重试。",
  "Failed to start SAML setup.": "启动 SAML 设置失败。",
  "Failed to start Stripe setup.": "启动 Stripe 设置失败。",
  "Failed to sync Stripe payment method.": "同步 Stripe 支付方式失败。",
  "Failed to update API key": "更新 API 密钥失败",
  "Failed to update IP restrictions": "更新 IP 限制失败",
  "Failed to update SSO connection.": "更新 SSO 连接失败。",
  "Failed to update auto-recharge.": "更新自动充值失败。",
  "Failed to update the default payment method.": "更新默认支付方式失败。",
  "Failed to validate SAML configuration.": "验证 SAML 配置失败。",
  "Failed to validate issuer URL.": "验证发行者 URL 失败。",
  "Failing connections": "失败的连接",
  "Failure": "失败",
  "Failure reason": "失败原因",
  "Failures": "失败",
  "Falkland Islands": "福克兰群岛",
  "Falkland Islands (Islas Malvinas)": "福克兰群岛（马尔维纳斯群岛）",
  "Fallback": "回退",
  "Family": "系列",
  "Faroe Islands": "法罗群岛",
  "Fatal": "致命错误",
  "Favorite model": "常用模型",
  "Feature flags": "功能开关",
  "Featured model providers": "精选模型提供商",
  "Features": "功能",
  "Feb": "2 月",
  "February": "2 月",
  "Fetch": "获取",
  "Fetch to fill the fields below.": "获取以填充下方字段。",
  "Fetching web pages": "获取网页",
  "Field": "字段",
  "Fiji": "斐济",
  "File": "文件",
  "Filter": "筛选",
  "Filter by area": "按领域筛选",
  "Filter files": "筛选文件",
  "Filter models": "筛选模型",
  "Filter models by provider": "按提供商筛选模型",
  "Filter teams": "筛选工作区",
  "Filter workspaces": "筛选工作区",
  "Filters": "筛选条件",
  "Find": "查找",
  "Find files": "查找文件",
  "Find it at api.github.com/users/<owner>.": "可在 api.github.com/users/<owner> 查到。",
  "Find them next to General, Billing, and Security. Their budgets are now part of Policies.": "它们位于“常规”“账单”和“安全”旁边。它们的预算现已并入“策略”。",
  "Finding files": "查找文件",
  "Finish PingOne setup": "完成 PingOne 设置",
  "Finish paying for OpenCode Go": "完成 OpenCode Go 付款",
  "Finish setup in your identity provider": "在身份提供商中完成设置",
  "Finished": "已完成",
  "Finland": "芬兰",
  "First": "第一页",
  "First response": "首次响应",
  "First-byte timeout in seconds": "首字节超时（秒）",
  "Follow @opencode on X": "在 X 关注 @opencode",
  "For CI and automations.": "用于 CI 和自动化。",
  "For any other environment": "适用于其他任何环境",
  "For each of these models": "对于以下每个模型",
  "For issuers the Console can't reach, such as kubectl get --raw /openid/v1/jwks. Public keys only.": "适用于控制台无法访问的签发方，例如 kubectl get --raw /openid/v1/jwks 的输出。仅限公钥。",
  "For one member": "适合一位成员",
  "For scripts, CI or an existing install. Not installed yet? Use the Terminal tab first.": "适用于脚本、CI 或现有安装。尚未安装？请先使用终端选项卡。",
  "Forbidden": "禁止访问",
  "Forbidden operation": "禁止的操作",
  "Forecast": "预计",
  "Forgot?": "忘记密码？",
  "Fork to new session": "分叉到新会话",
  "Format": "格式",
  "Former member": "前成员",
  "Former service account": "原服务账号",
  "Found in Azure Portal > Microsoft Entra ID > Overview > Tenant ID.": "在 Azure 门户 > Microsoft Entra ID > Overview > Tenant ID 中可以找到。",
  "Four templates cover the most common budgets.": "四个模板涵盖最常见的预算场景。",
  "Four times the usage limits of Go.": "Go 用量限额的四倍。",
  "Fr": "五",
  "France": "法国",
  "Free": "免费",
  "Free for your team": "团队免费",
  "Free inference": "免费推理",
  "Free limit reached": "已达到免费限额",
  "Free models": "免费模型",
  "Free models and trials": "免费模型与试用",
  "Free models are turned off. Turn on Free models to enable this model.": "免费模型已关闭。请开启“免费模型”以启用此模型。",
  "Free models enabled": "启用免费模型",
  "Free models have a daily request limit. Go includes open-weight models with much higher allowances, counted over five-hour, weekly and monthly windows, and allowances vary by model. When you reach a Go limit, you can keep using the free models.": "免费模型有每日请求上限。Go 包含开放权重模型，额度高得多，按五小时、每周和每月三个窗口计算，且不同模型的额度不同。达到 Go 的额度上限后，你仍可继续使用免费模型。",
  "Free models may train on your requests. Turn off to disable all free models.": "免费模型可能会使用你的请求进行训练。关闭后将禁用所有免费模型。",
  "Free models only work in OpenCode, so this app needs balance, and yours is empty.": "免费模型只能在 OpenCode 中使用，所以这个应用需要余额，而你的余额为空。",
  "Free models only work in OpenCode, so this app needs the team's balance, which is empty. An admin can top it up.": "免费模型只能在 OpenCode 中使用，所以这个应用需要工作区余额，而工作区余额为空。管理员可以充值。",
  "Free models only work in OpenCode, so this app uses pay-as-you-go models from your balance.": "免费模型只能在 OpenCode 中使用，所以这个应用会使用按量付费的模型，从你的余额扣费。",
  "Free models work now. For paid models, pick one:": "免费模型现已可用。对于付费模型，请选择一个：",
  "Free usage exceeded": "已超出免费用量",
  "French Guiana": "法属圭亚那",
  "French Polynesia": "法属波利尼西亚",
  "French Southern Territories": "法属南部领地",
  "Frequently asked questions": "常见问题",
  "Fri": "周五",
  "Friday": "星期五",
  "From": "从",
  "From Everyone": "继承自所有人",
  "From a shared limit": "来自共享上限",
  "From address": "发件人地址",
  "From balance": "余额付费",
  "From header": "发件人标头",
  "Full access": "完全访问",
  "Full control of the organisation. Can remove any member.": "完全掌控组织。可以移除任何成员。",
  "Full control of the workspace. Can remove any member.": "拥有工作区的完全控制权。可以移除任何成员。",
  "Full name": "姓名",
  "Gabon": "加蓬",
  "Gained": "已获得",
  "Gambia": "冈比亚",
  "Gateway": "支付网关",
  "Gateway ID": "网关 ID",
  "Gateway for all hosted models": "所有托管模型的网关",
  "Gathering thoughts": "正在整理思路",
  "General": "常规",
  "General / Details": "常规 / 详情",
  "General / Legal": "常规 / 法律",
  "Generated OpenCode configuration": "生成的 OpenCode 配置",
  "Generated configuration used by OpenCode. Useful for debugging.": "OpenCode 使用的生成配置。便于调试。",
  "Generous limits and reliable access": "宽松的限额和可靠的访问",
  "Generous monthly limits for every model": "每个模型都有宽松的月度限额",
  "Georgia": "格鲁吉亚",
  "Germany": "德国",
  "Get OpenCode Go": "开通 OpenCode Go",
  "Get a new forwarding address?": "获取新的转发地址？",
  "Get help": "获取帮助",
  "Get help with OpenCode Console": "获取 OpenCode Console 的帮助",
  "Get new address": "获取新地址",
  "Get started": "开始使用",
  "Get started on your own": "自行开始使用",
  "Ghana": "加纳",
  "Gibraltar": "直布罗陀",
  "Git changes": "Git 变更",
  "Git policy": "Git 策略",
  "Git policy…": "Git 策略…",
  "GitHub Actions": "GitHub Actions",
  "GitHub's rate limit for your network was reached.": "你的网络已达到 GitHub 的速率限制。",
  "GitLab, CircleCI, Kubernetes, or any OIDC issuer": "GitLab、CircleCI、Kubernetes 或任意 OIDC 签发方",
  "Give each condition at least one value.": "请为每个条件至少填写一个值。",
  "Give every developer in your workspace flat-rate access to top coding models for $20 per member per month, with dedicated usage limits for each person and one company bill.": "让工作区中的每位开发者都能以每人每月 $20 的固定费率使用顶级编码模型，每人有独立用量限额，公司统一账单。",
  "Global": "全球",
  "Go": "Go",
  "Go Plus Subscription": "Go Plus 订阅",
  "Go Plus includes": "Go Plus 包含内容",
  "Go Plus starts today with fresh usage limits.": "Go Plus 于今天开始，用量限额全新计算。",
  "Go Plus starts when the payment completes.": "付款完成后 Go Plus 开始生效。",
  "Go Plus upgrade": "升级 Go Plus",
  "Go Plus usage at 58% and on pace for 67%, with limits, top models, and extra usage": "Go Plus 用量已达 58%，预计将达到 67%，包含限额、顶级模型和额外用量",
  "Go Subscription": "Go 订阅",
  "Go Teams gives every member of this workspace their own Go limits.": "Go Teams 让此工作区的每位成员都拥有自己的 Go 限额。",
  "Go Teams gives every member their own limits.": "Go Teams 为每位成员提供独立的限额。",
  "Go Teams member": "Go Teams 成员",
  "Go Teams starts today with usage limits of their own for every member.": "Go Teams 今天开始，每位成员都有自己的用量额度。",
  "Go Teams subscription in the Anomaly workspace, showing live usage meters, six covered members, privacy controls, and extra usage": "Anomaly 工作区中的 Go Teams 订阅，显示实时用量表、六位已覆盖成员、隐私控制和额外用量",
  "Go Teams upgrade": "升级到 Go Teams",
  "Go Teams: Flat-rate model subscriptions for your workspace": "Go Teams：为你的工作区提供固定费率模型订阅",
  "Go access ended": "Go 访问已结束",
  "Go access starts as soon as the payment is confirmed.": "付款确认后 Go 访问立即开始。",
  "Go allowance": "Go 额度",
  "Go and Go Plus allowances": "Go 与 Go Plus 的额度",
  "Go benefits": "Go 的优势",
  "Go includes": "Go 包含内容",
  "Go inference continues through your current paid period and pauses if it ends before renewal completes.": "Go 推理在当前付费期内继续有效，若付费期在续订完成前结束则会暂停。",
  "Go is a subscription that gives you and your team access to the best open-weight models with generous usage limits at a low-cost fixed monthly price.": "Go 是一项订阅：以低廉的固定月费，为你和你的团队提供最好的开放权重模型和充裕的用量额度。",
  "Go limit reached": "已达到 Go 限额",
  "Go limits": "Go 限额",
  "Go model request limits": "Go 模型请求限额",
  "Go model usage": "Go 模型用量",
  "Go paid period": "Go 付费期",
  "Go plan upgrade": "Go 套餐升级",
  "Go plans": "Go 套餐",
  "Go plans for": "Go 方案适用对象",
  "Go plus": "Go Plus",
  "Go plus › Active end": "Go Plus › 生效结束",
  "Go plus › Active start": "Go Plus › 生效开始",
  "Go plus › Change": "Go Plus › 更改",
  "Go plus › Gained": "Go Plus › 已获得",
  "Go plus › Lost": "Go Plus › 已丢失",
  "Go products": "Go 产品",
  "Go refunded": "Go 已退款",
  "Go renewal": "Go 续订",
  "Go resumes as soon as the renewal payment completes.": "续订付款完成后 Go 立即恢复。",
  "Go resumes once your renewal payment succeeds.": "续订付款成功后 Go 恢复。",
  "Go subscribers see their allowance and when each limit resets.": "Go 订阅者可以看到自己的配额以及每个限额何时重置。",
  "Go subscription": "Go 订阅",
  "Go subscription active": "Go 订阅有效",
  "Go subscription plans": "Go 订阅方案",
  "Go subscription settings": "Go 订阅设置",
  "Go to Applications > Create App Integration > select \"SAML 2.0\".": "进入 Applications > Create App Integration，选择“SAML 2.0”。",
  "Go to Applications > Create App Integration.": "前往 Applications > Create App Integration。",
  "Go to Applications > Create Application.": "前往 Applications > Create Application。",
  "Go to Apps > Web and mobile apps > Add app > Add custom SAML app.": "前往 Apps > Web and mobile apps > Add app > Add custom SAML app。",
  "Go to Azure Portal > Microsoft Entra ID > App registrations.": "前往 Azure 门户 > Microsoft Entra ID > 应用注册。",
  "Go to Azure Portal > Microsoft Entra ID > Enterprise applications.": "前往 Azure 门户 > Microsoft Entra ID > 企业应用程序。",
  "Go to Certificates & secrets > New client secret, then copy the Value.": "前往 Certificates & secrets > New client secret，然后复制 Value。",
  "Go to Single sign-on > SAML.": "前往 Single sign-on > SAML。",
  "Go to the Google Cloud Console and select your project.": "前往 Google Cloud 控制台并选择你的项目。",
  "Go usage": "Go 用量",
  "Go usage limits": "Go 用量限额",
  "Go › Active end": "Go › 生效结束",
  "Go › Active start": "Go › 生效开始",
  "Go › Change": "Go › 更改",
  "Go › Gained": "Go › 已获得",
  "Go › Lost": "Go › 已丢失",
  "Go's limits for every member": "每位成员都有 Go 额度",
  "Google Workspace single sign-on": "Google Workspace 单点登录",
  "Grant type": "授权类型",
  "Grant types": "授权类型",
  "Grant types supported": "支持的授权类型",
  "Grants full workspace admin, member, and billing write access.": "授予完整的工作区管理员、成员和账单写入权限。",
  "Greece": "希腊",
  "Greenland": "格陵兰",
  "Grenada": "格林纳达",
  "Group": "群组",
  "Group name": "群组名称",
  "Group not found": "未找到该群组",
  "Group tags": "群组标签",
  "Groups": "群组",
  "Guadeloupe": "瓜德罗普",
  "Guam": "关岛",
  "Guatemala": "危地马拉",
  "Guernsey": "根西岛",
  "Guinea": "几内亚",
  "Guinea-Bissau": "几内亚比绍",
  "Guyana": "圭亚那",
  "HTTP status": "HTTP 状态",
  "Haiti": "海地",
  "Hand part of its work to another agent, with its own model and instructions.": "把部分工作交给另一个代理，它有自己的模型和指令。",
  "Has go subscription": "拥有 Go 订阅",
  "Has payment method": "已有支付方式",
  "Has rules": "有规则",
  "Have questions about data handling, retention, residency, or security requirements? Our team is here to help, or you can explore our": "对数据处理、保留、存储位置或安全要求有疑问？我们的团队随时提供帮助，你也可以浏览我们的",
  "Header name": "请求头名称",
  "Headers": "请求头",
  "Headers override": "请求头覆盖",
  "Headless / CI": "无头 / CI",
  "Heard & McDonald Islands": "赫德岛和麦克唐纳群岛",
  "Help": "帮助",
  "Hidden": "已隐藏",
  "Hidden text": "隐藏文本",
  "Hide": "隐藏",
  "Hide control templates": "隐藏控制模板",
  "Hide details": "隐藏详情",
  "Hide non-diff lines": "隐藏无差异的行",
  "Hide password": "隐藏密码",
  "Hide secret": "隐藏密钥",
  "Hide setup": "隐藏设置",
  "Hide steps": "隐藏步骤",
  "High": "高",
  "Higher limits and fewer interruptions": "更高的限额、更少的中断",
  "Historical spend": "历史支出",
  "History": "历史记录",
  "Hit limit count": "达到限额次数",
  "Home": "首页",
  "Honduras": "洪都拉斯",
  "Hong Kong": "中国香港",
  "Hong Kong SAR China": "中国香港特别行政区",
  "Host / Name": "主机 / 名称",
  "Hosted": "托管",
  "Hosted Web Search": "托管网页搜索",
  "Hosted invoice URL": "账单托管 URL",
  "Hourly": "每小时",
  "Hourly Cost": "每小时成本",
  "Hourly Tokens": "每小时 Token 数",
  "Hours": "服务时间",
  "How OpenCode config refers to this provider, as in provider-id/model-id. It never changes.": "OpenCode 配置用来指代此提供商的名称，形如 provider-id/model-id，不会改变。",
  "How are upstream provider issues reported?": "上游提供商问题如何呈现？",
  "How it counts": "计算方式",
  "How it works": "工作原理",
  "How keys work": "密钥的工作原理",
  "How to add, use and remove each integration, and what happens to your data:": "如何添加、使用和移除每个集成，以及你的数据会怎样：",
  "How to cancel": "如何取消",
  "How to use this key": "如何使用此密钥",
  "How we measure": "我们如何监测",
  "How we process personal data on your behalf.": "我们如何代表你处理个人数据。",
  "How you appear to others in your workspaces.": "你在他人工作区中的显示方式。",
  "How you appear to your teammates.": "你在队友面前显示的名字。",
  "Hrd error": "HRD 错误",
  "Hungary": "匈牙利",
  "I acknowledge": "我已知悉",
  "I'll lose access to my workspace.": "我将失去对工作区的访问权限。",
  "ID": "ID",
  "IP addresses": "IP 地址",
  "IP restrictions": "IP 限制",
  "Iceland": "冰岛",
  "IdP Certificate": "IdP 证书",
  "IdP Entity ID": "IdP Entity ID",
  "IdP Metadata": "IdP 元数据",
  "IdP Metadata URL": "IdP 元数据 URL",
  "IdP SSO URL": "IdP SSO URL",
  "Idempotency key": "幂等键",
  "Identity": "身份",
  "If it fails": "失败时",
  "If you no longer need this team.": "如果你不再需要这个工作区。",
  "If you no longer need this workspace.": "如果你不再需要此工作区。",
  "If you no longer wish to use OpenCode Console.": "如果你不再希望使用 OpenCode 控制台。",
  "If you use OpenCode Go": "如果你使用 OpenCode Go",
  "Image": "图片",
  "Image input": "图片输入",
  "Image preview": "图片预览",
  "Image vision": "图像视觉",
  "Images": "图像",
  "Images and files": "图片和文件",
  "Images generated": "生成的图片",
  "In Entra ID, enter the Reply URL and Identifier from this app, then paste the federation metadata here.": "在 Entra ID 中，输入此应用的回复 URL 和标识符，然后将联合身份验证元数据粘贴到此处。",
  "In Entra ID, enter the Reply URL and Identifier under \"Basic SAML Configuration.\"": "在 Entra ID 的“Basic SAML Configuration”中填写 Reply URL 和 Identifier。",
  "In Go": "包含在 Go 中",
  "In Google Workspace, enter the ACS URL and Entity ID from this app, then paste the Google metadata here.": "在 Google Workspace 中，输入此应用的 ACS URL 和 Entity ID，然后将 Google 元数据粘贴到此处。",
  "In Google Workspace, enter the ACS URL and Entity ID shown here.": "在 Google Workspace 中，输入此处显示的 ACS URL 和 Entity ID。",
  "In Okta, enter the ACS URL and Audience URI from this app, then paste the Okta metadata here.": "在 Okta 中，输入此应用的 ACS URL 和 Audience URI，然后将 Okta 元数据粘贴到此处。",
  "In Okta, enter the Single sign-on URL and Audience URI shown here.": "在 Okta 中，输入此处显示的单点登录 URL 和 Audience URI。",
  "In OpenCode": "在 OpenCode 中",
  "In Settings, add the Callback URL shown below to \"Allowed Callback URLs\".": "在 Settings 中，将下方的 Callback URL 添加到“Allowed Callback URLs”。",
  "In my OpenCode": "在我的 OpenCode 中",
  "In the app, choose": "在应用中，选择",
  "In this update": "本次更新",
  "In total": "合计",
  "In your app's General Settings > Login, add the Callback URL shown below to \"Sign-in redirect URIs\".": "在应用的 General Settings > Login 中，将下方的 Callback URL 添加到“Sign-in redirect URIs”。",
  "Inactive": "未激活",
  "Incidents": "事故",
  "Include connections that are currently failing": "包含当前失败的连接",
  "Include models with no price": "包含没有价格的模型",
  "Include models without a price": "包含没有价格的模型",
  "Include unknown price": "包含未知价格",
  "Include workspace instructions": "包含工作区指令",
  "Included models": "包含的模型",
  "Includes matching models added later.": "包含之后添加的匹配模型。",
  "Increase amount": "增加金额",
  "Increase custom minimum input price": "提高自定义最低输入价格",
  "Increase monthly limit in dollars": "提高月度限额",
  "Increase spend limit": "提高消费上限",
  "India": "印度",
  "Individuals": "个人",
  "Indonesia": "印度尼西亚",
  "Inference": "推理",
  "Inference API": "推理 API",
  "Inference API docs": "推理 API 文档",
  "Inference URL": "推理 URL",
  "Inference provider": "推理提供商",
  "Inference providers": "推理提供商",
  "Inference settings": "推理设置",
  "Inference spend outside Go, including BYOK. Free models and hosted services are excluded, matching policy budgets.": "Go 之外的推理支出（包括 BYOK）。不含免费模型和托管服务，与策略预算口径一致。",
  "Info": "信息",
  "Initiate Login URI": "登录发起 URI",
  "Input": "输入",
  "Input & Output": "输入与输出",
  "Input above": "输入超过",
  "Input and output prices are required": "必须填写输入和输出价格",
  "Input limit": "输入限额",
  "Input price": "输入价格",
  "Input price at least": "输入价格不低于",
  "Input price, high to low": "输入价格从高到低",
  "Input price, low to high": "输入价格从低到高",
  "Input tokens": "输入 Token",
  "Input types": "输入类型",
  "Install": "安装",
  "Install OpenCode": "安装 OpenCode",
  "Install OpenCode Desktop": "安装 OpenCode 桌面版",
  "Install the OpenCode GitHub App on GitHub, then connect.": "请在 GitHub 上安装 OpenCode GitHub App，然后连接。",
  "Install the Slack app for this workspace.": "为此工作区安装 Slack 应用。",
  "Installation method": "安装方式",
  "Instruction": "指令",
  "Instructions": "指令",
  "Instructions and settings": "指令和设置",
  "Instructions saved": "指令已保存",
  "Integration": "集成",
  "Integration ID": "集成 ID",
  "Integration connection": "集成连接",
  "Integration guides": "集成指南",
  "Integration reservation": "集成预留",
  "Integration server": "集成服务器",
  "Integration server reservation": "集成服务器预留",
  "Integration setting": "集成设置",
  "Integration tool": "集成工具",
  "Integration type": "集成类型",
  "Integrations": "集成",
  "Interleaved": "交错",
  "Internal server error": "服务器内部错误",
  "Interrupt": "中断",
  "Interrupted": "已中断",
  "Interval": "间隔",
  "Invalid Date": "无效日期",
  "Invalid IP address or CIDR": "IP 地址或 CIDR 无效",
  "Invalid credentials": "凭据无效",
  "Invalid date": "无效日期",
  "Invalid date string": "无效的日期字符串",
  "Invalid input": "输入无效",
  "Invitation": "邀请",
  "Invitation expired": "邀请已过期",
  "Invitation expiring": "邀请即将过期",
  "Invitation resent": "邀请已重新发送",
  "Invite": "邀请",
  "Invite Members": "邀请成员",
  "Invite continuation": "邀请延续",
  "Invite members": "邀请成员",
  "Invite members to give them access to this workspace.": "邀请成员以授予他们此工作区的访问权限。",
  "Invite org ID": "邀请组织 ID",
  "Invite people": "邀请成员",
  "Invite token": "邀请令牌",
  "Invite your team": "邀请工作区成员",
  "Invite your team (Optional)": "邀请工作区成员（可选）",
  "Invited by email": "邀请人邮箱",
  "Invoice": "发票",
  "Invoice ID": "账单 ID",
  "Invoice details": "账单详情",
  "Invoice number": "账单编号",
  "Invoice overdue": "发票已逾期",
  "Invoice pdf URL": "账单 PDF URL",
  "Invoiced at the end of the month under your agreement.": "按你的协议在月底开具发票。",
  "Invoiced monthly": "按月开票",
  "Invoices": "发票",
  "Invoices and receipts appear here.": "发票和收据会显示在这里。",
  "Iran": "伊朗",
  "Iraq": "伊拉克",
  "Ireland": "爱尔兰",
  "Isle of Man": "马恩岛",
  "Israel": "以色列",
  "Issued": "开具时间",
  "Issued at": "开具时间",
  "Issuer": "颁发方",
  "Issuer ID": "发行者 ID",
  "Issuer URL": "发行者 URL",
  "It can do anything you can in this team until you sign out of the app.": "在你从该应用退出登录之前，它可以在此工作区中做你能做的任何事。",
  "It leaves everyone's OpenCode within a minute.": "它会在一分钟内从所有人的 OpenCode 中移除。",
  "It may have been deleted.": "它可能已被删除。",
  "It may have been removed, or the link is wrong.": "它可能已被移除，或链接有误。",
  "It moves to Add-ons as an optional skill that any member can turn on.": "它会作为可选技能移到附加组件中，任何成员都可以开启。",
  "It needs a team of two or more.": "需要两人或以上的工作区。",
  "It stops running.": "它将不再运行。",
  "It was deleted or has expired.": "它已被删除或已过期。",
  "It won't renew. You can undo this before then.": "不会续费。在此之前你可以撤销。",
  "Italy": "意大利",
  "Items": "条目",
  "Its keys, usage and settings are deleted. Your account stays.": "密钥、用量和设置已删除。你的账号仍然保留。",
  "Its link stops working, and its comments and checkboxes are deleted.": "其链接将失效，评论和复选框也会被删除。",
  "Its pull requests pass a check and a reviewer before GitHub sees them": "它的拉取请求先通过检查和审核，才会提交到 GitHub",
  "Its triggers stop, and its skills and instructions are deleted.": "它的触发器将停止，技能和指令也会被删除。",
  "JSON copied": "JSON 已复制",
  "JSON value": "JSON 值",
  "Jamaica": "牙买加",
  "Jan": "1 月",
  "January": "1 月",
  "Japan": "日本",
  "Jersey": "泽西岛",
  "Join": "加入",
  "Join a workspace to create an API key.": "加入工作区后才能创建 API 密钥。",
  "Joined": "已加入",
  "Joined ascending": "加入时间升序",
  "Joined at": "加入时间",
  "Joined date": "加入日期",
  "Joined descending": "加入时间降序",
  "Jordan": "约旦",
  "Jul": "7 月",
  "July": "7 月",
  "Jun": "6 月",
  "June": "6 月",
  "Just now": "刚刚",
  "Jwks uri": "JWKS URI",
  "Kazakhstan": "哈萨克斯坦",
  "Keep": "保留",
  "Keep Go Plus until ": "保留 Go Plus 至 ",
  "Keep account": "保留账户",
  "Keep editing": "继续编辑",
  "Keep going on your balance past the limits.": "超出限额后继续使用你的余额。",
  "Keep groups in step with your directory": "让群组与目录保持一致",
  "Keep it": "保留",
  "Keep renewing": "继续续订",
  "Keep subscription": "保留订阅",
  "Keep team": "保留工作区",
  "Keep workspace": "保留工作区",
  "Kenya": "肯尼亚",
  "Kept closed": "保持关闭",
  "Key": "密钥",
  "Key name": "密钥名称",
  "Key not found": "未找到该密钥",
  "Keyboard shortcuts": "键盘快捷键",
  "Keys": "密钥",
  "Keys and usage": "密钥与用量",
  "Keys come from the issuer's /.well-known/openid-configuration.": "密钥来自签发方的 /.well-known/openid-configuration。",
  "Keys members created for themselves from Account settings. They act as that member.": "成员在“账户”设置中自行创建的密钥。这些密钥以该成员的身份行事。",
  "Keys members made for themselves.": "成员为自己创建的密钥。",
  "Keys will work from any IP address. Save again to confirm.": "密钥将可从任何 IP 地址使用。再次保存以确认。",
  "Keys work from any IP address": "密钥可从任何 IP 地址使用",
  "Kind": "类型",
  "Kiribati": "基里巴斯",
  "Kosovo": "科索沃",
  "Kuwait": "科威特",
  "Kyrgyzstan": "吉尔吉斯斯坦",
  "Label": "标签",
  "Labels": "标签",
  "Language": "语言",
  "Laos": "老挝",
  "Last 24 hours": "近 24 小时",
  "Last 30 days": "最近 30 天",
  "Last 4 digits": "后 4 位",
  "Last 6 months": "近 6 个月",
  "Last 7 days": "最近 7 天",
  "Last 90 days": "最近 90 天",
  "Last Active": "最近活跃",
  "Last active": "最近活跃",
  "Last active at": "最近活跃时间",
  "Last hour": "最近一小时",
  "Last message at": "最后消息时间",
  "Last month": "上个月",
  "Last payment": "上次付款",
  "Last successful snapshot shown. Refresh failed.": "显示的是最后一次成功快照。刷新失败。",
  "Last turn changes": "最后一轮变更",
  "Last updated": "最近更新",
  "Last used": "最近使用",
  "Last used at": "最近使用时间",
  "Last week": "上周",
  "Latency": "延迟",
  "Latency ms": "延迟（毫秒）",
  "Later": "稍后",
  "Latest 50 · 7 days": "最近 50 条 · 7 天",
  "Latest runs": "最近运行",
  "Latest usage at": "最近使用时间",
  "Latest usage unavailable": "最近使用情况不可用",
  "Latvia": "拉脱维亚",
  "Leaderboard": "排行榜",
  "Leaderboard page with an Activity breadcrumb above it": "排行榜页面，上方有“动态”面包屑",
  "Leaderboard visibility": "排行榜可见性",
  "Leaderboard visible to members": "排行榜对成员可见",
  "Learn more": "了解更多",
  "Leave": "离开",
  "Leave restriction": "离开限制",
  "Leave without saving?": "不保存就离开？",
  "Leave workspace": "离开工作区",
  "Lebanon": "黎巴嫩",
  "Legal": "法律",
  "Legend": "图例",
  "Lesotho": "莱索托",
  "Less than a day left at your current pace": "按当前用量不足一天",
  "Let agents answer email sent to your support address.": "让智能体回复发送到你支持邮箱的邮件。",
  "Let agents search the live web from your OpenCode client.": "让智能体从你的 OpenCode 客户端搜索实时网页。",
  "Let agents use GitHub.": "允许智能体使用 GitHub。",
  "Let members share opt-in skills.": "允许成员分享可选启用的技能。",
  "Let members sign in with your identity provider.": "让成员通过你的身份提供商登录。",
  "Let service accounts use GitHub.": "允许服务账号使用 GitHub。",
  "Let workspace administrators choose which connections serve each model, in order, with traffic splits.": "让工作区管理员决定每个模型由哪些连接按顺序提供服务，并分配流量比例。",
  "Liberia": "利比里亚",
  "Libya": "利比亚",
  "Liechtenstein": "列支敦士登",
  "Lifecycle applied at": "生命周期应用时间",
  "Light": "浅色",
  "Limit": "限额",
  "Limit all service accounts combined": "限制所有服务账号合计",
  "Limit all service accounts individually": "分别限制每个服务账号",
  "Limit applies": "限额适用对象",
  "Limit built-in tools": "限制内置工具",
  "Limit counts": "限额计数方式",
  "Limit dollars": "限额（美元）",
  "Limit each member": "限制每位成员",
  "Limit members and service accounts combined": "限制成员和服务账号合计",
  "Limit providers": "限制提供商",
  "Limit reached": "已达上限",
  "Limit tracking": "限额跟踪",
  "Limit which IP addresses can use this account's API keys.": "限制哪些 IP 地址可以使用此账户的 API 密钥。",
  "Limited by": "受限原因",
  "Limited regions": "区域受限",
  "Limited regions · Limited time": "限定地区 · 限时",
  "Limited time": "限时免费",
  "Limited to": "仅限于",
  "Limits": "限额",
  "Limits and Status": "上限与状态",
  "Limits unavailable.": "限额不可用。",
  "Limits › Context": "限额 › 上下文",
  "Limits › Input": "限额 › 输入",
  "Limits › Output": "限额 › 输出",
  "Line1": "地址行 1",
  "Line2": "地址行 2",
  "Link": "Link",
  "Link copied": "链接已复制",
  "Linked": "已关联",
  "Linked at": "关联时间",
  "Linked by": "关联方",
  "Linked providers": "已关联提供商",
  "Links": "链接",
  "List": "列表",
  "List addresses to turn away requests from anywhere else.": "列出地址后，来自其他地方的请求都会被拒绝。",
  "List member budgets": "列出成员预算",
  "List member budgets and monthly spend": "列出成员预算和每月支出",
  "List price": "标价",
  "Lithuania": "立陶宛",
  "Live web search for agents. $0.01 per successful search, billed to the workspace balance and counted toward applicable all-spend budget policies.": "为智能体提供实时网页搜索。每次成功搜索 $0.01，从工作区余额扣费，并计入适用的全量支出预算策略。",
  "Live web search for agents. $0.01 per successful search, paid from your balance and counted toward spend limits.": "为智能体提供实时网页搜索。每次成功搜索 $0.01，从余额中扣除，并计入消费上限。",
  "Load more": "加载更多",
  "Loaded": "已加载",
  "Loading": "加载中",
  "Loading API keys...": "正在加载 API 密钥...",
  "Loading API keys…": "正在加载 API 密钥…",
  "Loading Go usage": "正在加载 Go 用量",
  "Loading MCP servers...": "正在加载 MCP 服务器…",
  "Loading SSO connection...": "正在加载 SSO 连接...",
  "Loading SSO domain access...": "正在加载 SSO 域名访问权限...",
  "Loading activity": "正在加载动态",
  "Loading artifacts…": "正在加载 Artifacts…",
  "Loading audit": "正在加载审计",
  "Loading audit log": "正在加载审计日志",
  "Loading billing": "正在加载账单",
  "Loading billing details...": "正在加载账单详情...",
  "Loading billing...": "正在加载账单...",
  "Loading billing…": "正在加载账单…",
  "Loading boxes…": "正在加载 Box…",
  "Loading changes…": "正在加载变更…",
  "Loading directory groups…": "正在加载目录群组…",
  "Loading directory sync...": "正在加载目录同步...",
  "Loading email domains...": "正在加载邮箱域名…",
  "Loading history…": "正在加载历史记录…",
  "Loading invoices": "正在加载发票",
  "Loading invoices...": "正在加载账单...",
  "Loading leaderboard": "正在加载排行榜",
  "Loading logs": "正在加载日志",
  "Loading members": "正在加载成员",
  "Loading model": "正在加载模型",
  "Loading model breakdown...": "正在加载模型明细...",
  "Loading models": "正在加载模型",
  "Loading models...": "正在加载模型...",
  "Loading payment methods": "正在加载支付方式",
  "Loading payment methods...": "正在加载付款方式...",
  "Loading payment options…": "正在加载付款选项…",
  "Loading personal": "正在加载个人…",
  "Loading policy limit…": "正在加载策略限额…",
  "Loading privacy settings...": "正在加载隐私设置…",
  "Loading providers": "正在加载提供商",
  "Loading providers...": "正在加载提供商...",
  "Loading request log...": "正在加载请求日志...",
  "Loading request logs": "正在加载请求日志",
  "Loading requests...": "正在加载请求...",
  "Loading rules…": "正在加载规则…",
  "Loading saved SAML setup...": "正在加载已保存的 SAML 设置...",
  "Loading secrets…": "正在加载密钥…",
  "Loading service account...": "正在加载服务账号...",
  "Loading service accounts...": "正在加载服务账号...",
  "Loading single sign-on…": "正在加载单点登录…",
  "Loading skills...": "正在加载技能…",
  "Loading subscriptions": "正在加载订阅",
  "Loading teams…": "正在加载工作区…",
  "Loading tools...": "正在加载工具…",
  "Loading usage": "正在加载用量",
  "Loading usage data": "正在加载用量数据",
  "Loading user usage...": "正在加载用户用量...",
  "Loading workspace policy...": "正在加载工作区策略...",
  "Loading workspace...": "正在加载工作区...",
  "Loading workspaces": "正在加载工作区",
  "Loading workspaces...": "正在加载工作区…",
  "Loading workspace…": "正在加载工作区…",
  "Loading your plan": "正在加载你的套餐",
  "Loading your plan…": "正在加载你的套餐…",
  "Loading...": "加载中...",
  "Loading…": "加载中…",
  "Location": "位置",
  "Log in": "登录",
  "Log in to OpenCode Console": "登录 OpenCode 控制台",
  "Log in to the Auth0 Dashboard.": "登录 Auth0 控制面板。",
  "Log in to the Okta Admin Console.": "登录 Okta 管理控制台。",
  "Log out": "退出登录",
  "Login": "登录",
  "Logs": "日志",
  "Logs and Audit on Activity, with the last 40 requests and this week's changes": "“动态”页面上的日志与审计，显示最近 40 条请求和本周的变更",
  "Logs details": "日志详情",
  "Longer context": "更长上下文",
  "Look back 30 days": "回溯 30 天",
  "Looking for a monthly subscription?": "想找按月订阅？",
  "Looking up the repository…": "正在查找仓库…",
  "Lost": "已丢失",
  "Low": "低",
  "Low cost coding models for everyone": "人人可用的低成本编程模型",
  "Low-cost models": "低成本模型",
  "Luxembourg": "卢森堡",
  "MCP server": "MCP 服务器",
  "MCP server catalog": "MCP 服务器目录",
  "MCP servers": "MCP 服务器",
  "MCP servers are in early access": "MCP 服务器处于抢先体验阶段",
  "MCP servers, hosted services, and skills share one list.": "MCP 服务器、托管服务和技能共用同一个列表。",
  "Macao": "中国澳门",
  "Macao SAR China": "中国澳门特别行政区",
  "Machine principals for CI and automations": "用于 CI 和自动化的计算机主体",
  "Madagascar": "马达加斯加",
  "Make a request": "构造请求",
  "Make another member an owner before you leave.": "离开前请先将另一位成员设为所有者。",
  "Make another member an owner first; a workspace needs one.": "请先将另一位成员设为所有者，工作区至少需要一位所有者。",
  "Make another member an owner to leave.": "请先将另一位成员设为所有者才能离开。",
  "Make default": "设为默认",
  "Make sure you've copied this secret. It won't be shown again.": "请确认你已复制此密钥。它不会再次显示。",
  "Makers": "厂商",
  "Makes Console web search the default in every member’s OpenCode configuration, so they can search the public web from their agent. A member can still choose another search provider.": "将 Console 网页搜索设为每位成员 OpenCode 配置中的默认搜索提供商，以便他们可以通过智能体搜索公共网页。成员仍可选择其他搜索提供商。",
  "Making edits": "正在编辑",
  "Malawi": "马拉维",
  "Malaysia": "马来西亚",
  "Maldives": "马尔代夫",
  "Mali": "马里",
  "Malta": "马耳他",
  "Manage": "管理",
  "Manage OpenCode Console from your OpenCode client using AI.": "通过 AI 从你的 OpenCode 客户端管理 OpenCode 控制台。",
  "Manage OpenCode Go": "管理 OpenCode Go",
  "Manage agents across your team": "在团队中管理智能体",
  "Manage credits, payment methods and invoices.": "管理额度、支付方式和账单。",
  "Manage in Claude": "在 Claude 中管理",
  "Manage keys used to access the API.": "管理用于访问 API 的密钥。",
  "Manage privacy": "管理隐私",
  "Manage roles and review access.": "管理角色并审查访问权限。",
  "Manage roles, review access, and open each member for more detail.": "管理角色、审查访问权限，并打开每位成员查看更多详情。",
  "Manage subscription": "管理订阅",
  "Manage the Console from OpenCode. Members see their own usage and spend limits; owners and admins also manage providers and models and review members’ usage.": "在 OpenCode 中管理控制台。成员可查看自己的用量和消费上限；所有者和管理员还可以管理提供商和模型，并查看成员用量。",
  "Manage your profile, sign-in and the workspaces you belong to.": "管理你的个人资料、登录方式以及你所属的工作区。",
  "Manage your spend": "管理你的支出",
  "Managed": "托管",
  "Managed by": "管理者",
  "Managed by SSO": "由 SSO 管理",
  "Managed connection ID": "托管连接 ID",
  "Managed providers only": "仅受管提供商",
  "Manual": "手动",
  "Manual entry": "手动输入",
  "Mar": "3 月",
  "March": "3 月",
  "Mark all ": "标记所有 ",
  "Mark all matching": "标记所有匹配项",
  "Mark all members": "标记所有成员",
  "Marshall Islands": "马绍尔群岛",
  "Martinique": "马提尼克",
  "Match": "匹配",
  "Match by maker or price": "按厂商或价格匹配",
  "Match the name in your OpenCode config.": "与你 OpenCode 配置中的名称保持一致。",
  "Matches *": "匹配 *",
  "Matching models": "匹配的模型",
  "Mauritania": "毛里塔尼亚",
  "Mauritius": "毛里求斯",
  "Max": "最大值",
  "Max attempts must be between 1 and 10.": "最大尝试次数必须在 1 到 10 之间。",
  "Max attempts per connection": "每个连接的最大尝试次数",
  "Maximum budget": "预算上限",
  "Maximum key lifetime": "密钥最长有效期",
  "Maximum reasoning budget": "最大推理预算",
  "May": "5 月",
  "Mayotte": "马约特",
  "Mcp": "MCP",
  "Me": "我",
  "Medium": "中",
  "Member": "成员",
  "Member actions": "成员操作",
  "Member budget API": "成员预算 API",
  "Member budgets": "成员预算",
  "Member count": "成员数量",
  "Member payment failed": "成员付款失败",
  "Member payment needs approval": "成员付款待批准",
  "Member personal API keys": "成员个人 API 密钥",
  "Member publishing": "成员发布",
  "Member skill publishing": "成员技能发布",
  "Members": "成员",
  "Members and service accounts": "成员和服务账号",
  "Members and service accounts are now in Settings": "成员和服务账号已移至「设置」",
  "Members and service accounts this policy applies to": "此策略适用的成员和服务账号",
  "Members are matched by their selection": "成员按其选择进行匹配",
  "Members are matched by their tags": "成员按其标签进行匹配",
  "Members can see this": "成员可见",
  "Members create personal API keys from Account settings.": "成员可在账户设置中创建个人 API 密钥。",
  "Members may be stale because their latest refresh failed.": "最近一次刷新失败，成员列表可能不是最新的。",
  "Members must be unique": "成员不能重复",
  "Members of each group get its tag and lose it when they leave. Tags added by hand stay.": "每个群组的成员会获得其标签，离开时失去该标签。手动添加的标签会保留。",
  "Members see the workspace and their own usage and budget policies.": "成员可查看工作区以及自己的用量和预算策略。",
  "Members sign in through Okta, Microsoft Entra ID, Google Workspace or any OIDC or SAML 2.0 provider. Once you verify an email domain, people signing in with that domain are sent to your identity provider.": "成员可通过 Okta、Microsoft Entra ID、Google Workspace 或任何 OIDC 或 SAML 2.0 提供商登录。验证邮箱域名后，使用该域名登录的人会被引导到你的身份提供商。",
  "Members tagged": "已标记标签的成员",
  "Members tagged with": "已标记以下标签的成员",
  "Members tagged with ": "已标记以下标签的成员：",
  "Members this policy applies to": "此策略适用的成员",
  "Members waiting for payment": "等待付款的成员",
  "Members, service accounts, providers and models now have a Controls section that lists every policy rule and reservation that applies to them. Owners and admins can change those rules and reservations in the same section.": "成员、服务账号、提供商和模型现在都有“控制”部分，列出适用于它们的每条策略规则和预留。所有者和管理员可以在同一部分更改这些规则和预留。",
  "Membership capacity": "成员容量",
  "Memberships": "成员关系",
  "Mention @OpenCode in a channel it's in, or send it a DM.": "在它所在的频道中提及 @OpenCode，或给它发私信。",
  "Mention @OpenCode in channels, threads and DMs.": "在频道、话题和私信中 @OpenCode。",
  "Menu": "菜单",
  "Message": "消息",
  "Message ID": "消息 ID",
  "Message count": "消息数",
  "Metadata": "元数据",
  "Method": "方法",
  "Metric": "指标",
  "Mexico": "墨西哥",
  "Micronesia": "密克罗尼西亚",
  "Min": "最小值",
  "Minimal": "最小",
  "Minimum budget": "预算下限",
  "Minimum reasoning budget": "最小推理预算",
  "Minimum reasoning budget cannot exceed the maximum": "最小推理预算不能超过最大推理预算",
  "Minute price": "每分钟价格",
  "Missing": "缺失",
  "Missing key": "缺少密钥",
  "Mix and match": "灵活混用",
  "Mo": "一",
  "Modalities": "模态",
  "Mode": "模式",
  "Model": "模型",
  "Model ID": "模型 ID",
  "Model ID is required": "模型 ID 不能为空",
  "Model access": "模型访问权限",
  "Model actions": "模型操作",
  "Model and Web Search costs for the selected range.": "所选时间范围内模型和网页搜索的成本。",
  "Model and user": "模型和用户",
  "Model contains": "模型包含",
  "Model count": "模型数量",
  "Model limit reached": "已达到模型数上限",
  "Model management enabled": "已启用模型管理",
  "Model names": "模型名称",
  "Model prices per 1M tokens and features": "每百万 token 的模型价格与功能",
  "Model privacy and region controls": "模型隐私和区域控制",
  "Model reservation": "模型预留",
  "Model saved": "模型已保存",
  "Model settings": "模型设置",
  "Model sources": "模型来源",
  "Model type": "模型类型",
  "Model vendor": "模型提供商",
  "Model vendors": "模型提供商",
  "Models": "模型",
  "Models & tools": "模型与工具",
  "Models billed by usage": "按用量计费的模型",
  "Models included with Go and Go Plus": "Go 与 Go Plus 包含的模型",
  "Models reservation": "模型预留",
  "Models the limit counts": "计入上限的模型",
  "Modified": "修改时间",
  "Moldova": "摩尔多瓦",
  "Mon": "周一",
  "Monaco": "摩纳哥",
  "Monday": "星期一",
  "Monday to Friday, excluding US holidays": "周一至周五（美国节假日除外）",
  "Mongolia": "蒙古",
  "Monitor workspace requests, token usage, and costs.": "监控工作区请求、Token 用量和成本。",
  "Montenegro": "黑山",
  "Month-to-date daily average, extrapolated to month end in UTC": "本月至今的每日平均值，按 UTC 推算至月底",
  "Monthly": "每月",
  "Monthly Go limit: 100%": "每月 Go 限额：100%",
  "Monthly budget": "每月预算",
  "Monthly budget left": "每月剩余预算",
  "Monthly cumulative usage and forecast": "每月累计用量和预测",
  "Monthly limit": "每月上限",
  "Monthly limit in dollars": "每月限额（美元）",
  "Monthly limit reached": "已达到每月限额",
  "Monthly member budget": "每月成员预算",
  "Monthly per-service-account budget": "每月单服务账号预算",
  "Monthly service account budget": "每月服务账号预算",
  "Monthly spend": "月度支出",
  "Monthly spend limit": "每月消费上限",
  "Monthly spend limit in USD": "每月消费上限（美元）",
  "Monthly usage": "每月用量",
  "Monthly workspace budget": "每月工作区预算",
  "Montserrat": "蒙特塞拉特",
  "More": "更多",
  "More actions": "更多操作",
  "More apps": "更多应用",
  "More matches available. Keep typing to narrow your search.": "还有更多结果，继续输入以缩小范围。",
  "More owners are listed in People.": "更多所有者可在“成员”中查看。",
  "More sections": "更多页面",
  "More than": "超过",
  "More updates": "更多更新",
  "More usage in your Go workspace": "在你的 Go 工作区中使用更多用量",
  "Morocco": "摩洛哥",
  "Most active members": "最活跃成员",
  "Most spent on one model in this period": "本期间在单一模型上的最高支出",
  "Move": "移动",
  "Move to workspace…": "移至工作区…",
  "Moved": "已移动",
  "Moved to workspace": "已移至工作区",
  "Mozambique": "莫桑比克",
  "Multiplier": "倍数",
  "Muse Spark 1.2 Contributor": "Muse Spark 1.2 Contributor",
  "Must be a valid domain (e.g. company.com).": "必须是有效域名（例如 company.com）。",
  "Must match the token's iss claim exactly, including any trailing slash.": "必须与令牌的 iss 声明完全一致，包括末尾的斜杠。",
  "My Go subscription will end now, with no refund.": "我的 Go 订阅将立即结束，不予退款。",
  "My OpenCode Go subscription will end now, with no refund.": "我的 OpenCode Go 订阅将立即结束，且不予退款。",
  "My projects": "我的项目",
  "My usage": "我的用量",
  "Myanmar (Burma)": "缅甸",
  "Name": "名称",
  "Name at least one provider": "请至少命名一个提供商",
  "Name is required": "名称不能为空",
  "Name is required.": "名称不能为空。",
  "Name not updated": "名称未更新",
  "Name the claim each condition checks.": "请为每个条件填写要检查的声明名称。",
  "Name the group.": "请为群组命名。",
  "Name the service account first.": "请先为服务账号命名。",
  "Name this key.": "请为此密钥命名。",
  "Name to delete": "要删除的名称",
  "Name updated": "名字已更新",
  "Name, A to Z": "名称，A 到 Z",
  "Namibia": "纳米比亚",
  "Narrow the filters or time range to export the rest.": "缩小筛选条件或时间范围以导出其余内容。",
  "Nauru": "瑙鲁",
  "Navigate to APIs & Services > Credentials.": "导航至 APIs & Services > Credentials。",
  "Navigate to the app's overview page, then copy the Client ID, Client Secret, and Issuer ID into the fields below.": "进入应用的概览页面，将 Client ID、Client Secret 和 Issuer ID 复制到下方字段中。",
  "Navigation results": "导航结果",
  "Need a Claude billing admin to approve?": "需要 Claude 账单管理员批准？",
  "Need a different limit or terms?": "需要调整额度或条款？",
  "Needs bank approval": "需要银行批准",
  "Needs confirmation": "待确认",
  "Needs reconnecting": "需要重新连接",
  "Needs review": "待审核",
  "Needs setup": "需要设置",
  "Needs your attention": "需要你处理",
  "Nepal": "尼泊尔",
  "Netherlands": "荷兰",
  "Netherlands (Holland)": "荷兰",
  "Never": "从未",
  "Never used": "从未使用",
  "Never used by your team": "你的工作区从未使用过",
  "New": "新的",
  "New API keys must expire within this time. Existing keys keep their expiry.": "新 API 密钥必须在此期限内过期。现有密钥保持原有的过期时间。",
  "New Caledonia": "新喀里多尼亚",
  "New Go subscriptions are temporarily unavailable.": "暂时无法开通新的 Go 订阅。",
  "New MCP server": "新建 MCP 服务器",
  "New OIDC Connection": "新建 OIDC 连接",
  "New SAML Connection": "新建 SAML 连接",
  "New SCIM token": "新建 SCIM 令牌",
  "New Zealand": "新西兰",
  "New agent": "新建智能体",
  "New application": "新应用",
  "New card": "新银行卡",
  "New conversation": "新对话",
  "New forwarding address…": "新的转发地址…",
  "New group": "新建群组",
  "New key": "新密钥",
  "New message": "新消息",
  "New models": "新模型",
  "New models enabled": "启用新模型",
  "New password": "新密码",
  "New policy created": "新策略已创建",
  "New registration": "新注册",
  "New requests take a few seconds to appear.": "新请求需要几秒钟才能显示。",
  "New route created": "新路由已创建",
  "New service account": "新建服务账号",
  "New skill": "新建技能",
  "New tag": "新标签",
  "New team": "新建工作区",
  "New team key": "新建工作区密钥",
  "New token": "新令牌",
  "Newer": "较新",
  "Newer change": "较新的变更",
  "Newer models are often global-only. Pick a specific region, such as europe-west4, only when data residency requires it.": "较新的模型通常仅支持全球区域。只有在数据驻留有要求时，才选择特定区域（例如 europe-west4）。",
  "Newer updates": "较新的更新",
  "Next": "下一步",
  "Next cursor": "下一页游标",
  "Next file": "下一个文件",
  "Next invoice": "下一张账单",
  "Next match": "下一个匹配项",
  "Next month is paid": "下个月的费用已支付",
  "Next page": "下一页",
  "Next payment": "下次付款",
  "Next payment attempt at": "下次支付尝试时间",
  "Next period paid": "下周期已支付",
  "Next request": "下一个请求",
  "Next step": "下一步",
  "Next week": "下周",
  "Nicaragua": "尼加拉瓜",
  "Niger": "尼日尔",
  "Nigeria": "尼日利亚",
  "Niue": "纽埃",
  "No": "否",
  "No API key": "没有 API 密钥",
  "No API keys": "无 API 密钥",
  "No API keys yet": "还没有 API 密钥",
  "No Console API requests": "没有 Console API 请求",
  "No IP restrictions": "无 IP 限制",
  "No MCP servers yet": "还没有 MCP 服务器",
  "No SSO connection": "无 SSO 连接",
  "No SSO connection configured yet": "尚未配置 SSO 连接",
  "No SSO connection configured yet.": "尚未配置 SSO 连接。",
  "No access": "无访问权限",
  "No activity yet": "暂无动态",
  "No agent answers comments here": "此处没有智能体回复评论",
  "No agent answers it": "没有智能体回复",
  "No agents match your search.": "没有匹配的智能体。",
  "No apps or keys yet": "还没有应用或密钥",
  "No apps or keys yet.": "还没有应用或密钥。",
  "No artifacts yet": "还没有 Artifact",
  "No authentication": "无认证",
  "No auto-recharge rule configured.": "尚未配置自动充值规则。",
  "No budget policy": "无预算策略",
  "No changes this week.": "本周没有变更。",
  "No changes yet": "暂无变更",
  "No closed threads.": "没有已关闭的邮件对话。",
  "No console API requests": "无控制台 API 请求",
  "No conversations yet.": "还没有对话。",
  "No cost activity": "无成本活动",
  "No cost this period": "本时段没有费用",
  "No credit left to use": "没有可用额度了",
  "No credit limit": "无额度上限",
  "No credits left": "额度已用完",
  "No credits were purchased.": "未购买任何额度。",
  "No daily limit": "无每日上限",
  "No data": "暂无数据",
  "No data yet": "暂无数据",
  "No date selected.": "未选择日期。",
  "No denied exchanges": "没有被拒绝的交换",
  "No email domains yet.": "还没有邮箱域名。",
  "No email yet.": "还没有邮件。",
  "No enabled models match these filters": "没有已启用的模型符合这些筛选条件",
  "No enabled models match this set.": "没有已启用的模型符合此集合。",
  "No enabled models match.": "没有匹配的已启用模型。",
  "No expiry": "无过期时间",
  "No file changes yet": "暂无文件变更",
  "No groups yet": "还没有群组",
  "No inboxes connected": "尚未连接收件箱",
  "No inference requests": "没有推理请求",
  "No instructions yet": "还没有指令",
  "No instructions.": "没有指令。",
  "No integrations found": "未找到集成",
  "No invoice details yet": "暂无账单详情",
  "No invoices found": "未找到账单",
  "No invoices yet": "暂无账单",
  "No keys match your search.": "没有与搜索匹配的密钥。",
  "No keys yet": "还没有密钥",
  "No label": "无标签",
  "No limit": "无限制",
  "No matching artifacts": "没有匹配的 Artifact",
  "No matching changes": "没有匹配的变更",
  "No matching items": "没有匹配的项",
  "No matching requests": "没有匹配的请求",
  "No member has created a personal key yet.": "还没有成员创建个人密钥。",
  "No member tags yet": "暂无成员标签",
  "No member tags yet.": "暂无成员标签。",
  "No member tags yet. Pick members first": "暂无成员标签。请先选择成员。",
  "No members carry these tags yet.": "还没有成员带有这些标签。",
  "No members have tags yet": "暂无成员标签",
  "No members match your search or filter": "没有符合搜索或筛选条件的成员",
  "No members yet": "暂无成员",
  "No model": "无模型",
  "No model usage": "无模型用量",
  "No model usage was recorded in this range.": "此时间范围内没有记录到模型用量。",
  "No models": "无模型",
  "No models match your search or filter.": "没有模型匹配你的搜索或筛选条件。",
  "No models match your search.": "没有模型匹配你的搜索。",
  "No models yet": "还没有模型",
  "No more providers can be added": "无法再添加提供商",
  "No one": "无人",
  "No one chosen": "未选择任何人",
  "No one chosen yet": "尚未选择任何人",
  "No one matches your search.": "没有人符合你的搜索。",
  "No one's access changes": "没有任何人的访问权限发生变化",
  "No one's access changes.": "没有人的访问权限会改变。",
  "No one. It acts on its own": "无需审批，它会自主执行",
  "No open threads.": "没有进行中的邮件对话。",
  "No payment method": "无支付方式",
  "No personal API keys": "无个人 API 密钥",
  "No policies or reservations apply to": "没有适用于",
  "No projects used in the last 90 days": "近 90 天内没有使用过任何项目",
  "No providers connected": "未连接任何提供商",
  "No providers found": "未找到提供商",
  "No recent client requests": "最近没有客户端请求",
  "No recent requests.": "没有最近的请求。",
  "No requests": "无请求",
  "No requests in the last 7 days": "最近 7 天没有请求",
  "No requests were recorded in this time range.": "此时间范围内没有记录到请求。",
  "No requests yet": "暂无请求",
  "No reservations yet": "暂无预留",
  "No results": "无结果",
  "No results for": "没有找到以下内容的结果：",
  "No results found": "未找到结果",
  "No rule of their own": "没有单独的规则",
  "No rules match your search": "没有匹配的规则",
  "No rules yet": "还没有规则",
  "No runs yet. Its runs will show up here, newest first.": "还没有运行记录。它的运行会按从新到旧的顺序显示在这里。",
  "No service accounts yet": "暂无服务账号",
  "No sessions yet.": "还没有会话。",
  "No skills match your search.": "没有匹配的技能。",
  "No skills yet": "还没有技能",
  "No skills.": "没有技能。",
  "No spend limits": "无支出限额",
  "No spending": "不可消费",
  "No subject": "无主题",
  "No successful exchanges": "没有成功的交换",
  "No tags yet": "还没有标签",
  "No teams match.": "没有匹配的工作区。",
  "No threads match.": "没有匹配的邮件对话。",
  "No token exchanges yet": "还没有令牌交换记录",
  "No tool calls": "没有工具调用",
  "No tools": "无工具",
  "No tools or skills": "没有工具或技能",
  "No tools.": "没有工具。",
  "No tracked changes": "没有被跟踪的变更",
  "No usage in this range": "此时间段内没有用量",
  "No usage this week.": "本周没有用量。",
  "No usage was recorded in this range.": "此时间范围内没有记录到用量。",
  "No usage yet": "暂无用量",
  "No usage yet.": "暂无用量。",
  "No user": "无用户",
  "No user usage": "无用户用量",
  "No user usage was recorded in this range.": "此时间范围内没有记录到用户用量。",
  "No vendor": "无提供商",
  "No vendor on record · Set the model's real vendor": "无提供商记录 · 设置该模型真实的提供商",
  "No workspaces available.": "没有可用的工作区。",
  "No workspaces match.": "没有匹配的工作区。",
  "Non-gallery": "非图库",
  "None": "无",
  "None recorded.": "无记录。",
  "None yet": "暂无",
  "None, it's about my account": "不，是关于我的账户",
  "Nonlinear request scale": "非线性请求规模",
  "Norfolk Island": "诺福克岛",
  "North Korea": "朝鲜",
  "North Macedonia": "北马其顿",
  "Northern Mariana Islands": "北马里亚纳群岛",
  "Norway": "挪威",
  "Not allowed for you": "你不能使用",
  "Not authenticated": "未通过身份验证",
  "Not available for this subscription": "此订阅不支持",
  "Not available to you": "你无法使用",
  "Not cached": "不缓存",
  "Not charged yet · Go Teams has no payment method": "尚未扣款 · Go Teams 没有付款方式",
  "Not charged yet · automatic charge runs within about a minute": "尚未扣款 · 约一分钟内自动扣款",
  "Not confirmed": "未确认",
  "Not connected": "未连接",
  "Not enforcing": "未强制执行",
  "Not enough credit": "余额不足",
  "Not found": "未找到",
  "Not listed": "未列出",
  "Not set": "未设置",
  "Not started": "未开始",
  "Not written yet": "尚未编写",
  "Not you?": "不是你？",
  "Note": "备注",
  "Notes": "备注",
  "Nothing changed.": "没有变化。",
  "Nothing here has rules.": "这里没有设置规则的项目。",
  "Nothing is waiting for your approval.": "没有等待你审批的调用。",
  "Nothing matched these filters.": "没有匹配的筛选结果。",
  "Nothing matches": "没有匹配项",
  "Nothing matches.": "没有匹配项。",
  "Nothing needs review.": "没有需要审核的邮件。",
  "Nothing spent on these models so far this month.": "本月至今在这些模型上没有支出。",
  "Nothing was charged.": "没有产生任何扣款。",
  "Nothing was charged; start again.": "没有产生任何扣款，请重新开始。",
  "Nothing was charged; update your payment method in Billing.": "没有产生任何扣款，请在账单页面更新你的付款方式。",
  "Notifications": "通知",
  "Notifications alt+T": "通知 alt+T",
  "Notion connects and syncs, then Google Drive finishes connecting alongside Slack, GitHub, Linear and other integrations.": "Notion 完成连接并同步，随后 Google Drive 与 Slack、GitHub、Linear 及其他集成一起连接完成。",
  "Nov": "11 月",
  "November": "11 月",
  "Now": "现在",
  "Npm": "npm",
  "Number": "编号",
  "OAuth client ID": "OAuth 客户端 ID",
  "OC Console": "OpenCode 控制台",
  "OIDC - OpenID Connect": "OIDC - OpenID Connect",
  "OIDC discovery": "OIDC 发现",
  "OIDC discovery validation failed.": "OIDC 发现（discovery）验证失败。",
  "Oauth": "OAuth",
  "Oct": "10 月",
  "October": "10 月",
  "Off": "关闭",
  "Offset": "偏移",
  "Ok": "确定",
  "Okta Domain": "Okta 域",
  "Okta,": "Okta、",
  "Okta: API Token, prefixed with \"Bearer \". Entra ID: Secret Token.": "Okta：API Token，需以 \"Bearer \" 为前缀。Entra ID：Secret Token。",
  "Okta: Base URL or SCIM connector base URL. Entra ID: Tenant URL.": "Okta：基础 URL 或 SCIM 连接器基础 URL。Entra ID：租户 URL。",
  "Older": "较早",
  "Older change": "较早的变更",
  "Older updates": "较早的更新",
  "Oman": "阿曼",
  "On": "开启",
  "On for everyone": "对所有人开启",
  "On for everyone, can't turn off": "对所有人开启，不能关闭",
  "Once": "一次",
  "Once connected you can access everything available in Console. Not installed yet?": "连接后，你就可以访问 Console 中提供的所有内容。还没有安装吗？",
  "One IPv4 or IPv6 address or CIDR range per line, up to 64. Leave blank to allow any IP.": "每行一个 IPv4 或 IPv6 地址或 CIDR 范围，最多 64 行。留空允许所有 IP。",
  "One bill for the whole workspace": "整个工作区一张账单",
  "One command sets up Claude Code, Codex, Pi, DeepSeek Harness or Hermes Agent to use your workspace's models and follow its policies.": "一条命令即可让 Claude Code、Codex、Pi、DeepSeek Harness 或 Hermes Agent 使用你工作区的模型并遵循其策略。",
  "One of these models is no longer available. Reload the page and try again.": "其中一个模型已不可用。请刷新页面后重试。",
  "One tab for spending, your usage, the leaderboard, recent requests, and recent changes. It replaces Overview, Usage, Leaderboard, Logs, and Audit.": "一个标签页汇总支出、用量、排行榜、最近请求和最近更改。它取代了概览、用量、排行榜、日志和审计。",
  "One uppercase letter, number, or symbol": "包含一个大写字母、数字或符号",
  "One-time credits": "一次性额度",
  "One-time credits are not available for this billing plan.": "此账单套餐不支持一次性额度。",
  "One-time top-up": "一次性充值",
  "Ongoing incidents": "进行中的事件",
  "Only OpenCode v2 can refuse providers outside this workspace, like a member's own API key.": "只有 OpenCode v2 可以拒绝此工作区之外的提供商，例如成员自己的 API 密钥。",
  "Only a budget can cover the entire workspace. Choose who this applies to instead.": "只有预算规则可以覆盖整个工作区。请改为选择此规则的适用对象。",
  "Only admins can open that page.": "只有管理员可以打开该页面。",
  "Only approve if you started this sign-in in your terminal.": "仅当你在终端中发起了这次登录时才批准。",
  "Only approve if you started this sign-in yourself.": "仅当这次登录是你本人发起时才批准。",
  "Only available for single member workspaces.": "仅适用于单人工作区。",
  "Only changes by this actor": "仅限此操作者的变更",
  "Only enabled models are available to members.": "仅已启用的模型可供成员使用。",
  "Only enabled models are available to members. Prices per 1M tokens unless noted.": "仅已启用的模型可供成员使用。价格按每 100 万个 Token 计算，另有说明的除外。",
  "Only enabled models are available with Go.": "仅已启用的模型可在 Go 中使用。",
  "Only enabled models will be available to members. Prices per 1M tokens.": "仅启用模型后，成员才可使用，价格按每 100 万个 Token 计算。",
  "Only for issuers that lock the audience to a client ID. Leave blank to use the Console's.": "仅用于将受众锁定为客户端 ID 的签发方。留空则使用控制台的 URL。",
  "Only members can use it, with their own accounts": "仅成员可以用自己的账号使用",
  "Only owners can change an owner's role.": "只有所有者可以更改所有者的角色。",
  "Only owners can change these.": "只有所有者可以更改这些设置。",
  "Only owners can remove an owner.": "只有所有者可以移除所有者。",
  "Only requests with this value": "仅限具有此值的请求",
  "Only some people": "仅部分成员",
  "Only some people can use this": "仅部分人员可以使用",
  "Only some team keys": "仅部分工作区密钥",
  "Only the subscriber can change plans.": "只有订阅者可以更改套餐。",
  "Only the subscriber can switch between Go and Go Plus.": "只有订阅者可以在 Go 和 Go Plus 之间切换。",
  "Only their write tools": "仅限他们的写入工具",
  "Only these": "仅限这些",
  "Only these models": "仅限这些模型",
  "Only these models.": "仅这些模型。",
  "Only use this if your provider supports SP metadata import.": "仅当你的提供商支持 SP 元数据导入时才使用此项。",
  "Only workflows running on this branch sign in.": "只有在此分支上运行的工作流才能登录。",
  "Only workflows running on this environment sign in.": "只有在此环境中运行的工作流才能登录。",
  "Only workspace owners and admins can invite members and change roles.": "只有工作区所有者和管理员可以邀请成员和更改角色。",
  "Only…": "仅限…",
  "Open": "打开",
  "Open Add-ons": "打开附加组件",
  "Open Console": "打开控制台",
  "Open Go": "打开 Go",
  "Open Settings": "打开设置",
  "Open Slack": "打开 Slack",
  "Open billing drawer": "打开账单抽屉",
  "Open file": "打开文件",
  "Open in All rules": "在“全部规则”中打开",
  "Open in OpenCode app": "在 OpenCode 应用中打开",
  "Open in browser": "在浏览器中打开",
  "Open instructions": "打开指令",
  "Open menu": "打开菜单",
  "Open on GitHub": "在 GitHub 上打开",
  "Open provider console": "打开提供商控制台",
  "Open route": "打开路由",
  "Open settings": "打开设置",
  "Open skill": "打开技能",
  "OpenAI images": "OpenAI 图片",
  "OpenCode Box renewal": "OpenCode Box 续费",
  "OpenCode Box will stop acting as you on GitHub.": "OpenCode Box 将不再以你的身份在 GitHub 上操作。",
  "OpenCode Console": "OpenCode 控制台",
  "OpenCode Console Internal API": "OpenCode 控制台内部 API",
  "OpenCode Console Public API": "OpenCode 控制台公共 API",
  "OpenCode Console is provided by Anomaly Innovations, Inc. The": "OpenCode Console 由 Anomaly Innovations, Inc. 提供。",
  "OpenCode Go is paused until the renewal is paid.": "OpenCode Go 已暂停，续费付款后恢复。",
  "OpenCode Go works in OpenCode, Claude Code, Codex, Hermes, Pi and other supported apps.": "OpenCode Go 可在 OpenCode、Claude Code、Codex、Hermes、Pi 及其他支持的应用中使用。",
  "OpenCode Home": "OpenCode 首页",
  "OpenCode Support": "OpenCode 支持",
  "OpenCode Web Search": "OpenCode 网页搜索",
  "OpenCode actions": "OpenCode 操作",
  "OpenCode applies this rule on each person's computer.": "此规则由每个人电脑上的 OpenCode 执行。",
  "OpenCode automatic credit recharge": "OpenCode 额度自动充值",
  "OpenCode can now send your custom provider a signed token naming the member or service account behind each model request.": "OpenCode 现在可以向你的自定义提供商发送签名令牌，标明每个模型请求背后的成员或服务账号。",
  "OpenCode config": "OpenCode 配置",
  "OpenCode configuration": "OpenCode 配置",
  "OpenCode credits": "OpenCode 额度",
  "OpenCode documentation": "OpenCode 文档",
  "OpenCode home": "OpenCode 首页",
  "OpenCode inference": "OpenCode 推理",
  "OpenCode is an open source AI coding agent, and OpenCode Console is where teams manage it. A workspace's owners and admins add integrations in Console and decide who can use each one, which of its tools are on, and whether it's limited to tools that only read. Tools an integration adds or changes later are available right away, unless an owner or admin holds them for review.": "OpenCode 是开源的 AI 编码智能体，OpenCode Console 是团队管理它的地方。工作区的所有者和管理员在控制台添加集成，并决定谁可以使用每个集成、启用其中的哪些工具、是否仅限只读工具。集成之后新增或变更的工具会立即生效，除非所有者或管理员将其挂起待审。",
  "OpenCode on GitHub": "OpenCode 的 GitHub",
  "OpenCode products": "OpenCode 产品",
  "OpenCode stops answering in your Slack and every Slack trigger turns off. Your agents keep their settings. To remove the app, uninstall it in Slack.": "OpenCode 将停止在你的 Slack 中回复，所有 Slack 触发器都会关闭。智能体会保留各自的设置。如需移除应用，请在 Slack 中卸载。",
  "OpenCode support will never ask you to approve a code.": "OpenCode 支持人员绝不会要求你批准代码。",
  "OpenCode support will never ask you to approve an app.": "OpenCode 支持人员绝不会要求你批准应用。",
  "OpenCode uses large language models, which can make mistakes. Check its answers and changes before you rely on them.": "OpenCode 使用大语言模型，可能会出错。依赖其回答和改动前请先核对。",
  "OpenCode v2.0 or a later version.": "OpenCode v2.0 或更高版本。",
  "OpenCode v2.0.17 or a later version.": "OpenCode v2.0.17 或更高版本。",
  "OpenCode version": "OpenCode 版本",
  "OpenCode wordmark letters": "OpenCode 字标字母",
  "OpenID Connect": "OpenID Connect",
  "OpenID 连接": "OpenID Connect",
  "Openai": "OpenAI",
  "Opening balance": "期初余额",
  "Open…": "打开…",
  "Operational": "运行正常",
  "Operator email": "操作者邮箱",
  "Operator system": "操作者系统",
  "Operator user ID": "操作者用户 ID",
  "Option": "选项",
  "Optional. Up to 64 IPv4/IPv6 addresses or CIDRs, separated by commas or new lines. Blank allows any IP. Applies to every key for this service account. IP changes can lock clients out.": "可选。最多 64 个 IPv4/IPv6 地址或 CIDR，用逗号或换行分隔。留空表示允许任意 IP。适用于此服务账号的每个密钥。更改 IP 可能会导致客户端被锁定。",
  "Options": "选项",
  "Or continue with": "或使用以下方式继续",
  "Org": "组织",
  "Org ID": "组织 ID",
  "Org must have at least one owner": "组织必须至少有一位所有者",
  "Org name": "组织名称",
  "Org scope": "组织范围",
  "Org › Avatar URL": "组织 › 头像 URL",
  "Org › ID": "组织 › ID",
  "Org › Leaderboard visible to members": "组织 › 排行榜对成员可见",
  "Org › Managed providers only": "组织 › 仅托管提供商",
  "Org › Name": "组织 › 名称",
  "Org › Privacy": "组织 › 隐私",
  "Org › Privacy › Regions": "组织 › 隐私 › 区域",
  "Org › Privacy › Training": "组织 › 隐私 › 训练",
  "Org › Privacy › Training › Free": "组织 › 隐私 › 训练 › 免费",
  "Org › Privacy › Training › Paid": "组织 › 隐私 › 训练 › 付费",
  "Org-wide Slack installs aren't supported. Choose a single Slack workspace and try again.": "不支持在整个组织范围安装 Slack。请选择单个 Slack 工作区后重试。",
  "Organization": "组织",
  "Origin": "来源",
  "Other": "其他",
  "Other agents": "其他智能体",
  "Other amount": "其他金额",
  "Other devices have been signed out.": "其他设备已退出登录。",
  "Other models": "其他模型",
  "Other platforms": "其他平台",
  "Other projects": "其他项目",
  "Other tool…": "其他工具…",
  "Our industry-leading scale lets us consistently offer the best prices on both frontier and open-weight models.": "凭借业内领先的规模，我们能持续为前沿模型和开放权重模型提供最优价格。",
  "Out of credits": "额度不足",
  "Outage": "服务中断",
  "Outcome": "结果",
  "Outcome type": "结果类型",
  "Outlying Oceania": "大洋洲边远群岛",
  "Output": "输出",
  "Output limit": "输出限额",
  "Output price": "输出价格",
  "Output tokens": "输出 Token",
  "Output types": "输出类型",
  "Outside the project": "项目之外",
  "Overdue": "逾期",
  "Overrides": "覆盖设置",
  "Overview": "概览",
  "Overview of model usage": "模型用量概览",
  "Own API key": "自有 API 密钥",
  "Own account": "自有账号",
  "Owner": "所有者",
  "Owner ID": "所有者 ID",
  "Owner count": "所有者数量",
  "Owner email": "所有者邮箱",
  "Owner › Email": "所有者 › 电子邮箱",
  "Owner › Name": "所有者 › 名称",
  "Owner › User ID": "所有者 › 用户 ID",
  "Owners": "所有者",
  "Owners and admins": "所有者和管理员",
  "Owners and admins also list providers and models, enable or disable models and review members’ usage. Budget policies are managed in Controls.": "所有者和管理员还可以列出提供商和模型、启用或禁用模型，以及查看成员的用量。预算策略在“控制”中管理。",
  "Owners only": "仅限所有者",
  "Ownership required": "需要所有权",
  "Package": "软件包",
  "Package name": "包名",
  "Package name only; omit the version.": "仅限软件包名称；省略版本号。",
  "Page": "页面",
  "Page not found": "页面未找到",
  "Page size": "每页数量",
  "Pages": "页面",
  "Paid": "已支付",
  "Paid at": "支付时间",
  "Paid invoices, receipts, and invoices awaiting your payment will appear here.": "已付款的账单、收据和待付款的账单将显示在这里。",
  "Paid models are paused until an admin tops up the balance.": "管理员充值余额前，付费模型将暂停。",
  "Paid models are paused. Free models still work.": "付费模型已暂停，免费模型仍可使用。",
  "Paid requests are paused until next month.": "付费请求将暂停至下个月。",
  "Paid until": "付费截止时间",
  "Paid until ": "付费至 ",
  "Pairing code for the OpenCode app": "OpenCode 应用的配对码",
  "Pakistan": "巴基斯坦",
  "Palau": "帕劳",
  "Palestine": "巴勒斯坦",
  "Palestinian Territories": "巴勒斯坦领土",
  "Panama": "巴拿马",
  "Papua New Guinea": "巴布亚新几内亚",
  "Paraguay": "巴拉圭",
  "Param": "参数",
  "Params": "参数",
  "Partly enforcing": "部分强制执行",
  "Passthrough": "透传",
  "Password": "密码",
  "Password changed": "密码已修改",
  "Password must be at most 72 UTF-8 bytes": "密码最多 72 个 UTF-8 字节",
  "Passwords do not match": "两次输入的密码不一致",
  "Past incidents": "历史事件",
  "Paste JSON": "粘贴 JSON",
  "Paste PEM-encoded X.509 certificate": "粘贴 PEM 编码的 X.509 证书",
  "Paste into your identity provider as the SCIM base URL or Tenant URL.": "将其作为 SCIM 基础 URL 或租户 URL 粘贴到你的身份提供商中。",
  "Paste service account JSON": "粘贴服务账号 JSON",
  "Paste the Entra federation metadata URL, or enter the values manually.": "粘贴 Entra 联合元数据 URL，或手动输入各项值。",
  "Paste the Google metadata URL, or enter the values manually.": "粘贴 Google 元数据 URL，或手动输入各项值。",
  "Paste the Okta metadata URL if available, or enter the values manually.": "如可用，请粘贴 Okta 元数据 URL，或手动输入各项值。",
  "Paste the issuer's public JSON Web Key Set.": "请粘贴签发方的公开 JSON Web Key Set。",
  "Paste the repository or its URL.": "粘贴仓库名称或 URL。",
  "Paste the service account's JSON key file. Its project_id becomes this provider's project.": "粘贴服务账号的 JSON 密钥文件。其中的 project_id 会成为此提供商的项目。",
  "Paste these into your identity provider's provisioning settings. The token is shown only once.": "将这些粘贴到你身份提供商的预配设置中。该令牌仅显示一次。",
  "Paste your IdP metadata URL, or enter the SAML values manually.": "粘贴你的 IdP 元数据 URL，或手动输入 SAML 各项值。",
  "Paste your provider metadata URL, or enter the values manually.": "粘贴你的提供商元数据 URL，或手动输入各项值。",
  "Path": "路径",
  "Patterns match the full command or path. * matches anything.": "模式匹配完整的命令或路径。* 匹配任意内容。",
  "Patterns match the full command or path. * matches anything. Add Question, or OpenCode can't ask one.": "模式匹配完整的命令或路径。* 匹配任意内容。添加 Question，否则 OpenCode 无法提问。",
  "Pause": "暂停",
  "Paused": "已暂停",
  "Pay": "付款",
  "Pay as you go": "按量付费",
  "Pay for Go with WeChat Pay": "使用微信支付开通 Go",
  "Pay for Go with WeChat Pay and it renews automatically each month.": "使用微信支付订阅 Go，每月自动续订。",
  "Pay for next month": "支付下个月的费用",
  "Pay from the balance": "从余额支付",
  "Pay now": "立即付款",
  "Pay to keep it.": "付款即可继续使用。",
  "Pay-as-you-go": "按量付费",
  "Payload": "载荷",
  "Payment": "付款",
  "Payment amount minor": "支付金额（最小单位）",
  "Payment attempt ID": "支付尝试 ID",
  "Payment authorization is not complete": "付款授权尚未完成",
  "Payment authorization is still processing": "付款授权仍在处理中",
  "Payment complete. Credits have been added to your balance.": "付款完成。额度已添加到你的余额。",
  "Payment complete. Your balance is topped up.": "付款完成。你的余额已充值。",
  "Payment currency": "支付货币",
  "Payment due": "待付款",
  "Payment failed": "付款失败",
  "Payment failed at": "支付失败时间",
  "Payment failed. Try again or use a different payment method.": "付款失败。请重试或使用其他付款方式。",
  "Payment failed. Your balance didn't change.": "付款失败。你的余额没有变化。",
  "Payment failure count": "支付失败次数",
  "Payment flow": "支付流程",
  "Payment intent ID": "支付意图 ID",
  "Payment is processing. Your balance will update after Stripe confirms it.": "付款处理中。Stripe 确认后，你的余额会随之更新。",
  "Payment is processing. Your balance will update after payment is confirmed.": "付款处理中。付款确认后，你的余额会随之更新。",
  "Payment is still processing. Retry status shortly.": "付款仍在处理中，请稍后刷新状态。",
  "Payment method": "支付方式",
  "Payment method ID": "支付方式 ID",
  "Payment method kind": "支付方式类型",
  "Payment method removed": "支付方式已移除",
  "Payment method type": "支付方式类型",
  "Payment methods": "支付方式",
  "Payment needs approval": "付款需要批准",
  "Payment needs confirmation": "付款需要确认",
  "Payment not finished": "付款未完成",
  "Payment overdue": "付款已逾期",
  "Payment processing": "付款处理中",
  "Payment required": "需要付款",
  "Payment terms days": "账期天数",
  "Payments already in progress with this method still go through.": "使用此付款方式进行中的付款仍会完成。",
  "Payments are unavailable right now.": "付款功能暂时不可用。",
  "Payments are unavailable right now. Try again later or contact support.": "目前无法付款。请稍后重试或联系支持团队。",
  "Pays from": "付费来源",
  "Pays from your balance": "从你的余额付费",
  "Peak hours (UTC)": "高峰时段（UTC）",
  "Pending": "待处理",
  "Pending invitations": "待处理邀请",
  "Pending invites": "待处理邀请",
  "People": "成员",
  "People and groups who can approve": "可以批准的成员和分组",
  "People assigned in Okta, Entra ID, or any SCIM 2.0 app join automatically when their email domain is verified, and lose access when unassigned. Roles stay managed here.": "在 Okta、Entra ID 或任何 SCIM 2.0 应用中被分配的人，只要邮箱域名已验证就会自动加入，取消分配后即失去访问权限。角色仍在这里管理。",
  "People from verified domains sign in with SSO": "已验证域名的成员通过 SSO 登录",
  "People in the group": "群组成员",
  "People who sign in with it will need another way to sign in.": "通过它登录的成员需要改用其他方式登录。",
  "People who sign in with it will need another way to sign in. Directory sync stops too, and its tokens are revoked.": "通过它登录的成员需要改用其他方式登录。目录同步也会停止，其令牌将被撤销。",
  "People with this email domain won't be sent to SSO anymore, or be able to join by their domain.": "使用此邮箱域名的成员将不再被引导到 SSO，也无法再凭域名加入。",
  "People you invite use free models or the team balance.": "你邀请的成员使用免费模型或工作区余额。",
  "People you invite use free models or your balance.": "你邀请的成员使用免费模型或你的余额。",
  "Per": "每",
  "Per million tokens": "每百万 Token",
  "Per model": "按模型",
  "Per person, per month": "每人每月",
  "Per-model breakdown for the selected range.": "所选时间范围内各模型的明细。",
  "Per-project breakdown for the selected range.": "所选时间范围内的项目明细。",
  "Per-user limits": "每用户限额",
  "Period": "周期",
  "Period end": "周期结束",
  "Period start": "周期开始",
  "Permission": "权限",
  "Permissions": "权限",
  "Person": "成员",
  "Person not found": "未找到该成员",
  "Personal": "个人",
  "Personal API keys": "个人 API 密钥",
  "Personal API keys on the Account page, listing four keys in the Anomaly workspace": "账户页面上的个人 API 密钥，列出 Anomaly 工作区中的四个密钥",
  "Personal API keys this member created.": "此成员创建的个人 API 密钥。",
  "Personal account": "个人账号",
  "Personal account →": "个人账户 →",
  "Personal key": "个人密钥",
  "Personal keys": "个人密钥",
  "Personal limit": "个人限额",
  "Peru": "秘鲁",
  "Philippines": "菲律宾",
  "Pick a member or a group of members or service accounts, then restrict what they can use and spend.": "选择一位成员或一组成员或服务账号，然后限制他们可以使用和花费的内容。",
  "Pick a model from the model selector, or run /models in the prompt.": "从模型选择器中选择一个模型，或在提示符中运行 /models。",
  "Pick a provider, models or an extension, then choose who can use it. No one else can.": "选择提供商、模型或扩展，然后选择谁可以使用。其他人都不能使用。",
  "Pick a provider, models or an integration, then choose who can use it. No one else can.": "选择提供商、模型或集成，然后选择谁可以使用。其他人都不能使用。",
  "Pick your identity provider.": "选择你的身份提供商。",
  "Picked": "已选择",
  "Pin": "置顶",
  "Pin repository ID": "固定仓库 ID",
  "Pinned": "已置顶",
  "Pitcairn Islands": "皮特凯恩群岛",
  "Placeholder": "占位符",
  "Plan": "套餐",
  "Plan (B)": "套餐（B）",
  "Planning a rollout or working through specific security, infrastructure, or contract requirements? Tell us what your organization needs.": "正在规划推广，或在处理具体的安全、基础设施或合同要求？告诉我们你的组织需要什么。",
  "Planning next steps": "正在规划后续步骤",
  "Plans": "套餐",
  "Plans start at $10 a month, with generous limits on the best open-weight models from day one. Cancel any time.": "方案每月 $10 起，从第一天起就能以充裕的额度使用最好的开放权重模型。随时可取消。",
  "Please enter a valid domain (e.g. company.com)": "请输入有效域名（例如 company.com）",
  "Plug every model into any SDK, agent or product with an API key. Or go keyless with OIDC, with no long-lived credentials.": "用 API 密钥把每个模型接入任意 SDK、智能体或产品。也可以走 OIDC 免密钥，无需长期凭证。",
  "Plugin": "插件",
  "Poland": "波兰",
  "Policies": "策略",
  "Policies apply to service accounts and their keys": "策略适用于服务账号及其密钥",
  "Policies available": "可用策略",
  "Policy": "策略",
  "Policy Builder": "策略生成器",
  "Policy ID": "策略 ID",
  "Policy actions": "策略操作",
  "Policy builder for members tagged contractors, with Provider and Tools rules": "针对标记为 contractors 的成员的策略生成器，包含 Provider 和 Tools 规则",
  "Policy ids": "策略 ID",
  "Policy limit unavailable": "策略限额不可用",
  "Policy preview listing three engineering members and what each has spent this month": "策略预览，列出了三位工程成员及其本月的支出",
  "Policy removed": "策略已移除",
  "Policy rule": "策略规则",
  "Policy rules": "策略规则",
  "Policy updated": "策略已更新",
  "Popular providers": "热门提供商",
  "Portugal": "葡萄牙",
  "Postal code": "邮政编码",
  "Prefix": "前缀",
  "Preset ID": "预设 ID",
  "Presets": "预设",
  "Press": "新闻",
  "Preview": "预览",
  "Preview SAML Edit": "预览 SAML 编辑",
  "Preview all members and service accounts": "预览所有成员和服务账号",
  "Preview the billing side drawer in the workspace header for internal testing.": "预览工作区标题中的账单侧边抽屉（供内部测试）。",
  "Previewed": "已预览",
  "Previous": "上一步",
  "Previous cost": "先前成本",
  "Previous file": "上一个文件",
  "Previous match": "上一个匹配项",
  "Previous month": "上个月",
  "Previous page": "上一页",
  "Previous request": "上一个请求",
  "Previous step": "上一步",
  "Previous through": "先前截至",
  "Previous week": "上周",
  "Price per 1M input tokens": "每 100 万个输入 Token 的价格",
  "Prices are the same at any hour.": "任何时段价格都相同。",
  "Prices per 1M tokens": "每百万 Token 价格",
  "Pricing": "价格",
  "Pricing and Contracts": "价格与合同",
  "Primary": "主要",
  "Principal type": "主体类型",
  "Print or save as PDF": "打印或存储为 PDF",
  "Privacy": "隐私",
  "Privacy / Regions": "隐私 / 区域",
  "Privacy / Training": "隐私 / 训练",
  "Privacy policy": "隐私政策",
  "Privacy settings are unavailable.": "隐私设置暂不可用。",
  "Privacy › Regions": "隐私 › 地区",
  "Privacy › Regions › Free": "隐私 › 地区 › 免费",
  "Privacy › Regions › Paid": "隐私 › 地区 › 付费",
  "Privacy › Training": "隐私 › 训练",
  "Privacy › Training › Free": "隐私 › 训练 › 免费",
  "Privacy › Training › Paid": "隐私 › 训练 › 付费",
  "Private channel": "私有频道",
  "Processed at": "处理时间",
  "Processing": "处理中",
  "Processing fee": "手续费",
  "Product": "产品",
  "Product revision": "产品版本",
  "Product updates, new features, and improvements in OpenCode Console.": "OpenCode 控制台的产品更新、新功能和改进。",
  "Products": "产品",
  "Profile": "个人资料",
  "Project": "项目",
  "Project ID": "项目 ID",
  "Project changes will appear here": "项目变更将显示在这里",
  "Project name": "项目名称",
  "Promotion": "促销",
  "Protocol": "协议",
  "Protocol: OpenID Connect": "协议：OpenID Connect",
  "Provided by": "提供方",
  "Provider": "提供商",
  "Provider ID": "提供商 ID",
  "Provider URL": "提供商 URL",
  "Provider actions": "提供商操作",
  "Provider cannot be updated.": "无法更新提供商。",
  "Provider cost": "提供商成本",
  "Provider is no longer available.": "提供商已不可用。",
  "Provider key": "提供商密钥",
  "Provider keys": "提供商密钥",
  "Provider model is no longer available.": "提供商模型已不可用。",
  "Provider name": "提供商名称",
  "Provider offset": "提供商偏移",
  "Provider reservation": "提供商预留",
  "Provider schema": "提供商结构",
  "Provider schema management enabled": "已启用提供商结构管理",
  "Provider settings": "提供商设置",
  "Providers": "提供商",
  "Pseudo-Accents": "伪地区",
  "Pseudo-Bidi": "伪双向语言地区",
  "Public JWKS": "公开 JWKS",
  "Public channel": "公开频道",
  "Publishable key": "可发布密钥",
  "Puerto Rico": "波多黎各",
  "Pull request gate": "拉取请求检查",
  "Pull request gate…": "拉取请求检查…",
  "Pull request merges": "合并拉取请求",
  "Pull requests": "拉取请求",
  "Purchase additional workspace credits.": "购买额外的工作区额度。",
  "Purchase expired": "购买已过期",
  "Purchase summary": "付款摘要",
  "Purpose": "用途",
  "Push groups from your identity provider, and their members are tagged automatically.": "从你的身份提供商推送群组，其成员将自动打上标签。",
  "Push groups from your identity provider, and their members join a group here automatically.": "从身份提供商推送群组后，其成员会自动加入这里的群组。",
  "Qatar": "卡塔尔",
  "Query": "查询",
  "Question": "问题",
  "Questions": "问题",
  "Questions about Console or its integrations, a problem to report, or a request about your data: email us. You don't need an account.": "关于控制台或其集成的问题、要报告的问题，或与你的数据有关的请求：请发邮件给我们。无需账号。",
  "Questions dismissed": "问题已忽略",
  "Queued": "排队中",
  "Quick answers": "快速解答",
  "Qwen3.7 Plus": "Qwen3.7 Plus",
  "Qwen3.8 Flash": "Qwen3.8 Flash",
  "Qwen3.8 Max": "Qwen3.8 Max",
  "RSS feed": "RSS 订阅",
  "Radar session ID": "Radar 会话 ID",
  "Raise": "提高",
  "Range": "范围",
  "Rank": "排名",
  "Rate limited": "请求受限",
  "Re-invite": "重新邀请",
  "Reactivate": "重新激活",
  "Reactivate ": "重新激活 ",
  "Reactivate your subscription to authorize payment and restore access. A new paid month starts when payment completes.": "重新开通订阅以授权付款并恢复使用。付款完成后，开始新的付费月。",
  "Read": "读取",
  "Read & write": "读写",
  "Read file": "读取文件",
  "Read less": "收起",
  "Read more": "阅读更多",
  "Read more ": "阅读更多 ",
  "Read only": "只读",
  "Read to-dos": "读取待办事项",
  "Read-only": "只读",
  "Read-only MCP servers…": "只读 MCP 服务器…",
  "Read-only for you": "对你只读",
  "Read-only for…": "对…只读",
  "Read-only tools": "只读工具",
  "Reading files": "读取文件",
  "Ready for your next request.": "准备好迎接下一个请求。",
  "Reason": "原因",
  "Reason (recorded in the audit log)": "原因（记录在审计日志中）",
  "Reasoning": "推理",
  "Reasoning budget tokens": "推理预算 token 数",
  "Reasoning effort": "推理强度",
  "Reasoning mode": "推理模式",
  "Reasoning options": "推理选项",
  "Reasoning source": "推理来源",
  "Reasoning support": "推理支持",
  "Reasoning tokens": "推理 Token",
  "Reauthorization needed": "需要重新授权",
  "Reauthorize": "重新授权",
  "Reauthorize Alipay": "重新授权支付宝",
  "Reauthorize Alipay to upgrade": "重新授权支付宝以升级",
  "Reauthorize UPI": "重新授权 UPI",
  "Receipt URL": "收据 URL",
  "Received at": "接收时间",
  "Recent API usage and costs.": "最近的 API 用量和费用。",
  "Recent payment problems": "最近的付款问题",
  "Recent request durations and outcomes, oldest to newest": "最近的请求时长和结果，从早到晚",
  "Recent requests and changes, without leaving the page.": "最近的请求和变更，无需离开当前页面。",
  "Recharge amount dollars": "自动充值金额（美元）",
  "Recipient": "收件人",
  "Recommended": "推荐",
  "Recommended model": "推荐模型",
  "Reconnect": "重新连接",
  "Reconnect Claude": "重新连接 Claude",
  "Reconnect Slack": "重新连接 Slack",
  "Reconnect needed": "需要重新连接",
  "Reconnect…": "重新连接…",
  "Recorded since just now": "自刚刚开始记录",
  "Recorded since just now.": "自刚刚开始记录。",
  "Recording not available": "录制不可用",
  "Recoverable": "可恢复",
  "Recurring credits": "循环额度",
  "Redacted": "已脱敏",
  "Redirect URIs": "重定向 URI",
  "Redirect uri": "重定向 URI",
  "Redirect uris": "重定向 URI",
  "Reenter new password": "重新输入新密码 ",
  "Reference": "参考号",
  "Refresh": "刷新",
  "Refresh failed. Showing the last loaded changes.": "刷新失败。显示上次加载的变更。",
  "Refresh history": "刷新记录",
  "Refresh token": "刷新令牌",
  "Refund": "退款",
  "Refund not confirmed yet": "退款尚未确认",
  "Refund pending": "退款处理中",
  "Refund request not sent": "退款申请未发送",
  "Refund requested": "已申请退款",
  "Refund top-up?": "退还这笔充值？",
  "Refunded": "已退款",
  "Refunded amount minor": "退款金额（最小单位）",
  "Refunded at": "退款时间",
  "Refunded to your payment method.": "已退回到你的付款方式。",
  "Refunding ends Go now and keeps everything here.": "退款后 Go 立即结束，这里的一切都会保留。",
  "Refunding ends Go now and keeps this team.": "退款后 Go 立即结束，此工作区会保留。",
  "Refunding ends Go now and keeps this workspace.": "退款后 Go 立即结束，此工作区会保留。",
  "Refunds": "退款",
  "Refund…": "退款…",
  "Region": "区域",
  "Regions": "区域",
  "Regions must be unique": "区域不能重复",
  "Registration endpoint": "注册端点",
  "Regular Web Applications": "常规 Web 应用程序",
  "Rejected": "已拒绝",
  "Relative request allowances": "相对请求额度",
  "Release date": "发布日期",
  "Reload": "重新加载",
  "Remove": "移除",
  "Remove Code mode": "移除代码模式",
  "Remove Cost Tier": "移除成本档位",
  "Remove Domain": "移除域名",
  "Remove Edit file": "移除编辑文件",
  "Remove Find files": "移除查找文件",
  "Remove Outside the project": "移除项目外访问",
  "Remove Provider": "移除提供商",
  "Remove Question": "移除问题",
  "Remove Read file": "移除读取文件",
  "Remove Search files": "移除搜索文件",
  "Remove Shell command": "移除 Shell 命令",
  "Remove Skill": "移除技能",
  "Remove Subagent": "移除子智能体",
  "Remove Web fetch": "移除网页获取",
  "Remove Web search": "移除网页搜索",
  "Remove a member budget": "移除成员预算",
  "Remove a member's custom budget": "移除成员的自定义预算",
  "Remove advanced controls": "移除高级控制",
  "Remove anyway": "仍要移除",
  "Remove attachment": "移除附件",
  "Remove auto-recharge rule": "移除自动充值规则",
  "Remove budget rule": "移除预算规则",
  "Remove domain?": "移除域名？",
  "Remove integrations rule": "移除集成规则",
  "Remove limit": "移除上限",
  "Remove member": "移除成员",
  "Remove model": "移除模型",
  "Remove models rule": "移除模型规则",
  "Remove monthly spend limit?": "要移除每月消费上限吗？",
  "Remove payment method?": "移除支付方式？",
  "Remove provider rule": "移除提供商规则",
  "Remove rule": "移除规则",
  "Remove service account": "移除服务账号",
  "Remove service account?": "移除服务账号？",
  "Remove tag": "移除标签",
  "Remove team key": "移除工作区密钥",
  "Remove team key?": "移除工作区密钥？",
  "Remove this rule?": "移除这条规则？",
  "Remove tools rule": "移除工具规则",
  "Removed": "已移除",
  "Removed API key": "已删除的 API 密钥",
  "Removed connection": "已移除连接",
  "Removed key": "已移除的密钥",
  "Removed member count": "移除成员数",
  "Removed model count": "移除模型数",
  "Removed service account count": "移除服务账号数",
  "Remove…": "移除…",
  "Removing this payment method may stop auto-recharge and Go subscription renewals. Any in-progress payments with this method won't be cancelled.": "移除此支付方式可能会停止自动充值和 Go 订阅续订。使用此支付方式进行中的付款不会被撤销。",
  "Rename box": "重命名 Box",
  "Rename…": "重命名…",
  "Render anyway": "仍要渲染",
  "Renewal approved": "续费已批准",
  "Renewal authorization required": "续订需要授权",
  "Renewal currency": "续订货币",
  "Renewal failure applied at": "续费失败生效时间",
  "Renewal payment": "续费付款",
  "Renewal payment attempt ID": "续订支付尝试 ID",
  "Renewal payment needs approval": "续费付款待批准",
  "Renewal payment received": "已收到续费款项",
  "Renewal pending": "续订待处理",
  "Renewal pending · Go paused": "续费待完成 · Go 已暂停",
  "Renewal processing": "续订处理中",
  "Renewal product": "续订产品",
  "Renewal retry at": "续订重试时间",
  "Renewal stop reason": "续订终止原因",
  "Renews": "续订时间",
  "Reopen": "重新打开",
  "Reopened": "已重新打开",
  "Replace": "替换",
  "Replace key…": "替换密钥…",
  "Replace service account": "替换服务账号",
  "Replaced": "已替换",
  "Replace…": "替换…",
  "Reply": "回复",
  "Reply in the thread you were asked in.\n\nLink the pull requests you mention.": "在提问所在的线程中回复。\n\n提到拉取请求时附上链接。",
  "Reply sent to the sender": "回复已发送给发件人",
  "Reply waiting for refund confirmation": "回复正在等待退款确认",
  "Report a vulnerability": "报告漏洞",
  "Repository": "仓库",
  "Repository ID": "仓库 ID",
  "Request": "请求",
  "Request Config": "请求配置",
  "Request ID": "请求 ID",
  "Request Log": "请求日志",
  "Request a refund?": "申请退款？",
  "Request agreement changes": "申请修改协议",
  "Request base URL": "请求基础 URL",
  "Request body": "请求正文",
  "Request config": "请求配置",
  "Request config › Body": "请求配置 › 正文",
  "Request config › Default variant": "请求配置 › 默认变体",
  "Request config › Headers": "请求配置 › 标头",
  "Request details": "请求详情",
  "Request headers": "请求头",
  "Request log URL": "请求日志 URL",
  "Request logs": "请求日志",
  "Request logs are not available while using support access.": "使用支持访问权限时无法查看请求日志。",
  "Request refund": "申请退款",
  "Request refund…": "申请退款…",
  "Request review": "请求审阅",
  "Request review…": "请求审阅…",
  "Request type": "请求类型",
  "Requested": "已请求",
  "Requester": "请求方",
  "Requester offset": "请求方偏移",
  "Requesters": "请求方",
  "Requests": "请求",
  "Requests Claude Code and Codex make on a member's own subscription now count in your workspace's usage at $0.": "Claude Code 和 Codex 使用成员自己的订阅发出的请求，现在会以 $0 计入你工作区的用量。",
  "Requests are failing more often than usual.": "请求失败比平时更频繁。",
  "Requests are paused until an overdue invoice is paid.": "逾期发票付清前，请求将暂停。",
  "Requests are paused until it's paid.": "付清前请求将暂停。",
  "Requests are paused. Pay the open invoice below to resume.": "请求已暂停。请支付下方的未付发票以恢复。",
  "Requests from any other address are rejected.": "来自任何其他地址的请求将被拒绝。",
  "Requests or changes": "请求或变更",
  "Requests paused": "请求已暂停",
  "Requests per minute": "每分钟请求数",
  "Requests to its URL stop reaching the agent.": "发送到它的 URL 的请求将不再到达智能体。",
  "Requests to this workspace are checked from any client or API key. Only OpenCode v2 can refuse other providers, like a member's own API key.": "对此工作区的请求会从任何客户端或 API 密钥进行检查。只有 OpenCode v2 可以拒绝其他提供商，例如成员自己的 API 密钥。",
  "Required by your team, so it can't be turned off.": "工作区要求启用，无法关闭。",
  "Required by your workspace, so it can't be turned off.": "工作区要求使用此技能，无法关闭。",
  "Requirements": "要求",
  "Resend": "重新发送",
  "Resend grant": "重发授权",
  "Resend invitation": "重新发送邀请",
  "Reservation": "预留",
  "Reservation Builder": "预留编辑器",
  "Reservation ids": "预留 ID",
  "Reservations": "预留",
  "Reservations aren't available in this workspace.": "此工作区不支持预留。",
  "Reserve": "预留",
  "Reserve for…": "仅供…使用",
  "Reserve providers, models, and integrations for the people who need them": "为需要的人预留提供商、模型和集成",
  "Reserve this provider for the members and service accounts you choose. With no one chosen, everyone can use it.": "为你选择的成员和服务账号预留此提供商。未选择任何人时，所有人都可以使用它。",
  "Reserved": "已预留",
  "Reserved connections": "已预留连接",
  "Reserved for": "预留对象",
  "Reset": "重置",
  "Reset to default": "恢复默认",
  "Reset your password": "重置你的密码",
  "Resets": "重置时间",
  "Resets at": "重置时间",
  "Resets at midnight UTC": "UTC 午夜重置",
  "Resetting": "正在重置",
  "Reset…": "重置…",
  "Resize member preview": "调整成员预览宽度",
  "Resource": "资源",
  "Resource ID": "资源 ID",
  "Resource access": "资源访问权限",
  "Resource label": "资源标签",
  "Resource name": "资源名称",
  "Resources": "资源",
  "Response": "响应",
  "Response headers": "响应头",
  "Response modes supported": "支持的响应模式",
  "Response type": "响应类型",
  "Response types": "响应类型",
  "Response types supported": "支持的响应类型",
  "Responses": "响应",
  "Responses API": "Responses API",
  "Restore": "恢复",
  "Restore default value": "恢复默认值",
  "Restore defaults": "恢复默认设置",
  "Restored member count": "恢复成员数",
  "Restored model count": "恢复模型数",
  "Restored service account count": "恢复服务账号数",
  "Restore…": "恢复…",
  "Restrict IPs": "限制 IP 地址",
  "Restricted": "受限",
  "Restricted keys need at least one scope, and other keys take none": "受限密钥至少需要一个权限范围，其他密钥则不使用任何范围",
  "Restricted models": "受限模型",
  "Restriction": "限制",
  "Result": "结果",
  "Resumability": "可恢复性",
  "Resume": "恢复",
  "Resume renewal": "继续续订",
  "Retry": "重试",
  "Retry balance changes": "重新加载余额变动",
  "Retry invitations": "重试邀请",
  "Retry models": "重试模型",
  "Retry monthly invoices": "重试每月账单",
  "Retry purchase receipts": "重试购买收据",
  "Retry status": "重试状态",
  "Retry sync": "重试同步",
  "Retry verification": "重试验证",
  "Retry with agent": "交由智能体重试",
  "Return to": "返回地址",
  "Returns to": "返回到",
  "Revert message": "撤回消息",
  "Review": "查看",
  "Review keys": "查看密钥",
  "Review requested": "已请求审阅",
  "Review your answers": "检查你的答案",
  "Review your requests, token usage, costs, and monthly budget.": "查看你的请求、Token 用量、成本和每月预算。",
  "Revocation endpoint": "吊销端点",
  "Revocation endpoint auth methods supported": "支持的吊销端点认证方式",
  "Revoke": "撤销",
  "Revoke API key?": "撤销 API 密钥？",
  "Revoke key": "撤销密钥",
  "Revoke this token?": "撤销此令牌？",
  "Revoke token": "撤销令牌",
  "Revoke trusted identity?": "撤销可信身份？",
  "Revoked": "已撤销",
  "Revoked at": "撤销时间",
  "Revoke…": "撤销…",
  "Revoking the last token stops your identity provider from adding or removing members. Current members keep their access.": "撤销最后一个令牌后，你的身份提供商将无法添加或移除成员。现有成员的访问权限保持不变。",
  "Role": "角色",
  "Roles": "角色",
  "Roles and permissions": "角色与权限",
  "Rolling": "滚动",
  "Rolling usage": "滚动用量",
  "Romania": "罗马尼亚",
  "Rounding adjustment": "舍入调整",
  "Route": "路由",
  "Route Builder": "路由生成器",
  "Route actions": "路由操作",
  "Route coverage": "路由覆盖情况",
  "Route removed": "路由已移除",
  "Route updated": "路由已更新",
  "Routes": "路由",
  "Routing": "路由",
  "Routing rules available": "可用路由规则",
  "Rule": "规则",
  "Rule ID": "规则 ID",
  "Rule not found": "找不到规则",
  "Rule removed": "已移除规则",
  "Rules": "规则",
  "Run /models in the terminal or Desktop app, to see available models.": "在终端或桌面端应用中运行 /models，以查看可用模型。",
  "Run /models to see the models this workspace can use.": "运行 /models 以查看此工作区可用的模型。",
  "Run now": "立即运行",
  "Run the command": "运行命令",
  "Run the sign-in command in your terminal again to get a new code.": "请在终端中重新运行登录命令，获取新代码。",
  "Run this in your terminal, approve the sign-in in your browser and pick": "在终端中运行此命令，在浏览器中批准登录，然后选择",
  "Running": "运行中",
  "Running commands": "正在运行命令",
  "Running low": "即将用尽",
  "Runs": "运行记录",
  "Runs from": "运行来源",
  "Russia": "俄罗斯",
  "Rwanda": "卢旺达",
  "Réunion": "留尼汪",
  "SAML SSO URL": "SAML SSO URL",
  "SAML certificate": "SAML 证书",
  "SAML entity ID": "SAML 实体 ID",
  "SAML metadata URL": "SAML 元数据 URL",
  "SCIM 2.0 adds people to the workspace when you assign them in your identity provider. When you unassign them, their access is suspended and the API keys they created are revoked.": "SCIM 2.0 会在你于身份提供商中分配人员时将其加入工作区。取消分配后，他们的访问会被暂停，其创建的 API key 也会被撤销。",
  "SCIM 2.0 · Paste the base URL and token into your identity provider to start syncing.": "SCIM 2.0 · 将 Base URL 和令牌粘贴到身份提供商中即可开始同步。",
  "SCIM base URL": "SCIM 基础 URL",
  "SCIM group": "SCIM 群组",
  "SCIM group member": "SCIM 群组成员",
  "SCIM token": "SCIM 令牌",
  "SCIM user": "SCIM 用户",
  "SP Entity ID": "SP Entity ID",
  "SP Metadata URL": "SP 元数据 URL",
  "SSO Connection": "SSO 连接",
  "SSO Login URL": "SSO 登录 URL",
  "SSO URL": "SSO URL",
  "SSO connection": "SSO 连接",
  "SSO display name": "SSO 显示名称",
  "SSO enabled": "已启用 SSO",
  "SSO start URL": "SSO 起始 URL",
  "Sa": "六",
  "Same as Everyone": "与所有人相同",
  "Same as everyone": "与所有人相同",
  "Same as everywhere": "与全局相同",
  "Samoa": "萨摩亚",
  "San Marino": "圣马力诺",
  "Sandbox": "沙箱",
  "Sandbox actions": "沙箱操作",
  "Sark": "萨克岛",
  "Sat": "周六",
  "Saturday": "星期六",
  "Saudi Arabia": "沙特阿拉伯",
  "Save": "保存",
  "Save IP restrictions": "保存 IP 限制",
  "Save changes": "保存更改",
  "Save for later": "保存，稍后继续",
  "Save the workspace key in Add-ons first.": "请先在附加组件中保存工作区密钥。",
  "Saved": "已保存",
  "Saved SAML setup status is unavailable.": "暂时无法获取已保存的 SAML 设置状态。",
  "Saved payment method": "已保存的付款方式",
  "Saved. Not sent.": "已保存，未发送。",
  "Saving": "正在保存",
  "Saving name…": "正在保存名称…",
  "Saving this policy…": "正在保存此策略…",
  "Saving vendors…": "正在保存提供商…",
  "Say hi": "打个招呼",
  "Scan with the OpenCode app, or open it in your browser.": "用 OpenCode 应用扫码，或在浏览器中打开。",
  "Schedule": "定时",
  "Schema validation failed": "模式验证失败",
  "Scope": "范围",
  "Scopes": "范围",
  "Scrollable region": "可滚动区域",
  "Sdk package": "SDK 软件包",
  "Search": "搜索",
  "Search API keys": "搜索 API 密钥",
  "Search IP addresses": "搜索 IP 地址",
  "Search accounts": "搜索账号",
  "Search activity": "搜索动态",
  "Search agents": "搜索智能体",
  "Search artifacts": "搜索 Artifacts",
  "Search by name or email": "按名称或邮箱搜索",
  "Search by sender": "按发件人搜索",
  "Search changes": "搜索变更",
  "Search console": "搜索控制台",
  "Search console (Ctrl K)": "搜索控制台（Ctrl K）",
  "Search countries": "搜索国家/地区",
  "Search files": "搜索文件",
  "Search filters": "搜索筛选条件",
  "Search integrations": "搜索集成",
  "Search invoices": "搜索账单",
  "Search keys": "搜索密钥",
  "Search logs": "搜索日志",
  "Search matching models": "搜索匹配的模型",
  "Search members": "搜索成员",
  "Search members or tags": "搜索成员或标签",
  "Search models": "搜索模型",
  "Search models and providers": "搜索模型和提供商",
  "Search name, email, tag": "搜索名称、邮箱、标签",
  "Search pages, people, models...": "搜索页面、成员、模型…",
  "Search pages, teams, skills...": "搜索页面、工作区、技能…",
  "Search pages, workspaces, members, providers, models...": "搜索页面、工作区、成员、提供商、模型…",
  "Search pages, workspaces, skills...": "搜索页面、工作区、技能…",
  "Search people and resources": "搜索人员和资源",
  "Search personal API keys": "搜索个人 API 密钥",
  "Search providers": "搜索提供商",
  "Search rules": "搜索规则",
  "Search service accounts": "搜索服务账号",
  "Search settings": "搜索设置",
  "Search skills": "搜索技能",
  "Search workspaces": "搜索工作区",
  "Search workspaces, members, providers, models...": "搜索工作区、成员、提供商、模型...",
  "Search workspaces...": "搜索工作区...",
  "Search...": "搜索…",
  "Searches": "搜索次数",
  "Searching files": "搜索文件",
  "Searching the codebase": "正在搜索代码库",
  "Searching the web": "正在搜索网页",
  "Second": "第二页",
  "Secondary": "次要",
  "Secret values are never recorded, only that they changed.": "机密值不会被记录，只记录它们已变更。",
  "Secrets": "密钥",
  "Sections": "分区",
  "Security": "安全",
  "Security Review": "安全审查",
  "See all models with GET": "发送 GET 请求查看所有模型",
  "See and change controls from the page you're on": "在你所在的页面查看和更改控制",
  "See changes": "查看更改",
  "See exactly which models match.": "精确查看哪些模型匹配。",
  "See how many keys each account has, and how many are active.": "查看每个账户有多少个密钥，以及其中有多少个处于活跃状态。",
  "See usage from members' own Claude and ChatGPT subscriptions": "查看成员自己的 Claude 和 ChatGPT 订阅用量",
  "See what changed ": "查看变更 ",
  "See your workspace at a glance with Activity": "通过「动态」一眼掌握工作区",
  "Seen": "已查看",
  "Select \"OIDC - OpenID Connect\" and \"Web Application\".": "选择“OIDC - OpenID Connect”和“Web Application”。",
  "Select \"Regular Web Applications\".": "选择“Regular Web Applications”。",
  "Select a payment method": "选择付款方式",
  "Select a team": "选择工作区",
  "Select all": "全选",
  "Select all answers that apply": "选择所有适用的答案",
  "Select one answer": "选择一个答案",
  "Select which providers you would want to connect": "选择你想要连接的提供商",
  "Select workspace": "选择工作区",
  "Selected": "已选择",
  "Selector": "选择器",
  "Send": "发送",
  "Send identity": "发送身份",
  "Send invitations": "发送邀请",
  "Send member identity": "发送成员身份",
  "Send reply": "发送回复",
  "Send request": "发送请求",
  "Send reset instructions": "发送重置说明",
  "Send status": "发送状态",
  "Send to OpenCode": "发送给 OpenCode",
  "Send your first prompt": "发送你的第一个提示词",
  "Sender": "发件人",
  "Sending": "发送中",
  "Senegal": "塞内加尔",
  "Sent at": "发送时间",
  "Sep": "9 月",
  "September": "9 月",
  "September forecast": "9 月预测",
  "Serbia": "塞尔维亚",
  "Served": "服务方",
  "Served by": "服务方",
  "Server": "服务器",
  "Server error": "服务器错误",
  "Server name": "服务器名称",
  "Servers": "服务器",
  "Service": "服务",
  "Service API key ID": "服务 API 密钥 ID",
  "Service Accounts": "服务账号",
  "Service account": "服务账号",
  "Service account ID": "服务账号 ID",
  "Service account JSON": "服务账号 JSON",
  "Service account JSON is required.": "服务账号 JSON 不能为空。",
  "Service account JSON must include project_id.": "服务账号 JSON 必须包含 project_id。",
  "Service account count": "服务账号数",
  "Service account ids": "服务账号 ID",
  "Service account json": "服务账号 JSON",
  "Service account key": "服务账号密钥",
  "Service account keys": "服务账号密钥",
  "Service account server switch": "服务账号的服务器开关",
  "Service account skill switch": "服务账号的技能开关",
  "Service account spend": "服务账号支出",
  "Service accounts": "服务账号",
  "Service accounts must be unique": "服务账号不能重复",
  "Service accounts this policy applies to": "此策略适用的服务账号",
  "Service apikey ID": "服务 API 密钥 ID",
  "Service tiers": "服务等级",
  "Service unavailable": "服务不可用",
  "Service user ID": "服务用户 ID",
  "Service › Counters": "服务 › 计数器",
  "Service › Failures": "服务 › 失败",
  "Service › Key": "服务 › 密钥",
  "Service › Latency": "服务 › 延迟",
  "Service › Members": "服务 › 成员",
  "Service › Models": "服务 › 模型",
  "Service › Rank": "服务 › 排名",
  "Service › Tiers": "服务 › 层级",
  "Service › Upstream": "服务 › 上游",
  "Services": "服务",
  "Session": "会话",
  "Session ID": "会话 ID",
  "Session changes": "会话变更",
  "Session compacted": "会话已压缩",
  "Sessions": "会话",
  "Set": "设置",
  "Set Application Type to \"Web application\".": "将 Application Type 设为“Web application”。",
  "Set a default monthly budget that applies to everyone, then override it for individual members. Usage is shown alongside the limit.": "设置适用于所有人的默认每月预算，再为个别成员单独覆盖。用量会与限额一并显示。",
  "Set a member budget": "设置成员预算",
  "Set a member's monthly all-spend budget": "设置成员的每月总支出预算",
  "Set a monthly budget": "设置每月预算",
  "Set a monthly budget (Optional)": "设置每月预算（可选）",
  "Set a monthly cap for the whole workspace. Spend is tracked against it as it happens, with a projection to month end so you can see a problem coming.": "为整个工作区设置每月上限。支出会实时对照该上限追踪，并提供到月底的预测，让你提前发现问题。",
  "Set a name, choose \"Accounts in this organizational directory only\".": "填写名称，选择“Accounts in this organizational directory only”。",
  "Set an avatar for your workspace.": "为你的工作区设置头像。",
  "Set budgets granularly for the whole workspace, each member or each model. See analytics on your team's spend to understand what's going on.": "为整个工作区、每位成员或每个模型精细设置预算。查看团队支出的分析，了解具体情况。",
  "Set limit": "设置上限",
  "Set limits for people and groups": "为成员和群组设置上限",
  "Set monthly budgets and decide who can use which models, providers, tools, and integrations, all from Controls.": "在“控制”中设置每月预算，并决定谁可以使用哪些模型、提供商、工具和集成。",
  "Set monthly limits in US dollars for the workspace, each member or service accounts, on all spend or selected models. A request has to fit under every budget that applies.": "以美元为工作区、每位成员或服务账号设置每月限额，可针对全部支出或选定模型。每次请求都必须符合所有适用的预算。",
  "Set the ACS URL to the Callback URL shown below.": "将 ACS URL 设置为下方显示的回调 URL。",
  "Set the Audience URI (SP Entity ID) to the SP Metadata URL shown below.": "将 Audience URI（SP Entity ID）设置为下方显示的 SP 元数据 URL。",
  "Set the Entity ID to the SP Entity ID shown below.": "将 Entity ID 设置为下方显示的 SP Entity ID。",
  "Set the Identifier (Entity ID) and Reply URL (ACS URL) from the fields below.": "根据下方字段设置标识符（Entity ID）和回复 URL（ACS URL）。",
  "Set the Redirect URI to the Callback URL shown below (type: Web).": "将重定向 URI 设置为下方显示的回调 URL（类型：Web）。",
  "Set the Single sign-on URL (ACS URL) to the Callback URL shown below.": "将单点登录 URL（ACS URL）设置为下方显示的回调 URL。",
  "Set up": "设置",
  "Set up another coding agent": "设置其他编码智能体",
  "Set up directory sync to let your identity provider decide who joins instead.": "设置目录同步后，可改由身份提供商决定谁加入。",
  "Set up single sign-on": "设置单点登录",
  "Set up your provider": "设置你的提供商",
  "Set up your team the way you like it.": "按你的习惯设置工作区。",
  "Set up your workspace the way you like it.": "按照你喜欢的方式设置工作区。",
  "Set vendor": "设置提供商",
  "Sets the URL suffix and npm package OpenCode uses.": "设置 OpenCode 使用的 URL 后缀和 npm 包。",
  "Settings": "设置",
  "Settings changes will appear here.": "设置变更会显示在这里。",
  "Settings page with Members selected, listing five members with their roles and usage": "选中「成员」的设置页面，列出五位成员及其角色和用量",
  "Settings results": "设置结果",
  "Settings with Service accounts selected, listing three accounts and their keys": "“设置”页面，已选中“服务账号”，列出三个账号及其密钥",
  "Settings › General doesn't show it; run gh api repos/<owner>/<repo> --jq .id.": "Settings › General 中不显示它，请运行 gh api repos/<owner>/<repo> --jq .id 获取。",
  "Settings…": "设置…",
  "Settled at": "结算时间",
  "Setup": "配置",
  "Setup guide": "设置指南",
  "Setup instructions": "配置说明",
  "Setup intent ID": "Setup Intent ID",
  "Seychelles": "塞舌尔",
  "Share models, billing and policies with teammates.": "与工作区成员共享模型、账单和策略。",
  "Share of this paid period's monthly Go allowance used. It resets when the period renews.": "本付费期每月 Go 配额的使用比例。续期后重置。",
  "Share of total": "占总计的比例",
  "Share on X": "分享到 X",
  "Shared": "共享",
  "Shared by": "分享者",
  "Shared channel": "共享频道",
  "Shared workspaces": "共享工作区",
  "Shares in a step are whole numbers that add up to 100%.": "同一步中的比例须为整数，合计 100%。",
  "Shell and files": "Shell 和文件",
  "Shell command": "Shell 命令",
  "Shell commands": "Shell 命令",
  "Short-lived tokens from your workload, with no secret to store or leak.": "使用工作负载签发的短期令牌，无需保存密钥，也不用担心泄露。",
  "Shortcuts": "快捷键",
  "Show": "显示",
  "Show Tax ID type options": "显示税号类型选项",
  "Show all": "显示全部",
  "Show all lines": "显示所有行",
  "Show all time": "显示全部时间",
  "Show details": "显示详情",
  "Show every key": "显示所有密钥",
  "Show fewer": "显示更少",
  "Show guide": "显示指南",
  "Show less": "显示更少",
  "Show member preview": "显示成员预览",
  "Show more": "显示更多",
  "Show older": "显示更早的",
  "Show options": "显示选项",
  "Show password": "显示密码",
  "Show secret": "显示密钥",
  "Show setup…": "查看配置…",
  "Show steps": "显示步骤",
  "Show suggestions": "显示建议",
  "Show templates": "显示模板",
  "Show the leaderboard to all members. Admins can always view it.": "向所有成员显示排行榜。管理员始终可以查看。",
  "Showing": "显示",
  "Shown models": "显示的模型",
  "Shown next to its name when you switch teams.": "切换工作区时显示在名称旁边。",
  "Shown next to the team's name.": "显示在工作区名称旁边。",
  "Shown next to your name.": "显示在你的名字旁边。",
  "Sierra Leone": "塞拉利昂",
  "Sign each request with who sent it, in the x-opencode-actor header.": "在 x-opencode-actor 请求头中标明每个请求的发送者。",
  "Sign in": "登录",
  "Sign in from Desktop, the terminal, or the CLI.": "从桌面、终端或命令行界面登录。",
  "Sign in from OpenCode": "从 OpenCode 登录",
  "Sign in from OpenCode, or Set up another coding agent.": "从 OpenCode 登录，或设置其他编码智能体。",
  "Sign in from OpenCode, or set up another coding agent.": "从 OpenCode 登录，或设置其他编码智能体。",
  "Sign in from the command line": "从命令行登录",
  "Sign in required": "需要登录",
  "Sign in to OpenCode Console": "登录 OpenCode 控制台",
  "Sign in to the Google Admin Console with a Workspace administrator account.": "使用 Workspace 管理员账户登录 Google 管理控制台。",
  "Sign in with email, Google or GitHub to download your data.": "请使用邮箱、Google 或 GitHub 登录以下载你的数据。",
  "Sign in with the command for your version.": "使用与你版本匹配的命令登录。",
  "Sign in with your email, Google or GitHub to delete your account.": "使用你的邮箱、Google 或 GitHub 登录以删除你的账户。",
  "Sign out": "退出登录",
  "Sign out…": "退出登录…",
  "Sign up": "注册",
  "Sign up in minutes and bring your team in when you're ready.": "几分钟即可注册，准备好后随时把团队拉进来。",
  "Sign up to OpenCode Console": "注册 OpenCode 控制台",
  "Sign-in": "登录方式",
  "Sign-in and rules": "登录与规则",
  "Sign-in approved": "已批准登录",
  "Sign-in denied": "已拒绝登录",
  "Sign-in fails until your app allows this callback URL. Add it to the app's redirect URIs now.": "在你的应用允许此回调 URL 之前，登录会失败。请立即将它添加到应用的 Redirect URIs 中。",
  "Sign-in redirect URIs": "登录重定向 URI",
  "Signed in": "已登录",
  "Signed in as": "已登录为",
  "Signed in with Google Workspace": "已使用 Google Workspace 登录",
  "Signing in with Google": "正在使用 Google 登录",
  "Since": "起始时间",
  "Singapore": "新加坡",
  "Single member": "单成员",
  "Single sign-on": "单点登录",
  "Single sign-on and directory sync": "单点登录与目录同步",
  "Single sign-on and provisioning": "单点登录与账号开通",
  "Single sign-on isn't set up": "尚未设置单点登录",
  "Single sign-on status is unavailable.": "暂时无法获取单点登录状态。",
  "Sint Maarten": "荷属圣马丁",
  "Site navigation": "站点导航",
  "Size": "大小",
  "Skill": "技能",
  "Skill ID": "技能 ID",
  "Skill catalog": "技能目录",
  "Skills": "技能",
  "Skills and Instructions": "技能与指令",
  "Skip connections that are currently failing": "跳过当前失败的连接",
  "Skip this if you already have it.": "如果已安装，可跳过此步骤。",
  "Skip to content": "跳到主要内容",
  "Slack": "Slack",
  "Slack agent": "Slack 智能体",
  "Slack bot available": "Slack 机器人可用",
  "Slack channel": "Slack 频道",
  "Slack connected": "Slack 已连接",
  "Slack installation is not available in support access": "支持访问权限下无法安装 Slack",
  "Slack is connected, but @OpenCode isn't set up. Add it to Slack again to finish.": "Slack 已连接，但 @OpenCode 尚未设置。请再次将它添加到 Slack 以完成设置。",
  "Slack is reconnected, but this trigger is off.": "Slack 已重新连接，但这个触发器仍处于关闭状态。",
  "Slovakia": "斯洛伐克",
  "Slovenia": "斯洛文尼亚",
  "Slow responses": "响应缓慢",
  "Slower than": "耗时超过",
  "Slug": "标识",
  "Solo workspaces": "独立工作区",
  "Solomon Islands": "所罗门群岛",
  "Somalia": "索马里",
  "Some models": "部分模型",
  "Some results couldn’t be loaded.": "部分结果无法加载。",
  "Someone changed this limit. It's been reloaded.": "有人更改了此上限，已重新加载。",
  "Something went wrong": "出了点问题",
  "Sort": "排序",
  "Sort by": "排序方式",
  "Sort members": "排序成员",
  "Sort models": "排序模型",
  "Source": "来源",
  "Source ID": "来源 ID",
  "Source billing mode": "来源计费模式",
  "South Africa": "南非",
  "South Georgia & South Sandwich Islands": "南乔治亚和南桑威奇群岛",
  "South Korea": "韩国",
  "South Sudan": "南苏丹",
  "Spain": "西班牙",
  "Specific models": "指定模型",
  "Spend": "支出",
  "Spend across these models in this period": "本期间在这些模型上的支出",
  "Spend control": "支出控制",
  "Spend controls": "支出控制",
  "Spend from balance": "余额消费",
  "Spend limit": "消费上限",
  "Spend limit a day in USD": "每日消费上限（美元）",
  "Spend limit a month in USD": "每月消费上限（USD）",
  "Spend limit almost reached": "即将达到消费上限",
  "Spend limit for all team keys": "所有工作区密钥的消费上限",
  "Spend limit reached": "已达消费上限",
  "Spend limit reached. Requests are paused until next month.": "已达到消费上限。请求将暂停至下个月。",
  "Spend limit removed": "已移除消费上限",
  "Spend limits": "消费上限",
  "Spend month": "支出月份",
  "Spend selector": "支出选择器",
  "Spend shows up here once members start making requests.": "成员开始发起请求后，支出会显示在这里。",
  "Spent": "已花费",
  "Spent against its limit": "计入其上限的花费",
  "Spent by model": "按模型支出",
  "Spent dollars": "支出（美元）",
  "Spent this month": "本月已花费",
  "Spent today": "今日已花费",
  "Split": "分栏",
  "Split diff": "分栏差异对比",
  "Split traffic": "分流请求",
  "Sri Lanka": "斯里兰卡",
  "St. Barthélemy": "圣巴泰勒米",
  "St. Helena": "圣赫勒拿",
  "St. Kitts & Nevis": "圣基茨和尼维斯",
  "St. Lucia": "圣卢西亚",
  "St. Martin": "法属圣马丁",
  "St. Pierre & Miquelon": "圣皮埃尔和密克隆群岛",
  "St. Vincent & Grenadines": "圣文森特和格林纳丁斯",
  "Stale": "已过期",
  "Start": "启动",
  "Start URL": "起始 URL",
  "Start for free": "免费开始",
  "Start opencode, run /connect, and choose OpenCode Console. Approve the sign-in in your browser.": "启动 opencode，运行 /connect，然后选择 OpenCode Console。在浏览器中批准登录。",
  "Start the sign-in again in your app to get a new code.": "请在应用中重新开始登录，获取新代码。",
  "Start using paid models": "开始使用付费模型",
  "Start your subscription": "开始订阅",
  "Started": "已开始",
  "Starting": "正在启动",
  "Starting your box": "正在启动 Box",
  "Starts ": "开始于 ",
  "Starts at": "开始时间",
  "Starts on first use": "首次使用时开始",
  "State": "状态",
  "State or province": "州/省或区域",
  "State or region": "州/省或区域",
  "Static JWKS": "静态 JWKS",
  "Status": "状态",
  "Status API": "状态 API",
  "Status code": "状态码",
  "Status, ID…": "状态、ID…",
  "Status, endpoint, ID…": "状态、端点、ID…",
  "Status, endpoint, member, ID…": "状态、端点、成员、ID…",
  "Status, endpoint, member…": "状态、端点、成员…",
  "Status, endpoint…": "状态、端点…",
  "Status, member, ID…": "状态、成员、ID…",
  "Status, model, ID…": "状态、模型、ID…",
  "Status, model, member, ID…": "状态、模型、成员、ID…",
  "Status, model, member…": "状态、模型、成员…",
  "Status, model…": "状态、模型…",
  "Status: Degraded performance": "状态：性能下降",
  "Status: Major outage": "状态：重大中断",
  "Status: Operational": "状态：运行正常",
  "Status: Partial outage": "状态：部分中断",
  "Stay on Go Plus": "继续使用 Go Plus",
  "Step 5 Preview": "Step 5 Preview",
  "Still in use": "仍在使用",
  "Stop": "停止",
  "Stop adding an integration": "停止添加集成",
  "Stop reason": "停止原因",
  "Stop syncing": "停止同步",
  "Stopped": "已拦截",
  "Stopped responding": "已停止响应",
  "Stopped.": "已停止。",
  "Streaming": "流式传输",
  "Stripe amount cents": "Stripe 金额（分）",
  "Stripe checkout session ID": "Stripe 结账会话 ID",
  "Stripe credit note ID": "Stripe 贷记单 ID",
  "Stripe didn't accept this tax ID. Check that the number matches the format for its type.": "Stripe 未接受此税号。请检查号码格式是否符合其类型要求。",
  "Stripe invoice ID": "Stripe 账单 ID",
  "Stripe payment intent ID": "Stripe 支付意图 ID",
  "Stripe refund ID": "Stripe 退款 ID",
  "Stripe.js could not be loaded": "无法加载 Stripe.js",
  "Su": "日",
  "Subagent": "子智能体",
  "Subagents": "子智能体",
  "Subject": "主题",
  "Submit": "提交",
  "Subscribe": "订阅",
  "Subscribe to ": "订阅 ",
  "Subscribe to Go": "订阅 Go",
  "Subscribe to Go with WeChat Pay": "使用微信支付订阅 Go",
  "Subscribe to Go with WeChat Pay and it renews automatically each month.": "使用微信支付订阅 Go，每月自动续订。",
  "Subscribe to OpenCode Go for reliable access to the best open-source models, starting at $5/month.": "订阅 OpenCode Go，可靠访问最优质的开源模型，每月 $5 起。",
  "Subscriber user ID": "订阅用户 ID",
  "Subscription": "订阅",
  "Subscription summary": "订阅摘要",
  "Subscriptions": "订阅",
  "Succeeded": "成功",
  "Success": "成功",
  "Success rate": "成功率",
  "Successful search": "成功搜索",
  "Successful searches": "成功搜索",
  "Successful searches for the selected range. Costs are included in total usage.": "所选时间范围内成功的搜索。成本已计入总用量。",
  "Sudan": "苏丹",
  "Suggestions": "建议",
  "Sun": "周日",
  "Sunday": "星期日",
  "Support": "支持",
  "Support Tools": "支持工具",
  "Support stopped renewal. Contact support to turn it back on.": "支持团队已停止续费。请联系支持团队重新开启。",
  "Supported": "受支持",
  "Supports off session": "支持非会话支付",
  "Supports subscription": "支持订阅",
  "Suriname": "苏里南",
  "Suspend": "暂停",
  "Svalbard & Jan Mayen": "斯瓦尔巴和扬马延",
  "Sweden": "瑞典",
  "Switch": "开关",
  "Switch account": "切换账号",
  "Switch team": "切换工作区",
  "Switch to Go": "切换到 Go",
  "Switch to Go Teams": "切换到 Go Teams",
  "Switch to a card to upgrade to Go Teams": "改用银行卡即可升级到 Go Teams",
  "Switch workspace": "切换工作区",
  "Switches to Go": "切换到 Go",
  "Switzerland": "瑞士",
  "Sync": "同步",
  "Sync just now": "刚刚同步",
  "Sync members from your identity provider": "从你的身份提供商同步成员",
  "Syria": "叙利亚",
  "System": "系统",
  "System status": "系统状态",
  "System: Degraded": "系统：性能下降",
  "System: Operational": "系统：运行正常",
  "System: Outage": "系统：服务中断",
  "São Tomé & Príncipe": "圣多美和普林西比",
  "Tag": "标签",
  "Tag members by group": "按群组标记成员",
  "Tag members first": "请先标记成员",
  "Tag some members": "标记一些成员",
  "Tags": "标签",
  "Tags must be unique": "标签不能重复",
  "Tailscale didn't confirm in time.": "Tailscale 未在规定时间内确认。",
  "Taiwan": "台湾",
  "Tajikistan": "塔吉克斯坦",
  "Take over": "接手处理",
  "Taking longer than usual.": "比平时花的时间更长。",
  "Talk to a person": "转人工客服",
  "Talk to it": "与它对话",
  "Talk to our team": "联系我们的团队",
  "Tanzania": "坦桑尼亚",
  "Target": "目标",
  "Task": "任务",
  "Tax ID": "税号",
  "Tax ID type": "税号类型",
  "Tax minor": "税额（最小单位）",
  "Tax number": "税号",
  "Team": "工作区",
  "Team account": "工作区账号",
  "Team avatar actions": "工作区头像操作",
  "Team instructions": "工作区指令",
  "Team invitation": "工作区邀请",
  "Team key": "工作区密钥",
  "Team keys": "工作区密钥",
  "Team name": "工作区名称",
  "Team name to delete": "要删除的工作区名称",
  "Team spend limit": "工作区消费上限",
  "Team usage": "工作区用量",
  "Teams": "工作区",
  "Teams with Claude or ChatGPT seats can add": "已购买 Claude 或 ChatGPT 席位的团队可以添加",
  "Tell us what happened, what you expected, and anything you've tried.": "请告诉我们发生了什么、你期望的结果，以及你已经尝试过的方法。",
  "Tell your own gateway who sent each request": "让你的网关知道每个请求来自谁",
  "Tells no one": "不通知任何人",
  "Temperature": "温度",
  "Tenant ID": "租户 ID",
  "Terminal": "终端",
  "Termination confirmed": "终止已确认",
  "Terms": "条款",
  "Terms of service": "服务条款",
  "Terms that apply to your use of OpenCode.": "适用于你使用 OpenCode 的条款。",
  "Test": "测试",
  "Test SAML Connection": "测试 SAML 连接",
  "Test connection": "测试连接",
  "Test provider": "测试提供商",
  "Tested for agentic coding": "已针对智能体编程进行测试",
  "Testing connection": "正在测试连接",
  "Text": "文本",
  "Th": "四",
  "Thailand": "泰国",
  "That GitHub account is connected to another OpenCode workspace. Disconnect it there first.": "该 GitHub 账号已连接到另一个 OpenCode 工作区。请先在那里断开连接。",
  "That isn't a valid ID": "这不是有效的 ID",
  "That's a lot of questions at once. Try again in a minute.": "提问太频繁了，请一分钟后再试。",
  "The Claude organization couldn't be connected. Try again.": "无法连接 Claude 组织，请重试。",
  "The Claude organization wasn't connected. Only an owner, admin, or billing admin of your Claude organization can connect OpenCode. Send them this link.": "Claude 组织未连接。只有你的 Claude 组织的所有者、管理员或账单管理员才能连接 OpenCode。请把这个链接发给他们。",
  "The Console's URL": "控制台的 URL",
  "The Go subscription will end now, with no refund.": "Go 订阅将立即结束，不予退款。",
  "The OpenCode GitHub App isn't on any GitHub account you manage.": "你管理的 GitHub 账号都未安装 OpenCode GitHub App。",
  "The OpenCode Go subscription will end now, with no refund.": "OpenCode Go 订阅将立即结束，且不予退款。",
  "The SAML configuration is not valid.": "SAML 配置无效。",
  "The app didn't get access to your account.": "该应用未获得你账号的访问权限。",
  "The base prices apply at any context size.": "任何上下文大小都按基础价格计费。",
  "The cheapest inference": "最便宜的推理",
  "The checkout wasn't completed.": "结账没有完成。",
  "The email you use to log in.": "你用于登录的邮箱。",
  "The email you use to sign in.": "你用于登录的邮箱。",
  "The first-byte timeout must be within the total timeout.": "首字节超时必须小于总超时。",
  "The git policy covers all of this agent's GitHub access.": "这个智能体对 GitHub 的全部访问都由 Git 策略管理。",
  "The inference request failed.": "推理请求失败。",
  "The latest model in each family OpenCode Models serves, with its list prices in US dollars per million tokens. View more reveals every row. Search and the provider filter apply to the complete list.": "OpenCode 模型所服务的每个系列中最新的模型，以及其按美元/百万 token 标示的标价。点「查看更多」可展开全部条目。搜索与提供商筛选作用于完整列表。",
  "The machine didn't come up. Try again to create a new one.": "机器未能启动。重试会创建一台新机器。",
  "The model is reserved for other people and team keys.": "该模型仅供其他成员和工作区密钥使用。",
  "The payment confirmation timed out.": "付款确认已超时。",
  "The payment confirmation timed out. Try again and approve it in your bank's prompt.": "付款确认超时。请重试并在银行的提示中批准付款。",
  "The payment couldn't be processed right now.": "目前无法处理这笔付款。",
  "The payment didn't go through. Try again or use another payment method.": "付款未成功。请重试或使用其他付款方式。",
  "The payment for your membership failed. A workspace owner or admin can retry it.": "你的成员付款失败。工作区所有者或管理员可以重试。",
  "The provider didn't accept it.": "提供商未接受。",
  "The provider is reserved for other people and team keys.": "该提供商仅供其他成员和工作区密钥使用。",
  "The renewal payment didn't go through.": "续费付款未成功。",
  "The renewal payment wasn't completed.": "续费付款没有完成。",
  "The renewal was cancelled because the plan was refunded.": "由于套餐已退款，续费已取消。",
  "The repository ID is a number.": "仓库 ID 必须是数字。",
  "The run failed.": "运行失败。",
  "The setup script failed. Open the sandbox to see why.": "设置脚本运行失败。打开沙箱查看原因。",
  "The team": "该工作区",
  "The team you selected is no longer available. Select another team.": "你选择的工作区已不可用。请选择其他工作区。",
  "The team's providers": "工作区的提供商",
  "The thread is resolved, so no one was told": "该讨论已解决，因此没有通知任何人",
  "The token is shown only once. Your other tokens keep working until you revoke them.": "该令牌仅显示一次。在你撤销之前，其他令牌仍然有效。",
  "Theme": "主题",
  "Theme and view": "主题与视图",
  "Then": "然后",
  "These legacy variants are still sent to OpenCode but can no longer be edited. Use Reasoning to change reasoning effort.": "这些旧版变体仍会发送给 OpenCode，但已无法编辑。请在“推理”中更改推理强度。",
  "These members": "这些成员",
  "These service accounts": "这些服务账号",
  "These tags changed while you were editing. Check them and try again.": "这些标签在你编辑期间发生了变化。请检查后重试。",
  "They may have been removed, or the link is wrong.": "对方可能已被移除，或链接有误。",
  "Thinking": "思考中",
  "Thinking level": "思考级别",
  "Thinking…": "正在思考…",
  "Third": "第三页",
  "This GitHub sign-in expired. Close this and connect again.": "此次 GitHub 登录已过期。请关闭此窗口后重新连接。",
  "This GitHub sign-in expired. Connect again.": "此次 GitHub 登录已过期。请重新连接。",
  "This Slack workspace is already connected to another OpenCode workspace. Disconnect Slack there to connect it here.": "此 Slack 工作区已连接到另一个 OpenCode 工作区。请先在那里断开 Slack，再连接到这里。",
  "This UTC week. Average across all members with inference requests.": "本周（UTC）。所有发起推理请求的成员的平均值。",
  "This account's API keys": "此账户的 API 密钥",
  "This account's keys work from any IP address.": "此账户的密钥可从任何 IP 地址使用。",
  "This action will immediately take effect for these models.": "此操作将立即对这些模型生效。",
  "This call is no longer waiting.": "这个调用已不再等待审批。",
  "This can't be undone.": "此操作无法撤销。",
  "This cannot be undone. All API keys for this service account will be revoked immediately.": "此操作无法撤销。此服务账号的所有 API 密钥将被立即撤销。",
  "This cannot be undone. Any automation using this key will stop working immediately.": "此操作无法撤销。任何使用此密钥的自动化将立即停止工作。",
  "This cannot be undone. Anything using this key will stop working immediately.": "此操作无法撤销。任何使用此密钥的功能将立即停止工作。",
  "This cannot be undone. Its keys are revoked and its skills and instructions are deleted.": "移除后无法恢复。它的密钥会被撤销，技能和指令也会被删除。",
  "This cannot be undone. Its workloads can't sign in again, and their access tokens stop working immediately.": "撤销后无法恢复。它的工作负载将无法再次登录，已有的访问令牌也会立即失效。",
  "This change sends the credential somewhere new, so enter it again to save.": "此变更会将凭据发送到新的目标，因此请重新输入以保存。",
  "This checkout link has expired. Choose a plan to start again.": "此结账链接已过期。请选择套餐重新开始。",
  "This code expired or was already used.": "此代码已过期或已被使用。",
  "This decision is permanent and can't be undone.": "此决定是永久性的，无法撤销。",
  "This deletes its keys, usage and settings\nand stops its charges. Your account stays.": "这会删除密钥、用量和设置，\n并停止扣费。你的账号会保留。",
  "This deletes the machine and everything on it now. The rest of this month isn't refunded.": "这会立即删除这台机器及其上的所有内容。本月剩余时间不予退款。",
  "This image can't be used.": "无法使用此图片。",
  "This invitation has expired. Ask a workspace owner or admin to send a new invitation.": "此邀请已过期。请让工作区所有者或管理员重新发送邀请。",
  "This invitation has expired. Ask an organization owner to send a new invitation.": "此邀请已过期。请让组织所有者发送新的邀请。",
  "This invitation has expired. Ask for a new one.": "此邀请已过期，请重新索取。",
  "This is how the provider will appear on your login page.": "这是该提供商在登录页面上的显示方式。",
  "This is how the provider will appear on your sign-in page.": "身份提供商在登录页面上显示的名称。",
  "This is your only workspace, and your account needs one.": "这是你唯一的工作区，而你的账户需要至少一个工作区。",
  "This is your only workspace. ": "这是你唯一的工作区。",
  "This key": "此密钥",
  "This limit just changed. Check the amount and try again.": "此上限刚刚被更改，请核对金额后重试。",
  "This member hasn't created any API keys.": "此成员尚未创建任何 API 密钥。",
  "This member is no longer in the workspace.": "此成员已不在工作区中。",
  "This model isn't available anymore.": "此模型已不可用。",
  "This month": "本月",
  "This name is used for display only.": "此名称仅用于显示。",
  "This page may have moved,\nor the link may be incorrect.": "此页面可能已移动，\n或链接有误。",
  "This payment method can't be used for this purchase.": "这种付款方式不能用于本次购买。",
  "This payment method can't be used for this purchase. Use another card.": "此支付方式不能用于本次购买。请使用其他银行卡。",
  "This policy no longer exists.": "此策略已不存在。",
  "This price also has conditions these fields don't show, such as prices by date, region or image. They're kept as they are.": "该价格还有这些字段未显示的条件，例如按日期、地区或图像计价，它们会原样保留。",
  "This provider can't be tested.": "此提供商无法测试。",
  "This provider is being changed by another request. Try again in a moment.": "该提供商正被另一个请求修改。请稍后重试。",
  "This removes the model and its enablement overrides. This cannot be undone.": "这会移除该模型及其启用设置，且无法撤销。",
  "This renewal checkout has expired.": "此续费付款链接已过期。",
  "This reservation no longer exists.": "此预留已不存在。",
  "This revokes their access to the team immediately. You can invite them again later.": "对方的工作区访问权限会立即被撤销。之后你可以再次邀请。",
  "This revokes their access to the workspace immediately. You can invite them again later.": "这将立即撤销他们对此工作区的访问权限。之后你可以重新邀请他们。",
  "This rule can't apply to them. Choose who it applies to.": "这条规则不能用于他们。请重新选择适用对象。",
  "This service account no longer exists.": "此服务账号已不存在。",
  "This tax ID wasn't accepted. Check that the number matches the format for its type.": "此税号未被接受。请检查号码是否符合其类型的格式。",
  "This team": "此工作区",
  "This token has never been used, so revoking it won't affect syncing.": "此令牌从未被使用过，撤销它不会影响同步。",
  "This view timed out.": "此视图已超时。",
  "This week": "本周",
  "This will take effect immediately": "这将立即生效",
  "This workspace has no enabled connections yet, so its providers cover none.": "此工作区尚未启用任何连接，因此其提供商不覆盖任何模型。",
  "This workspace has no enabled models": "此工作区没有已启用的模型",
  "This workspace has no enabled providers yet, so this covers none.": "此工作区尚无已启用的提供商，因此本规则不覆盖任何对象。",
  "This workspace has no members yet": "此工作区暂无成员",
  "This workspace has no providers of its own to reserve.": "此工作区没有自己的提供商可供预留。",
  "This workspace is already connected to a different Slack workspace. Disconnect it in Settings › General to connect another.": "此工作区已连接到另一个 Slack 工作区。请在“设置 › 通用”中断开后再连接新的。",
  "This workspace's providers": "此工作区的提供商",
  "This year": "今年",
  "Thread ID": "会话 ID",
  "Thread actions": "邮件对话操作",
  "Thread closed": "邮件对话已关闭",
  "Threaded": "线程化",
  "Threads": "邮件对话",
  "Threshold dollars": "阈值（美元）",
  "Through": "截至",
  "Thu": "周四",
  "Thursday": "星期四",
  "Ticket link or justification (required)": "工单链接或理由（必填）",
  "Tier": "层级",
  "Tier size": "档位大小",
  "Tier type": "档位类型",
  "Tiers": "层级",
  "Time": "时间",
  "Time (UTC)": "时间（UTC）",
  "Time range": "时间范围",
  "Time to first token": "首 Token 时间",
  "Timeouts": "超时",
  "Timeouts are 1 to 600 seconds, the first response within the total.": "超时为 1 到 600 秒，首次响应须在总计以内。",
  "Timeouts must be between 1 and 600 seconds.": "超时必须在 1 到 600 秒之间。",
  "Times are shown in UTC": "时间均为 UTC",
  "Timor-Leste": "东帝汶",
  "Title": "标题",
  "To": "至",
  "To ask for a copy of your data or for it to be deleted, email": "如需获取你的数据副本或要求删除数据，请发邮件至",
  "To delete your account, promote someone else to workspace owner.": "要删除你的账户，请先将他人提升为工作区所有者。",
  "To end an integration's access yourself, open it in Console's Extensions tab and click": "要自行撤销某个集成的访问权限，请在控制台的「扩展」标签页中打开它，然后点击",
  "To keep access, resume renewal before then.": "如需保留访问权限，请在此之前恢复续订。",
  "To report a security issue in Console or one of its integrations, email": "如要报告控制台或其某个集成的安全问题，请发邮件至",
  "To-dos": "待办事项",
  "Today": "今天",
  "Together": "合计",
  "Toggle": "切换",
  "Toggle file tree": "切换文件树",
  "Togo": "多哥",
  "Tokelau": "托克劳",
  "Token": "令牌",
  "Token Endpoint Authentication Method": "令牌端点认证方式",
  "Token budget": "Token 预算",
  "Token endpoint": "令牌端点",
  "Token endpoint auth method": "令牌端点认证方式",
  "Token endpoint auth methods supported": "支持的令牌端点认证方式",
  "Token hint": "令牌提示",
  "Token type": "令牌类型",
  "Token type hint": "令牌类型提示",
  "Tokens": "Token",
  "Tonga": "汤加",
  "Too many redirects": "重定向次数过多",
  "Too many requests": "请求过多",
  "Too many requests, please try again later": "请求过于频繁，请稍后重试",
  "Tool": "工具",
  "Tool call": "工具调用",
  "Tool use": "工具调用",
  "Tools": "工具",
  "Tools and skills": "工具与技能",
  "Tools need reconnecting": "工具需要重新连接",
  "Tools need review": "工具需要审核",
  "Tools support": "工具支持",
  "Top model": "成本最高模型",
  "Top models": "热门模型",
  "Top spender": "花费最多",
  "Top up": "充值",
  "Top up Alipay": "使用支付宝充值",
  "Top up balance": "充值余额",
  "Top up credit if needed": "需要时可充值额度",
  "Top up with Alipay to buy credits.": "使用支付宝充值额度。",
  "Top up your balance, then connect an app.": "先为余额充值，再连接应用。",
  "Top-up refunded": "充值已退款",
  "Total": "合计",
  "Total attempt limit": "总尝试次数上限",
  "Total before tax": "税前总计",
  "Total cache read tokens": "缓存读取 token 总数",
  "Total cache write1h tokens": "1 小时缓存写入 Token 总数",
  "Total cache write5m tokens": "5 分钟缓存写入 Token 总数",
  "Total cost": "总成本",
  "Total count": "总数",
  "Total input tokens": "输入 token 总数",
  "Total output tokens": "输出 token 总数",
  "Total requests": "请求总数",
  "Total timeout in seconds": "总超时（秒）",
  "Total tokens": "token 总数",
  "Track, review, and undo changes in this project": "跟踪、审查和撤销此项目中的变更",
  "Training": "训练",
  "Training and retention terms vary by model. By default, Go blocks paid endpoints that train on your requests, and an owner or admin can change that in Settings › Privacy. See the": "训练与数据保留条款因模型而异。默认情况下，Go 会阻止那些会用你的请求做训练的付费端点，所有者或管理员可在「设置 › 隐私」中更改。详见",
  "Training on request data": "使用请求数据进行训练",
  "Training › Free": "训练 › 免费",
  "Training › Paid": "训练 › 付费",
  "Trend": "趋势",
  "Trend exceeds limit": "趋势超出上限",
  "Trigger": "触发条件",
  "Triggers": "触发器",
  "Trinidad & Tobago": "特立尼达和多巴哥",
  "Tristan da Cunha": "特里斯坦-达库尼亚群岛",
  "Trust Center": "信任中心",
  "Trusted workloads and API keys.": "受信任的工作负载和 API 密钥。",
  "Try OpenCode Go": "试试 OpenCode Go",
  "Try a different search.": "请尝试其他搜索词。",
  "Try again": "重试",
  "Try again and approve it in your bank's prompt.": "请重试，并在银行的提示中批准付款。",
  "Try again and complete your bank's check, or use another card.": "请重试并完成银行验证，或使用其他卡。",
  "Try again and complete your bank's check, or use another payment method.": "请重试并完成银行验证，或使用其他付款方式。",
  "Try again in a few minutes.": "请几分钟后重试。",
  "Try again later or contact support.": "请稍后重试或联系支持团队。",
  "Try again later or use another card.": "请稍后重试或使用其他卡。",
  "Try again later, or contact support and we'll fix it.": "请稍后重试，或联系支持团队，我们会解决这个问题。",
  "Try again.": "请重试。",
  "Try sending it again.": "请尝试重新发送。",
  "Tu": "二",
  "Tue": "周二",
  "Tuesday": "星期二",
  "Tunisia": "突尼斯",
  "Turkmenistan": "土库曼斯坦",
  "Turks & Caicos Islands": "特克斯和凯科斯群岛",
  "Turn off": "关闭",
  "Turn off directory sync?": "关闭目录同步？",
  "Turn on": "开启",
  "Turn on Extra Usage": "开启额外用量",
  "Turn on in Go": "在 Go 中开启",
  "Turn on new models automatically": "自动启用新模型",
  "Turned Console away": "拒绝了 Console",
  "Turned off": "已关闭",
  "Turning off the sandbox removes this agent's git policy and pull request gate.": "关闭沙箱会移除这个智能体的 Git 策略和拉取请求检查。",
  "Turning off the sandbox removes this agent's git policy.": "关闭沙箱会移除这个智能体的 Git 策略。",
  "Tuvalu": "图瓦卢",
  "Type": "类型",
  "Type an ID to add": "输入 ID 以添加",
  "Type your answer...": "输入你的答案...",
  "Type your own answer": "输入你自己的答案",
  "Type, Catalog key, Config key": "类型、目录键、配置键",
  "Türkiye": "土耳其",
  "U.S. Outlying Islands": "美国本土外小岛屿",
  "U.S. Virgin Islands": "美属维尔京群岛",
  "UPI cannot auto-recharge USD credits. You can buy credits manually and use UPI AutoPay for Go renewals.": "UPI 无法自动充值美元额度。你可以手动购买额度，并使用 UPI AutoPay 进行 Go 续订。",
  "URL": "URL",
  "Uganda": "乌干达",
  "Ukraine": "乌克兰",
  "Unable to enable provider.": "无法启用提供商。",
  "Unable to get redacted value": "无法获取脱敏值",
  "Unable to invite members": "无法邀请成员",
  "Unable to join this workspace.": "无法加入此工作区。",
  "Unable to load invitations.": "无法加载邀请。",
  "Unable to load password settings.": "无法加载密码设置。",
  "Unable to load providers.": "无法加载提供商。",
  "Unable to load service accounts": "无法加载服务账号",
  "Unable to load this provider.": "无法加载此提供商。",
  "Unable to load workspaces.": "无法加载工作区。",
  "Unable to load your profile.": "无法加载你的个人资料。",
  "Unable to refresh payment status. Retry shortly.": "无法刷新付款状态，请稍后重试。",
  "Unable to remove invitation": "无法移除邀请",
  "Unable to rename provider.": "无法重命名提供商。",
  "Unable to resend invitation": "无法重新发送邀请",
  "Unable to update model enablement.": "无法更新模型启用状态。",
  "Unable to update model policy.": "无法更新模型策略。",
  "Unable to update provider.": "无法更新提供商。",
  "Unattributed": "无项目",
  "Unauthorized": "未授权",
  "Unavailable": "不可用",
  "Undo": "撤销",
  "Undo cancellation": "撤销取消",
  "Unified": "统一",
  "Unified diff": "统一差异",
  "United Arab Emirates": "阿拉伯联合酋长国",
  "United Arab Emirates (UAE)": "阿拉伯联合酋长国",
  "United Kingdom": "英国",
  "United Kingdom (UK, Britain, England)": "英国",
  "United Nations": "联合国",
  "United States": "美国",
  "United States (USA, America)": "美国",
  "Unknown": "未知",
  "Unknown Region": "未知地区",
  "Unknown app": "未知应用",
  "Unknown client": "未知客户端",
  "Unknown error": "未知错误",
  "Unknown model": "未知模型",
  "Unknown price models": "未知价格模型",
  "Unknown sender": "未知发件人",
  "Unknown user": "未知用户",
  "Unknown vendor models": "未知提供商模型",
  "Unpaid": "未付款",
  "Unpin": "取消置顶",
  "Unreadable": "不可读",
  "Unresolved comments": "未解决的评论",
  "Unrestricted": "不受限",
  "Unsaved changes": "有未保存的更改",
  "Unverified sender": "发件人未验证",
  "Upcoming day": "即将到来的一天",
  "Update": "更新",
  "Update card": "更新卡片",
  "Update payment method": "更新付款方式",
  "Update your card in Billing or use another card.": "请在账单页面更新你的卡，或使用其他卡。",
  "Update your payment method": "更新你的支付方式",
  "Update your payment method in Billing.": "请在账单页面更新你的付款方式。",
  "Update your payment method to upgrade": "更新付款方式后即可升级",
  "Updated": "已更新",
  "Updated API key": "已更新 API 密钥",
  "Updated Billing details": "已更新 账单详情",
  "Updated Billing settings": "已更新 账单设置",
  "Updated Budget": "已更新 预算",
  "Updated Credit agreement": "已更新 额度协议",
  "Updated Domain": "已更新 域名",
  "Updated Go paid period": "已更新 Go 付费期",
  "Updated Go subscription": "已更新 Go 订阅",
  "Updated Inference settings": "已更新 推理设置",
  "Updated Integration": "已更新 集成",
  "Updated Invitation": "已更新 邀请",
  "Updated Member": "已更新 成员",
  "Updated Model vendor": "已更新 模型提供商",
  "Updated Payment method": "已更新 支付方式",
  "Updated Policy": "已更新 策略",
  "Updated Policy rule": "已更新 策略规则",
  "Updated Provider": "已更新 提供商",
  "Updated Reservation": "已更新 预留",
  "Updated Route": "已更新 路由",
  "Updated SCIM group": "已更新 SCIM 群组",
  "Updated SCIM group member": "已更新 SCIM 群组成员",
  "Updated SCIM token": "已更新 SCIM 令牌",
  "Updated SCIM user": "已更新 SCIM 用户",
  "Updated SSO connection": "已更新 SSO 连接",
  "Updated Service account": "已更新 服务账号",
  "Updated Slack": "已更新 Slack",
  "Updated Vendor settings": "已更新 提供商设置",
  "Updated Workspace": "已更新 工作区",
  "Updated at": "更新时间",
  "Updated just now": "刚刚更新",
  "Updated since you last opened it": "你上次打开后有更新",
  "Updating Web Search usage in background.": "正在后台更新网页搜索用量。",
  "Updating model usage in background.": "正在后台更新模型用量。",
  "Updating request log in background.": "正在后台更新请求日志。",
  "Updating usage in background.": "正在后台更新用量。",
  "Upgrade": "升级",
  "Upgrade authorization required": "升级需要授权",
  "Upgrade payment failed": "升级付款失败",
  "Upgrade price": "升级价格",
  "Upgrade processing": "升级处理中",
  "Upgrade summary": "升级摘要",
  "Upgrade to Go Plus": "升级到 Go Plus",
  "Upload XML": "上传 XML",
  "Upload image…": "上传图片",
  "Upstream": "上游",
  "Upstream provider issues": "上游提供商问题",
  "Uruguay": "乌拉圭",
  "Usage": "用量",
  "Usage History": "用量历史",
  "Usage adjustment": "用量调整",
  "Usage allowed": "允许用量",
  "Usage and limits": "用量和限额",
  "Usage and request history": "用量与请求历史",
  "Usage and spend are tracked for every model, so you can see exactly where your tokens go.": "每个模型的用量与花费都有记录，你能清楚看到 token 花在哪里。",
  "Usage by Model": "模型使用情况",
  "Usage by User": "用户使用情况",
  "Usage details": "用量详情",
  "Usage details unavailable.": "无法获取用量详情。",
  "Usage history": "用量历史",
  "Usage limit reached. To continue using this model now, enable usage from your available balance": "已达到用量限额。若要立即继续使用此模型，请启用从可用余额扣费",
  "Usage period ends (UTC)": "用量期结束（UTC）",
  "Usage range": "用量范围",
  "Usage this month": "本月用量",
  "Use": "使用",
  "Use ": "使用 ",
  "Use * in a tag pattern, like v*, to trust every release tag.": "在标签模式中使用 *（如 v*），即可信任所有发布标签。",
  "Use 3 to 32 letters, digits, spaces, dots, dashes, or slashes": "使用 3 到 32 个字母、数字、空格、点、短横线或斜杠",
  "Use ACS, Entity ID, and IdP metadata.": "使用 ACS、Entity ID 和 IdP 元数据。",
  "Use a PNG, JPEG, or WebP image.": "请使用 PNG、JPEG 或 WebP 图片。",
  "Use an API key instead": "改用 API 密钥",
  "Use another card or contact support.": "请使用其他卡或联系支持团队。",
  "Use another card.": "请使用其他卡。",
  "Use another method": "使用其他方法",
  "Use another payment method": "使用其他付款方式",
  "Use another payment method or contact support.": "请使用其他付款方式或联系支持团队。",
  "Use another payment method.": "请使用其他付款方式。",
  "Use balance": "使用余额",
  "Use credit": "使用额度",
  "Use for ACS or Reply URL.": "用于 ACS 或回复 URL。",
  "Use for Audience, Identifier, or Entity ID.": "用于 Audience、标识符或 Entity ID。",
  "Use frontier models for the hardest work and open-weight models for everything else, all from one account.": "最难的工作用前沿模型，其余交给开放权重模型，全部在同一个账号里完成。",
  "Use issuer URL, client ID, and client secret.": "使用发行者 URL、客户端 ID 和客户端密钥。",
  "Use only if your provider accepts SP metadata import.": "仅当你的提供商接受 SP 元数据导入时使用。",
  "Use pnpm, never npm.\n\nWrite commit messages as type(scope): summary.": "使用 pnpm，不要用 npm。\n\n提交信息格式为 type(scope): summary。",
  "Use tags in": "在以下位置使用标签",
  "Use the hosted integration’s ID.": "使用托管集成的 ID。",
  "Use the skill’s ID in OpenCode, including its namespace.": "在 OpenCode 中使用该技能的 ID（包括其命名空间）。",
  "Use the workspace account": "使用工作区账号",
  "Use the workspace account…": "使用工作区账号…",
  "Use the workspace key": "使用工作区密钥",
  "Use the workspace key…": "使用工作区密钥…",
  "Use these service provider values in your SAML provider.": "在你的 SAML 提供商中使用这些服务提供商值。",
  "Use this name": "使用此名称",
  "Use this to start the sign-in flow directly.": "使用它直接发起登录流程。",
  "Use up to 32 letters, numbers, dashes or underscores.": "最多 32 个字符，可使用字母、数字、连字符或下划线。",
  "Use up to 32 lowercase letters, numbers, hyphens, or underscores.": "最多使用 32 个小写字母、数字、连字符或下划线。",
  "Used": "已使用",
  "User": "用户",
  "User ID": "用户 ID",
  "User agent": "User Agent",
  "User code": "用户代码",
  "User count": "用户数量",
  "User endpoint": "用户端点",
  "User ids": "用户 ID",
  "User info endpoint": "用户信息端点",
  "User is already a member": "该用户已是成员",
  "User not found in this org": "在此组织中找不到该用户",
  "User tags are only available in your organization.": "用户标签仅在你的组织中可用。",
  "Users": "用户",
  "Users with matching emails are redirected to your SSO provider.": "邮箱匹配的用户将被重定向到你的 SSO 提供商。",
  "Uses": "使用",
  "Usually ready in under a minute.": "通常不到一分钟即可就绪。",
  "Uzbekistan": "乌兹别克斯坦",
  "V1 (curl)": "V1（curl）",
  "V2 (default)": "V2（默认）",
  "Valid from": "有效期自",
  "Valid to": "有效期至",
  "Value": "值",
  "Value, or several": "一个或多个值",
  "Values": "值",
  "Vanuatu": "瓦努阿图",
  "Variant": "变体",
  "Variants": "变体",
  "Vatican City": "梵蒂冈",
  "Vector": "向量",
  "Vendor": "提供商",
  "Vendor set by admin": "管理员设置的提供商",
  "Vendor settings": "提供商设置",
  "Vendors": "提供商",
  "Venezuela": "委内瑞拉",
  "Verdict": "判定",
  "Verification keys": "验证密钥",
  "Verification required": "需要验证",
  "Verification token": "验证令牌",
  "Verification uri": "验证 URI",
  "Verification uri complete": "完整验证 URI",
  "Verified": "已验证",
  "Verified at": "验证时间",
  "Verified domains enable SSO routing": "已验证的域名可启用 SSO 路由",
  "Verified email": "已验证邮箱",
  "Verify Domain": "验证域名",
  "Verify the inbox's domain to send from here. Copy the reply to send it yourself.": "验证邮箱的域名后才能从这里发送。也可以复制回复，自己发送。",
  "Verifying your organization": "正在验证你的组织",
  "Version": "版本",
  "Video": "视频",
  "Vietnam": "越南",
  "View": "视图",
  "View Go subscription": "查看 Go 订阅",
  "View OpenCode config": "查看 OpenCode 配置",
  "View all": "查看全部",
  "View audit": "查看审计",
  "View billing": "查看账单",
  "View details": "查看详情",
  "View extra usage": "查看额外用量",
  "View invoices": "查看账单",
  "View leaderboard": "查看排行榜",
  "View logs": "查看日志",
  "View model usage": "查看模型用量",
  "View more": "查看更多",
  "View overview": "查看概览",
  "View policy": "查看策略",
  "View receipt": "查看收据",
  "View session": "查看会话",
  "View this page as Markdown": "以 Markdown 查看此页面",
  "View workspace usage": "查看工作区用量",
  "View your overview": "查看你的概览",
  "View your usage": "查看你的用量",
  "Viewing now": "正在查看",
  "Vision": "视觉",
  "Voice": "语音",
  "Voice: per minute of session time": "语音：每分钟会话时间",
  "Void": "已作废",
  "Voided at": "作废时间",
  "Wait a few minutes and try again.": "请等待几分钟后重试。",
  "Waiting for an approver": "等待审批人处理",
  "Waiting for approval": "等待批准",
  "Waiting for payment": "等待付款",
  "Waiting for your first request…": "正在等待第一个请求…",
  "Waiting for your identity provider": "正在等待你的身份提供商",
  "Waiting on you": "待你处理",
  "Waits for approval": "需要审批",
  "Wallis & Futuna": "瓦利斯和富图纳",
  "Warn": "警告",
  "Warning": "警告",
  "Watch releases on GitHub": "在 GitHub 关注发布",
  "We": "三",
  "We couldn't confirm this payment. Try again to finish it with the same amount and card.": "无法确认这笔付款。请重试，用相同的金额和卡片完成付款。",
  "We couldn't confirm your payment yet": "暂时无法确认你的付款",
  "We couldn't confirm your payment yet. Check your plan in a moment before trying again.": "我们尚无法确认你的付款。请稍后查看你的套餐，然后重试。",
  "We couldn't confirm your payment yet. Check your subscription in a moment before trying again.": "暂时无法确认你的付款。请稍后查看你的订阅，再决定是否重试。",
  "We couldn't find that owner on GitHub.": "在 GitHub 上找不到该所有者。",
  "We couldn't open checkout. Please try again.": "无法打开结账页面，请重试。",
  "We couldn't refund this automatically. You can send support a refund request instead.": "我们无法自动退款。你可以改为向支持团队发送退款申请。",
  "We couldn't take the payment because of a problem on our side.": "由于我们这边的问题，这笔付款没有扣款成功。",
  "We don't know why the payment failed.": "我们不知道这笔付款为什么失败。",
  "We need a BAA or custom terms, but we are a small team. What are our options?": "我们需要 BAA 或定制条款，但团队规模不大。我们有哪些选择？",
  "We'll email you once your payment provider confirms it.": "付款提供商确认后，我们会发邮件通知你。",
  "We'll reply by email to": "我们会通过电子邮件回复",
  "WeChat Pay": "微信支付",
  "WeChat Pay requires authorization for each purchase. Choose a card to enable automatic recharge.": "微信支付需要每次购买时授权。请选择一张银行卡或使用支付宝以启用自动充值。",
  "Web Application": "Web 应用",
  "Web Search": "网页搜索",
  "Web application": "Web 应用",
  "Web fetch": "网页获取",
  "Web search": "网页搜索",
  "Web search on": "联网搜索已开启",
  "Web searches": "网页搜索",
  "Websearch": "联网搜索",
  "Wed": "周三",
  "Wednesday": "星期三",
  "Week": "周",
  "Weekdays": "工作日",
  "Weekends": "周末",
  "Weekly": "每周",
  "Weekly limit": "每周上限",
  "Weekly usage": "每周用量",
  "Weights in a split must add up to 100.": "拆分中的权重总和必须为 100。",
  "Western Sahara": "西撒哈拉",
  "What about data and privacy?": "数据和隐私如何处理？",
  "What do the colors mean?": "颜色代表什么？",
  "What do the numbers under a plan mean?": "方案下方的数字代表什么？",
  "What do you monitor?": "你们监测什么？",
  "What do you need help with?": "你需要什么帮助？",
  "What each role can do": "每个角色可以做什么",
  "What is the difference between free models and Go?": "免费模型和 Go 有什么区别？",
  "What it counts": "计入范围",
  "What it does": "功能说明",
  "What the list means": "列表含义",
  "What to reserve": "预留内容",
  "What we can discuss": "我们可以讨论的内容",
  "What would you like to change?": "你想修改什么？",
  "What's included": "包含哪些内容",
  "What's new": "新功能",
  "What's new in Console": "控制台新功能",
  "What's on the page": "页面内容",
  "What’s new in Console": "控制台新功能",
  "When": "时间",
  "When balance falls below": "当余额低于",
  "When credits balance falls below X": "当额度余额低于 X 时",
  "When did you pay, and with which card or method?": "你是什么时候付款的？用的是哪张卡或哪种付款方式？",
  "When it runs out": "用完后",
  "When the Go allowance runs out": "Go 额度用完后",
  "When using OpenCode, some behavior is tuned by model ID. It's recommended to keep the original ID and add a suffix, like gpt-6-astra-internal.": "OpenCode 会根据模型 ID 调整部分行为。建议保留原始 ID 并加上后缀，例如 gpt-6-astra-internal。",
  "When workloads exchange identity tokens at /auth/oauth/token, each attempt shows here with whether it worked and, if not, why.": "工作负载在 /auth/oauth/token 交换身份令牌时，每次尝试都会显示在这里，包括是否成功，以及失败的原因。",
  "Where the old tabs went": "旧标签页去了哪里",
  "Where this configuration came from.": "此配置的来源。",
  "Where users will be redirected to sign in.": "用户将被重定向到哪里登录。",
  "Where will it run?": "它将在哪里运行？",
  "Where will you use it?": "要在哪里使用？",
  "Which connections serve each model, in what order.": "哪些连接服务于每个模型，顺序如何。",
  "Which identity providers are supported?": "支持哪些身份提供商？",
  "Which payment, and why?": "哪笔付款？原因是什么？",
  "Whitelist": "白名单",
  "Who": "使用者",
  "Who can approve": "谁可以批准",
  "Who can use": "谁可以使用",
  "Who can use it": "谁可以使用",
  "Who can use this?": "谁可以使用？",
  "Who sees what": "谁能看到什么",
  "Who the limit is for": "上限适用于",
  "Who's spending the most": "谁的花费最多",
  "Whole days in UTC": "按 UTC 整天计算",
  "Whose": "归属",
  "Whose usage": "谁的用量",
  "Who’s spending the most": "谁的花费最多",
  "Will be accessible again from the user menu": "可再次从用户菜单中打开",
  "Window": "窗口",
  "Window › End": "窗口 › 结束",
  "Window › Start": "窗口 › 开始",
  "Within": "回复时限",
  "Workflows in a repository": "仓库中的工作流",
  "Workflows run for pull requests opened in this repository sign in.": "为此仓库中打开的拉取请求运行的工作流可以登录。",
  "Working outside the project": "在项目外操作",
  "Working…": "处理中…",
  "Works everywhere": "随处可用",
  "Works in OpenCode, Claude Code, Codex and Pi": "适用于 OpenCode、Claude Code、Codex 和 Pi",
  "Workspace": "工作区",
  "Workspace API key": "工作区 API 密钥",
  "Workspace ID": "工作区 ID",
  "Workspace access restricted": "工作区访问受限",
  "Workspace account": "工作区账号",
  "Workspace and member spending limits": "工作区与成员支出上限",
  "Workspace avatar actions": "工作区头像操作",
  "Workspace blocked": "工作区已被封禁",
  "Workspace budget": "工作区预算",
  "Workspace budgets must share one cap across members and service accounts": "工作区预算必须在成员和服务账号之间共用一个上限",
  "Workspace context is unavailable": "工作区上下文不可用",
  "Workspace created": "工作区已创建",
  "Workspace limit": "工作区消费上限",
  "Workspace member roles": "工作区成员角色",
  "Workspace members": "工作区成员",
  "Workspace name": "工作区名称",
  "Workspace name to delete": "要删除的工作区名称",
  "Workspace not found": "未找到工作区",
  "Workspace policy is unavailable.": "工作区策略不可用。",
  "Workspace policy limit used": "已使用的工作区策略限额",
  "Workspace privacy": "工作区隐私",
  "Workspace ready": "工作区已就绪",
  "Workspace settings": "工作区设置",
  "Workspace usage": "工作区用量",
  "Workspace. Members sign in with the identity provider you already run.": "工作区。成员使用你现有的身份提供商登录。",
  "Workspaces": "工作区",
  "Write": "写入",
  "Write a reply": "撰写回复",
  "XHigh": "很高",
  "Yemen": "也门",
  "Yes": "是",
  "Yes.": "可以。",
  "Yes. Add credit to your balance and turn on Extra Usage on the Go page. Once you reach your Go limits, requests use your credit instead of stopping. Go Teams starts with Extra Usage on.": "可以。向余额充值，并在 Go 页面开启「额外用量」。达到 Go 额度后，请求会改用你的余额而不是直接停止。Go Teams 默认已开启「额外用量」。",
  "Yes. An owner or admin can cancel any time from the Go page. Your plan stays active until the end of the period you paid for.": "可以。所有者或管理员可随时在 Go 页面取消。你的方案会持续到你已付费周期结束。",
  "Yes. Go works with OpenCode and other coding agents that send typical coding-agent traffic, identify themselves with their own user agent and send a session ID. Claude Code, Codex, Hermes and Pi have been validated. Apps that don't send a session ID can't use Go models. They can use pay-as-you-go models, paid from your balance. See the ": "可以。Go 适用于 OpenCode，以及其他会发送典型编码智能体流量、以自身 user agent 标识自己并发送会话 ID 的编码智能体。Claude Code、Codex、Hermes 与 Pi 已验证。不发送会话 ID 的应用无法使用 Go 模型。它们可以使用按量付费模型，从余额中扣费。见",
  "Yesterday": "昨天",
  "You": "你",
  "You + teammate": "你 + 队友",
  "You already have ": "你已拥有 ",
  "You and a teammate": "你和一位队友",
  "You can add it once someone you invited joins.": "你邀请的人加入后，就可以添加它。",
  "You can change it later": "之后可以更改",
  "You can change plans once the renewal payment completes.": "续费付款完成后，你就可以更改套餐。",
  "You can change plans when your next paid month starts.": "下一个已付费的月份开始后，你可以更改套餐。",
  "You can connect your existing providers or a custom gateway. Console supports more than 30 providers, so your team can keep using the models and provider accounts it already has. OpenCode's inference is optional.": "你可以连接现有提供商或自定义网关。控制台支持 30 多个提供商，团队可以继续使用已有的模型和提供商账号。OpenCode 的推理是可选的。",
  "You can rejoin if someone invites you.": "如果有人邀请你，你可以重新加入。",
  "You can return to your app.": "你可以返回应用了。",
  "You can return to your terminal.": "你可以返回终端了。",
  "You can't change your own role.": "你不能更改自己的角色。",
  "You can't delete your only workspace.": "你不能删除唯一的工作区。",
  "You can't remove yourself. Leave from your account settings instead.": "你不能移除自己。请改为在账户设置中退出。",
  "You cannot add members to a Go workspace. Create a new workspace to invite others.": "你不能向 Go 工作区添加成员。请创建新工作区以邀请他人。",
  "You cannot remove yourself": "你不能移除自己",
  "You may qualify if you ask within 14 days of the charge and have used almost none of that period's allowance.": "如果你在扣费后 14 天内提出申请，且该周期的额度几乎没有使用，就可能符合条件。",
  "You review pull requests for this team.\n\nReport bugs and regressions with file and line references.": "你负责审核这个工作区的拉取请求。\n\n报告缺陷和回归问题时，请注明文件和行号。",
  "You signed in with your company's SSO.": "通过你公司的 SSO 登录。",
  "You spent": "你已花费",
  "You successfully changed your password! You can now log in with your new one.": "你已成功更改密码！现在可以使用新密码登录。",
  "You used Google to sign in last time": "你上次使用 Google 登录",
  "You'll lose access to this workspace. To rejoin, someone will need to invite you again.": "你将失去对此工作区的访问权限。要重新加入，需要有人再次邀请你。",
  "You're set up": "你已准备就绪",
  "You're the sole owner of the ": "你是该工作区的唯一所有者：",
  "You've reached the workspace limit. Contact support.": "你已达到工作区数量上限。请联系支持团队。",
  "You've reached your spend limit for this month.": "你已达到本月消费上限。",
  "You've sent several requests recently. Try again later.": "你最近已发送多次申请。请稍后再试。",
  "Your 5-hour allowance": "你的 5 小时额度",
  "Your Auth0 tenant name, found in Settings > General > Domain.": "你的 Auth0 租户名称，可在 Settings > General > Domain 中找到。",
  "Your Go Teams limits start as soon as the payment for your membership is confirmed.": "你的成员付款确认后，Go Teams 额度即开始生效。",
  "Your Go Teams limits start once the workspace pays for your membership.": "工作区为你付款后，你的 Go Teams 额度即开始生效。",
  "Your Go allowance is used up.": "你的 Go 额度已用完。",
  "Your Go allowance starts once the team's payment for you goes through.": "工作区为你付款成功后，你的 Go 额度即开始生效。",
  "Your Okta subdomain, found in the URL when logged into the Okta admin console (e.g. if your URL is https://dev-12345678-admin.okta.com, enter dev-12345678).": "你的 Okta 子域名，登录 Okta Admin Console 后可在 URL 中找到（例如 URL 为 https://dev-12345678-admin.okta.com 时，填写 dev-12345678）。",
  "Your account is managed by ": "你的账户由此组织管理：",
  "Your account, workspaces, payments, usage and support emails.": "你的账号、工作区、付款、用量和发给支持工作区的邮件。",
  "Your agreement is used up. Requests are paused.": "你的协议额度已用完。请求已暂停。",
  "Your agreement sets no maximum.": "你的协议未设上限。",
  "Your agreement sets when invoices are due.": "你的协议规定了发票的到期时间。",
  "Your balance": "你的余额",
  "Your balance is empty, so agents can't run.": "你的余额已用完，智能体无法运行。",
  "Your balance is empty. Paid models stop until you top up.": "你的余额已用完。充值前，付费模型将停止。",
  "Your balance, which is empty": "你的余额（已用完）",
  "Your bank couldn't process the payment right now. Try again in a few minutes.": "你的银行目前无法处理该付款。请稍后重试。",
  "Your bank couldn't verify the payment.": "你的银行无法验证这笔付款。",
  "Your bank couldn't verify the payment. Try again and complete your bank's check, or use another card.": "你的银行无法验证该付款。请重试并完成银行的验证，或使用其他银行卡。",
  "Your bank declined the payment.": "你的银行拒绝了这笔付款。",
  "Your bank declined the payment. Contact your bank or use another card.": "你的银行拒绝了该付款。请联系你的银行或使用其他银行卡。",
  "Your bank needs you to approve the renewal payment before Go access can continue.": "你的银行需要你批准续费付款，Go 才能继续使用。",
  "Your bank needs you to approve the renewal payment before Go can continue.": "在 Go 继续之前，你需要在银行端批准续订付款。",
  "Your bank needs you to approve the subscription payment before Go access can continue.": "在 Go 访问继续之前，你需要在银行端批准订阅付款。",
  "Your card details need updating.": "你的卡信息需要更新。",
  "Your card has expired.": "你的卡已过期。",
  "Your card has expired. Update your card in Billing or use another card.": "你的银行卡已过期。请在“账单”中更新卡片，或使用其他银行卡。",
  "Your card has insufficient funds.": "你的卡余额不足。",
  "Your card has insufficient funds. Add funds or use another card.": "你的银行卡余额不足。请充值或使用其他银行卡。",
  "Your card has reached its limit.": "你的卡已达到额度上限。",
  "Your card has reached its limit. Try again later or use another card.": "你的银行卡已达到额度上限。请稍后重试或使用其他银行卡。",
  "Your card number is incorrect.": "你的卡号不正确。",
  "Your card number is incorrect. Update your card in Billing or use another card.": "你的银行卡卡号不正确。请在“账单”中更新卡片，或使用其他银行卡。",
  "Your changes to the instructions will be lost.": "你对指令的更改将会丢失。",
  "Your current limit, for everyone together": "你当前的上限，所有人合计",
  "Your data": "你的数据",
  "Your first teammate's seat is already paid for.": "第一位队友的席位已付费。",
  "Your identity provider deactivated this member and revoked the service keys they created. Reactivate them there to restore access.": "你的身份提供商已停用此成员，并撤销了其创建的服务密钥。在身份提供商中重新启用即可恢复访问。",
  "Your identity provider manages membership of this workspace.": "你的身份提供商管理此工作区的成员资格。",
  "Your identity provider manages who belongs to this workspace.": "你的身份提供商管理此工作区的成员。",
  "Your limit": "你的消费上限",
  "Your most expensive models": "你最昂贵的模型",
  "Your name": "你的姓名",
  "Your name and email": "你的姓名和邮箱",
  "Your paid period has ended, so Go inference is paused until renewal completes.": "你的付费期已结束，Go 推理将暂停，直到续订完成。",
  "Your payment is still processing. Your box is created as soon as it goes through.": "付款仍在处理中。付款完成后即会创建你的 Box。",
  "Your payment method can't top up automatically.": "你的付款方式不支持自动充值。",
  "Your payment method doesn't have enough funds.": "你的付款方式资金不足。",
  "Your payment method needs to be authorized again before it can be used.": "你的付款方式需要重新授权后才能使用。",
  "Your payment was declined.": "你的付款被拒绝了。",
  "Your payment was declined. Use another card or contact support.": "你的付款被拒绝。请使用其他银行卡或联系支持团队。",
  "Your previous Go payment is still being confirmed.": "你之前的 Go 付款仍在确认中。",
  "Your previous upgrade payment is still being confirmed.": "你之前的升级付款仍在确认中。",
  "Your previous upgrade payment is still being confirmed. Wait a few minutes and try again.": "你此前的升级付款仍在确认中。请等待几分钟后重试。",
  "Your provider key": "你的提供商密钥",
  "Your refund is processing and may take a few days to arrive.": "你的退款正在处理，可能需要几天才能到账。",
  "Your renewal is processing. OpenCode Go resumes once it's paid.": "续费正在处理中。付款完成后，OpenCode Go 将恢复。",
  "Your renewal payment didn't go through. Update your payment method in Billing to renew.": "你的续订付款未成功。请在“账单”中更新支付方式以续订。",
  "Your requests use free models or the workspace balance. Ask a workspace admin to upgrade to Go Teams for your own Go limits.": "你的请求使用免费模型或工作区余额。请让工作区管理员升级到 Go Teams，以获得你自己的 Go 限额。",
  "Your requests, cost and limit": "你的请求、费用和限额",
  "Your saved payment method can't be used.": "你保存的付款方式无法使用。",
  "Your saved payment method can't be used. Update your payment method in Billing.": "你保存的支付方式无法使用。请在“账单”中更新支付方式。",
  "Your search did not match any addresses.": "没有与搜索匹配的地址。",
  "Your search did not match any integrations.": "你的搜索没有匹配任何集成。",
  "Your search did not match any invoices.": "你的搜索没有匹配任何账单。",
  "Your search did not match any members.": "你的搜索没有匹配任何成员。",
  "Your search did not match any providers.": "你的搜索没有匹配任何提供商。",
  "Your search did not match any results.": "你的搜索未匹配到任何结果。",
  "Your search did not match any service accounts.": "你的搜索没有匹配任何服务账号。",
  "Your spend limit": "你的消费上限",
  "Your stored API key has been removed from OpenCode. Delete the key in the Claude Console if nothing else uses it.": "你保存的 API 密钥已从 OpenCode 中移除。如果没有其他地方使用它，请在 Claude Console 中删除该密钥。",
  "Your subscription changed, so nothing was charged. Check it and try again.": "你的订阅已发生变化，因此没有扣款。请检查后重试。",
  "Your subscription has expired because your card issued in India has no e-mandate for automatic payments.": "由于你这张在印度发行的卡没有用于自动付款的银行授权，你的订阅已过期。",
  "Your subscription has expired because your payment method needs to be updated.": "由于你的付款方式需要更新，你的订阅已过期。",
  "Your team is deleted": "你的工作区已删除",
  "Your usage": "你的用量",
  "Your usage this month": "你本月的用量",
  "Your workspace": "你的工作区",
  "Your workspace doesn't have enough credit.": "你的工作区余额不足。",
  "Your workspace is deleted": "你的工作区已被删除",
  "Your workspace is out of credits. Add credits to keep going.": "你的工作区额度不足。请充值以继续使用。",
  "Yours": "你的",
  "Zambia": "赞比亚",
  "Zimbabwe": "津巴布韦",
  "a GitHub repository": "GitHub 仓库",
  "a Slack channel": "某个 Slack 频道",
  "a former member": "一位前成员",
  "a removed key": "一个已移除的密钥",
  "a removed provider": "一个已移除的提供商",
  "a sandbox": "沙箱",
  "a schedule": "定时任务",
  "access and stops all future charges.": "访问权限，并停止所有未来费用。",
  "active": "活跃",
  "admin": "管理员",
  "all models": "全部模型",
  "all time": "全部时间",
  "amount": "金额",
  "an email inbox": "邮箱",
  "and": "和",
  "and run": "并运行",
  "are": "是",
  "authorize monthly payments in Alipay": "在支付宝中授权按月扣款",
  "before tax": "不含税",
  "branch name": "分支名称",
  "budget": "预算",
  "by": "创建者",
  "by month end": "月底",
  "cacheWrite1hTokens": "缓存写入 token 数（1 小时）",
  "cacheWrite5mTokens": "缓存写入 token 数（5 分钟）",
  "card": "银行卡",
  "card_declined": "银行卡被拒付",
  "changed to": "改为",
  "checkout_expired": "结账会话已过期",
  "client setup requirements": "客户端配置要求",
  "connect with one command,": "，用一条命令连接，",
  "contact support": "联系支持",
  "context_over_200k": "上下文超过 20 万",
  "country": "国家/地区",
  "cover using OpenCode. To ask for a copy of your data or for it to be deleted, see": "涵盖了使用 OpenCode 的情形。如需获取你的数据副本或要求删除数据，请参阅",
  "date": "日期",
  "default": "默认",
  "disabled": "已停用",
  "domain": "域名",
  "e.g. dev-12345678": "例如 dev-12345678",
  "e.g. my-company": "例如 my-company",
  "e.g. xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx": "例如 xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
  "email": "邮箱",
  "email address": "邮箱地址",
  "endpoint": "端点",
  "environment name": "环境名称",
  "every month": "每月",
  "everyone": "所有人",
  "exceptions": "例外",
  "expired": "已过期",
  "explains how Anomaly handles personal data, and the": "说明了 Anomaly 如何处理个人数据，以及",
  "explains how Anomaly handles personal data.": "说明了 Anomaly 如何处理个人数据。",
  "for everyone": "人人都用得起",
  "for security documentation and resources.": "，查看安全文档和资源。",
  "from the address on your OpenCode account or, without one, from the address of the account your request is about, such as your Slack or Zoom account, so we can confirm it's you. The": "请使用你 OpenCode 账号的邮箱；若没有该账号，则使用你请求所涉账号（例如 Slack 或 Zoom 账号）的邮箱，以便我们确认是你本人。以下",
  "header name": "请求头名称",
  "inference_failed": "推理失败",
  "insufficient_credits": "额度不足",
  "is": "是",
  "is reserved for": "预留给",
  "its provider key": "它的提供商密钥",
  "just now": "刚刚",
  "key": "密钥",
  "last 24 hours": "最近 24 小时",
  "last 30 days": "最近 30 天",
  "last 7 days": "最近 7 天",
  "last 90 days": "最近 90 天",
  "left": "剩余",
  "limit": "限额",
  "line1": "地址行 1",
  "line2": "地址行 2",
  "longer context prices": "更长上下文的价格",
  "member": "成员",
  "members": "成员",
  "method": "方法",
  "model": "模型",
  "my team": "我的工作区",
  "name": "名称",
  "number": "号码",
  "of": "/",
  "on GitHub.": "在 GitHub 上。",
  "on the planet": "遍布全球",
  "or drag & drop a metadata XML file, or paste XML content above": "或拖放元数据 XML 文件，或在上方粘贴 XML 内容",
  "owner": "所有者",
  "owners and admins": "所有者和管理员",
  "password": "密码",
  "path": "路径",
  "payment_failed": "付款失败",
  "peak hour prices": "高峰时段价格",
  "per month": "每月",
  "per-member": "每位成员",
  "per-seat": "每个席位",
  "per-service-account": "每个服务账号",
  "per-user": "每位用户",
  "phone": "电话",
  "prepaid": "预付款",
  "price": "价格",
  "prices per million tokens": "每百万 Token 价格",
  "privacy details for each model": "各模型的隐私详情",
  "product": "产品",
  "protocol": "协议",
  "provider": "提供商",
  "pull request merges": "拉取请求合并",
  "region": "区域",
  "release on GitHub": "在 GitHub 发布",
  "resets at midnight UTC": "UTC 午夜重置",
  "revoked": "已撤销",
  "service tier prices": "服务等级价格",
  "session": "会话",
  "some models": "部分模型",
  "status": "状态",
  "subscribe to Go Teams": "订阅 Go Teams",
  "supported apps": "支持的应用",
  "tag": "标签",
  "tag name": "标签名称",
  "tax id": "税号",
  "team key": "工作区密钥",
  "team keys": "工作区密钥",
  "the new provider": "新提供商",
  "the team": "工作区",
  "the team's providers": "工作区的提供商",
  "them": "对方",
  "this key": "此密钥",
  "this month": "本月",
  "this month · No limit": "本月 · 不限",
  "this top-up": "这笔充值",
  "this week": "本周",
  "to": "至",
  "to keep those sign-ins and still apply your Tools rules.": "，以保留这些登录方式，同时仍然应用你的工具规则。",
  "to request a refund.": "，即可申请退款。",
  "to see the models this workspace can use.": "以查看此工作区可用的模型。",
  "to undo": "以撤销",
  "today": "今天",
  "tokens": "Token",
  "totalCacheWrite1hTokens": "缓存写入 token 总数（1 小时）",
  "totalCacheWrite5mTokens": "缓存写入 token 总数（5 分钟）",
  "two business days": "两个工作日内",
  "url": "URL",
  "user": "用户",
  "user to spend": "用户可支出",
  "using balance": "正在使用余额",
  "v* or v1.0.0": "v* 或 v1.0.0",
  "v2 only": "仅 v2",
  "vendor": "提供商",
  "vs. last period": "与上期相比",
  "vs. period before": "较上一时段",
  "wechat_pay": "微信支付",
  "with what you found and how to reproduce it. For the open source OpenCode client, use": "，说明你发现了什么以及如何复现。开源 OpenCode 客户端请使用",
  "works in OpenCode, Claude Code, Codex, Hermes, Pi and other": "可在 OpenCode、Claude Code、Codex、Hermes、Pi 及其他",
  "workspace": "工作区",
  "workspace spend to reach": "工作区支出达到",
  "your account": "你的账号",
  "your team": "你的工作区",
  "Åland Islands": "奥兰群岛"
};

var OPENCODE_ZH_RULES = [
  [/^((?=[A-Za-z .\-]*[A-Z])[\w.\- ]*\d[\w.\- ]*) enabled$/i, "$1 已启用", 0, 1],
  [/^((?=[A-Za-z .\-]*[A-Z])[\w.\- ]*\d[\w.\- ]*) disabled$/i, "$1 已禁用", 0, 1],
  [/^Other models: (\$[\d,.]+) \(([\d.]+)%\)\.$/i, "其他模型：$1（$2%）。"],
  [/^(.+): (\$[\d,.]+) \(([\d.]+)%\)\.$/i, "$1：$2（$3%）。"],
  [/^Example usage totals (\$[\d,.]+) for January ([12][0-9]{3})\.$/i, "示例用量合计 $1（$2 年 1 月）。"],
  [/^Example usage totals (\$[\d,.]+) for February ([12][0-9]{3})\.$/i, "示例用量合计 $1（$2 年 2 月）。"],
  [/^Example usage totals (\$[\d,.]+) for March ([12][0-9]{3})\.$/i, "示例用量合计 $1（$2 年 3 月）。"],
  [/^Example usage totals (\$[\d,.]+) for April ([12][0-9]{3})\.$/i, "示例用量合计 $1（$2 年 4 月）。"],
  [/^Example usage totals (\$[\d,.]+) for May ([12][0-9]{3})\.$/i, "示例用量合计 $1（$2 年 5 月）。"],
  [/^Example usage totals (\$[\d,.]+) for June ([12][0-9]{3})\.$/i, "示例用量合计 $1（$2 年 6 月）。"],
  [/^Example usage totals (\$[\d,.]+) for July ([12][0-9]{3})\.$/i, "示例用量合计 $1（$2 年 7 月）。"],
  [/^Example usage totals (\$[\d,.]+) for August ([12][0-9]{3})\.$/i, "示例用量合计 $1（$2 年 8 月）。"],
  [/^Example usage totals (\$[\d,.]+) for September ([12][0-9]{3})\.$/i, "示例用量合计 $1（$2 年 9 月）。"],
  [/^Example usage totals (\$[\d,.]+) for October ([12][0-9]{3})\.$/i, "示例用量合计 $1（$2 年 10 月）。"],
  [/^Example usage totals (\$[\d,.]+) for November ([12][0-9]{3})\.$/i, "示例用量合计 $1（$2 年 11 月）。"],
  [/^Example usage totals (\$[\d,.]+) for December ([12][0-9]{3})\.$/i, "示例用量合计 $1（$2 年 12 月）。"],
  [/^Showing ([\d,.]+)\s*\/\s*([\d,.]+) models$/i, "显示 $1 / $2 个模型"],
  [/^Showing ([\d,.]+) of ([\d,.]+) models$/i, "显示 $1 / $2 个模型"],
  [/^View more$/i, "查看更多"],
  [/^(?<p0>[\d,]+) more$/i, "还有 $<p0> 个"],
  [/^Showing ([\d,]+)$/i, "显示 $1 条"],
  [/^Other models$/i, "其他模型"],
  [/^Looking for a monthly subscription\?$/i, "想找按月订阅？"],
  [/^The models above are priced per token\. For a low-cost fixed monthly subscription, try OpenCode Go\.$/i, "上表模型按 token 计价。想要低价的固定月费订阅，可试试 OpenCode Go。"],
  [/^(?<p0>Updated|Created) (?<p1>Provider|Member|Workspace) (?<p2>[^:]+): (?<p3>.+?) and (?<p4>\d+) more, by (?<p5>[^,]+), (?<p6>[A-Z][a-z]{2} \d{1,2}), (?<p7>\d{1,2}:\d{2})$/i, "$<p0>$<p1> $<p2>：$<p3> 等 $<p4> 项，由 $<p5>，$<p6> $<p7>"],
  [/^(?<p0>Updated|Created) (?<p1>Provider|Member|Workspace) (?<p2>[^:]+): (?<p3>.+), by (?<p5>[^,]+), (?<p6>[A-Z][a-z]{2} \d{1,2}), (?<p7>\d{1,2}:\d{2})$/i, "$<p0>$<p1> $<p2>：$<p3>，由 $<p5>，$<p6> $<p7>"],
  [/^Updated ((?:Today|Yesterday|\d{4}-\d{2}-\d{2}|(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{1,2}(?:, \d{4})?))$/i, "更新于 $1"],
  [/^Updated (.+)$/i, "更新了 $1"],
  [/^Created ((?:Today|Yesterday|\d{4}-\d{2}-\d{2}|(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{1,2}(?:, \d{4})?))$/i, "创建于 $1"],
  [/^Created (.+)$/i, "创建了 $1"],
  [/^Search console \((.+)\)$/i, "搜索控制台（$1）"],
  [/^Switch team: (.+)$/i, "切换团队：$1", 0, 1],
  [/^Switch workspace: (.+)$/i, "切换工作区：$1", 0, 1],
  [/^Expires (.+)$/i, "有效期至 $1"],
  [/^Signed in as (.+)$/i, "已登录为 $1"],
  [/^Recorded since (.+)\.$/i, "自 $1 起记录。"],
  [/^This is your only workspace, and your account needs one\.$/i, "这是你唯一的工作区，而你的账户需要至少一个工作区。"],
  [/^Create another workspace, then come back to delete this one\.$/i, "请先创建另一个工作区，再回来删除此工作区。"],
  [/^Subscribe to Go with WeChat Pay and it renews automatically each month\.$/i, "使用微信支付订阅 Go，每月自动续订。"],
  [/^Pay for Go with WeChat Pay$/i, "使用微信支付开通 Go"],
  [/^Live web search for agents\. \$0\.01 per successful search, paid from your balance and counted toward spend limits\.$/i, "为智能体提供实时网页搜索。每次成功搜索 $0.01，从余额中扣除，并计入消费上限。"],
  [/^Manage the Console from OpenCode\. Members see their own usage and spend limits; owners and admins also manage providers and models and review members’ usage\.$/i, "在 OpenCode 中管理控制台。成员可查看自己的用量和消费上限；所有者和管理员还可以管理提供商和模型，并查看成员用量。"],
  [/^([\d,.]+) users?$/i, "$1 位用户"],
  [/^([\d,.]+) members?$/i, "$1 位成员"],
  [/^([\d,.]+) requests?$/i, "$1 次请求"],
  [/^([\d,.]+) tokens?$/i, "$1 个 Token"],
  [/^([\d,.]+) models?$/i, "$1 个模型"],
  [/^([\d,.]+) providers?$/i, "$1 个提供商"],
  [/^([\d,.]+) workspaces?$/i, "$1 个工作区"],
  [/^([\d,.]+) days? ago$/i, "$1 天前"],
  [/^([\d,.]+) hours? ago$/i, "$1 小时前"],
  [/^([\d,.]+) minutes? ago$/i, "$1 分钟前"],
  [/^([\d,.]+) seconds? ago$/i, "$1 秒前"],
  [/^in ([\d,.]+) days?$/i, "$1 天后"],
  [/^in ([\d,.]+) hours?$/i, "$1 小时后"],
  [/^in ([\d,.]+) minutes?$/i, "$1 分钟后"],
  [/^([\d,.]+) left$/i, "剩余 $1"],
  [/^([\d,.]+) remaining$/i, "剩余 $1"],
  [/^([\d,.]+) available$/i, "可用 $1"],
  [/^([\d,.]+) used$/i, "已用 $1"],
  [/^Spent (.+?)\. Forecast (.+?) by month end\.$/i, "已花费 $1。预计月底达到 $2。"],
  [/^Spent (.+?) so far\. Forecast (.+?) by month end\.$/i, "目前已花费 $1。预计月底达到 $2。"],
  [/^Spent (.+?) today\.$/i, "今日已花费 $1。"],
  [/^Spent (.+?) this week\.$/i, "本周已花费 $1。"],
  [/^Spent (.+?) this month\.$/i, "本月已花费 $1。"],
  [/^Spent (.+?)\.$/i, "已花费 $1。"],
  [/^Forecast (.+?) by month end\.$/i, "预计月底达到 $1。"],
  [/^Every ([\d,.]+) hours?$/i, "每 $1 小时"],
  [/^per 1M tokens?$/i, "每 100 万 Token"],
  [/^per 1K tokens?$/i, "每 1000 Token"],
  [/^per ([\d,.]+) tokens?$/i, "每 $1 个 Token"],
  [/^([\d,.]+) \/ ([\d,.]+) tokens?$/i, "$1 / $2 个 Token"],
  [/^([\d,.]+) of ([\d,.]+) members?$/i, "$1 / $2 位成员"],
  [/^([\d,.]+) of ([\d,.]+) users?$/i, "$1 / $2 位用户"],
  [/^([\d,.]+) of ([\d,.]+) models?$/i, "$1 / $2 个模型"],
  [/^([\d,.]+) of ([\d,.]+) providers?$/i, "$1 / $2 个提供商"],
  [/^([\d,.]+) of ([\d,.]+)$/i, "$1 / $2"],
  [/^([\d,.]+)%$/i, "$1%"],
  [/^([\d,.]+) credits?$/i, "$1 点额度"],
  [/^([\d,.]+) API keys?$/i, "$1 个 API 密钥"],
  [/^([\d,.]+) service accounts?$/i, "$1 个服务账号"],
  [/^(.+?) enabled$/i, "$1 已启用", 1],
  [/^(.+?) disabled$/i, "$1 已禁用", 1],
  [/^enabled$/i, "已启用"],
  [/^disabled$/i, "已禁用"],
  [/^Enabled$/i, "已启用"],
  [/^Disabled$/i, "已禁用"],
  [/^Period: ([^,→]+)$/i, "周期：$1"],
  [/^Period (.+)$/i, "周期：$1"],
  [/^Created via (.+)$/i, "创建方式：$1"],
  [/^Created by (.+)$/i, "创建者：$1"],
  [/^Changed by (.+)$/i, "更改人：$1"],
  [/^Source: (.+)$/i, "来源：$1"],
  [/^Resource ID: (.+)$/i, "资源 ID：$1"],
  [/^Request ID: (.+)$/i, "请求 ID：$1"],
  [/^(.+?) \| OpenCode Console$/i, "$1 | OpenCode 控制台"],
  [/^(January|February|March|April|May|June|July|August|September|October|November|December) (\d{4})$/i, "$2 年 $1"],
  [/^JANUARY (\d{1,2}), (\d{4})$/i, "$2 年 1 月 $1 日"],
  [/^FEBRUARY (\d{1,2}), (\d{4})$/i, "$2 年 2 月 $1 日"],
  [/^MARCH (\d{1,2}), (\d{4})$/i, "$2 年 3 月 $1 日"],
  [/^APRIL (\d{1,2}), (\d{4})$/i, "$2 年 4 月 $1 日"],
  [/^MAY (\d{1,2}), (\d{4})$/i, "$2 年 5 月 $1 日"],
  [/^JUNE (\d{1,2}), (\d{4})$/i, "$2 年 6 月 $1 日"],
  [/^JULY (\d{1,2}), (\d{4})$/i, "$2 年 7 月 $1 日"],
  [/^AUGUST (\d{1,2}), (\d{4})$/i, "$2 年 8 月 $1 日"],
  [/^SEPTEMBER (\d{1,2}), (\d{4})$/i, "$2 年 9 月 $1 日"],
  [/^OCTOBER (\d{1,2}), (\d{4})$/i, "$2 年 10 月 $1 日"],
  [/^NOVEMBER (\d{1,2}), (\d{4})$/i, "$2 年 11 月 $1 日"],
  [/^DECEMBER (\d{1,2}), (\d{4})$/i, "$2 年 12 月 $1 日"],
  [/^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{1,2}), (\d{4}), (\d+) days? selected\.$/i, "$3 年 $1 $2 日，已选择 $4 天。"],
  [/^(\d+) days? selected\.$/i, "已选择 $1 天。"],
  [/^(.+?) \| Activity$/i, "$1 | 动态"],
  [/^(.+?) \| Controls$/i, "$1 | 控制"],
  [/^(.+?) \| Settings$/i, "$1 | 设置"],
  [/^(.+?) \| Models$/i, "$1 | 模型"],
  [/^(.+?) \| Providers$/i, "$1 | 提供商"],
  [/^(.+?) \| Go$/i, "$1 | Go"],
  [/^(?<p0>Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?<p1>\d{1,2})$/i, "$<p0> $<p1> 日"],
  [/^Applies to all (?<p0>\d+) members? and service accounts$/i, "适用于全部 $<p0> 名成员和服务账号"],
  [/^(?<p0>.+?) can spend up to (?<p1>\$[\d,.]+) a month combined across all spend$/i, "$<p0>每月合计最多可花费 $<p1>"],
  [/^Period: (?<p0>.+?), (?<p1>.+)$/i, "周期：$<p0>，$<p1>"],
  [/^In the app, choose (?<p0>.+?)\. Your browser opens; approve the sign-in and pick (?<p1>.+?)\.$/i, "在应用中，选择$<p0>。浏览器会打开；批准登录并选择$<p1>。"],
  [/^(?<p0>\d+) models? can't be matched$/i, "$<p0> 个模型无法匹配"],
  [/^No policies or reservations apply to (?<p0>.+?)\.$/i, "没有适用于 $<p0> 的策略或预留。"],
  [/^(\d+)s ago$/i, "$1 秒前"],
  [/^(\d+)m ago$/i, "$1 分钟前"],
  [/^(\d+)h ago$/i, "$1 小时前"],
  [/^(\d+)d ago$/i, "$1 天前"],
  [/^(\d+)w ago$/i, "$1 周前"],
  [/^(\d+)mo ago$/i, "$1 个月前"],
  [/^(\d+)y ago$/i, "$1 年前"],
  [/^(?<p0>.+?) → (?<p1>.+)$/i, "$<p0> → $<p1>"],
  [/^Spending grows to (\$[\d,.]+), then a month-end forecast crosses the (\$[\d,.]+) workspace budget on (.+)\.$/i, "支出增长至 $1，随后月底预测将在 $3 越过 $2 的工作区预算。"],
  [/^([A-Z][A-Za-z0-9 .\-]{1,40}): limited regions$/i, "$1：仅限部分地区", 0, 1],
  [/^JAN (\d{1,2}), (\d{4})$/i, "$2 年 1 月 $1 日"],
  [/^FEB (\d{1,2}), (\d{4})$/i, "$2 年 2 月 $1 日"],
  [/^MAR (\d{1,2}), (\d{4})$/i, "$2 年 3 月 $1 日"],
  [/^APR (\d{1,2}), (\d{4})$/i, "$2 年 4 月 $1 日"],
  [/^JUN (\d{1,2}), (\d{4})$/i, "$2 年 6 月 $1 日"],
  [/^JUL (\d{1,2}), (\d{4})$/i, "$2 年 7 月 $1 日"],
  [/^AUG (\d{1,2}), (\d{4})$/i, "$2 年 8 月 $1 日"],
  [/^SEP (\d{1,2}), (\d{4})$/i, "$2 年 9 月 $1 日"],
  [/^OCT (\d{1,2}), (\d{4})$/i, "$2 年 10 月 $1 日"],
  [/^NOV (\d{1,2}), (\d{4})$/i, "$2 年 11 月 $1 日"],
  [/^DEC (\d{1,2}), (\d{4})$/i, "$2 年 12 月 $1 日"],
  [/^(v[\d.]+) · Older$/i, "$1 · 较早", 0, 1],
  [/^(v[\d.]+) · Newer$/i, "$1 · 较新", 0, 1],
  [/^Language: (?<p0>.+)$/i, "语言：$<p0>"],
  [/^System theme\. Switch to Light( theme)?$/i, "跟随系统主题。切换到浅色主题"],
  [/^Light theme\. Switch to Dark( theme)?$/i, "浅色主题。切换到深色主题"],
  [/^Dark theme\. Switch to System( theme)?$/i, "深色主题。切换到跟随系统"],
  [/^([a-z]), position (\d+) of (\d+)$/i, "字母 $1，第 $2 个（共 $3 个）"],
  [/^Page (\d+) of (\d+)$/i, "第 $1 页，共 $2 页", 0, 1],
  [/^(.+), status over the last 7 days$/i, "$1，最近 7 天的状态"],
  [/^(Go|Pay-as-you-go|Free inference) models$/i, "$1 模型"],
  [/^Approves agents' held calls: (?<p0>.+?)$/i, "可审批智能体挂起的调用：$<p0>", 1],
  [/^Can't use (?<p0>.+?)$/i, "不能使用 $<p0>", 1],
  [/^Can't use the tools (?<p0>.+?)$/i, "不能使用工具 $<p0>", 1],
  [/^everyone except (?<p0>.+?)$/i, "除 $<p0> 外的所有人", 1],
  [/^team keys except (?<p0>.+?)$/i, "除 $<p0> 外的团队密钥", 1],
  [/^(?<p0>.+?) all limit (?<p1>.+?), so \k<p1> can use only what all of them allow\.$/i, "$<p0> 都限制了 $<p1>，因此 $<p1> 只能使用它们都允许的内容。", 1],
  [/^(?<p0>.+?) both limit (?<p1>.+?), so \k<p1> can use only what both allow\.$/i, "$<p0> 都限制了 $<p1>，因此 $<p1> 只能使用两者都允许的内容。", 1],
  [/^models at (?<p0>.+?)\+ per 1M input$/i, "输入每 1M tokens $<p0> 起的模型", 1],
  [/^(?<p0>.+?) models$/i, "$<p0> 模型", 1],
  [/^(?<p0>.+?) models at (?<p1>.+?)\+ per 1M input$/i, "输入每 1M tokens $<p1> 起的 $<p0> 模型", 1],
  [/^Turned off for (?<p0>.+?)$/i, "已为 $<p0> 关闭", 1],
  [/^Only (?<p0>.+?)$/i, "仅 $<p0>", 1],
  [/^Only (?<p0>.+?), read-only$/i, "仅 $<p0>，只读", 1],
  [/^Only the tools (?<p0>.+?)$/i, "仅工具 $<p0>", 1],
  [/^(?<p0>.+?): read-only$/i, "$<p0>：只读", 1],
  [/^Read-only for (?<p0>.+?)$/i, "对 $<p0> 只读", 1],
  [/^(?<p0>.+?) can't use it$/i, "$<p0> 不能使用", 1],
  [/^(?<p0>.+?) can't use its tools$/i, "$<p0> 不能使用其工具", 1],
  [/^(?<p0>.+?) can't use (?<p1>.+?)$/i, "$<p0> 不能使用 $<p1>", 1],
  [/^(?<p0>.+?): Only (?<p1>.+?)$/i, "$<p0>：仅 $<p1>", 1],
  [/^Not allowed for (?<p0>.+?)$/i, "$<p0> 不能使用", 1],
  [/^(?<p0>.+?): only (?<p1>.+?)$/i, "$<p0>：仅 $<p1>", 1],
  [/^Only (?<p0>.+?) can use this$/i, "仅 $<p0> 可以使用", 1],
  [/^(?<p0>.+?): only the tools (?<p1>.+?)$/i, "$<p0>：仅工具 $<p1>", 1],
  [/^Only (?<p0>.+?) and some others can use this$/i, "仅 $<p0> 和其他部分人员可以使用", 1],
  [/^Served by (?<p0>.+?)$/i, "由 $<p0> 提供", 1],
  [/^Served by (?<p0>.+?) first, then (?<p1>.+?)$/i, "优先由 $<p0> 提供，其次是 $<p1>", 1],
  [/^(?<p0>.+?), then (?<p1>.+?)$/i, "$<p0>，然后是 $<p1>", 1],
  [/^On for (?<p0>.+?)$/i, "对 $<p0> 开启", 1],
  [/^On for (?<p0>.+?), can't turn off$/i, "对 $<p0> 开启，不能关闭", 1],
  [/^Spend limit (?<p0>.+?) a day$/i, "消费上限每天 $<p0>", 1],
  [/^Spend limit (?<p0>.+?) each a day$/i, "消费上限每人每天 $<p0>", 1],
  [/^Spend limit (?<p0>.+?) each a month$/i, "消费上限每人每月 $<p0>", 1],
  [/^Spend limit (?<p0>.+?) a month$/i, "消费上限每月 $<p0>", 1],
  [/^(?<p0>.+?) on each of (?<p1>.+?)$/i, "$<p1>（按模型分别计）：$<p0>", 1],
  [/^Spend limit (?<p0>.+?) together a day$/i, "消费上限合计每天 $<p0>", 1],
  [/^Spend limit (?<p0>.+?) together a month$/i, "消费上限合计每月 $<p0>", 1],
  [/^(?<p0>.+?) except (?<p1>.+?)$/i, "$<p0>，$<p1> 除外", 1],
  [/^Only those in (?<p0>.+?)$/i, "仅同时属于 $<p0> 的人", 1],
  [/^(?<p0>.+?), read-only for (?<p1>.+?)$/i, "$<p0>，对 $<p1> 只读", 1],
  [/^No (?<p0>.+?) match your search\.$/i, "没有匹配的$<p0>。", 1],
  [/^Other (?<p0>.+?)$/i, "其他$<p0>", 1],
  [/^Search (?<p0>.+?)$/i, "搜索$<p0>", 1],
  [/^Who can use this\? (?<p0>.+?)$/i, "谁可以使用？$<p0>", 1],
  [/^Included via (?<p0>.+?)$/i, "通过 $<p0> 包含", 1],
  [/^(?<p0>.+?) actions$/i, "$<p0> 的操作", 1],
  [/^(?<p0>.+?) can't use any of these\.$/i, "$<p0> 无法使用其中任何一项。", 1],
  [/^Show all (?<p0>.+?)$/i, "显示全部 $<p0> 个", 1],
  [/^From (?<p0>.+?)$/i, "继承自 $<p0>", 1],
  [/^(?<p0>.+?) from Everyone$/i, "继承自所有人：$<p0>", 1],
  [/^Your changes to (?<p0>.+?) haven't been saved\.$/i, "你对 $<p0> 的更改尚未保存。", 1],
  [/^All but (?<p0>.+?)$/i, "除 $<p0> 外全部", 1],
  [/^(?<p0>.+?), (?<p1>.+?) and (?<p2>.+?) more$/i, "$<p0>、$<p1> 及另外 $<p2> 个", 1],
  [/^of (?<p0>.+?) this month$/i, "/ 本月上限 $<p0>", 1],
  [/^of (?<p0>.+?) today$/i, "/ 今日上限 $<p0>", 1],
  [/^resets (?<p0>.+?)$/i, "$<p0>重置", 1],
  [/^Models (?<p0>.+?) can use$/i, "$<p0> 可使用的模型", 1],
  [/^Tools and skills (?<p0>.+?) can use$/i, "$<p0> 可使用的工具与技能", 1],
  [/^Resets (?<p0>.+?)$/i, "$<p0>重置", 1],
  [/^(?<p0>.+?) lose (?<p1>.+?)\.$/i, "$<p0> 将失去 $<p1>。", 1],
  [/^(?<p0>.+?) loses (?<p1>.+?)\.$/i, "$<p0> 将失去 $<p1>。", 1],
  [/^New models won't reach (?<p0>.+?)\.$/i, "新模型不会自动开放给 $<p0>。", 1],
  [/^New tools and skills won't reach (?<p0>.+?)\.$/i, "新工具和技能不会自动开放给 $<p0>。", 1],
  [/^After their (?<p0>.+?) allowance$/i, "$<p0> 额度用完后", 1],
  [/^Daily spend limit for (?<p0>.+?)$/i, "$<p0> 的每日消费上限", 1],
  [/^(?<p0>.+?) a month each$/i, "每人每月 $<p0>", 1],
  [/^Spend limit for (?<p0>.+?)$/i, "$<p0> 的消费上限", 1],
  [/^Monthly spend limit for (?<p0>.+?)$/i, "$<p0> 的每月消费上限", 1],
  [/^Set for (?<p0>.+?)$/i, "为 $<p0> 设置", 1],
  [/^(?<p0>.+?) a month together$/i, "合计每月 $<p0>", 1],
  [/^I'll lose my remaining (?<p0>.+?) balance\.$/i, "我将失去剩余的 $<p0> 余额。", 1],
  [/^I'll lose access to (?<p0>.+?)\.$/i, "我将无法再访问 $<p0>。", 1],
  [/^I'll lose access to all (?<p0>.+?) teams\.$/i, "我将无法再访问全部 $<p0> 个团队。", 1],
  [/^Your account is managed by (?<p0>.+?)\.$/i, "你的账号由 $<p0> 管理。", 1],
  [/^Ask your admin to remove you, or (?<p0>.+?)\.$/i, "请让管理员移除你，或$<p0>。", 1],
  [/^Start with (?<p0>.+?) members$/i, "先从 $<p0> 的成员开始", 1],
  [/^Refunding ends Go in (?<p0>.+?) now and keeps your account\.$/i, "退款后 $<p0> 的 Go 立即结束，你的账户会保留。", 1],
  [/^You're the sole owner of (?<p0>.+?)\.$/i, "你是 $<p0> 唯一的所有者。", 1],
  [/^Expires (?<p0>.+?)$/i, "$<p0>过期", 1],
  [/^(?<p0>.+?)\. Check before trying again\.$/i, "$<p0>。重试前请先确认。", 1],
  [/^From (?<p0>.+?) to (?<p1>.+?)$/i, "从 $<p0> 发给 $<p1>", 1],
  [/^From (?<p0>.+?) to the sender$/i, "从 $<p0> 发给发件人", 1],
  [/^Reply sent to (?<p0>.+?)$/i, "回复已发送给 $<p0>", 1],
  [/^to (?<p0>.+?)$/i, "发给 $<p0>", 1],
  [/^Verify (?<p0>.+?) to send from here\. Copy the reply to send it yourself\.$/i, "验证 $<p0> 后才能从这里发送。也可以复制回复，自己发送。", 1],
  [/^Workspace (?<p0>.+?)$/i, "团队 $<p0>", 1],
  [/^Extra instructions for (?<p0>.+?), added to the ones used everywhere\.$/i, "$<p0> 的额外指令，会附加在全局指令之后。", 1],
  [/^Couldn't save (?<p0>.+?)'s settings\. Try again\.$/i, "无法保存 $<p0> 的设置。请重试。", 1],
  [/^(?<p0>.+?) added$/i, "已添加 $<p0>", 1],
  [/^In (?<p0>.+?)$/i, "在 $<p0> 中", 1],
  [/^(?<p0>.+?)'s instructions$/i, "$<p0> 的指令", 1],
  [/^Include workspace instructions in (?<p0>.+?)$/i, "在 $<p0> 中包含团队指令", 1],
  [/^Couldn't delete (?<p0>.+?)\. Try again\.$/i, "无法删除 $<p0>。请重试。", 1],
  [/^(?<p0>.+?)'s commands stop getting it\.$/i, "$<p0> 的命令将不再获得它。", 1],
  [/^Commands in (?<p0>.+?) stop getting it\.$/i, "$<p0> 中的命令将不再获得它。", 1],
  [/^Delete (?<p0>.+?)\?$/i, "删除 $<p0>？", 1],
  [/^Commands in (?<p0>.+?) go back to the value used everywhere\.$/i, "$<p0> 中的命令将改用所有位置通用的值。", 1],
  [/^(?<p0>.+?) in (?<p1>.+?)$/i, "$<p1> 中的 $<p0>", 1],
  [/^(?<p0>.+?)'s secrets$/i, "$<p0> 的密钥", 1],
  [/^Couldn't add (?<p0>.+?)\.$/i, "无法添加 $<p0>。", 1],
  [/^Getting (?<p0>.+?) from (?<p1>.+?)…$/i, "正在从 $<p1> 获取 $<p0>…", 1],
  [/^(?<p0>.+?)'s skills$/i, "$<p0> 的技能", 1],
  [/^Use (?<p0>.+?) in (?<p1>.+?)$/i, "在 $<p1> 中使用 $<p0>", 1],
  [/^(?<p0>.+?) stops handing work to it\.$/i, "$<p0> 将不再把工作交给它。", 1],
  [/^Couldn't delete (?<p0>.+?)\.$/i, "无法删除 $<p0>。", 1],
  [/^(?<p0>.+?)'s subagents$/i, "$<p0> 的子代理", 1],
  [/^Couldn't add (?<p0>.+?)\. Try again\.$/i, "无法添加 $<p0>。请重试。", 1],
  [/^(?<p0>.+?)'s tools$/i, "$<p0> 的工具", 1],
  [/^Turn off (?<p0>.+?)'s sandbox\?$/i, "关闭 $<p0> 的沙箱？", 1],
  [/^Add (?<p0>.+?) to start its runs\.$/i, "添加$<p0>，让它开始运行。", 1],
  [/^Next (?<p0>.+?)$/i, "下次运行：$<p0>", 1],
  [/^Email to (?<p0>.+?) stops reaching the agent\. The inbox stays connected\.$/i, "发送到 $<p0> 的邮件将不再到达智能体。邮箱仍保持连接。", 1],
  [/^Events from (?<p0>.+?) stop reaching the agent\.$/i, "来自 $<p0> 的事件将不再到达智能体。", 1],
  [/^Messages in (?<p0>.+?) stop reaching the agent\.$/i, "$<p0> 中的消息将不再到达智能体。", 1],
  [/^(?<p0>.+?) deleted$/i, "$<p0> 已删除", 1],
  [/^Created (?<p0>.+?)$/i, "$<p0>创建", 1],
  [/^Created by (?<p0>.+?) · (?<p1>.+?)$/i, "由 $<p0> 创建 · $<p1>", 1],
  [/^About (?<p0>.+?)$/i, "关于 $<p0>", 1],
  [/^Each merge it asks for waits for approval from (?<p0>.+?)$/i, "它请求的每次合并，都要等 $<p0> 批准", 1],
  [/^Replies from (?<p0>.+?)$/i, "来自 $<p0> 的回复", 1],
  [/^Calls to (?<p0>.+?) in (?<p1>.+?) wait for approval from (?<p2>.+?)$/i, "调用 $<p1> 的 $<p0> 时，都要等 $<p2> 批准", 1],
  [/^Billed on (?<p0>.+?)'s invoice$/i, "计入 $<p0> 的发票", 1],
  [/^Done editing (?<p0>.+?)$/i, "完成编辑$<p0>", 1],
  [/^Edit (?<p0>.+?)$/i, "编辑$<p0>", 1],
  [/^Email to (?<p0>.+?)$/i, "发送到 $<p0> 的邮件", 1],
  [/^Tells (?<p0>.+?) in Slack$/i, "在 Slack 中通知 $<p0>", 1],
  [/^Pays from (?<p0>.+?)'s balance$/i, "从 $<p0> 的余额付费", 1],
  [/^Pays through (?<p0>.+?)$/i, "付费方式：$<p0>", 1],
  [/^(?<p0>.+?) this month$/i, "本月已花费 $<p0>", 1],
  [/^(?<p0>.+?) of (?<p1>.+?) this month$/i, "本月 $<p0> / $<p1>", 1],
  [/^(?<p0>.+?) has reached its agreement limit, so agents can't run\.$/i, "$<p0> 的协议额度已用完，智能体无法运行。", 1],
  [/^(?<p0>.+?) doesn't cover them\.$/i, "$<p0> 不适用于智能体。", 1],
  [/^(?<p0>.+?)'s balance is empty, so agents can't run\.$/i, "$<p0> 的余额已用完，智能体无法运行。", 1],
  [/^last run (?<p0>.+?)$/i, "上次运行 $<p0>", 1],
  [/^Couldn't pause (?<p0>.+?)\. Try again\.$/i, "无法暂停 $<p0>，请重试。", 1],
  [/^(?<p0>.+?) paused$/i, "$<p0> 已暂停", 1],
  [/^Rename (?<p0>.+?)$/i, "重命名 $<p0>", 1],
  [/^Couldn't resume (?<p0>.+?)\. Try again\.$/i, "无法恢复 $<p0>，请重试。", 1],
  [/^(?<p0>.+?) resumed$/i, "$<p0> 已恢复", 1],
  [/^The run failed: (?<p0>.+?)$/i, "运行失败：$<p0>", 1],
  [/^Message (?<p0>.+?)$/i, "给 $<p0> 发消息", 1],
  [/^Resume (?<p0>.+?) to see this session\.$/i, "恢复 $<p0> 后才能查看此会话。", 1],
  [/^Couldn't send the message to (?<p0>.+?)\. Try again\.$/i, "无法向 $<p0> 发送消息。请重试。", 1],
  [/^Test (?<p0>.+?)$/i, "测试 $<p0>", 1],
  [/^(?<p0>.+?) waiting(?<p1>.+?)$/i, "$<p0> 项待$<p1>处理", 1],
  [/^Daily at (?<p0>.+?)$/i, "每天$<p0>", 1],
  [/^(?<p0>.+?) at (?<p1>.+?)$/i, "每周$<p0>$<p1>", 1],
  [/^Hourly at :(?<p0>.+?)$/i, "每小时的第 $<p0> 分钟", 1],
  [/^Monthly on day (?<p0>.+?) at (?<p1>.+?)$/i, "每月 $<p0> 日$<p1>", 1],
  [/^Weekdays at (?<p0>.+?)$/i, "工作日$<p0>", 1],
  [/^(?<p0>.+?) by email$/i, "$<p0>（邮件）", 1],
  [/^(?<p0>.+?) won't act on this comment$/i, "$<p0> 不会处理这条评论", 1],
  [/^Sent to (?<p0>.+?)$/i, "已发送给 $<p0>", 1],
  [/^Couldn't send to (?<p0>.+?)$/i, "无法发送给 $<p0>", 1],
  [/^May not have reached (?<p0>.+?)$/i, "$<p0> 可能没有收到", 1],
  [/^(?<p0>.+?) is on it$/i, "$<p0> 正在处理", 1],
  [/^Shared by (?<p0>.+?) · (?<p1>.+?)$/i, "由 $<p0> 分享 · $<p1>", 1],
  [/^Changes from v(?<p0>.+?)$/i, "相对 v$<p0> 的更改", 1],
  [/^Send to OpenCode and notify (?<p0>.+?)$/i, "发送给 OpenCode 并通知 $<p0>", 1],
  [/^Notify (?<p0>.+?)$/i, "通知 $<p0>", 1],
  [/^Seen by (?<p0>.+?)$/i, "$<p0> 已查看", 1],
  [/^(?<p0>.+?) viewing now$/i, "$<p0> 正在查看", 1],
  [/^Version (?<p0>.+?)$/i, "版本 $<p0>", 1],
  [/^(?<p0>.+?) asked for a review$/i, "$<p0> 请你审阅", 1],
  [/^Mentioned by (?<p0>.+?)$/i, "$<p0> 提到了你", 1],
  [/^Event (?<p0>.+?)$/i, "事件 $<p0>", 1],
  [/^Only changes by (?<p0>.+?)$/i, "仅显示 $<p0> 的变更", 1],
  [/^Nothing changed in the (?<p0>.+?)\.$/i, "“$<p0>”内没有变更。", 1],
  [/^Time range: (?<p0>.+?)$/i, "时间范围：$<p0>", 1],
  [/^(?<p0>.+?) and (?<p1>.+?) more$/i, "$<p0> 及另外 $<p1> 项", 1],
  [/^(?<p0>.+?) (?<p1>.+?) (?<p2>.+?): (?<p3>.+?), by (?<p4>.+?), (?<p5>.+?)$/i, "$<p0> $<p1> $<p2>：$<p3>，操作人 $<p4>，$<p5>", 1],
  [/^Recorded since (?<p0>.+?)\.$/i, "自$<p0>起记录。", 1],
  [/^Actions for (?<p0>.+?)$/i, "$<p0> 的操作", 1],
  [/^(?<p0>.+?) added to your balance\.$/i, "$<p0> 已充入你的余额。", 1],
  [/^(?<p0>.+?) added to your balance\. Auto-recharge is on\.$/i, "$<p0> 已充入你的余额。自动充值已开启。", 1],
  [/^(?<p0>.+?) added to your balance\. Auto top-up is on\.$/i, "$<p0> 已充入你的余额。自动充值已开启。", 1],
  [/^(?<p0>.+?) remaining · (?<p1>.+?) not yet paid$/i, "剩余 $<p0> · 未付 $<p1>", 1],
  [/^Add (?<p0>.+?) automatically when balance falls below (?<p1>.+?)$/i, "余额低于 $<p1> 时自动充值 $<p0>", 1],
  [/^Your balance is below (?<p0>.+?), so this charges (?<p1>.+?) now, before tax\.$/i, "你的余额低于 $<p0>，因此会立即扣款 $<p1>（不含税）。", 1],
  [/^(?<p0>.+?) per recharge, including a (?<p1>.+?) fee, before tax\.$/i, "每次充值 $<p0>，含 $<p1> 手续费，不含税。", 1],
  [/^(?<p0>.+?) credits \+ (?<p1>.+?) processing fee \((?<p2>.+?)\), before tax\.$/i, "充值 $<p0> + 手续费 $<p1>（$<p2>），不含税。", 1],
  [/^Payment failed\. (?<p0>.+?)$/i, "付款失败。$<p0>", 1],
  [/^Payment failed \((?<p0>.+?)\)\. Try again or use a different payment method\.$/i, "付款失败（$<p0>）。请重试或使用其他付款方式。", 1],
  [/^Each charge includes a (?<p0>.+?) processing fee\.$/i, "每笔扣款均含 $<p0> 的手续费。", 1],
  [/^After (?<p0>.+?) discount$/i, "已减免 $<p0>", 1],
  [/^Invoiced to (?<p0>.+?)$/i, "发票抬头：$<p0>", 1],
  [/^The maximum amount is (?<p0>.+?)\.$/i, "最高金额为 $<p0>。", 1],
  [/^The minimum amount is (?<p0>.+?)\.$/i, "最低金额为 $<p0>。", 1],
  [/^(?<p0>.+?) ending in (?<p1>.+?)$/i, "$<p0> 尾号 $<p1>", 1],
  [/^(?<p0>.+?) renews on this payment method\. Removing it stops renewal unless you switch \k<p0> to another payment method in Manage subscription first\.$/i, "$<p0> 通过此付款方式续费。移除后将停止续费，除非你先在“管理订阅”中把 $<p0> 切换到其他付款方式。", 1],
  [/^(?<p0>.+?) renews on this payment method, and auto top-up charges it\. If you remove it, \k<p0> stops renewing unless you first switch it to another payment method in Manage subscription\. Auto top-up moves to your next saved payment method, or turns off if none can top up\.$/i, "$<p0> 通过此付款方式续费，自动充值也从它扣款。移除后，$<p0> 将停止续费，除非你先在“管理订阅”中把 $<p0> 切换到其他付款方式。自动充值会改用你下一个已保存的付款方式，若都无法充值则会关闭。", 1],
  [/^Pix pays up to (?<p0>.+?) at a time, including the fee\. Choose a smaller amount or another payment method\.$/i, "Pix 每次最多支付 $<p0>（含手续费）。请选择更小的金额或其他付款方式。", 1],
  [/^Processing fee (?<p0>.+?)$/i, "手续费 $<p0>", 1],
  [/^Refund (?<p0>.+?)$/i, "退款 $<p0>", 1],
  [/^(?<p0>.+?) comes off your balance and goes back to your payment method\.$/i, "$<p0> 将从你的余额中扣除，并退回到你的付款方式。", 1],
  [/^(?<p0>.+?) comes off your balance and goes back to your payment method\. Auto top-up turns off\.$/i, "$<p0> 将从你的余额中扣除，并退回到你的付款方式。自动充值将关闭。", 1],
  [/^Your (?<p0>.+?) refund is processing and may take a few days to arrive\.$/i, "你的 $<p0> 退款正在处理，可能需要几天才能到账。", 1],
  [/^Refunded (?<p0>.+?) to your payment method\.$/i, "已将 $<p0> 退回到你的付款方式。", 1],
  [/^Support reviews your (?<p0>.+?) top-up and replies by email\.$/i, "支持团队会审核你 $<p0> 的充值，并通过邮件回复。", 1],
  [/^Support will reply to (?<p0>.+?)\.$/i, "支持团队会回复到 $<p0>。", 1],
  [/^Save and charge (?<p0>.+?)$/i, "保存并扣款 $<p0>", 1],
  [/^(?<p0>.+?) · (?<p1>.+?) spent this month$/i, "$<p0> · 本月已花费 $<p1>", 1],
  [/^Resets in (?<p0>.+?)$/i, "$<p0>后重置", 1],
  [/^Tops up (?<p0>.+?) at (?<p1>.+?)$/i, "低于 $<p1> 时充值 $<p0>", 1],
  [/^(?<p0>.+?)% used$/i, "已用 $<p0>%", 1],
  [/^Balance top-up (?<p0>.+?)$/i, "余额充值 $<p0>", 1],
  [/^Monthly Usage (?<p0>.+?)$/i, "月度用量 $<p0>", 1],
  [/^Preparing invoice (?<p0>.+?)$/i, "正在准备发票：$<p0>", 1],
  [/^Subscription (?<p0>.+?)$/i, "订阅 $<p0>", 1],
  [/^Create box · (?<p0>.+?)\/mo$/i, "创建 Box · $<p0>/月", 1],
  [/^Run OpenCode on a cloud machine signed in to (?<p0>.+?), and use it from your phone or browser\.$/i, "在已登录 $<p0> 的云端机器上运行 OpenCode，并通过手机或浏览器使用。", 1],
  [/^(?<p0>.+?)\/mo$/i, "$<p0>/月", 1],
  [/^From (?<p0>.+?)\/mo, billed to your workspace$/i, "$<p0>/月起，计入你的工作区账单", 1],
  [/^The box keeps running until (?<p0>.+?), then it's deleted with everything on it\.$/i, "Box 会运行到 $<p0>，之后连同其上的所有内容一起删除。", 1],
  [/^Ends (?<p0>.+?)$/i, "$<p0> 结束", 1],
  [/^The renewal payment failed\. Update billing before (?<p0>.+?) or this box is deleted\.$/i, "续订付款失败。请在 $<p0> 前更新账单信息，否则这个 Box 会被删除。", 1],
  [/^Renews (?<p0>.+?)$/i, "$<p0> 续订", 1],
  [/^(?<p0>.+?) tokens must be minted for the Console's audience\.$/i, "$<p0> 的令牌必须以控制台为受众签发。", 1],
  [/^Claim (?<p0>.+?)$/i, "声明 $<p0>", 1],
  [/^The client ID is this key's ID, (?<p0>.+?)\. The token works like an API key for an hour; exchange again for another\.$/i, "客户端 ID 即此密钥的 ID：$<p0>。令牌在一小时内可像 API 密钥一样使用，过期后再次交换即可。", 1],
  [/^Condition (?<p0>.+?)$/i, "条件 $<p0>", 1],
  [/^That key set can't be used: (?<p0>.+?)$/i, "无法使用该密钥集：$<p0>", 1],
  [/^(?<p0>.+?) access$/i, "$<p0>访问权限", 1],
  [/^Pinned to repository ID (?<p0>.+?) and owner ID (?<p1>.+?)\.$/i, "已固定到仓库 ID $<p0> 和所有者 ID $<p1>。", 1],
  [/^Private or not found; pinned to owner ID (?<p0>.+?)\.$/i, "仓库为私有或不存在，已固定到所有者 ID $<p0>。", 1],
  [/^Remove condition (?<p0>.+?)$/i, "移除条件 $<p0>", 1],
  [/^(?<p0>.+?) can sign in as (?<p1>.+?)$/i, "$<p0> 可以以 $<p1> 的身份登录", 1],
  [/^Workflows in (?<p0>.+?) on any branch or tag\.$/i, "$<p0> 中任意分支或标签上的工作流。", 1],
  [/^Workflows in (?<p0>.+?) on (?<p1>.+?)\.$/i, "$<p0> 中 $<p1> 分支上的工作流。", 1],
  [/^Tokens from (?<p0>.+?) where (?<p1>.+?)\.$/i, "来自 $<p0> 的令牌，需满足：$<p1>。", 1],
  [/^Workflows in (?<p0>.+?) in the (?<p1>.+?) environment\.$/i, "$<p0> 中 $<p1> 环境下的工作流。", 1],
  [/^(?<p0>.+?) is (?<p1>.+?)$/i, "$<p0> 为 $<p1>", 1],
  [/^(?<p0>.+?) matches (?<p1>.+?)$/i, "$<p0> 匹配 $<p1>", 1],
  [/^Workflows in (?<p0>.+?) for pull requests\.$/i, "$<p0> 中为拉取请求运行的工作流。", 1],
  [/^Workflows in (?<p0>.+?) on tag (?<p1>.+?)\.$/i, "$<p0> 中标签 $<p1> 上的工作流。", 1],
  [/^Used (?<p0>.+?)$/i, "上次使用：$<p0>", 1],
  [/^Values (?<p0>.+?)$/i, "值 $<p0>", 1],
  [/^Not a valid IP address or CIDR range: (?<p0>.+?)$/i, "不是有效的 IP 地址或 CIDR 范围：$<p0>", 1],
  [/^Only approve if you ran (?<p0>.+?) or (?<p1>.+?) yourself\.$/i, "仅当你本人运行了 $<p0> 或 $<p1> 时才批准。", 1],
  [/^You can return to (?<p0>.+?)\.$/i, "你可以返回 $<p0> 了。", 1],
  [/^(?<p0>.+?) wants to sign in to one of your teams\.$/i, "$<p0> 想要登录你的一个团队。", 1],
  [/^Active until (?<p0>.+?)\.$/i, "有效期至$<p0>。", 1],
  [/^(?<p0>.+?) stays active until (?<p1>.+?)\. Support will reply to (?<p2>.+?)\.$/i, "$<p0> 将保持有效至$<p1>。支持团队会回复到 $<p2>。", 1],
  [/^Add (?<p0>.+?)$/i, "充值 $<p0>", 1],
  [/^Alipay auto-debit is off\. Pay once to extend (?<p0>.+?) by one month\.$/i, "支付宝自动扣款已关闭。单次付款即可将 $<p0> 延长一个月。", 1],
  [/^Add a month for (?<p0>.+?)$/i, "支付 $<p0> 续订一个月", 1],
  [/^To renew Go automatically, (?<p0>.+?)\.$/i, "如需自动续订 Go，请$<p0>。", 1],
  [/^(?<p0>.+?) on (?<p1>.+?)$/i, "$<p1>支付 $<p0>", 1],
  [/^Your (?<p0>.+?) access continues\.$/i, "你可以继续使用 $<p0>。", 1],
  [/^Approve your (?<p0>.+?) renewal$/i, "批准你的 $<p0> 续费", 1],
  [/^(?<p0>.+?) stays active until (?<p1>.+?) and won't renew\. You can undo this before then\.$/i, "$<p0> 将保持有效至$<p1>，之后不再续费。在此之前你可以撤销。", 1],
  [/^The paid period has ended, so (?<p0>.+?) stops right away\. This can't be undone\.$/i, "付费周期已结束，因此 $<p0> 会立即停止。此操作无法撤销。", 1],
  [/^(?<p0>.+?) ends right away\.$/i, "$<p0> 会立即结束。", 1],
  [/^Keep (?<p0>.+?) until (?<p1>.+?)$/i, "保留 $<p0> 至$<p1>", 1],
  [/^(?<p0>.+?) won't renew\. You've sent several requests recently, so try again later\.$/i, "$<p0> 不会续费。你最近发送了多次请求，请稍后重试。", 1],
  [/^Cancel now and refund (?<p0>.+?)$/i, "立即取消并退款 $<p0>", 1],
  [/^(?<p0>.+?) won't renew\. Try sending the request again\.$/i, "$<p0> 不会续费。请重新发送请求。", 1],
  [/^Cancel (?<p0>.+?)\?$/i, "要取消 $<p0> 吗？", 1],
  [/^(?<p0>.+?) stays active while support reviews it\.$/i, "支持团队审核期间，$<p0> 保持有效。", 1],
  [/^(?<p0>.+?) cancelled$/i, "$<p0> 已取消", 1],
  [/^(?<p0>.+?)× usage$/i, "$<p0>× 用量", 1],
  [/^(?<p0>.+?): limited regions$/i, "$<p0>：部分地区可用", 1],
  [/^View all (?<p0>.+?) models$/i, "查看全部 $<p0> 个模型", 1],
  [/^You have OpenCode (?<p0>.+?) in (?<p1>.+?)\.$/i, "你在 $<p1> 中已有 OpenCode $<p0>。", 1],
  [/^Keep (?<p0>.+?)$/i, "保留 $<p0>", 1],
  [/^Your (?<p0>.+?) subscription is set to cancel on (?<p1>.+?)$/i, "你的 $<p0> 订阅将于 $<p1> 取消", 1],
  [/^Could not keep (?<p0>.+?)\. Try again\.$/i, "无法保留 $<p0>，请重试。", 1],
  [/^Could not switch to (?<p0>.+?)\. Try again\.$/i, "无法切换到 $<p0>，请重试。", 1],
  [/^Your subscription has expired because (?<p0>.+?) needs reauthorization\.$/i, "由于 $<p0> 需要重新授权，你的订阅已过期。", 1],
  [/^Failed, action needed by (?<p0>.+?)$/i, "失败，请在$<p0>前处理", 1],
  [/^Failed, retrying (?<p0>.+?)$/i, "失败，将于$<p0>重试", 1],
  [/^Choose another payment method by (?<p0>.+?)$/i, "请在$<p0>前选择其他付款方式", 1],
  [/^Your card issued in India has no e-mandate for automatic payments\. To keep your (?<p0>.+?) subscription renewing, switch to UPI, another saved payment method or workspace credit\.$/i, "你这张在印度发行的卡没有用于自动付款的银行授权。要让你的 $<p0> 订阅继续续费，请改用 UPI、其他已保存的付款方式或团队余额。", 1],
  [/^(?<p0>.+?) monthly$/i, "$<p0> 月付", 1],
  [/^(?<p0>.+?) access is paused$/i, "$<p0> 已暂停", 1],
  [/^(?<p0>.+?) payment method: (?<p1>.+?)$/i, "$<p0> 付款方式：$<p1>", 1],
  [/^Not enough credit to renew · (?<p0>.+?) short$/i, "余额不足以续费 · 还差 $<p0>", 1],
  [/^(?<p0>.+?) renews from your credit, and your balance doesn't cover it\.$/i, "$<p0> 从你的余额中续费，但余额不足。", 1],
  [/^(?<p0>.+?) starts when the payment completes\.$/i, "付款完成后，$<p0> 即开始生效。", 1],
  [/^(?<p0>.+?)\/month for each member \(2-member minimum\)$/i, "每位成员每月 $<p0>（至少 2 位成员）", 1],
  [/^(?<p0>.+?)\/member\/month$/i, "每人每月 $<p0>", 1],
  [/^(?<p0>.+?)\/month$/i, "每月 $<p0>", 1],
  [/^Reactivate (?<p0>.+?)$/i, "重新开通 $<p0>", 1],
  [/^Reauthorize (?<p0>.+?)$/i, "重新授权 $<p0>", 1],
  [/^Reauthorize (?<p0>.+?) by (?<p1>.+?)$/i, "请在$<p1>前重新授权 $<p0>", 1],
  [/^Reauthorize (?<p0>.+?) to keep your (?<p1>.+?) subscription renewing\. Your current access continues until then\.$/i, "重新授权 $<p0>，你的 $<p1> 订阅才能继续续费。在此之前，你当前的使用不受影响。", 1],
  [/^Reauthorize (?<p0>.+?) to upgrade$/i, "重新授权 $<p0> 后即可升级", 1],
  [/^If you've paid, Go will switch on shortly; (?<p0>.+?) if it doesn't\. Checking again won't charge you a second time\.$/i, "如果你已付款，Go 很快就会开启；如果没有，请$<p0>。再次检查不会重复扣款。", 1],
  [/^(?<p0>.+?) covers one member$/i, "$<p0> 仅覆盖一位成员", 1],
  [/^Renews at (?<p0>.+?) plus applicable tax on (?<p1>.+?)\. Cancel anytime\.$/i, "$<p1>按 $<p0> 续费（另加适用税费）。可随时取消。", 1],
  [/^Renews at (?<p0>.+?) from your credit on (?<p1>.+?)\. Cancel anytime\.$/i, "$<p1>从你的余额中按 $<p0> 续费。可随时取消。", 1],
  [/^(?<p0>.+?) starts today\.$/i, "$<p0> 今天开始。", 1],
  [/^Stay on (?<p0>.+?)$/i, "继续使用 $<p0>", 1],
  [/^Subscribe to (?<p0>.+?)$/i, "订阅 $<p0>", 1],
  [/^(?<p0>.+?) subscription$/i, "$<p0> 订阅", 1],
  [/^Switch to (?<p0>.+?)$/i, "切换到 $<p0>", 1],
  [/^Switches to (?<p0>.+?)$/i, "将切换到 $<p0>", 1],
  [/^You and a teammate · (?<p0>.+?)\/month today$/i, "你和一位队友 · 从今天起每月 $<p0>", 1],
  [/^Members who joined since the paid period started get their Go Teams limits once their (?<p0>.+?) charge goes through\.$/i, "付费周期开始后加入的成员，在 $<p0> 扣款成功后获得 Go Teams 额度。", 1],
  [/^Credit for unused (?<p0>.+?)$/i, "$<p0> 未使用部分抵扣", 1],
  [/^Update your payment method by (?<p0>.+?)$/i, "请在$<p0>前更新你的付款方式", 1],
  [/^Update your payment method to keep your (?<p0>.+?) subscription renewing\. Your current access continues until then\.$/i, "更新你的付款方式，你的 $<p0> 订阅才能继续续费。在此之前，你当前的使用不受影响。", 1],
  [/^Upgrade to (?<p0>.+?)$/i, "升级到 $<p0>", 1],
  [/^(?<p0>.+?) works in OpenCode, Claude Code, Codex, Hermes, Pi and other (?<p1>.+?)\. Any app can use pay-as-you-go models, paid from your balance\.$/i, "$<p0> 可在 OpenCode、Claude Code、Codex、Hermes、Pi 及其他$<p1>中使用。任何应用都能使用按量付费模型，费用从你的余额中扣除。", 1],
  [/^(?<p0>.+?) more$/i, "还有 $<p0> 个", 1],
  [/^Search console \((?<p0>.+?)\)$/i, "搜索控制台（$<p0>）", 1],
  [/^Your team doesn't have them yet\. An owner or admin can email (?<p0>.+?) to turn them on\.$/i, "你的团队还没有开通。所有者或管理员可以发邮件到 $<p0> 开通。", 1],
  [/^Decline invitation to (?<p0>.+?)$/i, "拒绝加入 $<p0> 的邀请", 1],
  [/^Join as (?<p0>.+?)$/i, "以$<p0>身份加入", 1],
  [/^Switch team: (?<p0>.+?)$/i, "切换团队：$<p0>", 1],
  [/^Or run (?<p0>.+?) in OpenCode, pick (?<p1>.+?) and paste an API key\.$/i, "也可以在 OpenCode 中运行 $<p0>，选择 $<p1>，然后粘贴 API 密钥。", 1],
  [/^Setting up for a team\? (?<p0>.+?)$/i, "要为团队设置？$<p0>", 1],
  [/^Setting up for a team\? (?<p0>.+?), or (?<p1>.+?)\.$/i, "要为团队设置？$<p0>，或$<p1>。", 1],
  [/^You’re on (?<p0>.+?)\. (?<p1>.+?)$/i, "你已开通 $<p0>。$<p1>", 1],
  [/^(?<p0>.+?) waiting on you$/i, "$<p0> 项待你处理", 1],
  [/^(?<p0>.+?) connected$/i, "$<p0> 已连接", 1],
  [/^Sign out of (?<p0>.+?)\?$/i, "要让 $<p0> 退出登录吗？", 1],
  [/^Free models work now\. The others are pay-as-you-go, or come with (?<p0>.+?)\.$/i, "免费模型现在就能用。其他模型按量付费，或随 $<p0> 提供。", 1],
  [/^(?<p0>.+?) free models$/i, "$<p0> 个免费模型", 1],
  [/^(?<p0>.+?) models in (?<p1>.+?)$/i, "$<p1> 含 $<p0> 个模型", 1],
  [/^Models in (?<p0>.+?)$/i, "$<p0> 的模型", 1],
  [/^More with (?<p0>.+?)$/i, "$<p0> 提供更多模型", 1],
  [/^Days until expiration must be a whole number from 1 to (?<p0>.+?)\.$/i, "过期天数必须是 1 到 $<p0> 之间的整数。", 1],
  [/^Keys in this workspace must expire within (?<p0>.+?) days\.$/i, "此团队的密钥必须在 $<p0> 天内过期。", 1],
  [/^Signed in (?<p0>.+?)$/i, "$<p0>登录", 1],
  [/^This cannot be undone\. Anything (?<p0>.+?) runs with this key will stop working immediately\.$/i, "撤销后无法恢复。$<p0> 用这个密钥运行的一切都会立即停止工作。", 1],
  [/^Team key · Created (?<p0>.+?)$/i, "团队密钥 · $<p0>创建", 1],
  [/^Runs (?<p0>.+?) · Created (?<p1>.+?)$/i, "运行 $<p0> · $<p1>创建", 1],
  [/^Ask (?<p0>.+?)$/i, "可向 $<p0> 申请", 1],
  [/^Served by your (?<p0>.+?) first$/i, "优先使用你的 $<p0>", 1],
  [/^(?<p0>.+?)'s (?<p1>.+?)$/i, "$<p0> 的 $<p1>", 1],
  [/^Use (?<p0>.+?) in my OpenCode$/i, "在我的 OpenCode 中使用 $<p0>", 1],
  [/^Your (?<p0>.+?)$/i, "你的 $<p0>", 1],
  [/^Connect (?<p0>.+?)$/i, "连接 $<p0>", 1],
  [/^Also applies to (?<p0>.+?) from balance\.$/i, "也适用于余额付费的 $<p0>。", 1],
  [/^Open (?<p0>.+?)$/i, "打开 $<p0>", 1],
  [/^Reconnect (?<p0>.+?)$/i, "重新连接 $<p0>", 1],
  [/^(?<p0>.+?) created$/i, "已创建 $<p0>", 1],
  [/^Shows as (?<p0>.+?)$/i, "显示为 $<p0>", 1],
  [/^Add people to (?<p0>.+?)$/i, "向 $<p0> 添加成员", 1],
  [/^No one is in (?<p0>.+?) yet$/i, "$<p0> 还没有成员", 1],
  [/^Couldn't change who's in (?<p0>.+?)\. Try again\.$/i, "无法更改 $<p0> 的成员，请重试。", 1],
  [/^Remove from (?<p0>.+?)$/i, "从 $<p0> 中移除", 1],
  [/^up to (?<p0>.+?) a month$/i, "每月最多 $<p0>", 1],
  [/^Remove (?<p0>.+?)$/i, "移除 $<p0>", 1],
  [/^Cap the whole team at (?<p0>.+?) a month$/i, "整个团队每月上限 $<p0>", 1],
  [/^Invalid email: (?<p0>.+?)$/i, "邮箱无效：$<p0>", 1],
  [/^(?<p0>.+?) invalid emails$/i, "$<p0> 个邮箱无效", 1],
  [/^(?<p0>.+?) already has an invitation$/i, "$<p0> 已收到邀请", 1],
  [/^(?<p0>.+?) is already a member$/i, "$<p0> 已是成员", 1],
  [/^(?<p0>.+?) addresses won't be invited$/i, "$<p0> 个地址不会被邀请", 1],
  [/^(?<p0>.+?) addresses are already members or invited$/i, "$<p0> 个地址已是成员或已受邀", 1],
  [/^(?<p0>.+?) per person, at least 2$/i, "每人 $<p0>，至少 2 人", 1],
  [/^Each member gets their own Go Teams allowance \((?<p0>.+?)\/month, billed when they join\)\.$/i, "每位成员都有自己的 Go Teams 额度（$<p0>/月，成员加入时扣费）。", 1],
  [/^up to (?<p0>.+?)\/month, billed as each member joins\.$/i, "最多 $<p0>/月，每位成员加入时扣费。", 1],
  [/^Could not remove (?<p0>.+?)\. Try again\.$/i, "无法移除 $<p0>，请重试。", 1],
  [/^Remove (?<p0>.+?)\?$/i, "移除 $<p0>？", 1],
  [/^(?<p0>.+?) \(current\)$/i, "$<p0>（当前）", 1],
  [/^Remove (?<p0>.+?) filter$/i, "移除$<p0>筛选", 1],
  [/^Expired (?<p0>.+?)$/i, "已于$<p0>过期", 1],
  [/^Re-invite (?<p0>.+?)$/i, "重新邀请 $<p0>", 1],
  [/^Remove invitation for (?<p0>.+?)$/i, "移除发给 $<p0> 的邀请", 1],
  [/^Resend invitation to (?<p0>.+?)$/i, "重新发送邀请给 $<p0>", 1],
  [/^Joined (?<p0>.+?)$/i, "$<p0>加入", 1],
  [/^Role for (?<p0>.+?)$/i, "$<p0> 的角色", 1],
  [/^(?<p0>.+?)'s groups$/i, "$<p0> 所在的群组", 1],
  [/^From (?<p0>.+?) in your identity provider$/i, "来自身份提供商中的 $<p0>", 1],
  [/^A member can have up to (?<p0>.+?) tags\.$/i, "每位成员最多 $<p0> 个标签。", 1],
  [/^Remove tag (?<p0>.+?)$/i, "移除标签 $<p0>", 1],
  [/^(?<p0>.+?) Ask an admin to raise it\.$/i, "$<p0>请让管理员提高上限。", 1],
  [/^Your OpenCode (?<p0>.+?) payment isn't finished\.$/i, "你的 OpenCode $<p0> 付款尚未完成。", 1],
  [/^Your OpenCode (?<p0>.+?) payment with (?<p1>.+?) isn't finished\.$/i, "你通过 $<p1> 进行的 OpenCode $<p0> 付款尚未完成。", 1],
  [/^Back (?<p0>.+?)\.$/i, "将于$<p0>恢复。", 1],
  [/^(?<p0>.+?) ends (?<p1>.+?)\. (?<p2>.+?)$/i, "$<p0> 将于$<p1>到期。$<p2>", 1],
  [/^(?<p0>.+?) Until then, use your (?<p1>.+?) balance\.$/i, "$<p0>在此之前可使用 $<p1> 余额。", 1],
  [/^(?<p0>.+?) is paused until its payment goes through\.$/i, "$<p0> 已暂停，付款成功后恢复。", 1],
  [/^(?<p0>.+?) Top up to keep going until then\.$/i, "$<p0>充值即可继续使用。", 1],
  [/^(?<p0>.+?) have used (?<p1>.+?) of (?<p2>.+?) this month\.$/i, "$<p0> 本月已用 $<p1>，上限为 $<p2>。", 1],
  [/^(?<p0>.+?) due for (?<p1>.+?)$/i, "$<p1> 待付 $<p0>", 1],
  [/^(?<p0>.+?) renewal failed$/i, "$<p0> 续订失败", 1],
  [/^(?<p0>.+?) allowance used up$/i, "$<p0> 额度已用完", 1],
  [/^(?<p0>.+?) spend limit reached$/i, "已达到 $<p0> 支出上限", 1],
  [/^The invitation to (?<p0>.+?) expired\.$/i, "发送给 $<p0> 的邀请已过期。", 1],
  [/^The invitation to (?<p0>.+?) expires (?<p1>.+?)\.$/i, "发送给 $<p0> 的邀请将于$<p1>过期。", 1],
  [/^You're invited to join (?<p0>.+?)\.$/i, "你受邀加入 $<p0>。", 1],
  [/^(?<p0>.+?) key expired (?<p1>.+?)\.$/i, "密钥“$<p0>”已于$<p1>过期。", 1],
  [/^(?<p0>.+?) key expires (?<p1>.+?)\.$/i, "密钥“$<p0>”将于$<p1>过期。", 1],
  [/^(?<p0>.+?) of (?<p1>.+?) used this month\.$/i, "本月已使用 $<p0>，上限为 $<p1>。", 1],
  [/^(?<p0>.+?) has used (?<p1>.+?) of (?<p2>.+?) this month\.$/i, "$<p0> 本月已用 $<p1>，上限为 $<p2>。", 1],
  [/^Check your payment method to keep (?<p0>.+?)\.$/i, "请检查付款方式以继续使用 $<p0>。", 1],
  [/^(?<p0>.+?) (?<p1>.+?) Teams payment needs your bank's approval\.$/i, "$<p0> 的 $<p1> Teams 付款需要银行批准。", 1],
  [/^(?<p0>.+?) (?<p1>.+?) Teams payment failed\.$/i, "$<p0> 的 $<p1> Teams 付款失败。", 1],
  [/^(?<p0>.+?) members' (?<p1>.+?) Teams payments need your bank's approval\.$/i, "$<p0> 位成员的 $<p1> Teams 付款需要银行批准。", 1],
  [/^(?<p0>.+?) members' (?<p1>.+?) Teams payments failed\.$/i, "$<p0> 位成员的 $<p1> Teams 付款失败。", 1],
  [/^Balance (?<p0>.+?)$/i, "余额 $<p0>", 1],
  [/^ends (?<p0>.+?)$/i, "$<p0>到期", 1],
  [/^of (?<p0>.+?) agreed$/i, "/ 协议额度 $<p0>", 1],
  [/^of your (?<p0>.+?)$/i, "/ 你的上限 $<p0>", 1],
  [/^(?<p0>.+?) spent$/i, "已花费 $<p0>", 1],
  [/^Change auto top-up: (?<p0>.+?) when below (?<p1>.+?)$/i, "更改自动充值：低于 $<p1> 时充值 $<p0>", 1],
  [/^(?<p0>.+?) was declined$/i, "$<p0> 被拒绝", 1],
  [/^Couldn't charge (?<p0>.+?)$/i, "无法从 $<p0> 扣款", 1],
  [/^When balance falls below (?<p0>.+?) add (?<p1>.+?) automatically$/i, "余额低于 $<p0> 时，自动充值 $<p1>", 1],
  [/^(?<p0>.+?) when below (?<p1>.+?)$/i, "低于 $<p1> 时充值 $<p0>", 1],
  [/^Get (?<p0>.+?)$/i, "开通 $<p0>", 1],
  [/^(?<p0>.+?) allowance$/i, "$<p0> 额度", 1],
  [/^(?<p0>.+?)% left$/i, "剩余 $<p0>%", 1],
  [/^Managed by (?<p0>.+?) and (?<p1>.+?) others$/i, "由 $<p0> 和另外 $<p1> 人管理", 1],
  [/^Managed by (?<p0>.+?)$/i, "由 $<p0> 管理", 1],
  [/^Managed by (?<p0>.+?) and (?<p1>.+?)$/i, "由 $<p0> 和 $<p1> 管理", 1],
  [/^Your Go allowance is back at (?<p0>.+?)\.$/i, "你的 Go 额度将于$<p0>恢复。", 1],
  [/^OpenCode Go ends (?<p0>.+?)\. (?<p1>.+?)$/i, "OpenCode Go 将于$<p0>到期。$<p1>", 1],
  [/^(?<p0>.+?) Your balance is empty, so requests stop until then\.$/i, "$<p0>你的余额已用完，在此之前请求将停止。", 1],
  [/^(?<p0>.+?) Until then, you can keep going from your (?<p1>.+?) balance\.$/i, "$<p0>在此之前，你可以使用 $<p1> 余额继续。", 1],
  [/^(?<p0>.+?) Your spend limit is reached until then\.$/i, "$<p0>由于已达到消费上限，在此之前请求将暂停。", 1],
  [/^(?<p0>.+?) Requests stop until then\.$/i, "$<p0>在此之前，请求将停止。", 1],
  [/^Pay (?<p0>.+?)$/i, "付款 $<p0>", 1],
  [/^Pay with (?<p0>.+?) to keep it\.$/i, "使用 $<p0> 付款即可继续使用。", 1],
  [/^(?<p0>.+?) a month$/i, "每月 $<p0>", 1],
  [/^(?<p0>.+?) a person a month$/i, "每人每月 $<p0>", 1],
  [/^renews (?<p0>.+?)$/i, "$<p0>续费", 1],
  [/^(?<p0>.+?) (?<p1>.+?)% left$/i, "$<p0>剩余 $<p1>%", 1],
  [/^Its OpenCode loses (?<p0>.+?)'s tools until you connect it again\.$/i, "重新连接之前，它的 OpenCode 将无法使用 $<p0> 的工具。", 1],
  [/^Disconnect (?<p0>.+?) from (?<p1>.+?)\?$/i, "断开 $<p0> 与 $<p1> 的连接？", 1],
  [/^In (?<p0>.+?)'s OpenCode$/i, "在 $<p0> 的 OpenCode 中", 1],
  [/^Include workspace instructions in (?<p0>.+?)'s OpenCode$/i, "在 $<p0> 的 OpenCode 中包含团队指令", 1],
  [/^Use (?<p0>.+?)'s own account…$/i, "使用 $<p0> 自己的账号…", 1],
  [/^Use (?<p0>.+?)'s own key…$/i, "使用 $<p0> 自己的密钥…", 1],
  [/^Servers added in Add-ons show here for (?<p0>.+?)\.$/i, "在附加组件中添加的服务器会显示在这里，供 $<p0> 使用。", 1],
  [/^It leaves (?<p0>.+?)'s OpenCode within a minute\.$/i, "它会在一分钟内从 $<p0> 的 OpenCode 中移除。", 1],
  [/^Own account · (?<p0>.+?)$/i, "自有账号 · $<p0>", 1],
  [/^Use (?<p0>.+?) in (?<p1>.+?)'s OpenCode$/i, "在 $<p1> 的 OpenCode 中使用 $<p0>", 1],
  [/^(?<p0>.+?) is signed out of (?<p1>.+?), and its calls use the workspace account\.$/i, "$<p0> 将退出 $<p1> 的登录，之后的调用将使用团队账号。", 1],
  [/^Use the workspace account for (?<p0>.+?)\?$/i, "为 $<p0> 使用团队账号？", 1],
  [/^(?<p0>.+?)'s own (?<p1>.+?) key is deleted, and its calls use the workspace key\.$/i, "$<p0> 自己的 $<p1> 密钥会被删除，之后的调用将使用团队密钥。", 1],
  [/^Use the workspace key for (?<p0>.+?)\?$/i, "为 $<p0> 使用团队密钥？", 1],
  [/^Could not connect (?<p0>.+?)\. Try again\.$/i, "无法连接 $<p0>，请重试。", 1],
  [/^Could not disable (?<p0>.+?)\. Try again\.$/i, "无法停用 $<p0>，请重试。", 1],
  [/^Could not disconnect (?<p0>.+?)\. Try again\.$/i, "无法断开 $<p0>，请重试。", 1],
  [/^Could not enable (?<p0>.+?)\. Try again\.$/i, "无法启用 $<p0>，请重试。", 1],
  [/^Could not turn (?<p0>.+?) off\. Try again\.$/i, "无法关闭 $<p0>，请重试。", 1],
  [/^Could not turn (?<p0>.+?) on\. Try again\.$/i, "无法开启 $<p0>，请重试。", 1],
  [/^Could not save (?<p0>.+?)\. Try again\.$/i, "无法保存 $<p0>，请重试。", 1],
  [/^Move (?<p0>.+?) to workspace\?$/i, "将 $<p0> 移至团队？", 1],
  [/^Replaced by (?<p0>.+?)'s own @(?<p1>.+?)\.$/i, "已被 $<p0> 自己的 @$<p1> 替代。", 1],
  [/^OpenCode stops sending requests to your Claude organization\. To disconnect OpenCode in the Claude Console as well, go to (?<p0>.+?)\.$/i, "OpenCode 将不再向你的 Claude 组织发送请求。如需同时在 Claude Console 中断开 OpenCode，请前往 $<p0>。", 1],
  [/^(?<p0>.+?) and its models stop working for your team until you enable it again\.$/i, "在你重新启用之前，$<p0> 及其模型将无法供你的团队使用。", 1],
  [/^Disable (?<p0>.+?)$/i, "停用 $<p0>", 1],
  [/^This removes (?<p0>.+?) and its models from your team\.$/i, "这会从你的团队中移除 $<p0> 及其模型。", 1],
  [/^This Claude organization is already connected to OpenCode through another workspace, and each Claude organization can connect once\. Use that workspace, or disconnect it at (?<p0>.+?) first\.$/i, "这个 Claude 组织已通过另一个团队连接到 OpenCode，每个 Claude 组织只能连接一次。请使用那个团队，或先在 $<p0> 断开连接。", 1],
  [/^This Claude organization is already connected to OpenCode through another team, and each Claude organization can connect once\. Use that team, or disconnect it at (?<p0>.+?) first\.$/i, "这个 Claude 组织已通过另一个团队连接到 OpenCode，每个 Claude 组织只能连接一次。请使用那个团队，或先在 $<p0> 断开连接。", 1],
  [/^Anthropic can't currently bill your Claude organization\. Check your billing status in the (?<p0>.+?)\.$/i, "Anthropic 目前无法向你的 Claude 组织收费。请在 $<p0> 中查看账单状态。", 1],
  [/^Your Claude organization is connected\. Set a spend limit or disconnect at any time at (?<p0>.+?)\.$/i, "你的 Claude 组织已连接。你可以随时在 $<p0> 设置支出上限或断开连接。", 1],
  [/^You'll go to Claude to sign in and approve the connection\. An owner, admin, or billing admin of your Claude organization must approve\. After that, Anthropic bills your Claude organization for Claude usage on this provider\. You can set a spend limit or disconnect at any time at (?<p0>.+?)\.$/i, "你将前往 Claude 登录并批准连接。必须由你的 Claude 组织的所有者、管理员或账单管理员批准。之后，Anthropic 会向你的 Claude 组织收取此服务商上的 Claude 用量费用。你可以随时在 $<p0> 设置消费上限或断开连接。", 1],
  [/^This Claude connection has ended or your Claude organization isn't billed directly by Anthropic\. Check (?<p0>.+?) or reconnect your Claude organization\.$/i, "这个 Claude 连接已结束，或你的 Claude 组织并非由 Anthropic 直接计费。请查看 $<p0>，或重新连接你的 Claude 组织。", 1],
  [/^The spend limit your Claude organization set for OpenCode has been reached\. Raise the limit at (?<p0>.+?)\.$/i, "你的 Claude 组织为 OpenCode 设置的支出上限已用完。请在 $<p0> 提高上限。", 1],
  [/^(?<p0>.+?) on models\.dev$/i, "在 models.dev 上查看 $<p0>", 1],
  [/^Connected · (?<p0>.+?)$/i, "已连接 · $<p0>", 1],
  [/^Enter (?<p0>.+?)$/i, "输入 $<p0>", 1],
  [/^Only (?<p0>.+?) can use (?<p1>.+?)$/i, "仅 $<p0> 可以使用 $<p1>", 1],
  [/^New (?<p0>.+?)$/i, "新的 $<p0>", 1],
  [/^Test (?<p0>.+?)…$/i, "测试 $<p0>…", 1],
  [/^Saved credentials are never shown again, so enter the (?<p0>.+?) to check that (?<p1>.+?) accepts it\. It isn't saved\.$/i, "已保存的凭据不会再显示。输入 $<p0>，检查 $<p1> 是否接受。输入的内容不会保存。", 1],
  [/^(?<p0>.+?) options$/i, "$<p0> 的选项", 1],
  [/^Provider for step (?<p0>.+?)$/i, "第 $<p0> 步的服务商", 1],
  [/^Reset (?<p0>.+?) models\?$/i, "要恢复 $<p0> 个模型的默认设置吗？", 1],
  [/^(?<p0>.+?) s · (?<p1>.+?) s$/i, "$<p0> 秒 · $<p1> 秒", 1],
  [/^Share for (?<p0>.+?)$/i, "$<p0> 的比例", 1],
  [/^Collapse (?<p0>.+?)$/i, "收起 $<p0>", 1],
  [/^This will duplicate (?<p0>.+?)$/i, "将复制 $<p0>", 1],
  [/^(?<p0>.+?) must be a whole number of at least (?<p1>.+?)$/i, "$<p0> 必须是不小于 $<p1> 的整数", 1],
  [/^(?<p0>.+?) needs a context size in tokens$/i, "$<p0> 需要以令牌数填写上下文大小", 1],
  [/^(?<p0>.+?) must be a valid JSON object$/i, "$<p0> 必须是有效的 JSON 对象", 1],
  [/^(?<p0>.+?) needs a multiplier above zero$/i, "$<p0> 的倍数必须大于零", 1],
  [/^(?<p0>.+?) must be a non-negative number$/i, "$<p0> 不能为负数", 1],
  [/^(?<p0>.+?) needs at least one price$/i, "$<p0> 至少需要一个价格", 1],
  [/^(?<p0>.+?) needs at least one day$/i, "$<p0> 至少需要选择一天", 1],
  [/^(?<p0>.+?) must start before it ends$/i, "$<p0> 的开始时间必须早于结束时间", 1],
  [/^(?<p0>.+?) needs times as HH:MM$/i, "$<p0> 的时间需为 HH:MM 格式", 1],
  [/^(?<p0>.+?) must be a positive whole number$/i, "$<p0> 必须是正整数", 1],
  [/^(?<p0>.+?) needs a name$/i, "$<p0> 需要名称", 1],
  [/^Service tier (?<p0>.+?) is listed twice$/i, "服务等级 $<p0> 重复了", 1],
  [/^Expand (?<p0>.+?)$/i, "展开 $<p0>", 1],
  [/^(?<p0>.+?) key (?<p1>.+?)$/i, "$<p0> 的键 $<p1>", 1],
  [/^Remove (?<p0>.+?) row (?<p1>.+?)$/i, "移除 $<p0> 的第 $<p1> 行", 1],
  [/^(?<p0>.+?) value (?<p1>.+?)$/i, "$<p0> 的值 $<p1>", 1],
  [/^Context price (?<p0>.+?)$/i, "上下文价格 $<p0>", 1],
  [/^Context price (?<p0>.+?) size$/i, "上下文价格 $<p0> 的大小", 1],
  [/^(?<p0>.+?) cache read price$/i, "$<p0> 的缓存读取价格", 1],
  [/^(?<p0>.+?) cache write price$/i, "$<p0> 的缓存写入价格", 1],
  [/^(?<p0>.+?) 1-hour cache write price$/i, "$<p0> 的 1 小时缓存写入价格", 1],
  [/^(?<p0>.+?) input price$/i, "$<p0> 的输入价格", 1],
  [/^(?<p0>.+?) output price$/i, "$<p0> 的输出价格", 1],
  [/^Peak hours (?<p0>.+?)$/i, "高峰时段 $<p0>", 1],
  [/^Peak hours (?<p0>.+?) days$/i, "高峰时段 $<p0> 的日期", 1],
  [/^Peak hours (?<p0>.+?) end$/i, "高峰时段 $<p0> 的结束", 1],
  [/^Peak hours (?<p0>.+?) multiplier$/i, "高峰时段 $<p0> 的倍数", 1],
  [/^Remove peak hours (?<p0>.+?)$/i, "移除高峰时段 $<p0>", 1],
  [/^Peak hours (?<p0>.+?) start$/i, "高峰时段 $<p0> 的开始", 1],
  [/^Service tier (?<p0>.+?)$/i, "服务等级 $<p0>", 1],
  [/^Service tier (?<p0>.+?) name$/i, "服务等级 $<p0> 的名称", 1],
  [/^Reset (?<p0>.+?)$/i, "重置 $<p0>", 1],
  [/^All customized settings for (?<p0>.+?) will be restored to their defaults\.$/i, "$<p0> 的所有自定义设置都将恢复为默认值。", 1],
  [/^Could not restore (?<p0>.+?)'s defaults\. Try again\.$/i, "无法恢复 $<p0> 的默认设置，请重试。", 1],
  [/^Copy (?<p0>.+?)$/i, "复制$<p0>", 1],
  [/^Denied by (?<p0>.+?) rule$/i, "被“$<p0>”规则拒绝", 1],
  [/^Filter by (?<p0>.+?)$/i, "筛选：$<p0>", 1],
  [/^Limited by (?<p0>.+?) rule$/i, "受“$<p0>”规则限制", 1],
  [/^Log (?<p0>.+?)$/i, "日志 $<p0>", 1],
  [/^(?<p0>.+?) is no longer reserved\.$/i, "$<p0> 已不再预留。", 1],
  [/^Provider (?<p0>.+?) no longer exists\.$/i, "服务商 $<p0> 已不存在。", 1],
  [/^Reservation (?<p0>.+?) no longer exists\.$/i, "预留 $<p0> 已不存在。", 1],
  [/^Rule (?<p0>.+?) no longer exists\.$/i, "规则 $<p0> 已不存在。", 1],
  [/^(?<p0>.+?) of (?<p1>.+?) spent this month$/i, "本月已花费 $<p0>，上限 $<p1>", 1],
  [/^(?<p0>.+?) token budget$/i, "$<p0> tokens 预算", 1],
  [/^Every Console API request, newest first\. Kept for (?<p0>.+?) days\.$/i, "所有 Console API 请求，最新的在前。保留 $<p0> 天。", 1],
  [/^Every inference request, newest first\. Kept for (?<p0>.+?) days\.$/i, "所有推理请求，最新的在前。保留 $<p0> 天。", 1],
  [/^Your Console API requests, newest first\. Kept for (?<p0>.+?) days\.$/i, "你的 Console API 请求，最新的在前。保留 $<p0> 天。", 1],
  [/^Your inference requests, newest first\. Kept for (?<p0>.+?) days\.$/i, "你的推理请求，最新的在前。保留 $<p0> 天。", 1],
  [/^Your tool calls, newest first\. Kept for (?<p0>.+?) days\.$/i, "你的工具调用，最新的在前。保留 $<p0> 天。", 1],
  [/^Every MCP tool call, newest first\. Kept for (?<p0>.+?) days\.$/i, "所有 MCP 工具调用，最新的在前。保留 $<p0> 天。", 1],
  [/^Nothing matched in the (?<p0>.+?)\.$/i, "“$<p0>”内没有匹配的结果。", 1],
  [/^Nothing was recorded in the (?<p0>.+?)\. New requests take a few seconds to appear\.$/i, "“$<p0>”内没有记录。新请求需要几秒才会显示。", 1],
  [/^Export up to (?<p0>.+?) matching requests$/i, "最多导出 $<p0> 条匹配的请求", 1],
  [/^Exported the newest (?<p0>.+?) requests$/i, "已导出最新的 $<p0> 条请求", 1],
  [/^Showing (?<p0>.+?)$/i, "显示 $<p0> 条", 1],
  [/^No rules apply to (?<p0>.+?)\.$/i, "没有适用于 $<p0> 的规则。", 1],
  [/^Everyone in (?<p0>.+?) can use (?<p1>.+?)\.$/i, "$<p0> 的所有人都可以使用 $<p1>。", 1],
  [/^Applies to (?<p0>.+?)$/i, "适用于 $<p0>", 1],
  [/^(?<p0>.+?) is reserved for (?<p1>.+?)$/i, "$<p0> 仅供 $<p1> 使用", 1],
  [/^Reserved for (?<p0>.+?)$/i, "仅供 $<p0> 使用", 1],
  [/^(?<p0>.+?) are reserved for (?<p1>.+?)$/i, "$<p0> 仅供 $<p1> 使用", 1],
  [/^Rules for (?<p0>.+?)$/i, "$<p0> 的规则", 1],
  [/^Block (?<p0>.+?)$/i, "禁止使用 $<p0>", 1],
  [/^Choose who can't use (?<p0>.+?)\.$/i, "选择不能使用 $<p0> 的人。", 1],
  [/^Blocked for (?<p0>.+?)$/i, "$<p0> 不能使用", 1],
  [/^Choose who can use only the read-only tools in (?<p0>.+?)\.$/i, "选择只能使用 $<p0> 中只读工具的人。", 1],
  [/^Make (?<p0>.+?) read-only$/i, "将 $<p0> 设为只读", 1],
  [/^Choose who can use (?<p0>.+?) but not edit it\.$/i, "选择可以使用但不能编辑 $<p0> 的人。", 1],
  [/^Choose who can use (?<p0>.+?)\. With no one chosen, everyone can use it\.$/i, "选择可以使用 $<p0> 的人。如果不选择任何人，所有人都可以使用。", 1],
  [/^(?<p0>.+?) used$/i, "已用 $<p0>", 1],
  [/^(?<p0>.+?) used today$/i, "今天已用 $<p0>", 1],
  [/^(?<p0>.+?)\+ per 1M input tokens$/i, "$<p0>+/百万输入 tokens", 1],
  [/^(?<p0>.+?) get access back\.$/i, "$<p0> 将恢复访问权限。", 1],
  [/^(?<p0>.+?) gets access back\.$/i, "$<p0> 将恢复访问权限。", 1],
  [/^(?<p0>.+?) lose access\.$/i, "$<p0> 将失去访问权限。", 1],
  [/^(?<p0>.+?) loses access\.$/i, "$<p0> 将失去访问权限。", 1],
  [/^They've already spent (?<p0>.+?) this month, more than this limit\.$/i, "本月已消费 $<p0>，超出此上限。", 1],
  [/^Everyone except (?<p0>.+?)$/i, "除 $<p0> 外的所有人", 1],
  [/^These can't use (?<p0>.+?)$/i, "以下对象不能使用 $<p0>", 1],
  [/^Only these can use (?<p0>.+?)$/i, "仅以下对象可以使用 $<p0>", 1],
  [/^(?<p0>.+?), (?<p1>.+?), and (?<p2>.+?) more$/i, "$<p0>、$<p1> 及另外 $<p2> 个", 1],
  [/^How (?<p0>.+?) starts in members' OpenCode$/i, "$<p0> 在成员 OpenCode 中的默认状态", 1],
  [/^Who can use (?<p0>.+?)$/i, "谁可以使用 $<p0>", 1],
  [/^Who can use (?<p0>.+?): (?<p1>.+?)$/i, "谁可以使用 $<p0>：$<p1>", 1],
  [/^SCIM 2\.0 · Last request (?<p0>.+?)$/i, "SCIM 2.0 · 最近请求于$<p0>", 1],
  [/^Change the group for (?<p0>.+?)$/i, "更改 $<p0> 对应的群组", 1],
  [/^Choose a group for (?<p0>.+?)$/i, "为 $<p0> 选择群组", 1],
  [/^Set each group's rules in (?<p0>.+?)\.$/i, "在$<p0>中设置每个群组的规则。", 1],
  [/^Stop syncing (?<p0>.+?)\?$/i, "停止同步 $<p0>？", 1],
  [/^People in (?<p0>.+?) leave (?<p1>.+?) unless you added them by hand or another directory group adds them\.$/i, "$<p0> 中的成员将离开 $<p1>，除非是你手动添加的，或有其他目录群组添加了他们。", 1],
  [/^Stop syncing (?<p0>.+?)$/i, "停止同步 $<p0>", 1],
  [/^Last used (?<p0>.+?)$/i, "最近使用于$<p0>", 1],
  [/^Your identity provider may still use this token \(last used (?<p0>.+?)\)\. Switch it to another token first, or syncing will stop\.$/i, "身份提供商可能仍在使用此令牌（最近使用于$<p0>）。请先切换到其他令牌，否则同步会停止。", 1],
  [/^Use an image smaller than (?<p0>.+?)\.$/i, "请使用小于 $<p0> 的图片。", 1],
  [/^(?<p0>.+?) \(acknowledge every item first\)$/i, "$<p0>（请先确认每一项）", 1],
  [/^I'll lose the remaining (?<p0>.+?) balance\.$/i, "我将失去剩余的 $<p0> 余额。", 1],
  [/^Delete (?<p0>.+?)$/i, "删除 $<p0>", 1],
  [/^Refund (?<p0>.+?) instead$/i, "改为退款 $<p0>", 1],
  [/^Refund (?<p0>.+?) for (?<p1>.+?)$/i, "为 $<p1> 退款 $<p0>", 1],
  [/^Type (?<p0>.+?) to permanently delete it\.$/i, "输入 $<p0> 以永久删除。", 1],
  [/^(?<p0>.+?) days$/i, "$<p0> 天", 1],
  [/^Download (?<p0>.+?)$/i, "下载$<p0>", 1],
  [/^No results for (?<p0>.+?)$/i, "没有与 $<p0> 匹配的结果", 1],
  [/^Live web search for agents\. (?<p0>.+?) per successful search, paid from your balance and counted toward spend limits\.$/i, "为智能体提供实时联网搜索。每次成功搜索 $<p0>，从余额中扣除，并计入消费上限。", 1],
  [/^Connected to (?<p0>.+?)$/i, "已连接到 $<p0>", 1],
  [/^Answered by (?<p0>.+?)$/i, "由 $<p0> 回复", 1],
  [/^Disconnect (?<p0>.+?)\?$/i, "断开 $<p0>？", 1],
  [/^The current address stops working at once\. Forward (?<p0>.+?) to the new one and verify it again\.$/i, "当前地址会立即失效。请将 $<p0> 转发到新地址，并重新验证。", 1],
  [/^Let agents use GitHub as (?<p0>.+?)\.$/i, "允许智能体以 $<p0> 身份使用 GitHub。", 1],
  [/^Let service accounts use GitHub as (?<p0>.+?)\.$/i, "允许服务账号以 $<p0> 身份使用 GitHub。", 1],
  [/^Agents lose access to GitHub\. The app stays installed on (?<p0>.+?)\.$/i, "智能体将无法访问 GitHub。该应用仍会安装在 $<p0> 上。", 1],
  [/^Agents lose access to GitHub\. (?<p0>.+?) stays installed on (?<p1>.+?)\.$/i, "智能体将无法访问 GitHub。$<p0> 仍会安装在 $<p1> 上。", 1],
  [/^Service accounts lose access to GitHub\. The app stays installed on (?<p0>.+?)\.$/i, "服务账号将无法访问 GitHub。该应用仍会安装在 $<p0> 上。", 1],
  [/^Service accounts lose access to GitHub\. (?<p0>.+?) stays installed on (?<p1>.+?)\.$/i, "服务账号将无法访问 GitHub。$<p0> 仍会安装在 $<p1> 上。", 1],
  [/^Install (?<p0>.+?) on GitHub, then connect\.$/i, "请在 GitHub 上安装 $<p0>，然后连接。", 1],
  [/^(?<p0>.+?) isn't on any GitHub account you manage\.$/i, "你管理的 GitHub 账号都未安装 $<p0>。", 1],
  [/^OpenCode stops answering in (?<p0>.+?)'s Slack and every Slack trigger turns off\. Your agents keep their settings\. To remove the app, uninstall it in Slack\.$/i, "OpenCode 将停止在 $<p0> 的 Slack 中回复，所有 Slack 触发器都会关闭。智能体会保留各自的设置。如需移除应用，请在 Slack 中卸载。", 1],
  [/^(?<p0>.+?) is already connected to a different Slack workspace\. Disconnect it in Settings › General to connect another\.$/i, "$<p0> 已连接到另一个 Slack 工作区。请在“设置 › 通用”中断开后再连接新的。", 1],
  [/^To add a channel, type (?<p0>.+?) in it$/i, "要添加频道，请在该频道中输入 $<p0>", 1],
  [/^(?<p0>.+?) off$/i, "已关闭 $<p0>", 1],
  [/^(?<p0>.+?) on$/i, "已开启 $<p0>", 1],
  [/^(?<p0>.+?) goes back to the settings @OpenCode uses everywhere, and its own instructions are removed\.$/i, "$<p0> 将恢复使用 @OpenCode 的全局设置，其自己的指令会被删除。", 1],
  [/^Couldn't reset (?<p0>.+?)\. Try again\.$/i, "无法重置 $<p0>。请重试。", 1],
  [/^Reset (?<p0>.+?) settings\?$/i, "重置 $<p0> 的设置？", 1],
  [/^Up to (?<p0>.+?) a day$/i, "每天最多 $<p0>", 1],
  [/^@OpenCode stops answering in (?<p0>.+?) and its Slack trigger turns off\. Its settings are kept, and adding it to Slack again turns it back on\. To remove the app, uninstall it in Slack\.$/i, "@OpenCode 将不再在 $<p0> 中回复，它的 Slack 触发器也会关闭。设置会保留，再次添加到 Slack 后会重新开启。若要移除应用，请在 Slack 中卸载。", 1],
  [/^Everyone in (?<p0>.+?)$/i, "$<p0> 的所有人", 1],
  [/^Mention @OpenCode in a channel and it replies in the thread, using (?<p0>.+?)'s models and tools\.$/i, "在频道中提及 @OpenCode，它会使用 $<p0> 的模型和工具在讨论串中回复。", 1],
  [/^Ask (?<p0>.+?) to change these\.$/i, "如需更改，请联系 $<p0>。", 1],
  [/^(?<p0>.+?) · Active$/i, "$<p0> · 已启用", 1],
  [/^Go Teams charges (?<p0>.+?) a month for each one\.$/i, "Go Teams 对每人每月收费 $<p0>。", 1],
  [/^Many DNS providers add (?<p0>.+?) to the name for you\. If yours does, enter just (?<p1>.+?) as the name\.$/i, "许多 DNS 服务商会自动在名称后加上 $<p0>。如果你的服务商也是这样，名称只需填写 $<p1>。", 1],
  [/^Add the following DNS TXT record to verify ownership of (?<p0>.+?):$/i, "添加以下 DNS TXT 记录，以验证你拥有 $<p0>：", 1],
  [/^Copy (?<p0>.+?) below into (?<p1>.+?)\.$/i, "将下方的 $<p0> 复制到 $<p1>。", 1],
  [/^On the same OIDC settings page, paste this value into (?<p0>.+?)\.$/i, "在同一个 OIDC 设置页面中，将此值粘贴到 $<p0>。", 1],
  [/^In PingOne, go to your app's overview page and click (?<p0>.+?)\.$/i, "在 PingOne 中，进入应用的概览页面，点击 $<p0>。", 1],
  [/^Navigate back to the app and add the policy from the app's (?<p0>.+?) tab\.$/i, "回到应用，在应用的 $<p0> 标签页中添加该 policy。", 1],
  [/^Set (?<p0>.+?) to (?<p1>.+?)\.$/i, "将 $<p0> 设为 $<p1>。", 1],
  [/^In the sidebar, open (?<p0>.+?) and create a policy with (?<p1>.+?)\.$/i, "在侧边栏中打开 $<p0>，创建一个包含 $<p1> 的 policy。", 1],
  [/^In Applications, open your app and click (?<p0>.+?) on the app overview\.$/i, "在 Applications 中打开你的应用，在应用概览页面点击 $<p0>。", 1],
  [/^On the app (?<p0>.+?) tab, add the (?<p1>.+?), (?<p2>.+?), and (?<p3>.+?) scopes\. Ping users must have email\.$/i, "在应用的 $<p0> 标签页中，添加 $<p1>、$<p2> 和 $<p3> scope。Ping 用户必须有邮箱地址。", 1],
  [/^(?<p0>.+?) isn't an XML file\. Upload your identity provider's metadata \.xml file\.$/i, "$<p0> 不是 XML 文件。请上传身份提供商的元数据 .xml 文件。", 1],
  [/^Custom (?<p0>.+?)$/i, "自定义 $<p0>", 1],
  [/^ACS URL pattern: (?<p0>.+?)$/i, "ACS URL 格式：$<p0>", 1],
  [/^SP Metadata pattern: (?<p0>.+?)$/i, "SP Metadata 格式：$<p0>", 1],
  [/^Spent (?<p0>.+?)\.$/i, "已花费 $<p0>。", 1],
  [/^Spent (?<p0>.+?)\. Forecast (?<p1>.+?) by month end\.$/i, "已花费 $<p0>。预计月底 $<p1>。", 1],
  [/^All of (?<p0>.+?)'s requests$/i, "$<p0> 的全部请求", 1],
  [/^No usage in the last (?<p0>.+?) days$/i, "近 $<p0> 天没有用量", 1],
  [/^(?<p0>.+?)'s tokens$/i, "$<p0> 的 tokens", 1],
  [/^(?<p0>.+?)'s spend$/i, "$<p0> 的花费", 1],
  [/^(?<p0>.+?) \(you\)$/i, "$<p0>（你）", 1],
  [/^(?<p0>.+?) this period$/i, "本时段 $<p0>", 1],
  [/^On pace for (?<p0>.+?) this month$/i, "按当前速度，本月约 $<p0>", 1],
  [/^On pace for (?<p0>.+?), over the spend limit around (?<p1>.+?)$/i, "按当前速度约 $<p0>，将在$<p1>前后超出消费上限", 1],
  [/^(?<p0>.+?) tokens in (?<p1>.+?) days$/i, "近 $<p1> 天 $<p0> tokens", 1],
  [/^(?<p0>.+?) from balance, on pace for (?<p1>.+?) this month$/i, "余额消费 $<p0>，按当前速度本月约 $<p1>", 1],
  [/^(?<p0>.+?) from balance, on pace for (?<p1>.+?), over the spend limit around (?<p2>.+?)$/i, "余额消费 $<p0>，按当前速度约 $<p1>，将在$<p2>前后超出消费上限", 1],
  [/^(?<p0>.+?) vs\. the period before$/i, "较上一时段 $<p0>", 1],
  [/^Show top (?<p0>.+?)$/i, "显示前 $<p0> 个", 1],
  [/^The (?<p0>.+?) costliest of (?<p1>.+?)$/i, "$<p1> 个中费用最高的 $<p0> 个", 1],
  [/ · (.+) already at the limit/, " · $1 已达到限额"],
  [/(.+): limited regions/, "$1：受限区域"],
  [/\$(\d+) and up/, "$$1 以上"],
  [/^(.+?) \+ applicable tax$/, "$1 + 适用税费"],
  [/\/month\b/, "/月"],
  [/\/year\b/, "/年"],
  [/(\d+) changes? this week/, "本周有 $1 项更改"],
  [/(\d+) integrations available\.?/, "提供 $1 种集成"],
  [/(\d+) models can't be matched/, "$1 个模型无法匹配"],
  [/(\d+) more/, "$1 个更多"],
  [/(\d+) of (\d+) models/, "$1/$2 个模型"],
  [/(\d+) of (\d+) optional/, "$1/$2 个可选项"],
  [/(\d+) of (\d+) required/, "$1/$2 个必须项"],
  [/^(.+) rule deleted$/, "$1规则已移除"],
  [/A member can have up to (\d+) tags\./, "每位成员最多可以有 $1 个标签。"],
  [/A model with Model ID "(.+)" already exists for this provider/, "此提供商已存在模型 ID 为“$1”的模型"],
  [/A payment is still processing in ([^.]+)\. Try again in a few minutes\./, "付款仍在 $1 处理中。请稍后重试。"],
  [/A policy can have at most (\d+) rules\. Remove a rule to continue\./, "每个策略最多可以有 $1 条规则。请移除一条规则以继续。"],
  [/A policy can have up to (\d+) rules/, "每个策略最多可以有 $1 条规则"],
  [/A provider named "(.+)" already exists/, "已存在名为“$1”的提供商"],
  [/A service account named "(.+)" already exists/, "已存在名为“$1”的服务账号"],
  [/A tax ID needs both a type and a number\. (.+)/, "税号需要同时包含类型和号码。$1"],
  [/A workspace without a payment method can invite (\d+) people a day\. Add a payment method to invite more\./, "没有支付方式的工作区每天最多可以邀请 $1 人。添加支付方式后可邀请更多人。"],
  [/Add a tag for (.+)/, "为 $1 添加标签"],
  [/Adds (.+) when credit falls below (.+)\./, "当额度余额低于 $2 时，自动充值 $1。"],
  [/All (\d+) models available/, "所有 $1个模型可用"],
  [/An organization can have at most ([\d,]+) members and pending invites/, "一个组织最多可以有 $1 位成员和待处理邀请"],
  [/An organization can have at most ([\d,]+) service accounts/, "一个组织最多可以有 $1 个服务账号"],
  [/Applies to (\d+) of (\d+) members?/, "适用于 $1/$2 位成员"],
  [/Applies to this workspace's (\d+) enabled connection and any added later, in OpenCode v2./, "适用于此工作区中已启用的 $1 个连接以及后续在 OpenCode v2 中添加的任何连接。"],
  [/(\d+) enabled connection/, "$1 个已启用的连接"],
  [/Approve your (.+) renewal/, "批准你的 $1 续订"],
  [/Auto-recharge adds (.+) below (.+)/, "自动充值：当余额低于 $2 时充值 $1"],
  [/Average user total: (.+)/, "用户平均总计：$1"],
  [/Budget (.+)/, "预算 $1"],
  [/Change the tag for (.+)/, "更改 $1 的标签"],
  [/Change vendor for (.+)/, "更改 $1 的提供商"],
  [/Compared with the same UTC calendar dates last month, through (.+)\. Today is still in progress\./, "与上月相同 UTC 日历日期相比，截至 $1。今天仍在进行中。"],
  [/Connection (.+) cannot be modified/, "连接 $1 无法修改"],
  [/Connection (.+) is being changed by another request/, "连接 $1 正被另一个请求修改"],
  [/Connection limit reached\. You can have up to ([\d,]+) connections per workspace\./, "已达到连接数上限。每个工作区最多可以有 $1 个连接。"],
  [/Continue with (.+)/, "使用 $1 继续"],
  [/Could not load requests\. Try a shorter time range or refresh\. (.+)/, "无法加载请求。请尝试缩短时间范围或刷新。$1"],
  [/Could not load this request\. (.+)/, "无法加载此请求。$1"],
  [/Created (.+)/, "已创建 $1"],
  [/Created (.+?), but its API key failed: (.+)/, "已创建 $1，但其 API 密钥创建失败：$2"],
  [/Days until expiration must be a whole number from 1 to (\d+)\./, "距离到期天数必须是 1 到 $1 之间的整数。"],
  [/Deleted (.+)/, "已删除 $1"],
  [/Demote (.+) from owner/, "将 $1 从所有者降级"],
  [/DNS verification record not found for (.+)\. Ensure the TXT record is published and allow time for DNS propagation\./, "未找到 $1 的 DNS 验证记录。请确保 TXT 记录已发布，并留出 DNS 传播时间。"],
  [/Domain (.+) is already verified by another organization/, "域名 $1 已被其他组织验证"],
  [/Download invoice (.+)/, "下载账单 $1"],
  [/Each charge includes a (.+) processing fee\./, "每笔费用包含 $1 手续费。"],
  [/Enter a valid (.+)\./, "请输入有效的$1。"],
  [/Exported the newest ([\d,]+) requests/, "已导出最新的 $1 条请求"],
  [/Failed to load (.+): (.+)/, "加载 $1 失败：$2"],
  [/Filter by (.+)/, "按 $1 筛选"],
  [/Go ends in (.+)\./, "Go 将在 $1 后结束。"],
  [/Go resumes in (.+)\./, "Go 将在 $1 后恢复。"],
  [/Go stays active until (.+)/, "Go 在 $1 之前保持有效"],
  [/I'll lose access to all (\d+) workspaces./, "我将失去对全部 $1 个工作区的访问权限。"],
  [/I'll lose the remaining \$(\d.+) credit balance./, "我将失去剩余的 $$1 信用余额。"],
  [/If an account exists with your email address, (.+?), we just sent you an email with instructions to reset your password\.$/, "如果存在使用你的电子邮箱 $1，我们刚刚已向你发送了一封包含重置密码说明的邮件。"],
  [/In the app, choose Connect provider → OpenCode Console\. Your browser opens; approve the sign-in and pick (.+?)\.$/, "在应用中，选择连接提供商 → OpenCode 控制台。你的浏览器将会打开；批准登录并选择 $1。"],
  [/^Joined (\d+)$/, "加入于 $1"],
  [/Last (\d+) requests?/, "最近 $1 条请求"],
  [/Last used (.+)/, "最近使用：$1"],
  [/Left of (.+)/, "剩余 $1"],
  [/Loading users?\.\.\./, "正在加载用户..."],
  [/Limit everyone to workspace providers. Use (.+?) for specific members or tools./, "将所有人限制为使用工作区的提供商。使用 $1 针对特定成员或工具进行设置。"],
  [/Members of (.+?) lose the (.+?) tag unless they were given it by hand or another group gives it\./, "$1 的成员将失去「$2」标签，除非该标签是手动授予的或有其他群组也提供该标签。"],
  [/Model (.+) cannot be modified/, "模型 $1 无法修改"],
  [/Model (.+) not found/, "未找到模型 $1"],
  [/Model limit reached\. You can have up to ([\d,]+) models per connection\./, "已达到模型数上限。每个连接最多可以有 $1 个模型。"],
  [/No (.+?)s match this audience\./, "没有$1匹配此受众。"],
  [/No policies yet. Every member can use all (\d+) enabled models\./, "尚无任何策略。每位成员都可以使用全部 $1 个已启用模型。"],
  [/No requests in the last (\d+) days/, "最近 $1 天没有请求"],
  [/Nothing was recorded in the ([^.]+)\./, "在$1中没有记录到任何内容。"],
  [/On pace for (\d+)%/, "预计达到 $1%"],
  [/On pace to hit the limit (.+)/, "预计将于 $1 达到限额"],
  [/Paid period ends (.+)/, "付费期结束于 $1"],
  [/Payment failed · (.+)/, "付款失败 · $1"],
  [/Payment failed\. (.+)/, "付款失败。$1"],
  [/Preparing invoice (.+)/, "正在准备账单 $1"],
  [/Preview (.+)/, "预览 $1"],
  [/Promote (.+) to owner/, "将 $1 提升为所有者"],
  [/Provider (.+) cannot be modified/, "提供商 $1 无法修改"],
  [/Provider (.+) not found/, "未找到提供商 $1"],
  [/Remove tag (.+)/, "移除标签 $1"],
  [/Remove Tool (\d+)/, "移除工具 $1"],
  [/Remove a rule first; a policy can have up to (\d+) rules/, "请先移除一条规则；每个策略最多可以有 $1 条规则"],
  [/Role for (.+)/, "$1 的角色"],
  [/SCIM 2\.0 · Last request (.+)/, "SCIM 2.0 · 最近请求 $1"],
  [/Set up (.+)/, "设置 $1"],
  [/Set vendor for (.+)/, "设置 $1 的提供商"],
  [/Show all (\d+)/, "显示全部 $1"],
  [/Spent (.+)\. Forecast (.+) by month end\./, "已支出 $1。到月底预计 $2。"],
  [/SSO authentication is required for org (.+)/, "组织 $1 需要 SSO 身份验证"],
  [/SSO connection not found: (.+)/, "未找到 SSO 连接：$1"],
  [/Switch workspace: (.+)/, "切换工作区：$1"],
  [/Step (\d+) of (\d+)/, "第 $1 步（共 $2 步）"],
  [/Switches to Go (.+)/, "切换到 Go，$1 生效"],
  [/The claim on (.+) expired before it was verified\. Add the domain again to restart verification\./, "$1 的验证请求在完成验证前已过期。请重新添加域名以重新开始验证。"],
  [/This will disable (.+) and all its models for your team/, "这将为你的团队禁用 $1 及其所有模型"],
  [/This will permanently remove the SSO connection\. Users who authenticated via this connection will need to use another login method\.(.*)/, "此操作将永久移除 SSO 连接。通过此连接登录的用户将需要使用其他登录方式。$1"],
  [/This will remove (.+) and all its models for your team/, "这将为你的团队移除 $1 及其所有模型"],
  [/Time range: (.+)/, "时间范围：$1"],
  [/Tool and integration rules require OpenCode (\d+(?:\.\d+)+) or later\./, "工具和集成规则需要 OpenCode $1 或更高版本。"],
  [/Unable to list models from the gateway: (.+)/, "无法从网关列出模型：$1"],
  [/Unable to load API keys from (.+)\./, "无法从 $1 加载 API 密钥。"],
  [/Unable to verify (.+) right now because DNS resolution is unavailable\. Try again in a moment\./, "目前无法验证 $1，因为 DNS 解析不可用。请稍后重试。"],
  [/Updated (.+)/, "已更新 $1"],
  [/Use an image smaller than (.+)\./, "请使用小于 $1 的图片。"],
  [/Use at least (\d+) characters with an uppercase letter, number, or symbol\./, "请至少使用 $1 个字符，并包含一个大写字母、数字或符号。"],
  [/Using credits for the next (.+)\./, "接下来的 $1 将使用额度。"],
  [/View all (\d+) models/, "查看全部 $1 个模型"],
  [/View request (.+)/, "查看请求 $1"],
  [/^We'll reply by email to (.+)\.$/, "我们将通过电子邮件回复 $1。"],
  [/You can own at most ([\d,]+) workspaces/, "你最多可以拥有 $1 个工作区"],
  [/You left (.+)/, "你已离开 $1"],
  [/You used (.+) to log in last time/, "你上次是通过 $1 登录的"],
  [/Your account is managed by (.+)\. Ask your admin to remove you, or contact (.+)\./, "你的账户由 $1 管理。请让管理员移除你，或联系 $2。"],
  [/Your changes to this (.+) will be lost./, "你对此 $1 的更改将会丢失。"],
  [/Your identity provider may still use this token \(last used (.+)\)\. Switch it to another token first, or syncing will stop\./, "你的身份提供商可能仍在使用此令牌（上次使用 $1）。请先切换到其他令牌，否则同步将停止。"],
  [/^(Shell command|Edit file|Read file|Find files|Search files|Web fetch|Web search|Outside the project|Subagent|Skill|Question|Code mode) pattern$/, "$1匹配模式"],
  [/^Enforced by OpenCode (\d+(?:\.\d+)+) or later$/, "由 OpenCode $1 或更高版本强制执行"],
  [/^Last (\d+) hours?$/, "最近 $1 小时"],
  [/^Last (\d+) days?$/, "最近 $1 天"],
  [/^Last (\d+) months?$/, "最近 $1 个月"],
  [/^No (.+?) match your search\.$/, "没有 $1 匹配你的搜索。"],
  [/^Other (.+)$/, "其他 $1"],
  [/^Not linked · (.+)$/, "未链接 · $1"],
  [/^OpenCode (\d+(?:\.\d+)+) or later enforces MCP servers, plugins and skills\. Hosted services are blocked on every request\.$/, "OpenCode $1 或更高版本可强制执行 MCP 服务器、插件和技能。托管服务将在每个请求中被阻止。"],
  [/^Refuses every provider this workspace serves, including (.+)\.$/, "拒绝此工作区提供的所有提供商，包括 $1。"],
  [/^Refuses every provider this workspace serves\.$/, "拒绝此工作区提供的所有提供商。"],
  [/^Reserved for (.+) and (\d+) service accounts?$/, "已为 $1 和 $2 个服务账号预留"],
  [/^Reserved for (.+)$/, "已为 $1 预留"],
  [/^all (.+) and all (.+)$/, "所有$1和所有$2"],
  [/^all (.+)$/, "所有$1"],
  [/^To let only some people use (.+), reserve it in Controls instead\.$/, "若只让部分人使用 $1，请改为在“控制”中预留。"],
  [/^To let only some people use (.+), reserve them in Controls instead\.$/, "若只让部分人使用 $1，请改为在“控制”中预留它们。"],
  [/^Tool (\d+) name$/, "工具 $1 名称"],
  [/^Tool (\d+) pattern$/, "工具 $1 匹配模式"],
  [/^Tool (\d+) type$/, "工具 $1 类型"],
  [/^Tool (\d+)$/, "工具 $1"],
  [/^What['’]s new$/, "新功能"],
  [/a string matching the RegExp (.+)/, "一个匹配正则表达式 $1 的字符串"],
  [/a string starting with (.+)/, "一个以 $1 开头的字符串"],
  [/a value between (.+) and (.+)/, "一个介于 $1 和 $2 之间的值"],
  [/a value greater than (.+)/, "一个大于 $1 的值"],
  [/a value greater than or equal to (.+)/, "一个大于或等于 $1 的值"],
  [/a value less than or equal to (.+)/, "一个小于或等于 $1 的值"],
  [/a value that is a multiple of (.+)/, "一个 $1 的倍数值"],
  [/a value with a length of at least (.+)/, "一个长度至少为 $1 的值"],
  [/a value with a length of at most (.+)/, "一个长度至多为 $1 的值"],
  [/can't use (.+)/, "无法使用 $1"],
  [/ending in (.+)/, "尾号 $1"],
  [/find files in (.+)/, "在 $1 中查找文件"],
  [/on each of (.+)/, "在每个 $1 上"],
  [/search files in (.+)/, "在 $1 中搜索文件"],
  [/search the web for (.+)/, "搜索网页：$1"],
  [/use the (.+) skill/, "使用 $1 技能"],
  [/use the (.+) subagent/, "使用 $1 子智能体"],
  [/with label: "(.+)"/, "标签：$1"],
  [/work in (.+)/, "在 $1 中工作"],
  [/(.+) Go usage/, "$1 Go 用量"],
  [/^\$([\d,]+(?:\.\d+)?) credits \+ \$([\d,]+(?:\.\d+)?) processing fee \(([\d.,]+)% \+ \$([\d,]+(?:\.\d+)?)\), before tax\.$/, "$$1 额度 + $$2 手续费（$3% + $$4），税前。"],
  [/^Add card & buy \$([\d.,]+)$/, "添加银行卡并充值 $$1"],
  [/(.+) and up/, "$1 及以上"],
  [/(\d+) active of (\d+)/, "$1/$2 活跃"],
  [/(.+) cache read price/, "$1 缓存读取价格"],
  [/(.+) cache write price/, "$1 缓存写入价格"],
  [/^(\d+) changes?$/, "$1 项变更"],
  [/^(\d+) connections$/, "$1 个连接"],
  [/^(\d+) days?$/, "$1 天"],
  [/^(\d+) enabled connections$/, "$1 个已启用的连接"],
  [/^(\d+) former members?$/, "$1 位前成员"],
  [/^(\d+) hours$/, "$1 小时"],
  [/(.+) input price/, "$1 输入价格"],
  [/(.+) is required\./, "$1 不能为空。"],
  [/^(\d+) keys$/, "$1 个密钥"],
  [/^(\d+) members$/, "$1 位成员"],
  [/(\d+) members? (is|are) in this workspace\./, "此工作区中有 $1 位成员。"],
  [/^(\d+) minutes$/, "$1 分钟"],
  [/^(\d+) models$/, "$1 个模型"],
  [/(\d+) models? (is|are) already routed by another route\./, "已有 $1 个模型由其他路由提供服务。"],
  [/(\d+) models? match the vendor and price\./, "$1 个模型符合提供商和价格条件。"],
  [/(.+) monthly subscription/, "$1 月度订阅"],
  [/(.+) must be a non-negative number/, "$1 必须是非负数。"],
  [/(.+) must be a positive whole number/, "$1 必须是正整数。"],
  [/(.+) must be a valid JSON object\.?/, "$1 必须是有效的 JSON 对象。"],
  [/(.+) must be a whole number of at least (.+)/, "$1 必须是不小于 $2 的整数。"],
  [/(.+) must be an HTTPS origin without a path, query, or credentials\./, "$1 必须是不含路径、查询参数或凭据的 HTTPS 源。"],
  [/(.+) needs input and output prices/, "$1 需要填写输入和输出价格"],
  [/(.+) needs reauthorization\./, "$1 需要重新授权。"],
  [/(\d+) of (\d+) hit the limit/, "$1 / $2 已达到限额"],
  [/(.+?) or choose a plan to keep renewing\./, "$1，或选择一个套餐以继续续订。"],
  [/(.+) output price/, "$1 输出价格"],
  [/(.+) payment method: (.+)/, "$1 支付方式：$2"],
  [/(.+) policy limit: (.+)/, "$1 策略限额：$2"],
  [/^(\d+) providers$/, "$1 个提供商"],
  [/^(\d+) requests$/, "$1 条请求"],
  [/^(\d+) rules$/, "$1 条规则"],
  [/^(\d+) service accounts$/, "$1 个服务账号"],
  [/(\d+) service accounts? (loses|lose) access to (.+)/, "$1 个服务账号将失去访问权限：$3"],
  [/(\d+) service accounts? (regains|regain) access to (.+)/, "$1 个服务账号将恢复访问权限：$3"],
  [/(\d+) service accounts? will be capped at (.+?) each/, "$1 个服务账号每个上限 $2"],
  [/(\d+) service accounts? will share (.+?) a month/, "$1 个服务账号每月共用 $2"],
  [/^(\d+) tags$/, "$1 个标签"],
  [/(.+) token budget/, "$1 Token 预算"],
  [/^(\d+) tokens$/, "$1 个令牌"],
  [/^(\d+) workspaces$/, "$1 个工作区"],
  [/^(\d+) year?$/, "$1 年"],
  [/^Recorded since (.+)\.$/, "自 $1 起记录。"],
  [/(\d+)mo ago/, "$1 个月前"],
  [/(\d+)m ago/, "$1 分钟前"],
  [/(\d+)h ago/, "$1 小时前"],
  [/(\d+)d ago/, "$1 天前"],
  [/(\d+)y ago/, "$1 年前"],
  [/(\d+)s ago/, "$1 秒前"],
  [/(\d+) months? ago/, "$1 个月前"],
  [/(\d+) minutes? ago/, "$1 分钟前"],
  [/(\d+) hours? ago/, "$1 小时前"],
  [/(\d+) days? ago/, "$1 天前"],
  [/(\d+) years? ago/, "$1 年前"],
  [/(\d+) seconds? ago/, "$1 秒前"],
  [/\ba minute ago\b/, "1 分钟前"],
  [/\ban hour ago\b/, "1 小时前"],
  [/\ba day ago\b/, "1 天前"],
  [/\ba month ago\b/, "1 个月前"],
  [/\ba year ago\b/, "1 年前"],
  [/^in (\d+)mo$/, "$1 个月后"],
  [/^in (\d+)m$/, "$1 分钟后"],
  [/^in (\d+)h$/, "$1 小时后"],
  [/^in (\d+)d$/, "$1 天后"],
  [/^in (\d+)y$/, "$1 年后"],
  [/^in (\d+) minutes?$/, "$1 分钟后"],
  [/^in (\d+) hours?$/, "$1 小时后"],
  [/^in (\d+) days?$/, "$1 天后"],
  [/^in (\d+) months?$/, "$1 个月后"],
  [/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{1,2}), (\d{4})\b/g, "$3 年 $1 $2 日"],
  [/\b(\d{1,2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{4})\b/g, "$3 年 $2 $1 日"],
  [/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{1,2})\b/g, "$1 $2 日"],
];

if (typeof globalThis !== "undefined") {
  globalThis.OPENCODE_ZH_DICT = OPENCODE_ZH_DICT;
  globalThis.OPENCODE_ZH_RULES = OPENCODE_ZH_RULES;
}

/* ==================== 站点语言路由 ==================== */
// 由 pages.json 的 pages.site.zhRoutes 生成：命中这些路径时整页换成官方中文版，不翻译。
globalThis.OPENCODE_ZH_ROUTES = [
  {
    "en": "/",
    "zh": "/zh"
  },
  {
    "en": "/brand",
    "zh": "/zh/brand"
  },
  {
    "en": "/desktop",
    "zh": "/zh/desktop"
  },
  {
    "en": "/mini",
    "zh": "/zh/mini"
  },
  {
    "en": "/mobile",
    "zh": "/zh/mobile"
  },
  {
    "en": "/press",
    "zh": "/zh/press"
  },
  {
    "en": "/sdk",
    "zh": "/zh/sdk"
  },
  {
    "en": "/terminal",
    "zh": "/zh/terminal"
  },
  {
    "en": "/legal",
    "zh": "/zh/legal"
  },
  {
    "en": "/product",
    "zh": "/zh/product",
    "prefix": true
  },
  {
    "en": "/data",
    "zh": "/zh/data",
    "prefix": true
  }
];


/* ==================== 页面作用域（白名单） ==================== */
// 由 pages.json 的 scopes 生成：命中的 path 只翻译 scope 选择器，其余正文保持英文。
globalThis.OPENCODE_ZH_SCOPES = [
  {
    "label": "changelog-marketing",
    "paths": [
      "/changelog",
      "/changelog/*"
    ],
    "scope": [
      "header[data-component=\"topbar\"]",
      "header[data-component=\"sidebar\"]",
      "[data-component=\"site-menu-sheet\"]",
      "div[data-component=\"changelog-toolbar\"]",
      "nav[data-slot=\"entry-nav\"]",
      "nav[data-component=\"changelog-neighbours\"]",
      "footer[data-slot=\"meta\"]",
      "footer[data-component=\"site-footer\"]",
      "time[datetime]",
      "nav[data-component=\"changelog-pages\"]"
    ]
  }
];


/* ==================== 页面预翻译层 ==================== */
/* --- status --- */
/**
 * OpenCode Status 页面预翻译层
 *
 * 输入：状态页生成的英文文本或属性值。
 * 输出：中文；不认识时返回 null，交回主引擎查词库/规则。
 *
 * 为什么需要这一层：
 * - Status 页的日期、时间区间、时长、速度和状态组合是运行时拼出来的，
 *   无法为每一种组合写死词条。
 * - 这里只处理状态页固定格式，不碰模型名、模型 ID、URL、代码。
 *
 * 状态：2.4.0 已接入构建（pages.json: status.pre），由 test-status.js 校验。
 * 接入后的加载顺序：local.js -> status.js -> main.user.js。
 * 仅在 opencode.ai/status 下注册；其他页面不会增加任何匹配开销。
 */
(function () {
  "use strict";

  var HOST = typeof location !== "undefined" ? location.hostname : "";
  var PATH = typeof location !== "undefined" ? location.pathname : "";
  var ON_STATUS = !HOST || (/(^|\.)opencode\.ai$/.test(HOST) && /^\/status(?:\/|$)/.test(PATH));
  if (!ON_STATUS) return;

  // 基础表：月份、星期、状态词、服务名、事件词、标题模板、进行中状态。
  // 表里查不到就返回 null，交回主引擎，不要在这里猜。
  var MONTHS = {
    Jan: "1 月", Feb: "2 月", Mar: "3 月", Apr: "4 月", May: "5 月", Jun: "6 月",
    Jul: "7 月", Aug: "8 月", Sep: "9 月", Oct: "10 月", Nov: "11 月", Dec: "12 月"
  };
  var WEEKDAYS = {
    Sun: "周日", Mon: "周一", Tue: "周二", Wed: "周三", Thu: "周四", Fri: "周五", Sat: "周六"
  };
  var STATUS = {
    Operational: "运行正常",
    Degraded: "性能下降",
    Outage: "服务中断",
    "No data": "暂无数据",
    "No data yet": "暂无数据"
  };
  var SERVICES = {
    "Console API": "控制台 API",
    "Request logs": "请求日志",
    "Inference API": "推理 API",
    "Go": "Go",
    "Pay-as-you-go": "按量付费",
    "Free inference": "免费推理"
  };
  var INCIDENTS = {
    "Upstream provider issues": "上游提供商问题",
    "Slow responses": "响应缓慢",
    "Service unavailable": "服务不可用",
    "Intermittent availability": "间歇性可用",
    "Most requests failing": "大多数请求失败",
    "Elevated error rates": "错误率升高"
  };
  var HEADLINES = {
    "Status unavailable": "状态不可用",
    "Checking service status": "正在检查服务状态",
    "Status updates delayed": "状态更新延迟",
    "Service disruption": "服务中断",
    "Degraded performance": "性能下降",
    "Status partially unavailable": "部分状态不可用",
    "No known issues": "未发现已知问题",
    "All systems operational": "所有系统运行正常"
  };
  var ONGOING = {
    Ongoing: "进行中",
    Resolved: "已解决",
    Monitoring: "监控中",
    Recovered: "已恢复",
    Scheduled: "已计划"
  };
  // 整句/段落级映射：按 DOM 文本节点粒度匹配，避免把页面长句拆给词库。
  var SENTENCES = {
    "Yes.": "可以。",
    "returns current status, incidents, and the last week’s history in three-hour periods as JSON. No authentication is required.":
      "返回当前状态、事件，以及最近一周按三小时分段的历史记录，格式为 JSON。无需身份验证。",
    "Live updates need JavaScript.": "实时更新需要 JavaScript。",
    "Responses are taking longer than usual to start.": "响应开始所需时间比平时更长。",
    "Read the status API": "改为读取状态 API",
    "instead.": "。",
    ". All rights reserved": "。保留所有权利",
    "Live status for OpenCode Console and hosted inference, checked every minute.":
      "OpenCode 控制台与托管推理的实时状态，每分钟检查一次。"
  };
  // 表键按同一规则归一（弯引号/空白），避免源码换行导致整句查不中。
  var SENTENCES_NORM = {};
  for (var sk in SENTENCES) {
    if (Object.prototype.hasOwnProperty.call(SENTENCES, sk)) SENTENCES_NORM[normalizeKey(sk)] = SENTENCES[sk];
  }

  // 认领但保持原文：这些片段必须整体交给页面层，不能被全局词库拆译
  // （例如 GET /api/status 里的 GET 会被 Console 词库译成“开通”）。
  var CLAIMS = { "GET /api/status": true };

  var PARAGRAPHS = {
    "Every minute we check that Console and the inference gateway respond, and look at the outcome of requests over the previous five minutes. For hosted models, that includes streams that fail partway through and responses that are slow to start, even when the request connected successfully. Requests we turn away because of an account’s balance, budget, or usage limits don’t count as failures. Each plan’s status follows its six most-used models over the past week, not counting the free models Go offers; open a plan to see them.":
      "每分钟我们会检查控制台与推理网关的响应，并查看过去五分钟内请求的结果。对于托管模型，这包括中途失败的流式响应，以及开始明显缓慢的响应，即使请求已成功建立连接。因账户余额、预算或用量限制而被我们拒绝的请求不计入失败。每个方案的状态依据过去一周内它最常用的六个模型，不包含 Go 提供的免费模型；打开方案即可查看。",
    "Degraded means a noticeable share of requests are failing, or responses are starting much more slowly than usual for that model. Outage means most requests are failing, or the service isn’t responding at all. A change is confirmed on consecutive checks, so a single failed check appears as degraded. After a service recovers, its incident stays open for a short while in case the problem comes back. Each bar covers three hours and shows the worst status we observed in that time, not an uptime percentage.":
      "性能下降表示有相当比例的请求失败，或该模型的响应开始速度明显慢于平时。服务中断表示大多数请求失败，或服务完全没有响应。状态变化需要连续多次检查确认，因此单次检查失败会显示为性能下降。服务恢复后，其事件仍会保持打开一小段时间，以防问题再次出现。每根状态条覆盖三小时，显示该时段内观测到的最差状态，而不是可用率百分比。",
    "Medians over the last five minutes, so half of responses were faster. The first number is the time to the first token, from when a request reaches us; the second is tokens per second while a response streams. A plan’s numbers cover the models it follows; open it to see each model’s. They appear once enough responses were measured. The rate includes reasoning tokens, so it reads higher for models that reason before they start streaming.":
      "过去五分钟的中位数，即有一半响应更快。第一个数字是首个 Token 的时间，从请求到达我们开始计算；第二个数字是响应流式传输过程中每秒的 Token 数。方案的数字覆盖它所跟踪的模型；打开方案即可查看每个模型的数字。只有在测量到足够多的响应后才会显示。该速率包含推理 Token，因此对于先推理再开始流式输出的模型会显得更高。",
    "By their impact on you. When a model provider has problems, the plans it affects show it here, marked as an upstream provider issue so you can tell it apart from a problem with OpenCode itself. When enough recent requests show it, we name the affected models among those each plan follows, without naming our upstream suppliers.":
      "按对你造成的影响划分。当某个模型提供商出现问题时，受影响的方案会在此处显示，并标记为上游提供商问题，以便与 OpenCode 自身的问题区分开。当近期足够多的请求体现出问题时，我们会在各方案跟踪的模型中列出受影响的模型，但不会点出我们的上游供应商。"
  };
  var PARAGRAPHS_NORM = {};
  for (var pk in PARAGRAPHS) {
    if (Object.prototype.hasOwnProperty.call(PARAGRAPHS, pk)) PARAGRAPHS_NORM[normalizeKey(pk)] = PARAGRAPHS[pk];
  }

  function monthDay(month, day) {
    return MONTHS[month] + " " + Number(day) + " 日";
  }

  function translateDuration(text) {
    var m = /^(\d+) min$/.exec(text);
    if (m) return m[1] + " 分钟";
    m = /^(\d+) hr(?: (\d+) min)?$/.exec(text);
    if (m) return m[1] + " 小时" + (m[2] ? " " + m[2] + " 分钟" : "");
    m = /^(\d+) d(?: (\d+) hr)?$/.exec(text);
    if (m) return m[1] + " 天" + (m[2] ? " " + m[2] + " 小时" : "");
    return null;
  }

  // 文本节点常带换行（HTML 源码里 p 内的软换行）和弯引号，查表前统一归一。
  // 归一：页面文本节点可能带换行、双空格、弯引号（’），查表前统一成单空格直引号，
  // 否则整句表永远命不中（FAQ 第 5 段曾因此被拆成“不能为空”）。
  function normalizeKey(text) {
    return text
      .replace(/[\s\u00a0]+/g, " ")
      .replace(/[\u2018\u2019]/g, "'")
      .trim();
  }

  function normalizeParagraph(text) {
    return normalizeKey(text);
  }

  function translateParagraph(text) {
    if (text.length < 120) return null;
    return PARAGRAPHS_NORM[normalizeParagraph(text)] || null;
  }

  function translateSentence(text) {
    var key = normalizeKey(text);
    if (CLAIMS[key]) return text;
    return SENTENCES_NORM[key] || null;
  }

  /** “Degraded · Ongoing” 这类“状态 · 进行阶段”的合并标签。 */
  function translateStatusLine(text) {
    var m = /^(Operational|Degraded|Outage|No data|No data yet) · ([A-Za-z]+)$/.exec(text);
    if (!m || !ONGOING[m[2]]) return null;
    return (STATUS[m[1]] || m[1]) + " · " + ONGOING[m[2]];
  }

  /** 服务条 aria-label：“Console API, status over the last 7 days”。 */
  function translateServiceStrip(text) {
    var m = /^(.+), status over the last 7 days$/.exec(text);
    if (!m) return null;
    var names = translateServiceList(m[1]);
    return names ? names + "，最近 7 天的状态" : null;
  }

  /** 方案条 aria-label：“Go models”。 */
  function translatePlanModels(text) {
    var m = /^(Go|Pay-as-you-go|Free inference) models$/.exec(text);
    return m ? SERVICES[m[1]] + " 模型" : null;
  }

  /** 事件/方案行：“Pay-as-you-go · Nov 21, 07:27–08:47 UTC”。 */
  function translatePlanEvent(text) {
    var idx = text.indexOf(" · ");
    if (idx < 0) return null;
    var left = text.slice(0, idx);
    var right = text.slice(idx + 3);
    if (!/ UTC$/.test(right)) return null;
    var names = translateServiceList(left);
    if (!names) return null;
    var when = translateDate(right);
    return when ? names + " · " + when : null;
  }

  /** 只处理 Status 页出现的日期/时间格式，返回 null 表示不是这里负责。 */
  // 日期：Today → 今天；Sun, Nov 21 → 11 月 21 日（周日）；带时间区间与跨天时保留起止。
  // 事件列表里的“当天”只给时刻（03:01 UTC），单独一个分支处理。
  function translateDate(text) {
    // 当天事件省略日期，只给“03:01 UTC”。
    var m = /^(\d{2}:\d{2}) UTC$/.exec(text);
    if (m) return m[1] + " UTC";

    m = /^Today, (\d{2}:\d{2})[–-](\d{2}:\d{2}) UTC$/.exec(text);
    if (m) return "今天，" + m[1] + "–" + m[2] + " UTC";

    m = /^(Sun|Mon|Tue|Wed|Thu|Fri|Sat), ([A-Z][a-z]{2}) (\d{1,2}), (\d{2}:\d{2})[–-](\d{2}:\d{2}) UTC$/.exec(text);
    if (m) return WEEKDAYS[m[1]] + "，" + monthDay(m[2], m[3]) + "，" + m[4] + "–" + m[5] + " UTC";

    m = /^([A-Z][a-z]{2}) (\d{1,2}), (\d{2}:\d{2})[–-](\d{2}:\d{2}) UTC$/.exec(text);
    if (m) return monthDay(m[1], m[2]) + "，" + m[3] + "–" + m[4] + " UTC";

    // 跨天区间：Nov 21, 23:00 – Nov 22, 02:00 UTC
    m = /^([A-Z][a-z]{2}) (\d{1,2}), (\d{2}:\d{2}) – ([A-Z][a-z]{2}) (\d{1,2}), (\d{2}:\d{2}) UTC$/.exec(text);
    if (m) return monthDay(m[1], m[2]) + "，" + m[3] + " – " + monthDay(m[4], m[5]) + "，" + m[6] + " UTC";

    m = /^([A-Z][a-z]{2}) (\d{1,2}), (\d{2}:\d{2}) UTC$/.exec(text);
    if (m) return monthDay(m[1], m[2]) + " " + m[3] + " UTC";

    m = /^([A-Z][a-z]{2}) (\d{1,2}), (\d{4})$/.exec(text);
    if (m) return m[3] + " 年 " + MONTHS[m[1]] + " " + Number(m[2]) + " 日";

    m = /^([A-Z][a-z]{2}) (\d{1,2})$/.exec(text);
    if (m) return monthDay(m[1], m[2]);

    return null;
  }

  function translateServiceList(list) {
    var parts = list.split(/,?\s+and\s+|,\s+/);
    var out = [];
    for (var i = 0; i < parts.length; i++) {
      var name = SERVICES[parts[i]];
      if (!name) return null;
      out.push(name);
    }
    return out.join("、");
  }

  function translateModelList(list) {
    return list.replace(/,\s+and\s+/g, "、").replace(/,\s+/g, "、").replace(/\s+and\s+/g, " 和 ");
  }

  /** 状态条 aria-label 的尾部：Operational / 事件标题 · 时长。 */
  function translateTail(tail) {
    tail = tail.replace(/[.。]$/, "");
    var parts = tail.split(/\.\s+/);
    var out = [];
    for (var i = 0; i < parts.length; i++) {
      var part = parts[i].trim();
      if (!part) continue;
      if (STATUS[part]) {
        out.push(STATUS[part]);
        continue;
      }
      var m = /^(Upstream provider issues|Slow responses|Service unavailable|Intermittent availability|Most requests failing|Elevated error rates) · (.+)$/.exec(part);
      if (m) {
        var dur = m[2] === "ongoing" ? "进行中" : translateDuration(m[2]);
        if (!dur) return null;
        out.push(INCIDENTS[m[1]] + " · " + dur);
        continue;
      }
      if (part === "No data yet") {
        out.push("暂无数据");
        continue;
      }
      return null;
    }
    return out.length ? out.join("。") : null;
  }

  /** 周期标签，可带状态和事件尾部。 */
  function translatePeriod(text) {
    var m = /^(Today|Sun|Mon|Tue|Wed|Thu|Fri|Sat), (?:([A-Z][a-z]{2}) (\d{1,2}), )?(\d{2}:\d{2})[–-](\d{2}:\d{2}) UTC(?:[:.]\s*([\s\S]+))?$/.exec(text);
    if (!m) return null;
    var date;
    if (m[1] === "Today") date = "今天，" + m[4] + "–" + m[5] + " UTC";
    else if (m[2]) date = WEEKDAYS[m[1]] + "，" + monthDay(m[2], m[3]) + "，" + m[4] + "–" + m[5] + " UTC";
    else date = WEEKDAYS[m[1]] + "，" + m[4] + "–" + m[5] + " UTC";
    if (!m[6]) return date;
    var tail = translateTail(m[6]);
    return tail === null ? null : date + "：" + tail;
  }

  function translateUpdated(text) {
    var m = /^Updated (just now|\d+ (?:minute|hour|day)s? ago|[A-Z][a-z]{2} \d{1,2}, \d{2}:\d{2} UTC)(?: · Reconnecting)?$/.exec(text);
    if (!m) return null;
    var when;
    if (m[1] === "just now") when = "刚刚";
    else if (/^\d/.test(m[1])) {
      var ago = /^(\d+) (minute|hour|day)s? ago$/.exec(m[1]);
      if (!ago) return null;
      var unit = { minute: "分钟", hour: "小时", day: "天" }[ago[2]];
      when = ago[1] + " " + unit + "前";
    } else {
      when = translateDate(m[1]);
      if (!when) return null;
    }
    return "更新于 " + when + (text.indexOf("Reconnecting") !== -1 ? " · 正在重新连接" : "");
  }

  function translateShow(text) {
    var m = /^Show (\d+) more incidents$/.exec(text);
    if (m) return "再显示 " + m[1] + " 个事件";
    m = /^Show all (\d+) incidents$/.exec(text);
    if (m) return "显示全部 " + m[1] + " 个事件";
    if (text === "Show fewer") return "显示更少";
    m = /^View all (\d+) updates$/.exec(text);
    if (m) return "查看全部 " + m[1] + " 条更新";
    if (text === "View update") return "查看更新";
    m = /^(\d+) updates?$/.exec(text);
    if (m) return m[1] + " 条更新";
    return null;
  }

  function translateIncidentText(text) {
    var m = /^Started (.+) · (.+) so far$/.exec(text);
    if (m) {
      var start = translateDate(m[1]);
      var dur = translateDuration(m[2]);
      if (!start || !dur) return null;
      return "开始于 " + start + " · " + dur + "至今";
    }

    m = /^Started (.+) · (.+)$/.exec(text);
    if (m) {
      var startPlain = translateDate(m[1]);
      var durPlain = translateDuration(m[2]);
      if (startPlain && durPlain) return "开始于 " + startPlain + " · 已持续 " + durPlain;
    }

    m = /^Recovered at (.+)\. We’ll close this incident if it stays healthy\.$/.exec(text);
    if (m) {
      var at = translateDate(m[1]);
      if (!at) return null;
      return "已于 " + at + " 恢复。如果保持正常，我们将关闭此事件。";
    }

    m = /^No incidents since (.+)\.$/.exec(text);
    if (m) {
      var since = translateDate(m[1]);
      if (!since) return null;
      return "自 " + since + " 起没有事件。";
    }

    m = /^(Upstream provider issues|Slow responses|Service unavailable|Intermittent availability|Most requests failing|Elevated error rates) · (.+)$/.exec(text);
    if (m) {
      var d = m[2] === "ongoing" ? "进行中" : translateDuration(m[2]);
      if (!d) return null;
      return INCIDENTS[m[1]] + " · " + d;
    }

    return null;
  }

  function translateImpact(text) {
    var m = /^Most requests to (.+) are failing\.$/.exec(text);
    if (m) {
      var list = translateServiceList(m[1]);
      return list ? "发往 " + list + " 的大多数请求失败。" : null;
    }
    m = /^Some requests to (.+) are failing\.$/.exec(text);
    if (m) {
      var list2 = translateServiceList(m[1]);
      return list2 ? "发往 " + list2 + " 的部分请求失败。" : null;
    }

    m = /^(.+) are taking longer than usual to (?:start|respond|complete)\.$/.exec(text);
    if (m) {
      var slow = translateServiceList(m[1]);
      return slow ? slow + "响应开始所需时间比平时更长。" : null;
    }

    m = /^(.+) (is|are) (disrupted|degraded|slower than usual to respond|unavailable|partially unavailable)\.$/.exec(text);
    if (m) {
      var names = translateServiceList(m[1]);
      if (!names) return null;
      var predicate = {
        disrupted: "服务中断",
        degraded: "性能下降",
        "slower than usual to respond": "响应比平时慢",
        unavailable: "不可用",
        "partially unavailable": "部分不可用"
      }[m[3]];
      return names + predicate + "。";
    }
    return null;
  }

  function translateModelText(text) {
    var m = /^(Go|Pay-as-you-go|Free inference): (.+) (is|are) seeing (slower responses|increased error rates)\.$/.exec(text);
    if (m) {
      var plan = SERVICES[m[1]];
      return plan + "：" + translateModelList(m[2]) + " 出现" + (m[4] === "slower responses" ? "响应变慢" : "错误率升高") + "。";
    }
    m = /^(Go|Pay-as-you-go|Free inference): (.+) experienced (slower responses|increased error rates)\.$/.exec(text);
    if (m) {
      var plan2 = SERVICES[m[1]];
      return plan2 + "：" + translateModelList(m[2]) + " 出现了" + (m[3] === "slower responses" ? "响应变慢" : "错误率升高") + "。";
    }
    return null;
  }

  function translateSpeed(text) {
    var m = /^([\d.]+) s(?: · ([\d.]+) tok\/s)?$/.exec(text);
    if (m) return m[1] + " 秒" + (m[2] ? " · " + m[2] + " Token/秒" : "");

    m = /^Median over the last five minutes: (.+)$/.exec(text);
    if (m) {
      var body = m[1].replace(/([\d.]+) s to the first token/g, "首个 Token $1 秒")
        .replace(/([\d.]+) tokens per second/g, "每秒 $1 个 Token");
      if (!/[\u3400-\u9fff]/.test(body)) return null;
      return "过去五分钟的中位数：" + body;
    }
    return null;
  }

  function translateHeadline(text) {
    if (text === "OpenCode Status") return "OpenCode 状态";
    var m = /^(.+) · OpenCode Status$/.exec(text);
    if (m) {
      var head = HEADLINES[m[1]] || STATUS[m[1]];
      return head ? head + " · OpenCode 状态" : null;
    }
    return null;
  }

  // 分派顺序即优先级：整段 → 整句 → 状态行 → 服务条 → 方案 → 期间 → 日期 → …
  // 先长后短，避免“Nov 21”被当成普通词条、也避免状态词抢掉含状态词的整句。
  function translate(text) {
    if (!text || !/[A-Za-z]/.test(text)) return null;

    var out = translateHeadline(text);
    if (out !== null) return out;

    out = translateParagraph(text);
    if (out !== null) return out;

    out = translateSentence(text);
    if (out !== null) return out;

    out = translateStatusLine(text);
    if (out !== null) return out;

    out = translateServiceStrip(text);
    if (out !== null) return out;

    out = translatePlanModels(text);
    if (out !== null) return out;

    out = translatePeriod(text);
    if (out !== null) return out;

    out = translateDate(text);
    if (out !== null) return out;

    out = translateUpdated(text);
    if (out !== null) return out;

    out = translateShow(text);
    if (out !== null) return out;

    out = translateIncidentText(text);
    if (out !== null) return out;

    out = translatePlanEvent(text);
    if (out !== null) return out;

    out = translateImpact(text);
    if (out !== null) return out;

    out = translateModelText(text);
    if (out !== null) return out;

    out = translateSpeed(text);
    if (out !== null) return out;

    if (STATUS[text]) return STATUS[text];
    if (ONGOING[text]) return ONGOING[text];

    // 纯时长（"59 min"、"1 hr 20 min"），只在本页生效，不放进全局词库。
    if (/^\d+ (?:min|hr|d)\b/.test(text)) {
      var pure = translateDuration(text);
      if (pure) return pure;
    }
    if (text === "Recovered · Monitoring") return "已恢复 · 监控中";
    if (text === "Resolved") return "已解决";
    if (text === "ongoing") return "进行中";
    if (text === "Monitoring") return "监控中";

    return null;
  }

  var list = (globalThis.OPENCODE_ZH_PRE = globalThis.OPENCODE_ZH_PRE || []);
  list.push(translate);

  // Node 测试入口；浏览器中 module 不存在，不会执行。
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { translate: translate, translateDate: translateDate, translateDuration: translateDuration };
  }
})();


/* ==================== 翻译引擎 ==================== */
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
