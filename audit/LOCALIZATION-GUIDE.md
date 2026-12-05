# OpenCode Console 汉化对照与风格指南

> 用途：给后续翻译、校对、词库维护使用，不是面向最终用户的文档。  
> 适用：当前旧版 Console 布局（`/console/org_*`），不是 Simpler Console / `homeV2`。  
> 版本：2.3.10（2026-11-20）。

## 0. 一句话原则

先判断“这是不是用户数据/专有名词”，再判断“这句话在页面里的功能”，最后才翻译。优先保持术语、语气、标点一致，不为逐字对应牺牲可读性。

## 1. 语气与人称

- **统一用“你”，不用“您”**。依据：Console 官方 `zh-CN` 词库 3,608 条译文中 0 条“您”、276 条“你”。构建时会把旧词库和规则里的“您”统一替换为“你”。
- 面向开发者：简洁、直接、少客套；按钮用动词，说明用陈述句。
- 少用“进行/执行/操作”等空动词。例：`Manage your profile` → `管理你的个人资料`，不是“对你的个人资料进行管理”。
- 错误信息用“无法…，请…。”；空状态用“暂无…。”；未完成用“尚未…。”。
- 保留英文术语的大小写：`OpenCode`、`Go`、`API`、`SDK`、`CLI`、`SSO`、`OIDC`、`SAML`、`SCIM`、`MCP`、`Token`（用量单位）、`ID`、`URL`。

## 2. 标点与排版

- 中文句子用全角标点：`，。：；！？（）“”`。
- 省略号用 `…`（U+2026），不用三个英文句点 `...`。菜单动作如 `Create new workspace...` → `新建工作区…`。
- 中英文/数字之间加空格：`Go Teams 为每位成员…`、`API 密钥`、`1,000 Token`、`$10 / 月`。
- 中文标点两侧不加空格；货币符号与数字之间不加空格：`$10`、`$0.00`。
- 中文说明用全角括号；代码、命令、URL 保留英文括号。
- 引号用中文 `“”`；英文原文中的 `'` 在译文里通常改为 `“”` 或省略。
- 列表分隔用 `、`；英文逗号在中文句子里改为 `，`。

## 3. 术语总表（当前旧版布局）

> **语境变体与词库现值**：本表「统一译法」是首选写法；若某一行的词库现值不同（例如 `Total` 首选「总计」、用量合计行用的是「合计」；`Switch team` 首选「切换团队」、界面已改称「切换工作区」；`Capabilities` 首选「功能」、模型表头用「能力」；`System` 首选「跟随系统」、审计日志的操作者用「系统」；`Paid` 首选「付费」、账单状态用「已支付」；`Expires` 首选「到期」、密钥列表列名用「到期时间」；`No requests` 首选「暂无请求」、图表空态用「无请求」；`Loading...` 首选「正在加载…」、按钮内加载态用「加载中...」），以 `audit/data/terms.json` 的 `also` 为准——那是经过 0.2.6 复核的合法语境变体，不是漂移。判定过程见 `reports/10-term-consistency.md` §2。

| English | 统一译法 | 语境/位置 | 不要用 | 备注 |
| --- | --- | --- | --- | --- |
| Activity | 动态 | 导航/页面 | 活动 | 旧版页面名；官方新版用“活动”，不要混用 |
| Go | Go | 产品名/导航 | 去、围棋 | 产品名不译 |
| Models | 模型 | 导航/页面标题 | 保留 Models | 模型名/ID 仍保留英文 |
| Providers | 提供商 | 导航/页面 | 服务商 | 旧版统一“提供商”；官方新版用“服务商” |
| Controls | 控制 | 导航/页面 | 管控、控件 | 页面名，不是 UI 控件 |
| Settings | 设置 | 导航/页面 | 设定 | |
| General | 常规 | 设置标签 | 通用 | 模型分类里的 General 可用“通用” |
| Members | 成员 | 设置标签 | 用户 | |
| Service accounts | 服务账号 | 设置标签 | 服务帐户 | |
| Billing | 账单 | 设置标签/页面 | 计费 | |
| Security | 安全 | 设置标签 | 安全性 | |
| Privacy | 隐私 | 设置标签 | 私隐 | |
| Account | 账户 | 设置/页面 | 账号 | 登录凭据语境才用“账号” |
| Profile | 个人资料 | 账户页 | 配置文件 | |
| Usage | 用量 | 动态/用量页 | 使用量 | |
| Leaderboard | 排行榜 | 动态页 |  leaderboard | |
| Audit | 审计 | 动态页 | 审核 | |
| Logs | 日志 | 动态页 | 记录 | |
| Changelog | 更新日志 | 菜单/页面 | 变更日志 | |
| What's new | 新功能 | 更新日志 | 新内容 | |
| Read more | 阅读更多 | 更新日志/提示 | 了解更多 | `Learn more` 才用“了解更多” |
| Dismiss | 忽略 | 提示条 | 关闭 | 不是关闭弹窗 |
| System status | 系统状态 | 状态菜单 | 系统情况 | |
| Performance degraded | 性能下降 | 状态菜单 | 性能退化 | |
| Workspace | 工作区 | 全站 | 团队 | 旧版统一“工作区”；官方新版用“团队” |
| Workspace name | 工作区名称 | 设置 | 团队名称 | |
| Personal | 个人 | 设置分区标题 | Personal | 这是 UI 分区，不是工作区名 |
| Personal (workspace name) | 保留原文 | 团队切换器/菜单/名称输入框 | 个人 | 用户数据，必须与名称输入框一致 |
| Create new workspace... | 新建工作区… | 团队菜单 | 创建工作区... | 中文省略号 |
| Create workspace | 创建工作区 | 按钮 | 新建工作区 | 创建资源用“创建” |
| Switch workspace | 切换工作区 | 顶部团队切换器 `title` | 切换团队 | 只译前缀，工作区名保留；当前线上原文是 `Switch workspace: Personal` |
| Switch team | 切换团队 | 其他团队切换语境 | 切换工作区 | 如页面确实使用 `Switch team` 才用“团队” |
| Owner | 所有者 | 角色 | 拥有者 | |
| Admin | 管理员 | 角色 | 管理者 | |
| Invite | 邀请 | 成员页 | 邀请加入 | 按钮简洁 |
| Join | 加入 | 成员/工作区 | 参加 | |
| Leave | 离开 | 工作区 | 退出 | 退出登录才用“退出” |
| Credits | 额度 | 账单/Go | 积分、点数 | 项目统一“额度” |
| Credit | 额度 | 账单 | 信用 | 现金余额才用“余额” |
| Balance | 余额 | 账单/Go | 额度 | |
| Available credits | 可用额度 | 账单 | 可用余额 | |
| Add credits | 充值额度 | 账单按钮 | 添加额度 | 动作是“充值” |
| One-time credits | 一次性额度 | 账单 | 一次性积分 | |
| Auto top-up | 自动充值 | 账单 | 自动续费 | 续费是 subscription renew |
| Top up | 充值 | 账单 | 充值额度 | 动词 |
| Pay as you go | 按量付费 | 账单/Go | 随用随付 | |
| Flat-rate | 固定费率 | Go Teams | 包月 | |
| Spend limit | 消费上限 | 成员/策略 | 支出限制 | 邀请框里的 Spend limit 也用“消费上限” |
| Budget | 预算 | 控制/Go | 预算额度 | |
| Limit | 限额/上限 | Go/策略 | 限制 | 配额用“限额”；最大值用“上限” |
| Subscription | 订阅 | Go/账单 | 订购 | |
| Renew | 续订 | Go/账单 | 续费 | 自动续订 |
| Invoice | 发票 | 账单 | 账单 | `Billing` 才是账单 |
| Receipt | 收据 | 账单 | 发票 | |
| Payment method | 支付方式 | 账单 | 付款方式 | 旧版统一“支付方式” |
| Card | 银行卡 | 账单 | 卡片 | |
| Add card | 添加银行卡 | 账单按钮 | 添加 银行卡 | 去掉模板产生的空格 |
| Add card & buy | 添加银行卡并购买 | 账单按钮 | 添加银行卡和购买 | |
| Processing fee | 手续费 | 账单 | 处理费 | |
| Before tax | 不含税 | 账单 | 税前 | |
| Tax ID | 税号 | 账单详情 | 税务 ID | |
| Tax | 税费 | 账单 | 税 | |
| Refund | 退款 | 账单 | 退还 | |
| Upgrade | 升级 | Go/套餐 | 提升 | |
| Downgrade | 降级 | Go/套餐 | 降低 | |
| Trial | 试用 | 套餐 | 体验 | |
| Free | 免费 | 模型/套餐 | 自由 | |
| Paid | 付费 | 模型/套餐 | 已付 | |
| Model | 模型 | 模型页/表头 | 型号 | |
| Model ID | 模型 ID | 模型页 | 模型编号 | ID 保留 |
| Provider | 提供商 | 提供商页 | 提供者 | |
| Model vendor | 模型提供商 | 模型页 | 模型厂商 | |
| Context | 上下文 | 模型能力 | 语境 | |
| Context size | 上下文大小 | 模型 | 上下文长度 | |
| Input | 输入 | 价格表 | 输入量 | |
| Output | 输出 | 价格表 | 输出量 | |
| Cache read | 缓存读取 | 价格表 | 缓存读 | |
| Cache write | 缓存写入 | 价格表 | 缓存写 | |
| Price per 1M tokens | 每 100 万 Token 的价格 | 模型页 | 每百万令牌价格 | Token 保留 |
| Per 1M tokens | 每 100 万 Token | 模型页 | 每百万令牌 | |
| Enabled | 已启用 | 模型/开关 | 启用 | 状态 |
| Disabled | 已禁用 | 模型/开关 | 禁用 | 凭据/账号用“已停用” |
| Reserved | 已预留 | 模型筛选 | 保留 | |
| Capabilities | 功能 | 模型表头 | 能力 | |
| Chat | 对话 | 模型分类 | 聊天 | |
| Images | 图像 | 模型分类 | 图片 | |
| Voice | 语音 | 模型分类 | 声音 | |
| Decisions | 决策 | 模型分类 | 决定 | |
| Reasoning | 推理 | 模型能力 |  reasoning | |
| Tool use | 工具调用 | 模型能力 | 工具使用 | |
| Vision | 视觉 | 模型能力 | 视觉能力 | |
| Embeddings | 嵌入 | 模型能力 | 向量 | |
| Fine-tuning | 微调 | 模型能力 | 微调训练 | |
| Requests | 请求 | 用量/日志 | 请求数 | 计数时加量词 |
| Tokens | Token | 用量/价格 | 令牌 | 认证语境才用“令牌” |
| Cost | 成本 | 用量 | 费用 | |
| Spend | 支出/花费 | 用量 | 消费 | 名词“支出”，动词“花费” |
| Forecast | 预计 | 用量 | 预测 | |
| Average | 平均 | 排行榜 | 平均值 | |
| Total | 总计 | 用量 | 合计 | |
| Today | 今天 | 日期筛选 | 今日 | |
| This week | 本周 | 日期筛选 | 这周 | |
| This month | 本月 | 日期筛选 | 这个月 | |
| Last 7 days | 最近 7 天 | 日期筛选 | 过去 7 天 | |
| Last 30 days | 最近 30 天 | 日期筛选 | 过去 30 天 | |
| Last 6 months | 近 6 个月 | 日期筛选 | 过去 6 个月 | |
| All time | 全部时间 | 日期筛选 | 所有时间 | |
| UTC | UTC | 日期/用量 | 协调世界时 | 保留缩写 |
| Days in UTC | 按 UTC 计算的天数 | 日期选择器 | UTC 中的天数 | |
| Selected | 已选择 | 日期选择器 | 选择 | |
| No usage | 暂无用量 | 空状态 | 没有用量 | |
| No requests | 暂无请求 | 空状态 | 没有请求 | |
| No data | 暂无数据 | 空状态 | 没有数据 | |
| Model usage | 模型使用情况 | 用量页 | 模型用量 | |
| User usage | 用户使用情况 | 用量页 | 用户用量 | |
| Chart grouping | 图表分组 | 用量/概览页 `aria-label` | 图表分组方式 | 0.2.10 补；同页 `Chart metric` → 图表指标 |
| Period: {range} | 周期：{区间} | 排行榜 `aria-label` | 时段、期间 | 区间里的短日期逐段译（`Nov 16` → `11 月 16 日`），箭头保留 |
| Most active members | 最活跃成员 | 排行榜 | 最活跃的用户 | |
| Rank | 排名 | 排行榜 | 名次 | |
| Change | 更改 | 审计 | 变更 | |
| Changed by | 更改人 | 审计 | 修改人 | |
| Created by | 创建者 | 审计 | 创建人 | |
| Resource | 资源 | 审计/预留 | 资源对象 | |
| Action | 操作 | 审计 | 动作 | |
| Time | 时间 | 审计 | 时刻 | |
| Reservation | 预留 | 控制 | 预订 | |
| Policy | 策略 | 控制 | 政策 | |
| Rule | 规则 | 控制 | 条例 | |
| Target | 目标 | 策略/预留 | 对象 | |
| Scope | 范围 | 权限/策略 | 作用域 | |
| Monthly workspace budget | 每月工作区预算 | 控制模板 | 工作区月度预算 | |
| Monthly member budget | 每月成员预算 | 控制模板 | 成员月度预算 | |
| Monthly service account budget | 每月服务账号预算 | 控制模板 | 服务账号月度预算 | |
| Per-service-account budget | 每月单服务账号预算 | 控制模板 | 每个服务账号预算 | |
| Provider reservation | 提供商预留 | 控制模板 | 提供商预订 | |
| Model reservation | 模型预留 | 控制模板 | 模型预订 | |
| Control template | 控制模板 | 控制页 | 管控模板 | |
| Allow | 允许 | 策略 | 准许 | |
| Block | 阻止 | 策略 | 禁止 | |
| Restrict | 限制 | 策略 | 约束 | |
| Everyone | 所有人 | 策略 | 每个人 | |
| Everyone except | 除…以外的所有人 | 策略 | 除了…所有人 | |
| Tag | 标签 | 成员/策略 | 标记 | |
| Member tag | 成员标签 | 策略 | 成员标记 | |
| Name | 名称 | 表单 | 名字 | |
| Display name | 显示名称 | 账户 | 展示名称 | |
| Email | 电子邮箱 | 表单 | 邮箱地址 | 正文可用“邮箱” |
| Password | 密码 | 账户 | 口令 | |
| Change password | 修改密码 | 账户 | 更改密码 | |
| Avatar | 头像 | 账户 | 个人图片 | |
| Appearance | 外观 | 账户 | 显示 | |
| Color scheme | 配色方案 | 账户 | 颜色主题 | |
| Theme | 主题 | 菜单 | 主题模式 | |
| System | 跟随系统 | 主题选项 | 系统 | 状态/来源里的 System 仍译“系统” |
| Light | 浅色 | 主题 | 亮色 | |
| Dark | 深色 | 主题 | 暗色 | |
| API key | API 密钥 | 安全/账户 | API 钥匙 | API 保留 |
| Token (auth) | 令牌 | 安全/SCIM | Token | 访问令牌、身份令牌、SCIM 令牌 |
| Access token | 访问令牌 | 安全 | 访问 Token | |
| Identity token | 身份令牌 | 安全 | 身份 Token | |
| Token exchange | 令牌交换 | 安全 | Token 交换 | |
| SSO | SSO | 安全 | 单点登录 | 首次出现可写“单点登录（SSO）” |
| SSO connection | SSO 连接 | 安全 | 单点登录连接 | |
| Directory sync | 目录同步 | 安全 | 目录同步 | |
| Identity provider | 身份提供商 | 安全 | 身份提供者 | |
| Role | 角色 | 成员 | 权限 | |
| Permissions | 权限 | API 密钥 | 许可 | |
| Read-only | 只读 | API 密钥 | 只读权限 | |
| Full access | 完全访问 | API 密钥 | 全部权限 | |
| Custom | 自定义 | API 密钥/筛选 | 定制 | |
| Expiry | 有效期 | API 密钥 | 过期时间 | |
| Expires | 到期 | API 密钥 | 过期 | |
| Never expires | 永不过期 | API 密钥 | 从不过期 | |
| Last used | 最近使用 | API 密钥 | 最后使用 | |
| Revoke | 撤销 | API 密钥/SCIM | 吊销 | |
| Service account | 服务账号 | 设置 | 服务帐户 | |
| Workload | 工作负载 | 服务账号 | 工作负荷 | |
| OIDC issuer | OIDC 签发方 | 服务账号 | OIDC 发行方 | |
| Search | 搜索 | 全局 | 查找 | |
| Filter | 筛选 | 列表 | 过滤 | |
| Sort | 排序 | 列表 | 排列 | |
| View | 视图 | 成员页按钮 | 查看 | 名词按钮 |
| View details | 查看详情 | 链接 | 视图详情 | 动词短语 |
| Details | 详情 | 抽屉/页面 | 详细 | |
| Show | 显示 | 通用 | 展示 | |
| Hide | 隐藏 | 通用 | 收起 | |
| Copy | 复制 | 通用 | 拷贝 | |
| Copied | 已复制 | 通用 | 复制成功 | |
| Download | 下载 | 通用 | 下传 | |
| Upload | 上传 | 通用 | 上载 | |
| Continue | 继续 | 向导 | 下一步 | |
| Back | 返回 | 向导 | 后退 | |
| Next | 下一步 | 向导 | 继续 | |
| Previous | 上一步 | 向导 | 前一步 | |
| Done | 完成 | 向导 | 完成 | |
| Finish | 完成 | 向导 | 结束 | |
| Skip | 跳过 | 向导 | 略过 | |
| Retry | 重试 | 错误 | 再试 | |
| Refresh | 刷新 | 列表 | 重新加载 | |
| Loading... | 正在加载… | 通用 | 加载中... | 中文省略号 |
| No results | 无结果 | 搜索 | 没有结果 | 简洁 |
| Select | 选择 | 表单 | 选取 | |
| All | 全部 | 筛选 | 所有 | |
| Any | 任意 | 筛选 | 任何 | |
| Default | 默认 | 设置 | 缺省 | |
| Recommended | 推荐 | 设置 | 建议 | |
| Advanced | 高级 | 设置 | 进阶 | |
| Basic | 基础 | 设置 | 基本 | |
| Summary | 摘要 | 页面 | 概要 | |
| Description | 描述 | 表单 | 说明 | |
| Documentation | 文档 | 链接 | 文档资料 | |
| Support | 支持 | 菜单 | 技术支持 | |
| Contact support | 联系支持团队 | 菜单/账户 | 联系客服 | |
| Help | 帮助 | 菜单 | 援助 | |
| Status | 状态 | 表格 | 情况 | |
| Active | 活跃 | 成员/密钥 | 活动 | |
| Inactive | 未激活 | 成员/密钥 | 不活跃 | |
| Pending | 待处理/待验证 | 邀请/域名 | 待定 | 按语境 |
| Failed | 失败 | 状态 | 已失败 | 简洁 |
| Succeeded | 成功 | 状态 | 已成功 | 简洁 |
| Unknown | 未知 | 状态 | 不清楚 | |
| Never | 从未/永不过期/从未使用 | 状态 | 从不 | 按语境 |
| Always | 始终 | 设置 | 总是 | |
| None | 无 | 字段 | 没有 | |
| Optional | 可选 | 表单 | 可选的 | |
| Required | 必需 | 表单 | 必需的 | |
| Open in new tab | 在新标签页中打开 | 菜单后缀 | 新标签页打开 | 括号内 |
| Toggle | 切换 | 快捷键说明 | 开关 | 动词 |
| Shortcuts | 快捷键 | 账单抽屉 | 快捷方式 | 键盘快捷键 |
| Close | 关闭 | 通用 | 关掉 | |

## 4. 按页面/位置对照

### 4.1 顶部导航与团队切换器

| English | 位置 | 译文 | 说明 |
| --- | --- | --- | --- |
| P Personal | 顶部团队切换器 | P Personal | 工作区名称是用户数据，保留原样；头像首字母 P 不译 |
| Switch workspace: Personal | 切换器 `title` | 切换工作区：Personal | 只译“Switch workspace”，名称保留；规则带 `preserve` |
| Personal | 团队菜单中的工作区项 | Personal | 必须与“设置 → 名称”输入框一致 |
| Create new workspace... | 团队菜单底部 | 新建工作区… | 动作，用中文省略号 |
| Personal | 设置侧边栏分区标题 | 个人 | 这是 UI 分区标题，不是工作区名 |
| Workspace | 设置侧边栏分区标题 | 工作区 | 分区标题 |
| Account | 设置侧边栏 | 账户 | 页面标题“账户 \| OpenCode 控制台” |

### 4.2 设置 → 常规

| English | 位置 | 译文 | 说明 |
| --- | --- | --- | --- |
| Workspace | 区块标题 | 工作区 | |
| Name | 字段 | 名称 | |
| This name is only used for display. | 帮助文本 | 此名称仅用于显示。 | 简洁，不加“作用” |
| Avatar | 字段 | 头像 | |
| Add image | 按钮 | 添加图片 | |
| Leaderboard visibility | 区块 | 排行榜可见性 | |
| Show leaderboard to all members. Admins can always view it. | 帮助文本 | 向所有成员显示排行榜。管理员始终可以查看。 | `view` 译“查看” |
| OpenCode web search | 区块 | OpenCode 网页搜索 | OpenCode 保留；web search → 网页搜索 |
| OpenCode Console | 区块 | OpenCode 控制台 | Console → 控制台 |
| Legal | 区块 | 法律 | |
| Customer terms | 链接 | 客户条款 | |
| Data processing agreement | 链接 | 数据处理协议 | |
| Delete workspace | 危险操作 | 删除工作区 | |
| Action blocked | 提示 | 操作已被阻止 | |
| This is your only workspace, and your account needs one. | 提示 | 这是你唯一的工作区，而你的账户需要至少一个工作区。 | 统一“你” |
| Create another workspace, then come back to delete this one. | 提示 | 请先创建另一个工作区，再回来删除此工作区。 | |
| Create workspace | 按钮 | 创建工作区 | |

### 4.3 设置 → 成员 / 服务账号

| English | 位置 | 译文 | 说明 |
| --- | --- | --- | --- |
| Members | 页面 | 成员 | |
| Manage roles and review access. | 说明 | 管理角色并审查访问权限。 | |
| View | 按钮 | 视图 | 名词按钮，不译“查看” |
| Invite | 按钮 | 邀请 | |
| Owner | 角色 | 所有者 | |
| You | 标记 | （你） | 保留括号 |
| Joined Nov 18 | 元数据 | 11 月 18 日加入 | 日期本地化 |
| Service accounts | 页面 | 服务账号 | |
| For CI and automation. Learn more | 说明 | 用于 CI 和自动化。了解更多 | CI 保留 |
| Add | 按钮 | 添加 | |
| No service accounts | 空状态 | 暂无服务账号 | |
| Personal API keys | 区块 | 成员个人 API 密钥 | 这里 Personal 是 UI 修饰语，译“个人” |
| View keys | 按钮 | 查看密钥 | |

### 4.4 设置 → 账单

| English | 位置 | 译文 | 说明 |
| --- | --- | --- | --- |
| Billing | 页面 | 账单 | |
| Manage credits, payment methods, and billing. | 说明 | 管理额度、支付方式和账单。 | |
| Credits | 区块 | 额度 | 项目统一“额度” |
| One-time credits | 区块 | 一次性额度 | |
| Add a payment method before adding credits. | 提示 | 添加额度前需要先添加支付方式。 | |
| Add payment method | 按钮 | 添加支付方式 | |
| Auto top-up | 区块 | 自动充值 | |
| Available credits | 字段 | 可用额度 | |
| Credits available for managed inference usage. | 说明 | 可用于受管推理用量的额度。 | |
| Payment | 区块 | 付款 | |
| Payment methods | 区块 | 支付方式 | |
| Add | 按钮 | 添加 | |
| Billing details | 区块 | 账单详情 | |
| No billing details | 空状态 | 暂无账单详情 | |
| Add a company name, address, and tax ID to show on your invoices. | 说明 | 添加公司名称、地址和税号，以便显示在你的发票上。 | 统一“你” |
| Add details | 按钮 | 添加详情 | |
| Invoices | 区块 | 发票 | |
| No invoices | 空状态 | 暂无发票 | 与区块标题一致 |
| Invoices and receipts will appear here. | 说明 | 发票和收据会显示在这里。 | |

- **国家/地区下拉**（0.2.13）：账单「添加详情」里的国家/地区是**自定义列表**（`UL[role=listbox] > LI[role=option]`，实测 246 项），不是原生 `select`（`SKIP_TAGS` 跳过原生选项，所以这里必须走词条）。词条由 `Intl.DisplayNames(['zh-CN'],{type:'region'})` 全量生成，另加 8 条站点写法手补：`Hong Kong`→中国香港、`Macao`→中国澳门、`Netherlands (Holland)`→荷兰、`Falkland Islands (Islas Malvinas)`→福克兰群岛（马尔维纳斯群岛）、`Palestine`→巴勒斯坦、`United Arab Emirates (UAE)`→阿拉伯联合酋长国、`United Kingdom (UK, Britain, England)`→英国、`United States (USA, America)`→美国。**重新生成时务必保留这 8 条**，否则会退回英文。城市与「州/省或区域」是站点值，保持原文。

### 4.5 账单抽屉

| English | 位置 | 译文 | 说明 |
| --- | --- | --- | --- |
| Billing | 抽屉标题 | 账单 | |
| Pay as you go | 计划 | 按量付费 | |
| Add credits to start using paid models. Free models work without credits. | 说明 | 添加额度即可开始使用付费模型。免费模型无需额度即可使用。 | |
| Shortcuts | 小标题 | 快捷键 | |
| Spend controls | 链接 | 支出控制 | 账单里的支出控制入口 |
| Invoices | 标签 | 发票 | |
| Payment methods | 标签 | 支付方式 | |
| Credits | 标签 | 额度 | |
| View details | 链接 | 查看详情 | |
| Available credits | 字段 | 可用额度 | |
| Add a card to buy credits. | 说明 | 添加银行卡以购买额度。 | |
| Add credits | 按钮 | 充值额度 | |
| Add card | 按钮 | 添加银行卡 | 不要“添加 银行卡” |
| Add card & buy | 按钮 | 添加银行卡并购买 | |
| $50.00 credits + $2.61 processing fee (4.6% + $0.31), before tax. | 费用说明 | 充值 $50.00 + 手续费 $2.61（4.6% + $0.31），不含税。 | 保留金额/百分比 |
| B Toggle | 快捷键 | B 切换 | Toggle 是动词 |
| Esc Close | 快捷键 | Esc 关闭 | |

### 4.6 模型页

| English | 位置 | 译文 | 说明 |
| --- | --- | --- | --- |
| Models | 页面标题 | 模型 | |
| Only enabled models are available to members. | 说明 | 仅已启用的模型可供成员使用。 | |
| Only enabled models are available with Go. | 说明 | 仅已启用的模型可在 Go 中使用。 | |
| All / Enabled / Free / Reserved | 筛选 | 全部 / 已启用 / 免费 / 已预留 | |
| Chat / Images / Voice / Decisions | 分类 | 对话 / 图像 / 语音 / 决策 | |
| Model | 表头 | 模型 | |
| Capabilities | 表头 | 功能 | |
| Input / 1M | 表头 | 输入/1M | 表头空间有限，保留 1M |
| Output / 1M | 表头 | 输出/1M | |
| Cache read / 1M | 表头 | 缓存读取/1M | |
| Cache write / 1M | 表头 | 缓存写入/1M | |
| Enabled | 列 | 已启用 | |
| Claude Fable 5 | 模型名 | Claude Fable 5 | 不译 |
| claude-fable-5 | 模型 ID | claude-fable-5 | 不译 |
| $10.00 | 价格 | $10.00 | 保留 |
| Beam enabled | 状态 | Beam 已启用 | 模型名保留，状态译 |

### 4.7 提供商 / 控制

| English | 位置 | 译文 | 说明 |
| --- | --- | --- | --- |
| Providers | 页面 | 提供商 | |
| Connect providers with your own keys. OpenCode's hosted models are on the Models page. | 说明 | 使用你自己的密钥连接提供商。OpenCode 的托管模型在模型页面。 | 统一“你” |
| Connect provider | 按钮 | 连接提供商 | |
| No providers connected | 空状态 | 未连接任何提供商 | |
| Connect a provider to use your own keys for its models. | 说明 | 连接提供商以使用你自己的密钥来调用其模型。 | |
| Popular providers | 区块 | 热门提供商 | |
| Anthropic / OpenAI / Google / Azure / AWS Bedrock / Google Vertex AI | 品牌 | 保留英文 | |
| Controls | 页面 | 控制 | |
| Reservations | 区块 | 预留 | |
| Choose a provider, model, or integration, then choose who can use it. Everyone else can't. | 说明 | 选择提供商、模型或扩展，然后选择谁可以使用。其他人都不能使用。 | |
| No reservations | 空状态 | 暂无预留 | |
| Until you reserve one, everyone can use every provider, model, and integration. | 说明 | 在你预留之前，所有人都可以使用所有提供商、模型和扩展。 | 统一“你” |
| Add reservation | 按钮 | 添加预留 | |
| Policies | 区块 | 策略 | |
| Choose a member, group, or service account, then limit what they can use and spend. | 说明 | 选择一位成员或一组成员或服务账号，然后限制他们可以使用和花费的内容。 | |
| No policies yet. Every member can use all 52 enabled models. | 空状态 | 尚无任何策略。每位成员都可以使用全部 52 个已启用模型。 | |
| Choose who the policy applies to, then limit or block the models they can use, set their spend limit, or restrict what their OpenCode can access. | 说明 | 选择策略适用的对象，然后限制或阻止其可使用的模型，设定其消费上限，或限制其 OpenCode 可使用的内容。 | |
| Add policy | 按钮 | 添加策略 | |
| Control templates | 区块 | 控制模板 | |
| e.g. premium models or per-member limits | 说明 | 例如高级模型或按成员设置的上限。 | |

### 4.8 动态 / 用量 / 排行榜 / 日志 / 审计

| English | 位置 | 译文 | 说明 |
| --- | --- | --- | --- |
| Activity | 页面 | 动态 | |
| Connect a client | 引导标题 | 连接客户端 | |
| Connect once, then access everything the Console offers. Not installed yet? | 说明 | 连接后，你就可以访问 Console 中提供的所有内容。还没有安装吗？ | Console 可保留品牌 |
| Download OpenCode | 链接 | 下载 OpenCode | |
| Desktop / Terminal / Headless / CI / Other agents / SDK | 标签 | 桌面端 / 终端 / 无头 / CI / 其他智能体 / SDK | |
| Install OpenCode Desktop | 步骤 | 安装 OpenCode 桌面版 | |
| Download for Windows | 按钮 | 下载 Windows 版 | |
| Other platforms | 菜单 | 其他平台 | |
| Connect this workspace | 步骤 | 连接此工作区 | |
| Choose a model | 步骤 | 选择模型 | |
| Close guide | 按钮 | 关闭指南 | |
| You can reopen it from the user menu | 提示 | 可再次从用户菜单中打开 | |
| Workspace usage | 卡片 | 工作区用量 | |
| Usage details | 链接 | 用量详情 | |
| My usage | 卡片 | 我的用量 | |
| Your requests, cost and limit | 说明 | 你的请求、费用和限额 | 统一“你” |
| Personal limit | 字段 | 个人限额 | |
| Leaderboard | 卡片 | 排行榜 | |
| Spending shows up here after members start making requests. | 空状态 | 成员开始发起请求后，支出会显示在这里。 | |
| This week (UTC). Average across all members who made inference requests. | 说明 | 本周（UTC）。所有发起推理请求的成员的平均值。 | |
| Billing | 卡片 | 账单 | |
| Pay as you go | 计划 | 按量付费 | |
| Available credits | 字段 | 可用额度 | |
| Payment method | 字段 | 支付方式 | |
| None | 值 | 无 | |
| Start using paid models | 链接 | 开始使用付费模型 | |
| Add credits | 链接 | 充值额度 | |
| No spend limit | 值 | 无支出限额 | |
| Add limit | 链接 | 添加限额 | |
| Get started | 卡片 | 开始使用 | |
| 0/3 required · 0/2 optional | 进度 | 0/3 个必须项 · 0/2 个可选项 | |
| Step 1 · Connect a client | 步骤 | 第 1 步 · 连接客户端 | |
| Logs | 卡片 | 日志 | |
| No requests in the last 7 days | 空状态 | 最近 7 天没有请求 | |
| Details | 链接 | 详情 | |
| No recent requests. | 空状态 | 没有最近的请求。 | |
| Audit | 卡片 | 审计 | |
| 4 changes this week | 计数 | 本周有 4 项更改 | |
| Recorded since Nov 18 | 说明 | 自 11 月 18 日起记录。 | |
| Usage | 页面 | 用量 | |
| Monitor workspace requests, token usage, and cost. | 说明 | 监控工作区请求、Token 用量和成本。 | Token 保留 |
| Cost / Requests / Tokens | 指标 | 成本 / 请求 / Token | |
| Daily cost | 图表 | 每日成本 | |
| Cost by model and web search over the selected range. | 说明 | 所选时间范围内模型和网页搜索的成本。 | |
| No usage in this period | 空状态 | 此时间段内没有用量 | |
| Model usage | 区块 | 模型使用情况 | |
| 0 models · 0 providers | 计数 | 0 个模型 · 0 个提供商 | |
| No model usage | 空状态 | 无模型用量 | |
| User usage | 区块 | 用户使用情况 | |
| 0 users | 计数 | 0 位用户 | |
| No user usage | 空状态 | 无用户用量 | |
| Leaderboard | 页面 | 排行榜 | |
| Most active members | 区块 | 最活跃成员 | |
| View | 标签 | 视图 | |
| Cost / Tokens / Members | 列 | 成本 / Token / 成员 | |
| Average | 列 | 平均 | |
| Spent | 列 | 已花费 | |
| No usage yet. | 空状态 | 暂无用量。 | |
| Logs | 页面 | 日志 | |
| Every inference request in this workspace, newest first. Kept for 30 days. | 说明 | 此工作区中的每个推理请求，最新在前。保留 30 天。 | |
| Inference / API | 标签 | 推理 / API | |
| View | 筛选 | 视图 | |
| Last 7 days | 筛选 | 最近 7 天 | |
| No inference requests | 空状态 | 没有推理请求 | |
| No records in the last 7 days. New requests can take a few seconds to appear. | 说明 | “最近 7 天”内没有记录。新请求需要几秒才会显示。 | |
| Look back 30 days | 链接 | 回溯 30 天 | |
| Audit | 页面 | 审计 | |
| Every configuration change in this workspace, newest first. | 说明 | 此工作区配置的每一次变更，最新在前。 | |
| View | 筛选 | 视图 | |
| All time | 筛选 | 全部时间 | |
| Time / Action / Resource / Change / Changed by | 表头 | 时间 / 操作 / 资源 / 更改 / 更改人 | |
| Created | 操作 | 已创建 | |
| System | 操作人 | 系统 | |

### 4.9 Go

| English | 位置 | 译文 | 说明 |
| --- | --- | --- | --- |
| Go | 产品名 | Go | 不译 |
| Go subscription | 页面 | Go 订阅 | |
| Low-cost coding models for everyone · Go Teams gives each member their own limits. | 说明 | 人人可用的低成本编程模型 · Go Teams 为每位成员提供独立的限额。 | 中点保留 |
| Learn more | 链接 | 了解更多 | |
| Loading payment options... | 加载 | 正在加载付款选项… | 中文省略号 |
| Go / Go Plus / Go Teams | 套餐名 | 保留英文 | |
| $10 / month plus applicable taxes | 价格 | $10 / 月，另加适用税费 | 保留 $ 和数字 |
| Featured cost-effective models | 特性 | 精选的高性价比模型 | |
| Tested for agentic coding | 特性 | 已针对智能体编程进行测试 | |
| Generous limits and reliable access | 特性 | 宽松的限额和可靠的访问 | |
| Includes everything in Go | 特性 | 包含 Go 的全部权益 | |
| Higher limits, fewer interruptions | 特性 | 更高的限额、更少的中断 | |
| Built for larger, more demanding projects | 特性 | 为更大、要求更高的项目而生 | |
| $20 / member / month plus applicable taxes | 价格 | $20 / 人/月，另加适用税费 | |
| Each member gets their own Go limits | 特性 | 每位成员都有自己的 Go 限额 | |
| Generous monthly limits for every model | 特性 | 每个模型都有宽松的月度限额 | |
| One bill for the whole workspace | 特性 | 整个工作区一张账单 | |
| Extra usage, with per-member budgets | 特性 | 额外用量，支持按成员设置预算 | |
| Model privacy and region controls | 特性 | 模型隐私和区域控制 | |
| Extra usage | 特性 | 额外用量 | |
| Continue on workspace credits after reaching Go limits | 特性 | 达到 Go 限额后继续使用工作区额度 | |
| OpenCode Go works in OpenCode, Claude Code, Codex, Hermes, Pi, and other supported apps. Any app can use pay-as-you-go models, paid from your balance. | 说明 | OpenCode Go 可在 OpenCode、Claude Code、Codex、Hermes、Pi 及其他支持的应用中使用。任何应用都能使用按量付费模型，费用从你的余额中扣除。 | 统一“你” |
| Pay for Go with WeChat Pay | 按钮 | 使用微信支付开通 Go | |
| Subscribe to Go with WeChat Pay and it renews automatically each month. | 说明 | 使用微信支付订阅 Go，每月自动续订。 | |

### 4.10 账户 / 更新日志

| English | 位置 | 译文 | 说明 |
| --- | --- | --- | --- |
| Account | 页面 | 账户 | |
| Manage your profile, sign-in and the workspaces you belong to. | 说明 | 管理你的个人资料、登录方式以及你所属的工作区。 | 统一“你” |
| Sign out | 按钮 | 退出登录 | |
| General | 区块 | 常规 | |
| Name | 字段 | 名称 | |
| The name you display to teammates. | 说明 | 你在队友面前显示的名字。 | |
| Email | 字段 | 电子邮箱 | |
| Password | 字段 | 密码 | |
| Change password | 按钮 | 修改密码 | |
| Appearance | 区块 | 外观 | |
| Color scheme | 字段 | 配色方案 | |
| Choose whether the console follows your system, light, or dark theme. | 说明 | 选择控制台跟随系统、浅色还是深色主题。 | |
| Connected workspaces | 区块 | 已连接的工作区 | |
| Owner · 1 member | 元数据 | 所有者 · 1 位成员 | |
| You can't leave as the owner | 提示 | 作为所有者不能离开 | |
| Open | 按钮 | 打开 | |
| Personal API keys | 区块 | 个人 API 密钥 | |
| No API keys yet | 空状态 | 还没有 API 密钥 | |
| Connect your scripts and tools. | 说明 | 连接你的脚本和工具。 | |
| Add API key | 按钮 | 添加 API 密钥 | |
| Support | 区块 | 支持 | |
| Contact support | 按钮 | 联系支持团队 | |
| Delete account | 危险操作 | 删除账户 | |
| If you no longer want to use OpenCode Console. | 说明 | 如果你不再希望使用 OpenCode 控制台。 | 统一“你” |
| This decision is permanent and can't be undone. | 说明 | 此决定是永久性的，无法撤销。 | |
| Changelog | 页面 | 更新日志 | |
| What's new in Console | 标题 | 控制台新功能 | 不要“控制台 中的 新功能” |
| Product updates, new features, and improvements in OpenCode Console. | 说明 | OpenCode 控制台的产品更新、新功能和改进。 | |
| NOVEMBER 14, 2026 | 日期 | 2026 年 11 月 14 日 | 全大写月份规则 |
| Read more | 链接 | 阅读更多 | |

### 4.11 连接客户端标签组 / 活动指示条（2.3.10）

| English | 位置 | 译文 | 说明 |
| --- | --- | --- | --- |
| Desktop | 标签 | 桌面端 | |
| Terminal | 标签 | 终端 | |
| Headless / CI | 标签 | 无头 / CI | 保留 `CI` |
| Other agents | 标签 | 其他智能体 | |
| SDK | 标签 | SDK | 保留 |
| Connect a client | 卡片标题 | 连接客户端 | |
| Once connected you can access everything available in Console. | 说明 | 连接后，你就可以访问 Console 中提供的所有内容。 | 统一“你” |
| Not installed yet? | 提示 | 还没有安装？ | |
| Download OpenCode | 链接 | 下载 OpenCode | |
| Close guide | 按钮 | 关闭指南 | |
| You can reopen it from the user menu. | 提示 | 可再次从用户菜单中打开。 | |

- Console 的 `.tabs` 组件按英文标签宽度生成按钮和白色活动指示条。翻译后中文标签变窄，按钮仍保留英文宽度；2.3.10 对已翻译的标签组加 `oc-zh-tabs-fit`，把 `button.tab` 改为内容宽度。
- `syncTabIndicator` 读取当前激活标签的 `span`，用 `getBoundingClientRect()` 重算指示条的 `translateX` 和 `width`。只在 `fullPass` 或涉及 `.tabs` 的 `flush` 中执行，不拦截点击，保留 Console 原生的 0.25s 滑动动画。
- 关闭汉化时 `restoreAll` 移除 `oc-zh-tabs-fit` 并恢复英文按钮宽度。实测底部提示文字在英文布局下也会对齐。
- **顶部导航标签的指示条是另一处**（0.2.13）：控制台的 `控制台/模型/订阅/工作区/企业版` 与 App 内的 `动态/Go/模型/提供商/控制/设置` 属于 `div[data-tab-nav] > div[data-tab-nav-scroll]`，指示条是它**第一个子元素** `span[aria-hidden=true]`（1px 高的白色线），并非 `.tabs > button.tab`，所以 2.3.10 的 `syncTabIndicator` 管不到。站点只按英文标签宽度写一次内联 `transform`，译文变窄或 SPA 换页后不重算，于是下划线偏移；0.2.13 新增 `syncNavIndicator`/`syncNavIndicators`/`resetNavIndicators`，用 `x = active.offsetLeft + (label.left - a.left)`、`w = label.width` 写回，原值存 `data-oc-zh-nav-tf`，关闭翻译时写回。维护：官方改版若不再把指示条放在首位，或改用 `aria-current` 之外的方式标记激活，需要同步调整判定。

- 维护：如果 Console 改版后按钮结构不再是 `button.tab > span`，需要同步调整 `hasTranslatedText` 和 `syncTabIndicator` 的目标元素；不要改成固定像素宽度。

### 4.12 Console 营销页导航 / 页脚 / 日期（0.2.11–0.2.12 作用域白名单）

适用范围：`/console/changelog`、`/console/changelog/<slug>` 各版本页（0.2.11），以及 `/console/teams`、`/console/enterprise`、`/console/support`、`/console/integrations`（0.2.12，四页共用同一套 header/footer）。**只译作用域内的导航、页脚、（changelog 的）日期与返回链接**，正文、hero 标题与标签页标题保持英文（引擎 scope 机制，见 `ARCHITECTURE.md` 4b、`reports/11-changelog-scope.md`、`reports/12-marketing-scope.md`）。

| English | 位置 | 译文 | 说明 |
| --- | --- | --- | --- |
| Console | 导航 | 控制台 | 与站内一致 |
| Models / Go / Teams / Enterprise | 导航 | 模型 / Go / 工作区 / 企业版 | `Go` 保留；`Teams` 按既有口径译「工作区」（`terms.json`：产品已把 Team 改称工作区），不写「团队版」 |
| Open Console | 导航按钮 | 打开控制台 | 0.2.12 归一：Console 全站译「控制台」（`terms.json`），旧的「打开 Console」属中英混排，已废弃 |
| Subscriptions | 导航/页脚 | 订阅 | |
| Changelog | 导航/页脚 | 更新日志 | 路径 `/console/changelog` 本身不译 |
| All updates | 详情页返回链接 | 全部更新 | 原文带 `←`，箭头保留 |
| Console docs | 页脚 | 控制台文档 | 0.2.12 归一，旧的「Console 文档」已废弃 |
| Terms of service | 页脚 | 服务条款 | 与 `/legal` 正文不译并存 |
| Privacy policy | 页脚 | 隐私政策 | |
| Contact us / Support / Community | 页脚 | 联系我们 / 支持 / 社区 | |
| Product / Legal / Connect | 页脚栏目标题（`h2`）与 `nav aria-label` | 产品 / 法律 / 连接 | |
| Site navigation / Menu | 无障碍标签 | 站点导航 / 菜单 | 屏幕阅读器可见 |
| Console home / OpenCode Home | 无障碍标签 | 控制台首页 / OpenCode 首页 | 0.2.12 归一；`OpenCode` 作为品牌保留 |
| November 12, 2026 | `<time class="console-changelog-date">` | 2026 年 11 月 12 日 | `datetime` 属性不动 |
| Everything you need to work with AI, in one place. Leading models, simple subscriptions, and team controls like budgets, policies, and SSO. | 页脚品牌长句 | AI 工作所需，一处齐备。领先模型、简单订阅，以及预算、策略、SSO 等团队管控。 | 整句词条；官方改文案则退回英文，不报错 |

- 翻译范围由 `pages.json` 的 `scopes` 决定：`changelog` 用 `header.console-landing-nav`、`footer.console-landing-footer`、`time.console-changelog-date`、`a.console-changelog-back`；`marketing` 只用前两条（四张营销页没有 changelog 日期/返回链接）。往正文里加词条不生效（作用域外不处理）。
- 营销页的 h1、卖点长文、CTA（`Contact sales`、`Start free` 等）保持英文：单词级词库拆译长文会产出「Low-cost 模型」这类夹生结果，所以 0.2.12 把原先整页 `@exclude` 的这四张页改成作用域，而不是开放整页翻译。
- `<html lang>` 保持 `en`、`document.title` 保持英文——这两条是有意为之，不要当缺陷修。
- 只译这四个位置的原因：正文是英文写作（含 `Read more`、版本说明、命令示例），整页汉化会破坏可读性；导航/页脚属于站点外壳，与 Console 其他页面一致才不跳戏。

## 5. 动态内容规则

| 类型 | 英文示例 | 中文示例 | 备注 |
| --- | --- | --- | --- |
| 成员计数 | `5 members` | `5 位成员` | 量词“位” |
| 模型计数 | `12 models` | `12 个模型` | |
| 提供商计数 | `3 providers` | `3 个提供商` | |
| 请求计数 | `1,234 requests` | `1,234 次请求` | |
| Token 计数 | `1,000 tokens` | `1,000 Token` | 用量语境保留 Token |
| 额度计数 | `1,234 credits` | `1,234 点额度` | 现有规则；如需更简洁可改“1,234 额度” |
| 相对时间 | `2 hours ago` | `2 小时前` | |
| 未来时间 | `in 3 days` | `3 天后` | |
| 剩余量 | `5 left` | `剩余 5` | |
| 已用量 | `5 used` | `已用 5` | |
| 金额 + 预测 | `Spent $1,234.56. Forecast $2,345.67 by month end.` | `已花费 $1,234.56。预计月底达到 $2,345.67。` | 金额不变 |
| 周期金额 | `Spent $1,234.56 this week.` | `本周已花费 $1,234.56。` | |
| 单价 | `per 1M tokens` | `每 100 万 Token` | |
| 单价 | `per 1K tokens` | `每 1000 Token` | |
| 比例 | `3 of 10 members` | `3 / 10 位成员` | |
| 百分比 | `50% used` | `已用 50%` | |
| 日期 | `NOVEMBER 14, 2026` | `2026 年 11 月 14 日` | 全大写月份规则 |
| 日期范围 | `Nov 1 – Nov 30` | `11 月 1 日 – 11 月 30 日` | 连接号保留 |
| 更新于 | `Updated 2 hours ago` | `更新于 2 小时前` | |
| 到期 | `Expires Nov 18, 2026` | `2026 年 11 月 18 日到期` | |
| 记录起始 | `Recorded since Nov 18` | `自 11 月 18 日起记录。` | |
| 选择天数 | `1 day selected.` | `已选择 1 天。` | |
| UTC 天数 | `Days in UTC` | `按 UTC 计算的天数` | |
| 标题 | `Add policy \| Controls` | `添加策略 \| 控制` | 标题分隔符保留 |
| 审计路径 | `Models › claude-fable-5 › 已启用` | `模型 › claude-fable-5 › 已启用` | 只译首段 |

## 6. 不翻译清单

### 6.1 品牌/产品

`OpenCode`、`OpenCode Zen`、`Go`、`Go Plus`、`Go Teams`、`OpenCode Go`、`OpenAI`、`Anthropic`、`Google`、`Azure`、`AWS Bedrock`、`Google Vertex AI`、`Claude`、`ChatGPT`、`Codex`、`Gemini`、`DeepSeek`、`Qwen`、`Kimi`、`GLM`、`MiMo`、`MiniMax`、`Muse`、`Beam`、`Big Pickle`、`Nano Banana` 等。

### 6.2 模型名/ID

`Claude Fable 5`、`claude-fable-5`、`gpt-...`、`gemini-...`、`deepseek-...`、`glm-...`、`qwen...`、`kimi...` 等。模型名和 ID 一律保留原文。

### 6.3 用户数据

- 工作区名称：例如 `Personal`。必须与“设置 → 名称”输入框一致。
- 成员名称、邮箱、头像首字母。
- API 密钥名称、标签、成员标签。
- 文件名、仓库名、项目名。
- 用户输入的任何内容。

### 6.4 技术内容

- URL、API 端点、Webhook 地址。
- 代码、命令、CLI 参数：`npx`、`npm`、`/model`、`/models`、`opencode`。
- 环境变量、文件路径、包名：`@ai-sdk/*`。
- ID：`org_...`、`wrk_...`、UUID、请求 ID、模型 ID。
- HTTP 头、JSON 键、日志原文。
- 标准/协议缩写：`API`、`SDK`、`CLI`、`SSO`、`OIDC`、`SAML`、`SCIM`、`MCP`、`OAuth`、`JWT`、`HTTP`、`URL`、`URI`、`JSON`、`YAML`。

### 6.5 单位/货币

- `$`、`USD`、`%`、`1M`、`1K`、`GB`、`MB`、`ms`、`s`、`min`、`h`、`d`。
- 数字、金额、百分比、日期数字不改；只译周围文字。
- `Token` 在用量/价格语境保留英文；在认证语境译“令牌”。

### 6.6 需要判断的词

| 英文 | 保留英文 | 译中文 | 判断依据 |
| --- | --- | --- | --- |
| Personal | 工作区名、名称输入框 | 设置分区标题 | 是否用户数据 |
| Models | 模型名/ID | 导航、表头、路径首段 | 是否 UI 标签 |
| Go | 产品名 | 动词“去/前往” | 当前 UI 基本都是产品名 |
| Token | 用量单位 | 认证令牌 | 是否身份/访问令牌 |
| Console | `OpenCode Console` 品牌 | 普通名词“控制台” | 是否产品全名 |
| Provider | 品牌名的一部分 | 导航/说明 | 是否指服务提供商角色 |
| Personal API keys |  | 个人 API 密钥 | 这里 Personal 是 UI 修饰语 |

## 7. 易错点与歧义处理

| English | 错误译法 | 正确/建议 | 原因 |
| --- | --- | --- | --- |
| Personal (workspace name) | 个人 | Personal | 用户数据；与名称输入框一致 |
| Personal (settings section) | Personal | 个人 | UI 分区标题 |
| Create new workspace... | 创建工作区... | 新建工作区… | 菜单动作；中文省略号 |
| Switch workspace: Personal | 切换工作区：个人 | 切换工作区：Personal | 只译前缀，名称保留 |
| Toggle | 开关 | 切换 | 快捷键描述是动词 |
| Shortcuts | 快捷方式 | 快捷键 | 键盘快捷键 |
| Add card | 添加 银行卡 | 添加银行卡 | 去掉模板产生的空格 |
| Models (nav) | 保留 Models | 模型 | 导航标签 |
| Models › claude... (audit path) | Models › ... | 模型 › ... | 只译路径首段 |
| Go (product) | 去 / 围棋 | Go | 产品名 |
| Go (verb) | Go | 去 / 前往 | 只有明确动词时才译 |
| Token (usage) | 令牌 | Token | 用量单位 |
| Token (auth) | Token | 令牌 | 身份/访问令牌 |
| Credits | 积分 | 额度 | 项目统一“额度” |
| Balance | 额度 | 余额 | 现金余额用“余额” |
| Limit | 限制 | 限额/上限 | 配额用“限额”；最大值用“上限” |
| View | 查看 | 视图 | 名词按钮（成员页“视图”） |
| View details | 视图详情 | 查看详情 | 动词短语 |
| Control | 控件 | 控制 | 页面名“控制” |
| Controls | 控件 | 控制 | 页面名 |
| Reservation | 预订 | 预留 | 资源预留 |
| Policy | 政策 | 策略 | 访问/预算策略 |
| Audit | 审核 | 审计 | 页面名“审计” |
| Activity | 活动 | 动态 | 页面名“动态” |
| Usage | 使用 | 用量 | 页面名“用量” |
| Provider | 提供者 | 提供商 | 统一“提供商” |
| Workspace | 团队 | 工作区 | 旧版布局统一“工作区” |
| Account | 账号 | 账户 | 页面/导航用“账户” |
| General | 通用 | 常规 | 设置标签用“常规” |
| Disabled | 已禁用 | 已停用 | 模型/开关用“已禁用”；凭据/账号用“已停用” |
| Pending | 待定 | 待处理/待验证 | 邀请用“待处理”；域名验证用“待验证” |
| Never | 从不 | 从未/永不过期/从未使用 | 按语境 |
| New | 新 | 新建 | 动作按钮用“新建” |
| Add | 增加 | 添加 | 统一“添加” |
| Remove | 删除 | 移除 | 从列表/成员中移除用“移除” |
| Delete | 移除 | 删除 | 永久删除用“删除” |
| Save | 存储 | 保存 | 统一“保存” |
| Create | 新建 | 创建 | 创建资源用“创建” |
| Edit | 修改 | 编辑 | 统一“编辑” |
| Copy | 拷贝 | 复制 | 统一“复制” |
| Loading... | 加载中... | 正在加载… | 中文省略号 |
| No results | 没有结果 | 无结果 | 简洁 |
| No data | 没有数据 | 暂无数据 | 空状态 |
| Optional | 可选的 | 可选 | 简洁 |
| Required | 必需的 | 必需 | 简洁 |
| Enabled | 启用 | 已启用 | 状态 |
| Disabled | 禁用 | 已禁用 | 状态 |
| Succeeded | 已成功 | 成功 | 简洁 |
| Failed | 已失败 | 失败 | 简洁 |

### 7.1 规则顺序就是优先级（0.2.14 教训）

- `rules.extra.json` 是**有序**的，越靠前的规则越先命中，`trCoreUncached` 命中全覆盖规则即返回（部分命中会继续找，见 `ARCHITECTURE.md` §4c）。
- 加特例规则要先放在通用模板**前面**，否则永远轮不到：`^View more$` 被 `^(?<p0>.+?) more$` 抢到 → 「还有 视图 个」；`^Showing 6 of 29 models$` 被 `^Showing (?<p0>.+?)$` 抢到 → 「显示 6 / 条 模型」。
- 页面把一句拆成多个文本节点时（如「Showing 」+「6」+「 of 」+「29」+「 models」），整句规则无法命中，只能靠词条逐节点拼（`Showing`→显示、`of`→`/`），或写规则时按节点的实际边界来匹配。

### 7.2 型号 + 状态用 preserve 规则（0.2.15）

- `["^(.+?) enabled$", "$1 已启用"]` 这类规则对 `GPT-5 Codex enabled` 无效：捕获段送进残句翻译译不动 → 记 `uncovered` → 整条规则被透明整句机制拒掉。
- 正确写法是给规则加第 3 位 `{ "preserve": true }`（`build-dict.js` 转成 `1`），捕获段原样保留、不参与未译判定：`["^((?=[A-Za-z .\\-]*[A-Z])[\\w.\\- ]*\\d[\\w.\\- ]*) enabled$", "$1 已启用", { "preserve": true }]`。
- 型号是开放集合，不要逐条塞词库。
## 8. 质量检查清单

- [ ] 这是用户数据/专有名词吗？如果是，保留原文。
- [ ] 这句话在页面中的功能是什么（标题/按钮/说明/状态/错误/空状态）？
- [ ] 与相邻菜单/标签的术语一致吗？
- [ ] 人称统一为“你”吗？
- [ ] 标点、省略号、括号、空格正确吗？
- [ ] 动态占位符（`$1`、`{name}`）保留了吗？
- [ ] 金额、日期、百分比、Token 数没有被改错吗？
- [ ] 中文长度是否会导致按钮/表格溢出？
- [ ] 是否与官方 `zh-CN` 词库冲突？如果冲突，是否因为旧版布局的既有术语？
- [ ] 是否需要在 `dict.extra.json` 加精确词条，而不是放宽规则？
- [ ] 是否需要在 `rules.extra.json` 加 `preserve` 规则，避免翻译捕获到的名称？
- [ ] 是否需要在 `main.user.js` 加 skip 选择器，避免翻译动态名称？
- [ ] 构建后是否跑了 `test-rule-index.js`？
- [ ] 安装到“用户1”后是否在真实页面验证？

## 9. 维护流程

1. 发现英文/错译 → 记录页面、路由、位置、英文原文、当前译文、建议译文。
2. 判断是静态 UI 还是动态数据：
   - 静态 UI：在 `audit/src/dict.extra.json` 加精确词条。
   - 动态格式：在 `audit/src/rules.extra.json` 加规则。
3. 如果捕获组是名称/邮箱/ID，给规则加 `{ "preserve": true }`。
4. 如果整个元素是用户数据，给元素加 `data-oc-zh-web-skip`，或在 `audit/src/main.user.js` 加稳定的 `data-funnel`/`data-slot` 选择器。
5. 运行：

   ```powershell
   node audit/scripts/build-dict.js
   node audit/scripts/build-all.js
   node audit/scripts/test-rule-index.js
   ```

6. 安装到“用户1”Tampermonkey：

   ```text
   http://127.0.0.1:8788/build/opencode-console-zh.user.js
   ```

7. 验证：标题、`lang`、悬浮按钮、目标页面、菜单、抽屉、对话框、切回英文再切回中文。
8. 更新 `audit/reports/01-bugs.md`、`04-translation-coverage.md`、`05-testing.md` 和版本快照。

## 10. 标签页标题

### 10.1 问题演进

2.3.5 及以前采用“点击时预写 + MutationObserver 异步翻回”：

- 2.3.1 起在捕获阶段监听导航链接点击，点击时先写目标中文标题（`preemptTitle`）。
- 2.3.2 改为“目标路径 → 标题”的 `TITLE_BY_PATH`，覆盖“用量详情”这类文字与页面名不一致的入口。
- 2.3.3 增加标题锁（`titleLockValue` / `titleLockFrom`），Console 写回父页面标题时不闪回。
- 2.3.4 补 `/activity/overview`、`/providers/connect`。
- 2.3.5 增加 `TITLE_BY_ACTION`，覆盖“连接提供商”“添加策略”“添加预留”“账户设置”“工作区设置”“更新日志”等无 `href` 入口。

这套方案仍有一个根本问题：Console 自己调用 `document.title = "Connect provider | Providers"` 时，英文标题会先提交到页面，脚本随后才通过 MutationObserver 翻回中文。2.3.5 实测“连接提供商”的英文目标标题在 DOM 中停留约 26 ms；即使 rAF 帧通常看不到，浏览器标签栏仍可能捕捉到这次提交，用户会看到英文 → 中文的闪烁。

2.3.6 曾尝试从 Tampermonkey 沙箱直接改 `unsafeWindow.Document.prototype.title`。在 Chrome 154 + Tampermonkey 5.6 的实际环境里，`unsafeWindow` 的 `Document.prototype` 与页面主世界不是同一个对象，页面标题 setter 仍是原生实现，方案无效；该版本仅作为中间试验，没有保留。

### 10.2 主世界同步钩子（2.3.7–2.3.9）

2.3.7 改为“页面主世界钩子 + DOM 事件桥接”：

1. 用 `<script>` 在页面主世界安装钩子，包住页面自己的 `Document.prototype.title` setter。
2. Console 写英文标题时，钩子同步派发 `oc-zh-web-title-request` 事件。
3. 沙箱里的监听器调用 `decideTitle()`，把中文写入 `data-oc-zh-web-title-res`。
4. 钩子读取中文，调用原生 setter；浏览器第一次收到的就是中文，不会产生英文 `document.title` 提交。
5. 无 `href` 的按钮仍由 `TITLE_BY_ACTION` 预写；`titleLockValue` 继续压制父页面标题。
6. 关闭汉化时移除 `data-oc-zh-web-title-enabled`，钩子直接透传英文；重新开启时恢复。

2.3.8 把 `@run-at` 改为 `document-start`，并增加一个只盯 `<title>` 的轻量观察器；正文翻译仍等 `DOMContentLoaded`，避免提前遍历空页面。

2.3.9 在整页加载、`<title>` 尚未解析时先写“OpenCode 控制台”占位标题，同时保存 `titleEn = "OpenCode Console"`，关闭汉化时可还原英文品牌。

### 10.3 实测（“用户1”，真实 Tampermonkey 2.3.9）

| 入口 | `document.title` 变化 | rAF 帧标题 | 结论 |
| --- | --- | --- | --- |
| 提供商 → 连接提供商（`button`） | 三次均为“连接提供商 \| 提供商” | 旧“提供商” → 新“连接提供商” | 无英文标题提交 |
| 动态 → 模型（顶部链接） | 三次均为“模型 \| OpenCode 控制台” | 旧“动态” → 新“模型” | 无英文标题提交 |
| 用户菜单 → 账户设置（整页跳转） | “OpenCode 控制台” → “账户 \| OpenCode 控制台” | 旧“模型” → 新“账户” | 无英文标题提交 |

对照 2.3.5 的“连接提供商”时间线：Console 在 47.1 ms 写入 `Connect provider | Providers`，脚本到 73.2 ms 才翻回中文。2.3.9 不再出现这两个英文 `document.title` 事件。

整页重载仍有一个无法完全消除的窗口：HTML 自带的 `<title>OpenCode Console</title>` 在用户脚本启动前可能显示约 0.22–0.33 s（取决于网络、脚本解析和 Tampermonkey 注入时机），随后立即变成“OpenCode 控制台”。页内路由切换不受这个窗口影响。窗口级证据见 `data/captures/cold-reload-v239-2026-11-20.json`。

### 10.4 维护

- 主世界钩子在 `audit/src/main.user.js` 的 `installTitleBridge()` 内，事件名和属性名都带 `oc-zh-web` 前缀。
- `TITLE` 已加入 `SKIP_TAGS`：标题只能由 `decideTitle()` / `updateTitle()` 处理，避免 `walk()` 直接改 `<title>` 文本导致状态丢失。
- `TITLE_BY_PATH` 负责“路径 → 完整中文标题”；`TITLE_BY_ACTION` 负责“按钮/菜单文字 → 路径”；新增页面或按钮入口时两者要同步维护。
- `titleLockValue` 负责压制 Console 过渡阶段的父页面标题；目标英文标题到达时只提交一次中文。
- 关闭汉化前先移除 `data-oc-zh-web-title-enabled`，再恢复 `titleEn`；否则英文会被钩子再次翻译。
- 如果页面以后加了严格 CSP 阻止内联 `<script>`，主世界钩子会失效，脚本会回退到 MutationObserver 的异步翻译方式；检查 `<html data-oc-zh-web-title-hook="1">` 是否存在即可判断钩子是否安装成功。
- 只对左键、无修饰键、同源、已知路由的链接预写标题；`Ctrl/Cmd+点击`、`target=_blank`、下载链接不处理。

## 11. 当前已知例外/待办

- 更新日志正文是编辑内容，按 2026-11-20 的 11 条翻译；新条目需要补词库。官方 `zh-CN` 词库不包含更新日志正文。
- 工作区名称、成员名称、API 密钥名称等用户数据不翻译；顶部团队切换器已跳过，`Switch workspace: Personal` 只译前缀并保留名称。
- 标签页标题由主世界同步钩子拦截页面写入（`installTitleBridge`），导航点击时仍用 `preemptTitle` / `preemptAction` 预写，`titleLockValue` 压制父页面标题。新增页面要同步维护 `TITLE_BY_PATH`/`TITLE_ROUTE_RE`，新增按钮入口要维护 `TITLE_BY_ACTION`。整页重载的英文 HTML 标题窗口约 0.22–0.33 s，无法由用户脚本完全消除。
- 标签组指示条依赖 Console 当前的 `.tabs > button.tab > span` 结构；如果组件改版导致按钮内出现图标或多个子元素，`hasTranslatedText` 仍能识别译文，但 `syncTabIndicator` 应改为选择文字子元素或退回到按钮本身。禁止用固定宽度补偿。
- 旧版布局与新 Simpler Console 的官方术语不同：旧版用“工作区/提供商/控制/动态”，新版官方用“团队/服务商/管控/活动”；不要混用。
- `Personal` 作为工作区名称保留英文；作为设置分区标题译“个人”。
- `Token` 在用量语境保留英文；在认证语境译“令牌”。
- `Credits` 在本项目译“额度”；`Balance` 译“余额”。
- 日期规则覆盖全大写月份（`NOVEMBER 14, 2026`）；其他日期格式按现有规则。
- 未测试：真实支付/退款、订阅 Go 后的专属页面、成员操作菜单（当前唯一所有者）、通知中心（无内容）。
