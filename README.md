# op-zh-web

OpenCode 网页界面的独立简体中文项目，产物是 Tampermonkey 用户脚本和 Chromium MV3 扩展。不是 pooneyy 原版的更新，使用独立名称、命名空间和存储键，可与原版共存。

## 当前状态

- 运行版本：**0.2.22**（2026-11-25；旧编号 `2.6.0` ≡ 0.2.6）
- 版本号规则：[`audit/VERSIONING.md`](audit/VERSIONING.md)（`0.<major>.<minor>`，小改动加 minor，大改动才动 major）
- 用户脚本：`dist/opencode-console-zh.user.js`
- SHA-256：`88F3B92AD91F67E5E18B037AF7DC51138BC9330F4A5D75B99BB4434EEA5E8D26`（543,940 字节）
- 当前快照：`versions/v0.2.22-shell-gaps/`
- 快照 ZIP SHA-256：`FADC34A36E7D20477772C0A00EC6582BDDAB08250439641785744A1AFA6CF63E`（406 条目，3,095,283 字节）
- 安装状态：本机 Tampermonkey 已覆盖安装 **0.2.22**（2026-11-25，本地 8799 端口供 dist + 人工点 TM 安装页；本机 CDP 仍不可用，见 I-036）。约定：每版收尾必须装到本机 TM（`REQUIREMENTS.md` R-035）。
- 覆盖范围：`opencode.ai/console`（2.3.10 基线）+ `opencode.ai/status`（2.4.0 新增，页面层 dict/rules/pre 三层）+ `opencode.ai/changelog`（0.2.18 新增，营销版更新日志只译站壳、日期与分页）+ **一处作用域白名单**：`/changelog*`（只译顶栏/侧栏/菜单/工具栏/返回/相邻/页脚/日期/分页），正文保持英文（`/console/changelog` 0.2.21 起已改为整页翻译）。四张营销页（`/console/teams*`、`/enterprise*`、`/support*`、`/integrations*`）自 0.2.16 起**整页翻译**。`@exclude` 为 0 条。营销站在 0.2.19 整页纳入 `@match`（共 38 条），但**自带官方中文的路径不翻译**：`/zh/*` 与 `/brand`、`/data*`、`/product*` 等 11 组路径走「语言路由」（中文模式跳官方 `/zh…`，英文模式跳回英文页，保留 query 与 hash），`test-metadata.js` 的 `NATIVE_ZH_SAMPLES` 仍会拦住「既不说要路由也不说跳过」的情况；`/docs` 等文档页与高频变动页同样不汉化。
- 真机回归（2026-11-23，CDP 常驻桥注入 `dist` + 登录态 org 标签页）：顶部标签指示条与中文标签对齐（`/providers` 偏差 < 0.5px）、引导卡第 2 步与「In the app, choose …」全中文、`/models` 空态与 `time` 相对时间中文、国家/地区下拉 246 项全中文、SSO 回调段中文、`/reservations/new` 对话框中文；六条 org 路由复扫 0 条真残留。证据见 `audit/reports/13-app-defects-0.2.13.md`。
- 0.2.22 收口 Console 站壳最后 3 条非专名缺口（需求记录「按原顺序继续」）：`dict.extra.json` 1,011 → 1,014，新增 `exceptions`→例外（`/console/models` 数据管控段链接「默认零保留，例外。」）、`Security Review`→安全审查 与 `Trust Center`→信任中心（`/console/enterprise` 卡片标题与站外链接）。同版完成**营销版 changelog 站壳审计**：按 `pages.json` 的 10 条 scope 根逐文本节点核对 `/changelog` 与 `/changelog/v2.4.1`，scope 内剩下的只有语言名（English/Deutsch/…）、品牌与产品名（GitHub、Anomaly、SDK）和版本号（v2.4.x），全部按设计保留；0.2.20 清单里的 `Like letters?`、`Check out the OpenCode font` 因站点页脚改版已不存在，词库无需再补。词条 5,241 → 5,244、规则 1,030 不变，用户脚本 543,940 字节。真机（TM 0.2.22）：`/console/models` 显示「例外」、`/console/enterprise` 显示「安全审查」「…浏览我们的 信任中心 ，查看安全文档和资源。」；`/changelog` 回归 `lang=en`、title 英文、CJK 300、导航中文。证据见 `versions/v0.2.22-shell-gaps/VERSION.md` 与 `audit/reports/17-marketing-changelog-shell-audit.md`。

- 0.2.21 把 `/console/changelog` 从**作用域白名单**改成**整页翻译**（用户要求「汉化 Console 的 Changelog 页」）：`pages.json` 删掉 scope `changelog`（4 个根：`header.console-landing-nav`、`footer.console-landing-footer`、`time.console-changelog-date`、`a.console-changelog-back`），`scopes` 2 → 1（只剩营销版 `changelog-marketing`），该页恢复「改标题、改 `<html lang>`」；正文 12 条发布说明的标题/摘要/`Read more` 与 5 条图片 `alt` 早在 0.2.12–0.2.15 采集时就写进 `dict.extra.json`，本版只是解除限制，另补 10 条缺词条（`Skip to content`→跳到主要内容等）。词条 5,238 → 5,241、规则 1,030 不变，用户脚本 543,843 字节。真机（TM 0.2.21）：`/console/changelog` 标题「更新日志 | OpenCode 控制台」、`lang=zh-CN`、正文 CJK 698，「控制台新功能 / OpenCode 控制台的产品更新、新功能和改进。/ 2026 年 11 月 14 日 使用微信支付开通 Go / 阅读更多」全部中文。边界：站点以后新发的条目需要补词条。证据见 `versions/v0.2.21-console-changelog/VERSION.md`。
- 0.2.20 修 `gmGet()` 的存储读取优先级（用户报「中文模式下首页仍是英文、按钮是 `EN`」）：`audit/src/main.user.js:2336` 的 `gmGet(key, def)` 以前**先读 Tampermonkey 的 GM 存储**，只要 GM 里是 `false`，即使 `localStorage['oc-zh-web-enabled']` 是 `true`，引擎也按 disabled 启动，界面长期英文；改为**以 localStorage 为准**、`null` 时回退 `GM_getValue`，两边不一致时把 localStorage 的值回写 GM。词条 5,238 / 规则 1,030 不变，用户脚本 543,499 字节。真机（冷启动新标签、未点开关）：`https://opencode.ai/` → `/zh`（`lang=zh-Hans`、h1「开源编程代理」、按钮「中」）。同版交付**英文原文/译文双语导出**工具链：`audit/tools/collect-page-text.js`（利用引擎写在文本节点上的 `__ocEn`/`__ocZh`，一次加载即得 en↔zh 配对）+ `audit/tools/export-source-text.js`（转 Markdown 表与 UTF-8 BOM 的 CSV），产出 `audit/data/captures/source-text-2026-11-23.{json,md,csv}`（22 页、3,106 条、未译 643 条）。证据见 `audit/reports/16-en-source-text-export.md`。
- 0.2.19 新增**官方中文站语言路由**（用户报「首页没汉化」的根治方式）：站点自带 `/zh` `/zh/data` `/zh/product` 等中文版，正确做法不是翻译而是**换页面**。`pages.json` 新增 page `site` + `zhRoutes` 11 条（`/`↔`/zh`、`brand`、`desktop`、`mini`、`mobile`、`press`、`sdk`、`terminal`、`legal` 精确，`/product*`、`/data*` 前缀），`@match` 12 → 38 条；引擎新增「站点语言路由」模块，在**解析期**就 `location.replace`（保留 `search`/`hash`，不会先闪英文），官方中文页只留悬浮开关、不挂观察器也不改 `lang`/标题（否则会把 `zh-Hans` 改成 `zh-CN`、把官方标题写成占位文案）。反向只在**用户点开关**时回英文页——站点自带语言选择器把用户送到 `/zh` 时不会被弹回。`test-guards` 新增 21 条路由单测 + 4 条接线检查（89 → 114 例），当场抓到 `/zh/data/x` 回英文被截成 `/data` 的真实 bug。真机（TM 0.2.19）：`/`→`/zh`（CJK 846）、`/data#geo-breakdown`→`/zh/data#geo-breakdown`（hash 保留）、`/zh/data/reflection/beam-1-0-501b-a23b`↔`/data/reflection/beam-1-0-501b-a23b` 双向正确、`/zh/product` 中文态原地不动且点开关可双向切换、英文模式下直接开 `/zh/product` 不被弹走；`/console/changelog`、`/console/models` 回归正常。另用 CDP **隐身上下文**（不登出、不碰密码）验证 `/console/login` 登出态：标题「OpenCode 控制台」、正文「登录 OpenCode 控制台 / 使用 Google 继续 / 使用 GitHub 继续 / 使用电子邮箱继续 / 还没有账户？/ 创建账户」，完整汉化无缺陷；并用截图复核 0.2.17 的指示条（`translateX(16px) scaleX(25.9271)` 与「动态」标签 `lx=16 lw=25.9` 完全一致）。证据见 `versions/v0.2.19-site-routing/VERSION.md`。

- 0.2.18 新增营销版更新日志（`/changelog` 与 206 个 `/changelog/*` 版本页）的**站壳作用域汉化**：`@match` 8 → 12 条、`pages.json` 新增 page `changelog` 与 scope `changelog-marketing`（10 个根：顶栏、侧栏、菜单抽屉、工具栏、返回、相邻、卡片底、页脚、日期、分页），正文与 `lang`/标题保持英文；词条 5,215 → 5,238（版权页脚 `Brand`→品牌、`Older/Newer updates`、主题/Markdown/字母位置 aria 等），规则 1,011 → 1,030（12 条缩写月份日期、`Page 1 of 21`→「第 1 页，共 21 页」、主题循环三条、`v2.4.0 · Older`、字母位置）；作用域页新增 `scheduleScopeSettle()`（`load` + 800ms 整体回滚重译一次，清掉与水合交错的槽位）。真机（干净窗口单次 CDP 注入）：列表页 `文档 产品 数据 控制台 模型 订阅 企业版`、工具栏 `全部 桌面端 核心 终端 SDK 扩展 订阅`、6 个日期中文、`第 1 页，共 21 页`、`较早的更新 →`；版本页 `2026 年 11 月 23 日`、`← 全部更新`、`v2.3.2 · 较早 → …`、`v2.4.0 在 GitHub 发布 复制链接 分享到 X`；`/console/changelog` 与 `/console/models` 回归正常。证据见 `versions/v0.2.18-changelog-shell/VERSION.md`。

- 0.2.17 修两处「翻译比站点/首帧晚」的时序缺陷：① **首屏英文闪现**——SSR 落地页（`/console`、`/console/models`、`/console/go` 等）的英文 HTML 先被绘制、`boot()` 挂在 `DOMContentLoaded` 太晚，现在 `readyState === "loading"` 时就挂 `MutationObserver`，每个 chunk 的 microtask 里完成翻译（改前 t≈1854 首帧英文 320ms，改后 t≈1083 首帧即中文）；② **顶部指示条停在英文宽度**——旧判定在 SPA 切换瞬间多命中即 `return` 放弃重算，改为先 `aria-current`/`.active` 唯一命中、退回非 inactive 唯一命中，并加 1px 数值容差 + 双 rAF 复核 + `transitionend` 自愈（`/activity` 32/25.9、`/models` 123/25.9 与中文实测一致，手动写回英文几何 1.2s 内自动回正）。词条 5,215 / 规则 1,011 不变，产物 +2,407 字节。证据见 `versions/v0.2.17-timing/VERSION.md`。
- 0.2.16 把四张营销页从「只译站壳」改成**整页翻译**（用户要求正文也要中文）：`pages.json` 删掉 `marketing` scope，`scopes` 只剩 `changelog`；词条 865 → 976（营销四页 103 条整句/片段 + 8 条残留质量），规则 132 → 134（`Expires` 改「有效期至 $1」、月支出整句、型号 `: limited regions` preserve）。未译清单工具的判定口径同步修正（供应商品牌进 `KEEP`、`@ai-sdk/` 这类包名前缀不计、含数字的短串不再算空格毛病），营销四页 actionable 257 → 0。工具侧根治「搞错窗口」：安装/扫描都按 `browserContextId` 选窗口，扫描一次只开 1 个标签。I-007「首屏 1–8s」结案为站点 SPA 启动 + 网络抖动（`reports/15-first-paint-i007.md`）。全量 21 页未译 389 条，其中需处理 43 条全部是 `/console/changelog` 正文（按设计保留）。证据见 `reports/15-first-paint-i007.md` 与 `audit/data/captures/untranslated-0.2.16-full.json`。
- 0.2.15 补齐 `/console/models` 与 `/console/go` 两张功能性页面（不再收进 scope）：词条 854 → 865（hero、三卡片、模型目录脚注、Go 说明段与 FAQ 六问六答、`Start your subscription`、条款尾句，以及 `/console/go` 那条只译了半句的 FAQ 整段），新增两条 **preserve 规则**修掉「型号 + enabled」不译（`GPT-5 Codex 已启用`，`applyRuleWithResidual` 以前把型号记成 `uncovered` 就整条放弃），夹生守卫新增 `isMidSentenceProperNoun`（译文里保留句中专名不算没译完，`test-guards` 89 条）。同时交付**未译清单工具** `audit/tools/inventory-untranslated.js`：按页面/板块导出全部仍是英文的可见文本与属性，JSON + Markdown 双份落盘 `audit/data/captures/`，带品牌/需处理分级与译文质量体检。全量 21 页结果：未译 649 条（品牌/型号 344、需处理 305），非 scope 页面只剩 5 条型号/供应商 `aria-label`/`alt`。证据见 `audit/reports/14-untranslated-inventory.md`。
- 0.2.14 修 `/console/models` 的计数句乱码（截图里的「还有 视图 个」）：根因是通用规则比专有规则先命中——`^(?<p0>.+?) more$` 把 `View more` 当成「数量 + more」，`^Showing (?<p0>.+?)$` 把 `Showing 6 of 29 models` 整句吞掉。`rules.extra.json` 顶部加 8 条专有规则（`^View more$`、`^(?<p0>[\d,]+) more$`、两种 `^Showing …` 整句、`^Other models$`、`^Looking for a monthly subscription\?$`、目录尾注），另补词条 `Showing`/`of` 让拆成五个节点的计数句拼出「显示 6 / 29 模型」。
- 0.2.13 修掉用户截图里的九处缺陷，并按「自带中文的页面不要动」加守卫：① 规则表改为**部分命中不放弃**（以前第一条命中的规则就算捕获槽没译出也直接返回，通用箭头规则因此吞掉 `In the app, choose … → …` 整句）② `looksLikeValue` 收紧成整串锚定（`52m ago` 不再被当成「值」）③ 透明整句拼槽前挡掉邮箱/URL/金额这类值槽（`No policies or reservations apply to …@….` 不再错位）④ 新增指示条重算 `syncNavIndicators`/`syncNavIndicator`/`resetNavIndicators`（站点只按英文宽度量一次，译文变窄或 SPA 换页后不会重算）。词条 `dict.extra.json` 513 → 795（国家/地区全量 `Intl.DisplayNames` + 8 条站点写法手补）、规则 `rules.extra.json` 98 → 108。另外审计确认**只有官方 `/zh/*` 自带简体中文**，它从来不在 `@match` 里，无需移除任何页面；`test-metadata.js` 新增 `NATIVE_ZH_SAMPLES` 守卫，谁把 `/zh/*` 加进 `@match` 就报错。证据见 `audit/reports/13-app-defects-0.2.13.md`。
- 0.2.12 把四张营销页（`/console/teams*`、`/console/enterprise*`、`/console/support*`、`/console/integrations*`）从整页 `@exclude` 迁到同一套作用域机制：`pages.json` 的 `scopes` 新增 `marketing`（8 条 path，只取 `header.console-landing-nav` 与 `footer.console-landing-footer`），`@exclude` 与 manifest `exclude_matches` 双双归零；顺带把 Console 三条词条统一成「控制台」（`Open Console` 打开控制台、`Console docs` 控制台文档、`Console home` 控制台首页）并进术语表。真机（真实 Tampermonkey 0.2.12）四页导航与页脚中文、h1/正文英文、`title`/`lang` 不变。另结案两项遗留：通知中心面板在 Console 里不存在（`[aria-label="通知 alt+T"]` 是 react-aria 的 `aria-live` 提示区）、`/console/login` 需登出且未登录 SSR 只有 `OpenCode Console` 一个词。证据见 `audit/reports/12-marketing-scope.md`。
- 0.2.11 新增**作用域白名单**（引擎 scope 机制）：`audit/src/pages.json` 的顶层 `scopes` 声明「哪些路径 + 哪些选择器」才翻译，`/console/changelog*` 从 `@exclude` 放开后只译 `header.console-landing-nav`、`footer.console-landing-footer`、`time.console-changelog-date`、`a.console-changelog-back`，正文、hero 标题与标签页标题保持英文，`<html lang>` 也不改；作用域外的动态节点由 MutationObserver 过滤掉。构建产出 `globalThis.OPENCODE_ZH_SCOPES`，`test-metadata.js` 校验 scope 必须被 `@match` 覆盖且不被 `@exclude` 吃掉。真机（把 `dist/` 构建注入真实标签页）导航变「控制台/模型/订阅/工作区/企业版」、页脚变「产品/法律/连接」+ 中文链接、日期变「2026 年 11 月 14 日」，正文与 `document.title` 保持英文，关闭再开启切换正常；非作用域页仍整页翻译。证据见 `audit/reports/11-changelog-scope.md`。
- 0.2.10 修掉三处真机可见缺陷：面包屑路径列表（`Models › gemini-decision-1 › Enabled` 只译开头一段）改用新引擎函数 `translatePathList` 逐段翻译；活动流审计日志整行 `aria-label` 由两条新规则接管（前移到规则表最前，避开 `^Updated (.+)$` 抢先）并让夹生守卫放行原文里原样保留的型号名（`isPreservedIdentifier`）；排行榜 `Period: This week, Nov 16 → Nov 22` 收窄旧规则后整串可译。另补 `Chart grouping` → 图表分组。残留复扫：`/activity/audit` 8 条（4 条是中文句里的型号 slug）、`/policies/new` 2 条、`/activity/leaderboard|usage|overview` 各 4 条，全部是按设计保留的工作区名/模型名/快捷键提示。证据见 `audit/reports/10-term-consistency.md`。
- 0.2.9 修掉 `title` 属性长散文未译（`ISSUES.md` I-024）的真实根因：译文里的 `GET`/`BYOK` 被夹生守卫当成“还没译完”，整句退回英文；把 `get/post/put/curl/byok` 加进守卫白名单，另外补 `List price`/`Model type` 词条、放宽 `40B` 这类参数量名字槽，新增可见性残留扫描器 `audit/tools/scan-residue.js`（隐藏 tab 面板不算残留）。
- 0.2.8 修正活动流动作句倒装（`Updated OpenCode` 原被译成“更新于 OpenCode”，现为“更新了”），并让 `build-dict.js` 同一正则来源只保留一条（跳过 58 条官方重复模板，规则 982 → 970）；`test-rules.js` 升级为 9 条带期望值的回归。
- 0.2.7 新增**单实例租约**（`data-oc-zh-web-beat` 心跳，5 秒续租、20 秒失效）：同一页面被两种形态各注入一次时只保留一个悬浮开关。0.2.6 是把旧编号 2.6.0 按新规则改写（新增 `audit/VERSIONING.md`），并放宽“像名字的捕获槽”（`Big Pickle`、`Claude Fable 5.1`、`V2 Turbo` 这类模型名可译，`Included Models`、`Low-cost` 仍放弃），术语门禁基线清零，引擎与状态层补段首注释。
- 2.5.0 新增三道守卫：值守卫（纯数字/日期/价格/ID 不译）、夹生守卫（模板槽像散文就放弃整条规则）、残留英文守卫（整句仍有未译英文则回退原文）；修掉 TM 与扩展并存时开关状态不一致的缺陷。
- 工程结构主体已收口：`pages.json` 单一来源、统一 `build`/`test`/`check`、元数据校验（含 `@exclude` 与 manifest `exclude_matches` 比对）、术语门禁、快照脚本、交接文档。
- `/docs` 文档页明确不汉化。

## 快速开始

```powershell
npm test        # 规则回归、规则索引、元数据、守卫、术语、Status
npm run build   # 词库 -> 校验 -> userscript/扩展/ZIP
npm run check   # node --check + 元数据一致性
```

只依赖 Node ≥18；不需要 `npm install`，没有运行时依赖。

## 目录

| 路径 | 用途 |
| --- | --- |
| `dist/` | 可安装产物，文件名固定不变 |
| `audit/src/` | 引擎、Console 词条/规则、页面清单、Status 页面层 |
| `audit/scripts/` | 构建、校验、测试、词库工具 |
| `audit/tools/` | 本地测试服务器、页面采集、性能探针、CDP |
| `audit/data/` | 页面快照、官方词库、性能证据、未翻译候选 |
| `audit/reports/` | 问题、安全、性能、覆盖、测试详细报告；`README.md` 是索引 |
| `versions/` | 可回退版本快照和 ZIP，只增不改；`README.md` 是索引 |
| `mok-script/` | 原始参考来源，不要覆盖 |

## 文档入口

> 文档不单独放 `docs/`：根目录是总入口，`audit/` 放技术与证据，`versions/` 放快照。这样只有一套索引，避免 `docs/` 与 `audit/` 重复。

按这个顺序读，不需要一次翻完所有报告：

1. [HANDOVER.md](HANDOVER.md) — 交接入口、工作区结构、文档地图、环境、阻塞。
2. [audit/TASKS.md](audit/TASKS.md) — 当前优先级和验收条件。
3. [audit/ARCHITECTURE.md](audit/ARCHITECTURE.md) — 数据流、文件职责、新增页面步骤。
4. [audit/REQUIREMENTS.md](audit/REQUIREMENTS.md) — 历史要求与当前要求。
5. [audit/ISSUES.md](audit/ISSUES.md) — 开放/已解决问题索引。
6. [CHANGELOG.md](CHANGELOG.md) — 版本记录。
7. [audit/RESEARCH.md](audit/RESEARCH.md) — 同类汉化项目调研与取舍。
8. [audit/LOCALIZATION-GUIDE.md](audit/LOCALIZATION-GUIDE.md) — 术语、页面位置、易错点。
9. [audit/README.md](audit/README.md) — `audit/` 源码、脚本、工具索引。
10. [audit/reports/README.md](audit/reports/README.md) — 详细报告索引（按需查阅）。
11. [versions/README.md](versions/README.md) — 版本快照、回退和发版流程。

## 约定

- 注释和文档写给后续 AI/维护者：说明输入、输出、约束和易错点，不写长篇汇报。
- 产物文件名保持 `opencode-console-zh.user.js` / `opencode-console-zh-extension.zip`。
- 不翻译品牌、模型名、模型 ID、邮箱、URL、命令、代码；工作区名（如 `Personal`）保留原文。
- 不在词库、脚本、文档中写入账号、密码、Cookie、API Key。
- 新方案开始前先在 `versions/` 建快照；历史快照不覆盖。
