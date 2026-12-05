# 要求记录

> 记录“用户要什么、为什么、怎么验收”。历史要求不删除；状态变化时更新状态并补证据。
> 优先级：P0 当前版本必须完成；P1 下一批；P2 有余力再做；约束为长期不变。

## 当前要求（2026-11-22）

| ID | 优先级 | 要求 | 验收 | 状态 |
| --- | --- | --- | --- | --- |
| R-020 | P0 | 按「1 上个版本收口 → 4 工程结构与同类项目参考 → 2 Status 汉化 → 3 全站必要汉化」的顺序推进，避免返工；并持续维护版本/要求/问题三类含历史的记录 | `PLAN.md` 的四项对照表与阶段顺序；每个版本节点同步 `CHANGELOG.md`、本文件、`ISSUES.md`、`versions/README.md` | 进行中（1、2 已完成；4 主体完成；3 分析与排除方案已落地 2.5.0，补全部分待定） |
| R-010 | P0 | 先完成 2.3.10 收尾和工程结构优化，再做 Status 汉化和全站分析，避免返工 | 版本记录、要求/问题记录、统一构建/测试入口、页面分层就绪 | 已完成（2.3.10 收尾、工程结构、Status 2.4.0、全站分析报告 08、2.5.0 排除方案均已落地） |
| R-007 | P0 | 增加 `https://opencode.ai/status/` 汉化 | 首屏、事件、说明、进度条提示、动态标题、30 秒刷新后均为中文；关闭可恢复英文 | 已完成（`versions/v2.4.0-status`，测试 37 例 + 覆盖率 218 条；MV3 与 Tampermonkey 真机、30 秒重建、开关均通过，见 `reports/06-install-regression.md`） |
| R-016 | P1 | 分析 `opencode.ai` 除文档外的必要汉化页面 | 输出紧凑表格：路径、类型、优先级、复用词条、风险 | 已完成（`reports/08-site-scope.md`）；用户 2026-11-22 拍板：只译标签、营销长页与 changelog 排除，已落 2.5.0 `@exclude` |
| R-009 | P1 | 定位“首次打开页面 1–8s 加载等待” | 禁用/启用脚本对照；记录 FCP/DCL/LCP、首个中文 mutation、脚本解析/遍历耗时；区分页面自身与脚本 | 已完成（`reports/07-first-load-cost.md`：冷缓存 FCP 7.5s/LCP 11s 由页面约 1MB JS 决定，翻译在 DCL 后 +19ms；未做真正卸载对照） |
| R-021 | P0 | 不破坏页面、不写死易变信息：模型名/工作区名/用量/价格等动态值必须保持原文，页面结构变化时不得输出中英夹生或半句话 | 值守卫、夹生守卫、残留英文守卫的单测（`test-guards.js`）；真机 `/console/*/models` 与 `/status` 无夹生文本 | 已完成（2.5.0 建守卫，0.2.6 放宽名字槽；46 条守卫断言） |
| R-011 | P0 | 增加版本记录、要求记录、问题记录，保留历史信息 | `CHANGELOG.md`、本文件、`ISSUES.md` 可追溯；版本快照有哈希 | 已完成（证据：`CHANGELOG.md`、`ISSUES.md`、`versions/README.md`） |
| R-017 | P0 | 工程结构方便 AI 分析和修改 | 文件职责、数据流、扩展步骤、测试入口集中且简短；关键模块有输入/输出注释 | 已完成（`HANDOVER.md`、`ARCHITECTURE.md`、`pages.json`、统一入口、术语门禁、快照脚本、守卫测试；0.2.6 补齐引擎 15 个段首注释与 `status.js` 归一化/日期/分派注释） |
| R-019 | P0 | 编写交接文档，明确结构、文件夹、接手顺序 | 新 agent 能按 `HANDOVER.md` 的检查清单和文档地图接手；根 `README.md` 可导航 | 已完成 |
| R-022 | P0 | 模型名/产品名不得因“像散文”被整体放弃（`Big Pickle enabled` 应可译），同时不得把真散文当名字放行 | `test-guards.js` 正负用例（`Big Pickle`/`Claude Fable 5.1`/`V2 Turbo` 放行，`Included Models`/`Low-cost` 放弃）；真机 `/models` 读屏标签 50 条中文 | 已完成（0.2.6，`versions/v2.6.0-slot-names/VERSION.md`） |
| R-023 | P0 | 版本号采用 `0.<major>.<minor>`：`0`=未正式发布，`major` 仅大改动才加，`minor` 小改动递增（0–100） | 规则写在 `audit/VERSIONING.md`；`package.json`、`@version`、manifest 三处由 `test-metadata.js` 校验一致；改版本号必须重建产物并留快照 | 0.2.6 起执行（`2.6.0` 仅移动小数点） |
| R-024 | P0 | 同一页面被两种形态各注入一次时，只应出现一个悬浮开关，不得双实例抢翻译 | `<html>` 租约 `data-oc-zh-web-beat` 心跳 5 s / 失效 20 s；`test-guards.js` 的 `isOwnerAlive` 8 条边界 + 3 条 wiring；真机 TM 0.2.7 与 `about:blank` 双重注入均只 1 个开关 | 已完成（0.2.7，`versions/v0.2.7-single-instance/VERSION.md`） |
| R-035 | P0 | 每个版本收尾必须把新构建**覆盖安装**到本机 Tampermonkey（不能只做注入验证），方便用户直接打开页面查看效果 | TM 安装页显示「已安装版本 v<新版本>」且真机页面 `lang=zh-CN`；`HANDOVER.md` 检查清单含此步 | 约束（2026-11-23 需求记录：「之后 每次结束都安装好，方便看」；0.2.13 起执行） |

## 历史要求

| ID | 日期 | 要求 | 验收/证据 | 状态 |
| --- | --- | --- | --- | --- |
| R-001 | 2026-11-19 | 独立重写，可与 pooneyy 原版共存 | 独立 namespace、存储键、按钮 ID；`v2.1.0-standalone` | 已完成 |
| R-002 | 2026-11-19 | 覆盖 Console 导航、表格、表单、弹窗、抽屉、动态内容 | 21 个路由标题中文；主要页面业务文案残留 0 | 已完成 |
| R-003 | 2026-11-19 | 保留品牌、模型名/ID、邮箱、URL、命令、工作区名 | `Personal` 保持原文；词库/扫描规则排除这些内容 | 已完成 |
| R-004 | 2026-11-19 | 一键切换中英文，关闭后恢复英文 | 悬浮按钮、Alt+Shift+Z；只恢复仍为译文的节点 | 已完成 |
| R-005 | 2026-11-20 | 标签页标题不出现英文闪烁 | 2.3.9 页内路由不再提交英文；整页重载仍有 0.22–0.33s HTML 窗口 | 部分完成（已知限制） |
| R-006 | 2026-11-20 | 中文标签组的活动指示条与文字对齐 | 2.3.10 五标签最大偏差 <0.5px | 已完成 |
| R-008 | 2026-11-21 | `/docs` 文档页不汉化 | 不加 `@match`、不加词条 | 约束 |
| R-012 | 2026-11-21 | 产物文件名固定 | `opencode-console-zh.user.js`、`opencode-console-zh-extension.zip` | 约束 |
| R-013 | 2026-11-21 | 不泄露凭据，不操作支付/删除/退出登录 | 词库/脚本/文档无账号、密码、Cookie、API Key；浏览器操作白名单 | 约束（2026-11-22 用户补充，m02860：支付类**入口**可点开查看，不实际付款；到支付中转页/支付界面不注入翻译；删除与退出登录仍不做） |
| R-014 | 2026-11-21 | 只操作 `opencode.ai` 页面 | 不碰其他站点标签页；不关闭/重启浏览器 | 约束 |
| R-015 | 2026-11-21 | Status 动态内容可重译 | 观察器处理 30 秒刷新后的 DOM 重建；aria-label 和标题同步 | 已完成（真机等待 35–40 秒重建后仍全中文，`reports/06-install-regression.md`） |
| R-018 | 2026-11-21 | 同类汉化项目调研，结构可参考 | `audit/RESEARCH.md` 记录项目、结构、取舍 | 已完成 |
| R-025 | 2026-11-22 | 登录后路径覆盖（I-012）：账单、设置、成员、服务账号、安全、隐私、账户、动态、提供商、控制、模型、Go | 逐页实测标题/`lang`/开关/残留；记录缺口与风险 | 已完成（0.2.8，`reports/09-logged-in-coverage.md`；通知中心与 `/console/login` 未验证，支付界面不注入） |
| R-026 | 2026-11-22 | 规则卫生：同一条正则来源只保留一条，倒装与并列替换不再冲突 | `build-dict.js` 用 `seenSources` 去重（跳过 58 条官方重复模板）；`test-rules.js` 改为带期望值的用例，不匹配退出码 1 | 已完成（0.2.8，规则 982 → 970，用例 9 条） |
| R-027 | 2026-11-22 | 长句/悬停说明（`title`、`aria-label`）里的技术缩写（`GET`、`BYOK`）不得被“残留英文守卫”误判成未译，导致整句退回英文；同理 `40B` 这类参数量不得被判成散文 | 译文保留 `GET`/`BYOK` 时整句仍出中文（`hasUntranslatedEnglish` 返回 false）；`nameLikeSlot` 放行 `40B`/`70B`；`test-guards.js` 覆盖正负用例 | 已完成（0.2.9，`cases=64`，`reports/09-logged-in-coverage.md`） |
| R-028 | 2026-11-22 | 面包屑/路径列表（`Models › gemini-decision-1 › Enabled`、`Type, Catalog key, Config key`）整段可译，且原文里原样保留的型号名不算"该译未译" | `translatePathList` 逐段翻译并保留末尾标点；`isPreservedIdentifier` 让型号 slug 不影响夹生判定；`test-guards.js` 6 条新断言 | 已完成（0.2.10，真机 `模型 › gemini-decision-1 › 已启用、…`，见 `reports/10-term-consistency.md` §4.1） |
| R-029 | 2026-11-22 | 活动流审计日志的整行 `aria-label`、排行榜周期区间、策略页花费与适用成员句都必须出中文，不得因通用规则先命中而整条退回英文 | 规则表顺序即优先级（审计规则前移、箭头规则殿后）；`^Period: ([^,→]+)$` 收窄 + 新整串规则；`test-rules.js`/`check-terms` 全绿 | 已完成（0.2.10，真机 `已更新提供商 OpenCode：… 等 8 项，由 …，11 月 20 日 11:27`、`周期：本周，11 月 16 日 → 11 月 22 日`） |
| R-032 | 2026-11-22 | 四张营销页（`/console/teams*`、`/enterprise*`、`/support*`、`/integrations*`）与 Console App 用同一套站壳：导航与页脚中文，正文（h1/卖点/CTA）保持英文；Console 一律译「控制台」，不留中英混排 | 由整页 `@exclude` 改为作用域白名单（`scopes` 新增 `marketing`），`excludes` 归零；三条词条归一（`Open Console`/`Console docs`/`Console home`）并进术语表 | 已完成（0.2.12，`reports/12-marketing-scope.md`；真机四页断言 + changelog/App 回归） |
| R-031 | 2026-11-22 | 营销/文档类页面（`/console/changelog*`）只汉化导航、页脚、日期与返回链接，正文与标签页标题保持英文 | 引擎 scope 白名单：`pages.json` 的 `scopes` 声明路径与选择器，只在作用域内遍历；`document.title` 与 `<html lang>` 不改；作用域外节点由观察器过滤 | 已完成（0.2.11，`reports/11-changelog-scope.md`；真机索引页/详情页断言 + 关闭再开启） |
| R-030 | 2026-11-22 | 术语核查必须以真机渲染为证据，不得按术语清单批量加词；判为合法的语境变体要写进 `also` 而不是强改词库 | 45 条未覆盖术语逐条标注"当前账号是否渲染"；只补 `Chart grouping`；8 条"漂移"判定为合法变体并更正文档 | 已完成（0.2.10，`reports/10-term-consistency.md` §2–§3） |

| R-033 | 2026-11-23 | 用户 9 张截图（m04981–m04997）里的中英混排与错位必须消除：顶部指示条对齐中文标签、引导卡/空态/说明文案全中文、相对时间（`1h ago`/`44m ago`）中文、国家/地区下拉中文、SSO 回调段中文 | 引擎四条（规则部分命中不放弃、`looksLikeValue` 整串锚定、透明整句值槽保护、指示条重算）+ 词条/规则补全 + 真机断言 | 已完成（0.2.13，`reports/13-app-defects-0.2.13.md`；指示条偏差 < 0.5px、246 项国家全中文） |
| R-034 | 2026-11-23 | 站点自带简体中文的页面（如 `https://opencode.ai/zh/data/`）不要译；若发现待译/已译页面自带中文，应移出翻译范围，移出前先存历史快照备份 | 审计确认唯一自带简体中文的是官方 `/zh/*` 站，本来就不在 `@match` 内（无需移除）；`test-metadata.js` 新增 `NATIVE_ZH_SAMPLES` 守卫，`@match` 覆盖 `/zh/*` 即失败 | 已完成（0.2.13，`reports/13-app-defects-0.2.13.md` `7） |
| R-036 | 2026-11-23 | 用户要一份「所有还没有原文中文的英文文本」清单，按页面分板块，JSON 格式，便于分析汉化质量；`/console/models` 与 `/console/go` 是功能性页面（定价、模型目录、FAQ），必须补齐中文而不是收进 scope | 清单工具 `audit/tools/inventory-untranslated.js` 输出 JSON + MD，含 brand/prose/phrase 分级、`scope` 区分、译文质量体检；两页词条补齐、型号+状态用 preserve 规则解决 | 已完成（0.2.14/0.2.15，`reports/14-untranslated-inventory.md`；全量 21 页需处理 305 条，非 scope 仅 5 条） |

| R-037 | 2026-11-23 | 营销页（`/console/teams*`、`/enterprise*`、`/support*`、`/integrations*`）正文也要中文，不能只译站壳；同时文档类页面与高频变动页面不写死进词库（`/docs` 不汉化、changelog 正文保持英文），动态值（模型名、工作区名、用量、价格）必须走规则/保留策略而不是硬编码，避免与站点数据对不上 | `pages.json` 删 `marketing` scope、四页整页翻译（整句/片段词条 103 条）；changelog 留 scope；扫描器把品牌/型号单列一级；动态值用 `looksLikeValue`/`nameLikeSlot`/preserve 规则包裹 | 已完成（0.2.16，`reports/15-first-paint-i007.md`、`audit/data/captures/untranslated-0.2.16-full.json`） |
| R-038 | 2026-11-23 | 需求记录/m07709：① 页面从英文变中文的过程肉眼可见（`/console/models` 首屏英文闪现），Console App 页此前已修好，必须同样处理；② 顶部导航的白色指示条必须与中文标签对齐（截图里「动态」下划线宽度是英文 `Activity` 的量） | 两处都按「让翻译发生在绘制前/让几何在站点写回后被复核」处理：解析期（`readyState === "loading"`）就挂 `MutationObserver`；指示条用 `navActiveTab()` 唯一命中判定 + 1px 容差 + 双 rAF + `transitionend` 自愈；证明方式为 CDP 从 document-start 逐 rAF 采样首帧文本与指示条矩形，真机 TM 复测 | 已完成（0.2.17，`versions/v0.2.17-timing/VERSION.md`：首帧 t≈1083 即中文、`/activity` 32/25.9、`/models` 123/25.9、写回英文几何 1.2 s 自愈） |

| R-039 | 2026-11-23 | 需求记录：「如果 翻译 量 大，就 考虑不翻译，只翻译必要内容（选项 按钮等等，或者是 翻译部分 第 1 页等等）」——营销版更新日志（`/changelog`、`/changelog/*`）只译站壳与必要控件，正文保持英文 | 列表页与版本页的顶栏/侧栏/菜单/工具栏/返回/相邻/卡片底/页脚/日期/分页为中文（`第 1 页，共 21 页`、`较早的更新 →`），`div[data-component="changelog-entry"]` 正文、h1、`<html lang>` 与标签页标题保持英文；`test-metadata.js` 校验 `matches=12, scopes=2` | 2026-11-23 需求记录 | `versions/v0.2.18-changelog-shell/VERSION.md` |

| R-040 | 2026-11-23 | 需求记录：「有 bug https://opencode.ai/ 首页没有汉化」「设置一个功能 在中文 模式下 把 https://opencode.ai/data 页面 重定向到 https://opencode.ai/zh/data/ …… 如果切换 中英文 去重新重定向（不一定是 重定向 ，有比较好的办法就用比较好的办法，注意不用翻译）（注意 保留 页面情况 和参数等等 如 /zh/data/reflection/beam-1-0-501b-a23b -> /data/reflection/beam-1-0-501b-a23b、/zh/data/#geo-breakdown -> /data/#geo-breakdown）」 | 站点自带官方中文的营销页路径**不翻译、改换页面**：`zhRoutes` 11 条，中文模式解析期 `location.replace` 到官方 `/zh…`（保留 query/hash），英文模式只在显式点开关时回英文页；官方中文页只留悬浮开关，不改 `lang` 与标题 | `[metadata] matches=38`；真机 `/`→`/zh`、`/data#geo-breakdown`→`/zh/data#geo-breakdown`、`/zh/data/reflection/…`↔`/data/reflection/…` 双向；`versions/v0.2.19-site-routing/VERSION.md` |
| R-041 | 2026-11-24 | 需求记录：「汉化 https://opencode.ai/console/changelog」——Console 的更新日志页要整页中文，不再只译导航/页脚/日期/返回链接 | `pages.json` 删除 scope `changelog`（`scopes` 2 → 1），页面恢复改标题与 `<html lang>`；正文 12 条发布说明直接用 0.2.12–0.2.15 已入库的整句词条，另补 10 条缺词条；`test-metadata.js` 的 `scopes=1` 断言 | 已完成（0.2.21）：标题「更新日志 | OpenCode 控制台」、`lang=zh-CN`、正文 CJK 698；产物 `934DBB2E…` / 543,843 字节；证据 `versions/v0.2.21-console-changelog/VERSION.md` |
| R-042 | 2026-11-24 | 需求记录 前后：「中文模式下首页仍是英文、按钮是 `EN`」必须根治，不能靠点一次开关救回；并把「页面上仍是英文的地方」导出成表格 | `gmGet()` 改为 localStorage 优先、GM 兜底并回写（`audit/src/main.user.js:2336`）；双语导出工具 `collect-page-text.js` + `export-source-text.js`，产出 `source-text-2026-11-23.{json,md,csv}` | 已完成（0.2.20）：冷启动新标签 `/` → `/zh`（`lang=zh-Hans`）；22 页 3,106 条配对、未译 643；证据 `audit/reports/16-en-source-text-export.md` |

| R-043 | 2026-11-25 | 需求记录/m11648：「回顾上下文 继续完成」→ 按既定顺序第 ③ 项收尾。站壳范围内只要不是专名/品牌/版本号，就必须出中文；同时复核营销版 `/changelog` 站壳是否还有真缺口，避免把「按设计保留」误记成缺陷 | 用采集 JSON（`audit/data/captures/source-text-2026-11-23.json`）与真机双向确认缺口；`dict.extra.json` 补 `exceptions`/`Security Review`/`Trust Center` 三条；`/changelog` 按 `pages.json` 的 10 个 scope 根逐节点复核并记录「无真缺口」结论 | 已完成（0.2.22）：`/console/models` 显示「例外」、`/console/enterprise` 显示「安全审查」「信任中心」、`/changelog` 回归 `lang=en`/CJK 300；词条 5,244 / 543,940 字节；证据 `versions/v0.2.22-shell-gaps/VERSION.md`、`audit/reports/17-marketing-changelog-shell-audit.md` |

## 变更规则

- 新要求先加一行，写清来源日期、优先级、验收方式；不要覆盖旧要求。
- 要求完成时更新状态并指向证据（文件、哈希、测试输出）。
- 与用户确认过的非目标写进 `audit/TASKS.md` 的“已知非目标”，不要反复提出。
