# 任务清单

> 状态：`[ ]` 未开始，`[-]` 进行中，`[x]` 完成。完成时补一行“验收证据”。
> 优先级按用户 2026-11-21 确认：先 1（2.3.10 收尾）和 4（工程结构/调研），再做 2（Status）和 3（全站分析）。
> 顺序建议与阶段划分见 [PLAN.md](PLAN.md)（可调整；完成状态以本文件为准）。

## P0-1 2.3.10 收尾

- [x] 2.3.10 标签组指示条修复
  - 证据：`versions/v2.3.10-tab-indicator/VERSION.md`、`audit/data/captures/tab-indicator-2310-2026-11-20.json`
- [x] 交接文档与索引
  - [x] `HANDOVER.md`、`README.md`、`CHANGELOG.md`
  - [x] `audit/ARCHITECTURE.md`、`TASKS.md`、`REQUIREMENTS.md`、`ISSUES.md`、`RESEARCH.md`
  - [x] `audit/README.md`、`audit/reports/README.md`、`versions/README.md`、`audit/src/status/README.md`
  - 证据：根 `README.md` 的“文档入口”可按顺序导航；`HANDOVER.md` 含工作区树、文档地图、接手检查
- [x] 复核 `versions/v2.3.10-tab-indicator/SHA256SUMS.txt` 与 ZIP 哈希
  - ZIP：`0A80BA9933126D60ADD6933848F1A1E8A2F6B7173A55FF1A2EE000957E8AAD8D`
  - `SHA256SUMS.txt` 321 行；dist 脚本哈希与 `VERSION.md` 一致
- [x] 2.3.10 文档一致性
  - [x] `audit/README.md`、`audit/LOCALIZATION-GUIDE.md`、`versions/README.md` 版本/哈希/文件数一致
  - [x] `05-testing.md` 字节数：2.3.5 = 431,791；2.3.9 = 438,201；2.3.10 = 441,819，已在报告索引注明

## P0-4 工程结构

- [x] 根 `package.json` 脚本
  - `build`、`test`、`check`；只依赖 Node
- [x] 页面清单单一来源
  - `audit/src/pages.json`：控制已启用页面、`@match`、manifest、词条层
  - `audit/scripts/lib/pages.js`：构建/测试共用读取器
  - `audit/scripts/test-metadata.js`：版本、`@match`、manifest、层文件一致性
- [x] 统一入口
  - `audit/scripts/build.js`
  - `audit/scripts/test-all.js`
- [x] 词库/规则分层骨架
  - [x] `audit/src/status/dict.json`（2.4.0 已填 43 条）
  - [x] `audit/src/status/rules.json`（2.4.0 已填 2 条）
  - [x] `audit/src/status.js` 预翻译层（2.4.0 已接入构建）
  - [x] `audit/src/status/README.md`
  - [x] `build-dict.js` 合并已启用页面层并输出 `pageStats`
- [x] 同类项目调研
  - 证据：`audit/RESEARCH.md`
- [x] 统一入口基线（历史记录，2.3.10）
  - `npm test`：4 个测试脚本通过，`[metadata] ok: version=2.3.10, pages=console, matches=4`
  - `npm run build`：userscript 441,819 字节，哈希仍为 `9A8475...`
  - `npm run check`：通过
- [x] 代码注释
  - `build-dict.js`/`build-all.js`/`pages.json`：2.5.0 前补输入/输出与预翻译语义
  - `main.user.js`：0.2.6 补 15 个段首注释（全局状态/规则索引/词库/翻译主链/残句/遍历/分段/整句槽位/属性/标题/开关存储/观察/按钮/启动），并写清 `trCoreUncached` 顺序（预翻译层→单字母跳过→词库→分隔符递归→值守卫→规则）
  - `status.js`：0.2.6 补归一化、日期分支、分派优先级注释
- [x] 术语门禁
  - `audit/data/terms.json`：由 `LOCALIZATION-GUIDE.md` 的「统一译法/不要用」两列生成，228 条（`zh` 首选、`also` 语境变体、`forbid` 禁用译法）
  - `audit/scripts/check-terms.js`：词库键与术语表 `en` 完全相等时校验译法；`--update-baseline` 收缩基线；已接入 `test-all.js`
  - `audit/data/terms-baseline.json`：0.2.6 复核后已清零（8 条曾被当成漂移的术语判定为合法语境变体：`Switch team`、`Paid`、`Capabilities`、`Total`、`No requests`、`System`、`Expires`、`Loading...`，已写进 `terms.json` 的 `also`），此后基线只应随修正收缩
  - 证据（0.2.10 实测）：`[terms] ok: terms=228 dictHits=183 keep=0 violations=0 baseline=0 new=0`；判定过程见 `reports/10-term-consistency.md` §2
- [x] 版本快照脚本
  - `audit/scripts/snapshot-version.js`：`--init` 复制 `audit/src`、`audit/scripts`、`audit/tools`、`audit/data`、`audit/reports`、`dist`、`package.json`、`AUDIT-README.md`、`LOCALIZATION-GUIDE.md`；`--finish` 生成 `SHA256SUMS.txt`（排序、`/` 分隔）与不含顶层目录的 ZIP，并打印产物/ZIP 哈希
  - 证据：临时目录 `--init`/`--finish` 全流程跑通（338 条目 ZIP、无顶层目录、重复 `--init` 按预期拒绝），流程已写入 `versions/README.md`

## P0-2 Status 页汉化（2.4.0）

- [x] 在 `pages.json` 启用 status；同步 `main.user.js` 四条 `@match`
- [x] 静态词条：导航、页脚、图例、服务名、关于本页问答（`src/status/dict.json` 43 条）
- [x] 动态词条：状态标签、事件标题、原因句、恢复/监控提示（`status.js` 的 STATUS/ONGOING/SENTENCES）
- [x] 动态格式：日期、时间区间、时长、速度、计数（`translateDate`/`translatePeriod`/`translateDuration`/`translateSpeed`）
- [x] 属性：`aria-label`、`title`、`placeholder`（走引擎属性通道 + 词条/规则/预翻译）
- [x] 标题：`OpenCode Status` 和 `${headline} · OpenCode Status`
- [x] 关闭汉化恢复英文；30 秒刷新后不残留英文
  - 证据：2026-11-22 CDP 注入回归，`Alt+Shift+Z` 关闭后 `title` 回英文、`lang=en`、图例回英文，再按恢复中文；等 36 秒两次扫描 DOM 均为中文（`versions/v2.4.0-status/VERSION.md`）
- [x] 新增 `test-status.js`（`test-all.js` 发现后自动纳入）
- [x] 构建 2.4.0，生成 `versions/v2.4.0-status/` 快照

验收（CDP 注入 `dist/` 产物，等价 `document-start`；真实 Tampermonkey/MV3 安装仍待验）：
- [x] `/status` 首屏、事件列表、展开“How we measure”、进度条 `aria-label` 均为中文
- [x] 30 秒刷新后新生成的 DOM 仍为中文
- [x] 测试脚本无报错；`test-status.js` 覆盖率 218 条、负向用例不抢 Console 翻译
- [x] Console 主要页面无回归（`/console/.../activity` 注入后标题、文案正常，`OPENCODE_ZH_PRE` 为 0）
- [x] 真机回归发现的三处缺陷已修：`GET /api/status` 被误译、FAQ 第 5 段整句未命中、`OpenCode products` 缺失
- [x] MV3 侧载安装回归（真实 Chrome 154，CDP `Extensions.loadUnpacked`）：Status 全中文、30 秒重建、开关、Console 回归通过，证据 `reports/06-install-regression.md`
- [x] 真实 Tampermonkey 安装回归（Tampermonkey 测试版 v5.6.6242：本地 `http` 提供 `dist` 用户脚本 → TM 弹出更新页 → 点“更新”，2.3.10 → 2.4.0；卸载 MV3 后单独验证 Status 全中文、开关、35 秒重建仍中文）

## P0-5 2.5.0 守卫与路由排除（产物变化版）

- [x] 值守卫：`looksLikeValue` 在词库查询后、规则匹配前拦截数字/日期/价格/百分比/ID/路径等纯值
- [x] 夹生守卫：`unsafeSlot` 判断模板捕获槽是否像散文；不安全则放弃整条规则（含 `slotProse` 标记）
- [x] 残留英文守卫：`hasUntranslatedEnglish` + `sentenceLength`，整句仍含未译英文则回退原文
- [x] `@exclude` 10 条 + manifest `exclude_matches`：`/console/changelog*`、`/console/teams*`、`/console/enterprise*`、`/console/support*`、`/console/integrations*`
- [x] 词条 `Personal`→个人、`Embeddings`→嵌入（词条 4,740）
- [x] 修复存储不一致：`gmSet` 同时写 GM 存储与 localStorage
- [x] 新增 `test-guards.js`（39 条断言）+ `test-metadata.js` 的 `@exclude` 比对；测试脚本 6 → 7 个
- [x] 构建 2.5.0、快照 `versions/v2.5.0-guards/`，ZIP `B44B6BBB…`
- [x] 真机回归（TM 2.5.0）：`/status` 全中文；`/console/*/models`、`/go` 中文；`/console/teams`、`/console/changelog` 保持英文
- [x] 真机回归（MV3 侧载 2.5.0，TM 关闭单实例）：`/models` CJK 141、`/status` CJK 436、两处 `@exclude` 页面 `lang=en` / CJK 0 / 无开关；开关关 → CJK 0、再开恢复、35 秒重建仍中文
- [x] 记录使用约束：TM 与扩展同时启用会双实例注入，只启用一种形态（`ISSUES.md` I-021）
- [x] 剩余三项已在 0.2.6 完成：引擎与 `status.js` 注释、术语基线 8 条清零、模型名槽位放宽（见下文 P0-6）

## P0-6 0.2.6 名字槽放宽与术语收口（产物变化版）

- [x] 新增 `nameLikeSlot`：整段“大写开头或版本号”的词按模型名/产品名放行；`-ed/-ing/-ly`、含连字符/斜杠的仍判不安全
- [x] 版本号 token 允许 `5`、`5.1`、`4.5.2`（`/^[0-9]+(?:\.[0-9]+)*$/`）
- [x] 术语门禁收口：`terms.json` 为 8 条补 `also` 变体并清掉过度 `forbid`，基线 8 → 0，`violations=0`
- [x] `test-guards.js` 39 → 46 条（`Big Pickle`、`Claude Fable 5`、`Claude Fable 5.1`、`Claude Haiku 4.5`、`V2 Turbo` + 两条负例）
- [x] 引擎 15 个段首注释 + `status.js` 归一化/日期/分派注释（见 P0-4）
- [x] 构建 0.2.6（词条 4,740、规则 982、用户脚本 477,559 字节）、快照 `versions/v2.6.0-slot-names/`，ZIP `E1C5C451…`
- [x] 真机回归（TM 0.2.6）：`/models` CJK 233、读屏标签 50 条全中文（`Beam 已启用`/`Big Pickle 已启用`/`Claude Fable 5.1 已启用`）；`/status` CJK 436；`/console/teams`、`/console/changelog` 不翻译
- [x] 真机回归（MV3 侧载 0.2.6，TM 关闭单实例）：`/models` CJK 233、`/status` CJK 436、`/console/teams` lang=en/CJK 0；开关关 → 回英文，再开恢复
- [x] 记录使用约束：卸载/停用不会清掉已打开页面里已注入的实例，实例数要在新加载页面数 `#oc-zh-web-toggle`
- [ ] 观察项（未定论）：MV3 单跑时读屏标签曾出现首屏窗口期漏译（手动改一次即被译），TM 下未复现，视觉不可见，暂按低优先级

## P0-7 0.2.7 版本编号规范与单实例租约（产物变化版）

- [x] 版本编号改制并写成规范：`audit/VERSIONING.md`（格式 `0.<major>.<minor>`，`major` 仅在重写/机制级改动时进位，`minor` 每次小改动 +1、范围 0–100，满 100 进位；同步 6 处 + `test-metadata.js` 校验）
- [x] 旧编号整体迁移：2.6.0 → 0.2.6（同一份构建，只改版本串），0.2.6 → 0.2.7；历史快照目录名不改
- [x] 单实例租约：`<html>` 属性 `data-oc-zh-web-beat` 心跳（`HEARTBEAT_MS=5000`）+ `OWNER_STALE_MS=20000` 失效接管；`claimInstance()` 抢不到就整实例退出
- [x] 启动顺序：`whenDocumentElement` 回调最前面先 `claimInstance()`，再 `startEarlyTitle()`/`DOMContentLoaded`/`boot()`
- [x] `test-guards.js` 46 → 57 条（`isOwnerAlive` 8 条边界 + 3 条 wiring）
- [x] 两个悬浮开关的根因定位：不是重复建按钮，而是 TM 0.2.7 与 MV3 **2.6.0 旧构建**各注入一次（旧构建无租约）
- [x] 真机回归（TM 0.2.7）：`/status` 开关 1 个、`beat` 每 5 秒续租；关→英文/`lang=en`/CJK 0/`localStorage`=false，再开恢复；35 秒重建仍全中文；`about:blank` 双重注入仍 1 个开关
- [x] 构建 0.2.7（用户脚本 479,634 字节、`39DA9739…`）、快照 `versions/v0.2.7-single-instance/`，ZIP `5869A01C…`
- [x] 环境侧：MV3 旧构建在 `chrome://extensions` 停用（Chrome 的“移除”要原生确认框，CDP 点不了）；本机只保留 TM 0.2.7

## P1 首次打开 1–8s 加载等待

- [x] 复现并记录：页面、网络、是否首次、是否启用脚本（见 `reports/07-first-load-cost.md`）
- [~] 对照：禁用脚本 / 启用脚本（用「首个中文 − DCL」代理，+14~+56 ms；真正卸载对照需重启浏览器，未做）
- [x] 指标：`responseEnd`、FCP、DCL、LCP、首个中文时间（`boot`/`fullPass` 内部打点需改产物，留待下一版）
- [x] 区分 Console 与 `/status`（`reports/07-first-load-cost.md` 两张表：Console 冷缓存 FCP 7.5 s / LCP 11 s；Status 热缓存 FCP 1.2 s）
- [x] 结论：冷缓存 FCP 7.5 s / LCP 11 s，约 1 MB JS、约 140 KB/s；翻译在 DCL 后 +19 ms，脚本不是秒级来源
- [x] 脚本侧占比低（几十毫秒），不做词库拆分等大改

登记位置：`audit/reports/01-bugs.md` 4.9、`audit/reports/03-performance.md` 6（第 6 项）、`audit/ISSUES.md` I-007。

## P0-8 登录后路径覆盖（I-012，0.2.8）

- [x] 探测账单、设置、成员、服务账号、安全、隐私、账户页：标题/lang/开关全部正常，文案基本全中文
- [x] 探测动态（`/console/workspace` → `/console/org_…`）、提供商、控制、模型、Go：只剩品牌名、模型名/ID、工作区名 `Personal`
- [x] 记录缺陷并修复：活动流 `Updated OpenCode` → `更新于 OpenCode`、`Created kiznd@outlook.com` → `kiznd@outlook.com创建`（动作句倒装）。日期形态单独一条规则，其余走 `更新了/创建了`；`build-dict.js` 增加“同一正则来源只保留最先出现的一条”（跳过 58 条官方重复模板，规则 982 → 970）
- [x] `test-rules.js` 从打印样例改成 9 条带期望值的回归（含两条倒装用例），不匹配退出码 1
- [x] 支付入口：控制台内自绘弹窗（银行卡/Link/支付宝/UPI/微信支付）→ 选银行卡跳 `checkout.stripe.com`；脚本 `@match` 不含该域，**支付界面不注入**；未提交任何表单
- [x] 报告 `reports/09-logged-in-coverage.md`
- [x] 通知中心面板：**不存在该 UI**——`[aria-label="通知 alt+T"]` 是 react-aria 的 `aria-live="polite"` 提示区（`data-react-aria-top-layer`，空内容），不是铃铛按钮，所以点矩形/按 `Alt+T` 都不会出面板。逐页扫 `/models`、`/activity`、`/billing`、`/`：`use[href*="notif"]` = 0、`[class*="notif"]` = 0、全站 `aria-label` 无铃铛（0.2.12 结案，见 `reports/12-marketing-scope.md` §6）
- [x] `/console/login`：未登录 SSR（`fetch` 带 `credentials: 'omit'`）200 / 7,549 字节，去标签后纯文本只有 `OpenCode Console`——登录表单全由 JS 渲染，静态壳无可译文案；登录态访问会 302 到 `/console/<org>`，要验证必须登出，维持「不做」（0.2.12 记录）

## P0-9 0.2.9 长散文定位与白名单修复（产物变化版）

- [x] 定位 I-024 根因：两句原文在官方词库里**已有中文**，卡在残留英文守卫——译文里的 `GET`/`BYOK` 不在 `KEEP_WORDS`，被判"还没译完"，`trTrimmed` 整句退回英文
- [x] `KEEP_WORDS` 补 `get/post/put/curl/byok`；小写散文（`发送 get 请求`）仍按夹生守卫拦截
- [x] 词条 `List price` → 标价、`Model type` → 模型类型（词条 4,740 → 4,742）
- [x] `nameLikeSlot` 放行"数字 + 1–3 个字母"的参数量（`40B`/`70B`），修 `Flint 40B enabled`
- [x] `test-guards.js` 增 7 条断言，`cases=57 → 64`
- [x] 新建 `audit/tools/scan-residue.js`：逐路由采样并落盘可见英文残留，加 `checkVisibility()` 过滤（隐藏 tab 面板不计）
- [x] 评估 Console 整句预翻译层（`src/console.js`）后回退：根因是白名单而非缺层，避免多一层维护面
- [x] 构建 0.2.9 + TM 真机复验（activity 残留 25 → 11、models 105 → 5、`/status` 回归）+ 快照 `v0.2.9-whitelist`
- [x] 注释：段首/关键路径已在 0.2.6 补齐，函数级按需补（不再单独排期）
- [x] 「8 条术语漂移」结论更正：0.2.6 已判为合法语境变体、基线清零；本文件与 `PLAN.md` 里的过期表述在 0.2.10 修正（见 P0-10）

## P0-10 0.2.10 术语核查与真机残留修复（产物变化版）

- [x] 术语门禁复核：`[terms] terms=228 dictHits=183 violations=0 baseline=0 new=0`；8 条"漂移"确认为合法语境变体，只改文档表述（`TASKS.md`、`PLAN.md` D2）
- [x] 45 条未覆盖术语逐条核查：2 条已有覆盖，其余按页面归组用真机扫描确认；多数需账单/发票/服务账号/模型详情数据才渲染，当前账号看不到 → 只补 `Chart grouping` → 图表分组，其余记为"无法在当前账号验证"
- [x] 面包屑路径列表：新增引擎函数 `translatePathList`（含 `›` 时按顶层逗号切列表、逐段 `trCore`、译不出的句子段整串放弃、用顿号连接），并删除 `^Models › (.+)$` 与 `^Providers › (.+)$` 两条只换开头的规则
- [x] 审计日志整行 `aria-label`：两条规则前移到 `rules.extra.json` 最前（避开 `^Updated (.+)$`／`^Created (.+)$` 抢先），夹生守卫新增 `isPreservedIdentifier` 放行原文里的型号名
- [x] 排行榜周期：`^Period: (.+)$` 收窄为 `^Period: ([^,→]+)$`，新增 `^Period: (?<p0>.+?), (?<p1>.+)$`、12 条短日期、通用箭头规则
- [x] 策略页：新增 `applies to all N members and service accounts` 与 `can spend up to … a month combined across all spend` 两条规则
- [x] `test-guards.js` 增 6 条断言 + `trDictOnly` 词库桩，`cases=64 → 70`
- [x] 构建 0.2.10（词条 4,743、规则 975、用户脚本 484,312 字节）+ TM 真机复扫五条路由 + 快照 `versions/v0.2.10-pathlist/`
- [x] 报告 `reports/10-term-consistency.md`
- [x] 下一项（0.2.11 完成，见 P0-11）：`/changelog` 与各版本页只译导航/页脚/日期

## P0-11 0.2.11 引擎作用域白名单与 /console/changelog（产物变化版）

- [x] 引擎 scope 机制：`pages.json` 顶层 `scopes`（`paths` 支持结尾 `/*`，`scope` 为 CSS 选择器数组）；`main.user.js` 新增纯函数 `scopePathMatches`/`activeScope` 与运行时 `refreshScope`/`inScope`/`walkScopeRoot`/`walkScope`
  - 作用域页只走 `walkScope(null)`、不调 `updateTitle()`、`setLanguageTag(false)`（`<html lang>` 保持 `en`）；`decideTitle` 与 `startEarlyTitle` 占位标题都不写；`flush` 丢弃作用域外变更、只下探命中选择器的子树
  - 证据：`audit/reports/11-changelog-scope.md` §3
- [x] 配置：`scopes` 一条 `changelog`（`/console/changelog`、`/console/changelog/*`）→ `header.console-landing-nav`、`footer.console-landing-footer`、`time.console-changelog-date`、`a.console-changelog-back`；`excludes` 10 → 8，`main.user.js` 头部删两行 `// @exclude`
- [x] 构建/测试接线：`lib/pages.js` 导出 `scopeEntries`、`build-all.js` 产出 `globalThis.OPENCODE_ZH_SCOPES`、`test-metadata.js` 校验 scope 覆盖关系（指标加 `scopes=1`）、`test-guards.js` 增 11+4 条断言（`cases=70 → 85`）
- [x] 词条 503 → 512：`All updates`、`Console docs`、`Privacy policy`、`Subscriptions`、`Terms of service`、`Console home`、`Menu`、`Site navigation`、页脚品牌长句
- [x] 真机验证（注入 `dist/` 构建到真实标签页）：索引页/详情页导航+页脚+日期全中文，正文含中文 `<p>` = 0，`document.title` 与 `lang` 未变；`Alt+Shift+Z` 关→回滚、再开→恢复；作用域外注入不被译；`/activity/audit` 仍整页翻译
- [x] 构建 0.2.11（词条 4,752、规则 975、`matches` 8、`excludes` 8、用户脚本 488,573 字节）+ 快照 `versions/v0.2.11-scope/`
- [x] 记录：`reports/11-changelog-scope.md`、`ISSUES.md` I-026 结案、`REQUIREMENTS.md` R-031、`PLAN.md` D10 + E1、`ARCHITECTURE.md` §4b、`LOCALIZATION-GUIDE.md` §4.12
- [x] 其他营销页开 scope：用户批准后由 0.2.12 完成（见 P0-12）
- [x] 通知中心面板与 `/console/login`：0.2.12 查清结案（见 P0-8 两条与 `reports/12-marketing-scope.md` §6）


## P0-12 0.2.12 营销页作用域与两项遗留结案（产物变化版）

- [x] 四张营销页（`/console/teams*`、`/enterprise*`、`/support*`、`/integrations*`）由整页 `@exclude` 迁到作用域：`pages.json` 的 `scopes` 新增 `marketing`（8 条 path），`scope` 只用 `header.console-landing-nav` 与 `footer.console-landing-footer`（四页共用同一套站壳类名，实测一致）
- [x] `excludes` 8 → 0、`main.user.js` 删掉 8 行 `// @exclude`；manifest `exclude_matches` 8 → 0（1,401 → 954 字节）
- [x] 词条归一：`Open Console` → 打开控制台（新增）、`Console docs` → 控制台文档、`Console home` → 控制台首页；词条 4,752 → 4,753
- [x] 术语表：`terms.json` 新增上述三条（带 `forbid`），228 → 231，`[terms] violations=0`
- [x] 测试：`[metadata] version=0.2.12 … excludes=0, scopes=2`、`[guards] cases=85`、`[test-rule-index] rules 975 checks 5859750 failures []`、7 脚本全绿；`node --check` 通过
- [x] 真机（真实 Tampermonkey 0.2.12，非注入）：四页导航/页脚/aria-label 全中文，h1 与正文英文，`main` 内中文元素数 = 0，`document.title` 与 `lang` 未变；`/console/changelog` 与登录后 `/console/<org>` 回归正常；作用域页开关切换与持久化正常
- [x] 遗留结案：通知中心面板不存在（是 `aria-live` 提示区）、`/console/login` 需登出且静态壳只有 `OpenCode Console` 一个词（证据见 `reports/12-marketing-scope.md` §6）
- [x] 记录：`reports/12-marketing-scope.md`、`ISSUES.md` I-012 收尾、`REQUIREMENTS.md` R-032、`PLAN.md` D11、`ARCHITECTURE.md` §4b、`LOCALIZATION-GUIDE.md` §4.12、`CHANGELOG.md` 0.2.12、`versions/v0.2.12-marketing/`
- [x] 构建 0.2.12（词条 4,753、规则 975、`matches` 8、`excludes` 0、用户脚本 488,495 字节）+ 快照 `versions/v0.2.12-marketing/`
- [ ] 开放（未排期）：首屏 1–8s（I-007，脚本侧只占几十毫秒）、`/console/login` 登出态验证（需用户配合）、官方改版后营销页站壳类名变化需复核
## P0-13 0.2.13 App 九项缺陷与「自带中文页面」守卫（产物变化版）

- [x] 引擎①规则部分命中不放弃：`trCoreUncached` 里 `var partial = null`，命中但 `rr.uncovered` 时 `if (!partial) partial = rr; continue`，全覆盖才立即返回；循环末尾回退 `partial`（旧行为「第一条命中即返回」让通用箭头规则吞掉 `In the app, choose …` 整句）
- [x] 引擎②`looksLikeValue` 整串锚定：`/^[\d.,]+\s*(tok|tokens|k|m|ms|s|min|hr|h|d)$/i`，`52m ago` 不再被当值
- [x] 引擎③透明整句值槽保护：`processTransparentSentence` 拼槽前对每个槽跑 `looksLikeValue`，命中即 `return false`（修 `No policies or reservations apply to …@….` 错位）
- [x] 引擎④顶部指示条重算：`NAV_TF_ATTR = "data-oc-zh-nav-tf"` + `syncNavIndicator(scroll)` / `syncNavIndicators()`（在 `flush` 末尾）/ `resetNavIndicators()`（关闭时写回原 `transform`）；公式 `x = active.offsetLeft + (label.left - a.left)`、`w = label.width`
- [x] 词条：`dict.extra.json` 513 → 795（国家/地区全量 `Intl.DisplayNames` + 8 条站点写法手补 + 引导卡整句/`In the app, choose`/`No models match your search or filter.`/`Extension`/`Choose who this extension is reserved for.`/`No API keys`/`Members create…`/SSO 长段）
- [x] 规则：`rules.extra.json` 98 → 108（`models? can't be matched` 含单数、`No policies or reservations apply to …`、`s/m/h/d/w/mo/y ago` 七条）
- [x] 自带中文审计：`/status` CJK 0、`/console` 0、`/console/changelog` 0，只有官方 `/zh/data` 1085；官方 `/zh/*` 不在 `@match` 内 → 无需移除页面、无需改匹配范围
- [x] 守卫：`test-metadata.js` 新增 `NATIVE_ZH_SAMPLES` + `wildcardToRegExp` 比对，`@match` 覆盖到 `/zh/*` 直接 fail
- [x] 真机（注入 `dist` 到登录态标签页，注入前三步见 `reports/13` `6.2）：指示条 `157.375 / 38.8854`（原 `198.375 / 59.0833`）、`/activity` `16 / 25.927`、引导卡整句、`/models` 空态、`time`「1 小时前」、国家 246 项、SSO 段、预留对话框、六路由复扫 0 条真残留
- [x] 测试：7 脚本全绿，`[metadata] version=0.2.13 … excludes=0, scopes=2`、`[guards] cases=85`、`[terms] terms=231 violations=0`、`[test-rule-index] rules 985 failures []`
- [x] 构建 0.2.13（词条 5,034、规则 985、用户脚本 502,455 字节）+ 快照 `versions/v0.2.13-app-defects/`
- [x] 记录：`reports/13-app-defects-0.2.13.md`、`ISSUES.md` I-027/I-028/I-029、`REQUIREMENTS.md` R-033/R-034、`PLAN.md` D12、`ARCHITECTURE.md` 版本行与 `4c、`CHANGELOG.md` 0.2.13
- [x] 安装：本机 Tampermonkey 已覆盖安装 0.2.13（`127.0.0.1:8798` 静态服务 + TM 更新页「更新」，TM 报「已安装版本 v0.2.13」）；真机 `lang=zh-CN`、`/providers` 指示条 `157.375 / 38.8854`、刷新后保持。按 `R-035` 此后每版收尾都装到本机 TM
- [ ] 开放（未排期）：首屏 1–8s（I-007）、`/console/login` 登出态验证、官方改版后 `[data-tab-nav-scroll]` 与 `header.console-landing-nav` 类名复核

## P0-14 0.2.14 / 0.2.15 计数句乱码、models·go 补齐、未译清单工具

- [x] 0.2.14 计数句乱码：`rules.extra.json` 顶部 8 条专有规则（`^View more$`、`^(?<p0>[\d,]+) more$`、两种 `^Showing … models$` 整句、`^Showing ([\d,]+)$`、`^Other models$`、`^Looking for a monthly subscription\?$`、目录尾注整句）——根因是通用模板 `^(?<p0>.+?) more$` / `^Showing (?<p0>.+?)$` 抢先命中
  - 证据：夹具 `.tmp/fixture2.html` 三种拆分结构都得「显示 6 / 29 模型」；真机 `/console/models` 出「查看更多」
- [x] 0.2.14 拆节点计数句：补词条 `Showing` → 显示、`of` → `/`（站点把 `Showing 6 of 29 models` 拆成五个文本节点，整句规则拆不回）
- [x] 0.2.14 价格句：`^Other models: …$`（前置）、`^(.+): (\$[\d,.]+) \(([\d.]+)%\)\.$`、12 条 `^Example usage totals …$`
- [x] 0.2.15 交付未译清单工具 `audit/tools/inventory-untranslated.js`：21 条默认路由、`--route`/`--org`/`--wait`/`--out`/`--merge`；输出 `audit/data/captures/untranslated-<日期>.json` + `.md`；`kind` 分 brand/prose/phrase；`scope` 路由正文不计缺陷；`qualityIssues` 做译文体检
  - 证据：`audit/reports/14-untranslated-inventory.md` §2、§4
- [x] 0.2.15 `/console/models` 与 `/console/go` 补齐中文（不收进 scope）：`dict.extra.json` 854 → 865（hero、三卡片、目录脚注、Go 说明段与 FAQ 六问六答、`Start your subscription`、条款尾句、`/console/go` 那条只译半句的 FAQ 整段）
- [x] 0.2.15 型号 + 状态通用修法：两条 preserve 规则（`rules.extra.json` 132 条，规则第 4 位写 `{ "preserve": true }`，`applyRuleWithResidual` 直返捕获段），修掉 60 余条 `GPT-5 Codex enabled`
  - 证据：夹具 `.tmp/fixture3.html` 5 例全对，`Two-factor authentication enabled` 保持英文（无数字不命中）
- [x] 0.2.15 夹生守卫 `isMidSentenceProperNoun(word, source)`：句中专名（`Benefits of models in Console` 的 `Console`）原样保留不算没译完；`test-guards.js` `cases=85 → 89`
- [x] 0.2.15 清单口径修正：跳过 `org-switcher`/`avatar-v2`/`translate=no` 子树与 `/model` 斜杠指令；`KEEP` 加 `beam/anomaly/youtube`；型号判定允许单 token 带数字 → `/console/<org>/models` 需处理 98 → 0
- [x] 全量复扫（21 页，`--wait 9000`）：未译 649 条、品牌/型号 344、需处理 305（其中 300 条是 5 个 scope 路由按设计保留的正文），非 scope 页只剩 5 条型号/供应商 `aria-label`/`alt`
- [x] 测试：7 脚本全绿（`[metadata] version=0.2.15 … scopes=2`、`[guards] cases=89`、`[terms] terms=231 violations=0`、`[test-rule-index] rules 1009 failures []`）
- [x] 构建 0.2.15（词条 5,104、规则 1,009、用户脚本 513,575 字节）+ 快照 `versions/v0.2.15-inventory/`
- [x] 安装：`node audit/tools/install-tm.js --force` 覆盖安装本机 TM，回读「已安装版本 0.2.15」（R-035）
- [x] 记录：`reports/14-untranslated-inventory.md`、`CHANGELOG.md` 0.2.14/0.2.15、`README.md`、`HANDOVER.md`、`ISSUES.md` I-030/I-031、`REQUIREMENTS.md` R-036、`PLAN.md` D14、`ARCHITECTURE.md` §4e
- [ ] 开放（未排期）：首屏 1–8s（I-007）、`/console/login` 登出态验证、官方改版后的类名复核（`[data-tab-nav-scroll]`、`header.console-landing-nav`）

## P0-16 0.2.16 营销页整页翻译、I-007 结案、扫描器口径

- [x] 营销页去 scope：`pages.json` 删掉 `marketing` 整块（teams/enterprise/support/integrations 各含 `/*`），`scopes` 只剩 `changelog`；营销页改成整页翻译（长文按整句词条，不靠单词拆译）
- [x] 词条：`dict.extra.json` 865 → 976（营销四页 103 条 + 残留质量 8 条：`Connect your own providers, …`、`Workspace budget`、`Set a default monthly budget …`、`All the features in Console …`、`SCIM 2.0 adds …`、`Set monthly limits in US dollars …`、`Get help`、`Connect your providers`）
- [x] 规则：`rules.extra.json` 132 → 134。`^Expires (.+)$` 由 `$1 到期` 改 `有效期至 $1`（原来会产出「11 月 2 日 到期」这种夹生串）；新增月支出动态规则 `^Spending grows to (\$[\d,.]+), then a month-end forecast crosses the (\$[\d,.]+) workspace budget on (.+)\.$`；新增型号元信息 preserve 规则 `^([A-Z][A-Za-z0-9 .\-]{1,40}): limited regions$` → `$1：仅限部分地区`
- [x] 扫描器口径：`KEEP` 增补集成/供应商品牌 `alibaba baseten chutes cohere nvidia z.ai datadog figma gmail linear notion sentry zai ai-sdk hy4 hy`；cjk-spaced 判定排除含数字的串（`11 月 2 日` 合法）；新增 `pkgLike = /^@[\w.-]+\/?$/`（`@ai-sdk/` 原样保留，曾造成 teams 页 18 条假 actionable）；token 级新增 `modelMeta`（`X: limited regions` 归 brand，正文字符串与属性两处都加）
- [x] 复扫收敛：营销四页 actionable 180+29+30+18=257 → 0（r2 → r3 → r4 三轮，可疑译文 11 → 0）；`/console/go` 1 → 0、`/console/<org>/go` 2 → 0
- [x] 全量 21 页清单（交付件）：`audit/data/captures/untranslated-0.2.16-full.json` + `.md`，totals `{pages:21, untranslated:389, branded:346, actionable:43, scopePages:1, quality:1}`；43 条 actionable 全部是 `/console/changelog` 正文（scope 按设计保留），其余 20 页 actionable 0
- [x] 工具窗口感知（根因：`Target.createTarget` 不带 `browserContextId` 会落到最后聚焦的窗口，用户同时开两个 Chrome 配置时会装错/扫错）：`install-tm.js` 与 `inventory-untranslated.js` 新增 `pickContext()`（按「opencode.ai/console + 中文标题」打分）、`--context` 覆盖；`inventory-untranslated.js` 另加 `navigateTab()`，一次扫描只开 1 个标签
- [x] I-007 结案：`reports/15-first-paint-i007.md`。开/关翻译的 FCP 差 ±50 ms；关掉汉化后同一页仍能 1384 → 6860 ms 漂移（DCL 9069 ms）；中文早于 FCP。结论「不是脚本导致」，不拆词库
- [x] 测试：7 脚本全绿（`[metadata] version=0.2.16 … excludes=0 scopes=1`、`[guards] cases=89`、`[terms] terms=231 violations=0`、`[test-rule-index] rules 1011 matches 988 failures []`、`[status] cases=37`）
- [x] 构建 0.2.16：词条 5,207、规则 1,011、`dictBytes 401,857`、`totalBytes 529,202`；`install-tm.js --force` 装进用户窗口（`C39F65AC…`），回读 `0.2.16`
- [x] 类名复核（2026-11-23 真机）：`[data-tab-nav-scroll]` 在 `/console/<org>/go` 仍为 1 个且 `data-oc-zh-nav-tf` 已写入（指示条重算生效）；`header.console-landing-nav` 与 `footer.console-landing-footer` 在 `/console/teams` 各 1 个，`lang=zh-CN`、`hook=true`、正文含「在团队中管理智能体」→ scope 选择器仍有效，无需改代码
- [ ] 开放：`/console/login` 登出态验证（需用户配合登出；未登录 SSR 只有 `OpenCode Console` 一个词，表单全 JS 渲染）

## P0-17 0.2.17 首屏闪现与指示条时序（用户新反馈）

- [x] 需求记录/m07709：① `/console/models` 的标签与页面从英文变中文肉眼可见，Console App 页此前已修好；② 截图中「动态」下方白色指示条宽度≈英文 `Activity`
- [x] 根因 1 · 首屏：落地页是 SSR 英文 HTML，`boot()` 挂在 `DOMContentLoaded`，首帧已经绘制 → 英文可见约 320 ms（CDP 逐 rAF 采样 t≈1854 英文、t=2174 中文）
- [x] 根因 2 · 指示条：站点 SSR 写入英文几何（`activity translateX(16px) scaleX(47.25)`、`models translateX(128.771px) scaleX(45.6042)`）；旧 `isActive` 三条件并列，SPA 切换瞬间多命中 → `if (active) return;` 放弃重算，永久停在英文宽度；且站点会在我们写完后用 rAF 再写一次
- [x] 修 1：`whenDocumentElement` 里 `if (enabled && document.readyState === "loading") startObserver();`（解析期挂 MutationObserver）
- [x] 修 2：新增 `navActiveTab()`（`aria-current`/`.active` 唯一命中优先 → 非 inactive 唯一命中 → 多命中返回 `null`）、`parseNavTransform()`、`scheduleNavVerify()`（双 rAF）、`boot()` 捕获阶段 `transitionend` 复核；`syncNavIndicator` 改 1px 容差
- [x] 真机复测：`/console/models` 首个有内容帧 t≈1083 即中文（CJK 507），无英文帧；`/activity` 32/25.9、`/models` 123/25.9 与中文实测一致；手动写回 SSR 英文几何 1.2 s 内自动回正
- [x] 测试：7 脚本全绿（`[metadata] version=0.2.17 … scopes=1`、`[guards] cases=89`、`[terms] terms=231 violations=0`、`[test-rule-index] rules 1011 matches 988 failures []`、`[status] cases=37`）；`node --check` 通过
- [x] 构建与安装：词条 5,215 / 规则 1,011、`dictBytes 401,946`、`totalBytes 531,698`；`install-tm.js --context C39F65AC…` → 回读 `0.2.17`
- [x] 快照：`versions/v0.2.17-timing/`（398 文件、`SHA256SUMS.txt` 399 条）、ZIP `07E95209…`（400 条目，2,921,461 字节）
- [ ] 开放：`/console/login` 登出态验证（需用户配合登出）

## P0-18 0.2.18 营销版 /changelog 站壳作用域（用户新反馈）

- [x] 需求记录：「如果 翻译 量 大，就 考虑不翻译，只翻译必要内容（选项 按钮等等，或者是 翻译部分 第 1 页等等）」→ 营销版更新日志只译站壳、日期、分页，正文英文保留
- [x] 页面清单：`pages.json` 新增 page `changelog`（4 条 matches：http/https 与 www 变体，覆盖 `/changelog` 与 `/changelog/*` 共 206 个版本页）与 scope `changelog-marketing`（10 个根：顶栏、侧栏、菜单抽屉、工具栏、返回、相邻、卡片底、页脚、`time[datetime]`、分页 `nav[data-component="changelog-pages"]`）
- [x] `@match` 8 → 12 条；`@description` 补「changelog 只译站壳与日期，正文保持英文」
- [x] 词条：`dict.extra.json` 5,215 → 5,238（`Open menu`、`Secondary`、`More updates`、`Filter by area`、`All areas`、`Core`、`RSS feed`、`Watch releases on GitHub`、`Follow @opencode on X`、`Press`、`Brand`→品牌、`release on GitHub`、`Share on X`、`Older updates`→较早的更新、`Newer updates`→较新的更新、`Theme and view`、`Language`、`View this page as Markdown`、`OpenCode wordmark letters`、四条 `Status: …` 整句、字标拖拽说明长句）
- [x] 规则：`rules.extra.json` 1,011 → 1,030（12 条缩写月份日期 `^NOV (\d{1,2}), (\d{4})$` → `$2 年 11 月 $1 日`、`^(v[\d.]+) · Older$`/`Newer$`、`^Language: (?<p0>.+)$`、主题循环三条、`^([a-z]), position (\d+) of (\d+)$`、`^Page (\d+) of (\d+)$` → `第 $1 页，共 $2 页`）
- [x] 状态链接踩坑：`^Status: (?<p0>.+)$` 贪婪规则会把 sr-only 文本与 aria-hidden 的「Status」拼成 `Degraded performanceStatus`，再按源长度比例切成「状态：Degraded performanceS」+「tatus」；删掉该规则，改为四条整句词条（整句查不到时逐节点翻译）
- [x] 引擎：`scheduleScopeSettle()`（只在 `SCOPE_SEL` 存在时，`load` 后 800ms 执行 `restoreAll()` + `setTitleBridgeEnabled(true)` + `fullPass()` + `syncNavIndicators()` + `updateTitle()`，同任务同步执行不产生中间态绘制）
- [x] 真机（干净窗口单次 CDP 注入）：列表页侧栏 `文档 产品 数据 控制台 模型 订阅 企业版`、工具栏 `全部 桌面端 核心 终端 SDK 扩展 订阅`、6 个日期 `2026 年 11 月 23 日`、分页 `第 1 页，共 21 页` + `较早的更新 →`、主题按钮 `跟随系统主题。切换到浅色主题`、Markdown 链接 `以 Markdown 查看此页面`、字标 `字母 o，第 1 个（共 8 个）`、页脚 `社区 更新日志 新闻 品牌 法律 English 状态：性能下降 ©2026 Anomaly`
- [x] 真机（版本页 `/changelog/v2.4.0`）：`2026 年 11 月 23 日`、`← 全部更新`、`v2.3.2 · 较早 → GPT-6.2 Prompt Caching`、`v2.4.0 在 GitHub 发布 复制链接 分享到 X`；h1 `Built-In Desktop Browser`、`lang=en`、标签页标题不动
- [x] 回归：`/console/changelog` 导航/日期中文、h1 与标题英文；`/console/models` 整页中文（CJK 550 / len 1959，标题「模型 | OpenCode 控制台」）
- [x] 测试：7 脚本全绿（`[metadata] ok: version=0.2.18, pages=console,changelog,status, matches=12, excludes=0, scopes=2`、`[guards] cases=89`、`[terms] terms=231 violations=0`、`[test-rule-index] rules 1030 matches 988 failures []`、`[status] cases=37`）
- [x] 构建与快照：词条 5,238 / 规则 1,030、`dictBytes 404,372`、`totalBytes 536,156`；`versions/v0.2.18-changelog-shell/`（398 文件、`SHA256SUMS.txt` 399 条）、ZIP `27715F6C…`（400 条目，2,928,663 字节）
- [x] 记录：README / CHANGELOG / HANDOVER / versions/README / TASKS / ISSUES（I-033）/ REQUIREMENTS（R-039）/ PLAN（D17）/ ARCHITECTURE（§4b 作用域清单 + scheduleScopeSettle）
- [ ] 开放（未排期）：`/console/login` 登出态验证（需用户配合登出）；本机 TM 在独立窗口不注入（根因未定，Chrome 154 + TM Beta 兼容性可疑）；营销版正文与 `Improvements/Fixes` 折叠组按设计保留英文

## P0-19 0.2.19 官方中文站语言路由（用户新反馈）

- [x] 需求记录 四项：① 「https://opencode.ai/ 首页没有汉化」② 「/console/login 登出态验证」③ 「中文模式把 /data 换到 /zh/data，切换中英文跟着换，保留页面情况与参数」④ 「0.2.17 首屏与指示条可以截图试试」
- [x] 站点事实核实：opencode.ai 自带官方多语言站（`[data-component="language-picker"]` 含 /zh /zht /ko /de /es /fr /it /da /ja /pl /ru /uk /ar /no /br /th /tr）；sitemap-pages.xml 392 条里 zh 路由 10 条 + 导航另有 /zh/data、/zh/legal；**没有中文**的是 /changelog、/console/*、/docs、/font、/status → 首页与 /data 的正确做法是**整页换语言**而不是翻译（同时解掉 ① 与 ③）
- [x] 页面清单：`pages.json` 新增 page `site`（dict/rules/pre 均 null）与顶层 `zhRoutes` 11 条（`/`↔`/zh`、brand、desktop、mini、mobile、press、sdk、terminal、legal 精确；`/product`、`/data` 为 prefix 保留子路径）；`@match` 12 → 38 条（13 条路径 × opencode.ai / www，脚本生成，勿手写）
- [x] 引擎：新增「站点语言路由」模块（`routeHits`/`isZhPath`/`hasNativeZh`/`nativeZhPage`/`siteLangTarget`/`routeSiteLanguage`）。中文模式命中英文路径 → **解析期** `location.replace(target + search + hash)`；英文模式只在显式点开关时回英文页（`if (!explicit && isZhPath(path)) return false;` 保护站内语言选择器）；官方中文页 `boot()` 早退只留开关，解析期观察器 / `startEarlyTitle` / 标题桥 / `fullPass` / `scheduleScopeSettle` / keydown·click 监听 / `pushState` 包装全部跳过
- [x] 修两处真实缺陷：① `boot()` 只挡 `fullPass`，其余监听仍安装 → 官方中文页上 SPA `pushState` 触发 `fullPass()` 把 `lang=zh-Hans` 改成 `zh-CN` 并整页重翻；② 入口无条件 `startEarlyTitle()` 在无标题时写占位「OpenCode 控制台」，把官方 /zh/data 标题改坏
- [x] 构建：`build-all.js` 新增 `routeBundle`（`globalThis.OPENCODE_ZH_ROUTES`，插在 `local.js` 之后、`scopeBundle` 之前，userscript 与 content.js 两处模板），build 日志新增 `routes: 11`
- [x] 测试：`test-metadata.js` 的 `NATIVE_ZH_SAMPLES` 硬断言改为「命中时 `isZhPath || routedPath`」并校验每条 route 两侧都在 `@match` 覆盖内；`test-guards.js` 新增 `/*@@ROUTES_BEGIN@@*/`~`/*@@ROUTES_END@@*/` 区间 + 21 条单测 + 4 条接线检查（89 → 114 例），当场抓到 `/zh/data/x` 回英文被截成 `/data` 的真 bug（`rest.slice(r.zh.length)` → `path.slice(r.zh.length)`）
- [x] 真机（TM 0.2.19）：`/`→`/zh`（lang zh-Hans、h1「开源编程代理」、CJK 846）；`/data#geo-breakdown`→`/zh/data#geo-breakdown`（hash 保留、h1「模型数据」、CJK 534）；`/zh/data/reflection/beam-1-0-501b-a23b`↔`/data/reflection/beam-1-0-501b-a23b` 双向正确；`/zh/product` 中文态原地不动、点开关→`/product`（h1 Product）再点回；英文模式直接开 `/zh/product` 不被弹走
- [x] 需求 ②：`/console/login` 登出态用 CDP **隐身上下文**验证（不登出、不碰密码）：`lang=zh-CN`、标题「OpenCode 控制台」、正文「登录 OpenCode 控制台 / 使用 Google 继续 / 使用 GitHub 继续 / 使用电子邮箱继续 / 还没有账户？/ 创建账户」→ 完整汉化无缺陷；未登录 SSR 壳仅 7,513 字节、可见文本只有 `OpenCode Console`（表单是客户端渲染）
- [x] 需求 ④：CDP `Page.captureScreenshot`（`shot-activity-0219.png` 1521×881）复核 0.2.17 —— 顶部导航「动态 Go 模型 提供商 控制 设置」全中文，指示条 `translateX(16px) scaleX(25.9271)` 与「动态」标签 `lx=16 lw=25.9` 完全一致；像素扫描白条 52 设备像素（dpr=2 → 26 CSS px）吻合
- [x] 回归：`/changelog` 站壳中文（CJK 300、title/正文英文）、`/console/models` 整页中文（CJK 518、lang zh-CN）
- [x] 测试：7 脚本全绿（`[metadata] ok: version=0.2.19, pages=console,changelog,status,site, matches=38, excludes=0, scopes=2`、`[guards] cases=114`、`[terms] terms=231 violations=0`、`[test-rule-index] failures []`、`[status] cases=37`）
- [x] 构建与快照：词条 5,238 / 规则 1,030 不变、`dictBytes 404,372`、`totalBytes 542,979`、`routes 11`；`versions/v0.2.19-site-routing/`（398 文件、`SHA256SUMS.txt` 399 条）、ZIP `1C3ECCA2…`（400 条目，2,939,029 字节）
- [x] 安装：`node audit/tools/install-tm.js --force` → `verifiedInstalled 0.2.19`
- [x] 记录：README / CHANGELOG / HANDOVER / versions/README / TASKS / ISSUES（I-035）/ REQUIREMENTS（R-040）/ PLAN（D18）/ ARCHITECTURE（新增「站点语言路由」段）
- [ ] 开放（按设计保留）：官方中文页自身的漏译片段（如 `/zh/data` 表格表头 Model / Released / Days live）不补——用户明确要求这些页面「不用翻译」；站内 SPA 软导航（客户端 `pushState`）不触发路由跳转，只有整页加载时生效

## P0-20 0.2.20 gmGet 读取优先级 + 英文原文双语导出

- [x] 用户反馈「中文模式下首页/控制台仍是英文、按钮显示 `EN`」；根因：`audit/src/main.user.js:2336` 的 `gmGet(key, def)` 旧实现优先读 Tampermonkey 的 GM 存储，GM 里是 `false` 时即使 `localStorage['oc-zh-web-enabled']` 为 `true` 也按 disabled 启动，只能点一次开关救回
- [x] 修法：localStorage 优先，`null` 时回退 `GM_getValue`；两边不一致时把 localStorage 的值回写 GM（`if (typeof GM_getValue === "function" && GM_getValue(key, null) !== ls) GM_setValue(key, ls);`）
- [x] 真机（冷启动新标签、未点开关）：`https://opencode.ai/` → `/zh`（`lang=zh-Hans`、h1「开源编程代理」、按钮「中」）
- [x] 用户要「把英文原文导出成表格」→ 新增 `audit/tools/collect-page-text.js`（页面函数 `globalThis.__ocCollectPageText()`，读引擎写在文本节点上的 `__ocEn`/`__ocZh`，一次加载即得 en↔zh 配对；按最近 h1–h3 分板块、按 landmark 分组，另采 `title`/`placeholder`/`aria-label`/`alt`）与 `audit/tools/export-source-text.js`（Markdown 表 + UTF-8 BOM CSV）
- [x] 落盘 `audit/data/captures/source-text-2026-11-23.{json,md,csv}`：22 页、3,106 条 en/zh、未译 643（498 条专名/型号/价格串应保留、99 条 `/changelog` 营销正文按设计保留、22 条 `/console/changelog` 正文是真缺口、24 条零散单词）
- [x] 阻塞记录：本机 Chrome 无 `--remote-debugging-port`（`DevToolsActivePort` 端口失效、`/json/version` 404），CDP 常驻桥 `/targets` 503 → `install-tm.js` 与 CDP 注入不可用，安装改为「本机 HTTP 供 dist + 人工点 TM 安装页」；页面读写统一用 `dsh-chrome-use` 的 `chrome_*`
- [x] 记录：CHANGELOG（0.2.20 段）、`audit/reports/16-en-source-text-export.md`

## P0-21 0.2.21 /console/changelog 整页翻译

- [x] 需求记录：「汉化 https://opencode.ai/console/changelog」
- [x] 根因不是缺词条：该页在 `pages.json` 是作用域白名单（4 个根：`header.console-landing-nav`、`footer.console-landing-footer`、`time.console-changelog-date`、`a.console-changelog-back`）
- [x] 改动：删掉 scope `changelog`（`scopes` 2 → 1，只剩 `changelog-marketing`），该页恢复改标题与 `<html lang>`；`dict.extra.json` 1,001 → 1,011（新增 `Skip to content`→跳到主要内容、`Create your own API keys`、`Members and service accounts are now in Settings`、`See your workspace at a glance with Activity`、`Go Teams subscription in the Anomaly workspace, …` 等 10 条）
- [x] 版本号 0.2.20 → 0.2.21（`main.user.js` 头 `// @version` 与 `package.json`）
- [x] 构建：`matches 38`、`scopes ['changelog-marketing']`、`routes 11`、`dictBytes 404,996`、`totalBytes 543,843`、词条 5,241 / 规则 1,030
- [x] 测试：7 脚本全绿（`[metadata] ok: version=0.2.21 … scopes=1`、`[guards] cases=114`、`[terms] terms=231 violations=0`、`[test-rule-index] checks 6190300 failures []`、`[status] cases=37 coverage=218`）
- [x] 真机（TM 0.2.21）：`/console/changelog` 标题「更新日志 | OpenCode 控制台」、`lang=zh-CN`、正文 CJK 698 / 总长 1,192；「控制台新功能」与 12 条发布说明全中文（「2026 年 11 月 14 日 使用微信支付开通 Go」「阅读更多」）
- [x] 快照：`versions/v0.2.21-console-changelog/`（404 文件、`SHA256SUMS.txt` 405 条）、ZIP `28115DD0…`（406 条目，3,095,604 字节）
- [x] 记录：README / CHANGELOG / HANDOVER / versions/README / TASKS / REQUIREMENTS（R-041）/ PLAN（D19）/ ARCHITECTURE（§4b 改为一条 scope）/ reports（16 号）
- [ ] 开放：`/console/changelog` 站点以后新发的条目需补词条；`/changelog` 营销版正文仍按设计保留英文

## P0-22 0.2.22 站壳收尾：3 条非专名 + /changelog 站壳复核

- [x] 需求记录/m11648：「回顾上下文 继续完成」→ 按 ① 术语 ② `/changelog` 导航层 ③ 遗留项 的顺序做第 ③ 项
- [x] 营销版 `/changelog` 站壳复核：按 `pages.json` 的 10 个 scope 根（`header[data-component=topbar]`、`header[data-component=sidebar]`、`[data-component=site-menu-sheet]`、`div[data-component=changelog-toolbar]`、`nav[data-slot=entry-nav]`、`nav[data-component=changelog-neighbours]`、`footer[data-slot=meta]`、`footer[data-component=site-footer]`、`time[datetime]`、`nav[data-component=changelog-pages]`）逐节点核对 `/changelog` 与 `/changelog/v2.4.1`
  - 结论：**无真缺口**。scope 内只剩语言名（English/Deutsch/Español/Français/Italiano/Dansk/Polski/Norsk/Português (Brasil)/Türkçe）、品牌与产品名（GitHub、Anomaly、SDK）、版本号（v2.4.1 等），全部按设计保留
  - 0.2.20 清单里的 `Like letters?`、`Check out the OpenCode font` 已因站点页脚改版为字母拖拽小游戏而消失（引擎已译「拖动字母即可移动。使用键盘时，按空格拾起字母…」），不属于缺口
- [x] Console 站壳真缺口 3 条（采集 JSON 与真机双向确认）：`/console/models` 的 `exceptions`、`/console/enterprise` 的 `Security Review` 与 `Trust Center`
- [x] 改动：`audit/src/dict.extra.json` 1,011 → 1,014（`exceptions`→例外、`Security Review`→安全审查、`Trust Center`→信任中心）；版本号 0.2.21 → 0.2.22
- [x] 构建（`node audit/scripts/build.js`）：词条 5,244 / 规则 1,030 / `matches 38` / `scopes ['changelog-marketing']` / `routes 11` / `dictBytes 405,093` / `totalBytes 543,940`
- [x] 测试：7 脚本全绿（`[metadata] ok: version=0.2.22 … scopes=1`、`[guards] cases=114`、`[terms] terms=231 violations=0`、`[test-rule-index] checks 6190300 failures []`、`[status] cases=37 coverage=218`）
- [x] 真机（TM 0.2.22）：`/console/models` 链接「例外」、`lang=zh-CN`、CJK 521；`/console/enterprise` 卡片「安全审查」+ 链接「信任中心」+ 句内「…浏览我们的 信任中心 ，查看安全文档和资源。」、CJK 547；`/changelog` 回归 `lang=en`、标题英文、CJK 300、导航中文
- [x] 快照：`versions/v0.2.22-shell-gaps/`（404 文件、`SHA256SUMS.txt` 405 条）、ZIP `FADC34A3…`（406 条目，3,095,283 字节）
- [x] 记录：README / CHANGELOG / HANDOVER / versions/README / TASKS / REQUIREMENTS（R-043）/ PLAN（D20）/ ARCHITECTURE / reports（17 号）
- [ ] 开放：`/changelog` body 顶部 `Skip to content` 在 scope 外，按当前设计保持英文；站壳内语言名/品牌/版本号按设计不译
## P1 全站非文档页面汉化分析

- [x] 用 `sitemap-pages.xml` / `console/sitemap.xml` / `data/sitemap.xml` 生成页面清单（2040 条，按路由归组：`audit/data/captures/site-scan-2026-11-22/route-groups.json`）
- [x] 排除 `/docs`（独立 sitemap）；`/data/*` 详情页确认已有官方中文，不纳入
- [x] 标注：官方 `zh-Hans` 是否存在、是否营销页、是否需要登录（`/zh` 覆盖 10 个产品路由 + data；`/zh/changelog`、`/zh/font`、`/zh/console` 回退英文）
- [x] 输出紧凑表格：路径、类型、优先级、复用词条、风险 → `reports/08-site-scope.md`
- [x] 结论：官方 zh 已覆盖的英文页不必再译；**Console 营销页 27 个路由半译**（已 `@match`，残留 22–124 条/页 + 碎片误译），需在"补全页面层"与"`@exclude` 排除"之间定方案；`/changelog` 可只译导航层
- [x] 用户已拍板（2026-11-22，m01696）：**不补全营销长文，改为排除**；登录后 App 内页（`/console/<org>/{activity,go,models,providers,controls,settings…}`）仍翻译。落地在 0.2.6：`pages.json` 顶层 `excludes` 10 条（changelog/teams/enterprise/support/integrations × opencode.ai 与 www），`build-all.js` 写入 manifest `exclude_matches`，`test-metadata.js` 校验集合一致

## P2 真实环境回归

- [x] Chrome DevTools MCP 接通：改为桥脚本 + `--wsEndpoint`（读 `DevToolsActivePort`），`list_pages` / `evaluate_script` 实测可用；另有自建常驻 CDP 桥 `127.0.0.1:8797`（supervisor 托管），见 `reports/06-install-regression.md`、`ISSUES.md` I-008
- [x] Tampermonkey 安装 2.4.0，确认版本、大小、启用状态（TM 仪表盘：2.4.0，370 KB，1 分钟前更新）
- [x] MV3 侧载 2.4.0，确认 match 生效、开关、30 秒重建
- [x] 扩展侧载 `dist/extension/`，确认 manifest 匹配 `/status`（MV3 侧载真实回归，`reports/06-install-regression.md`）
- [x] 关闭汉化、恢复英文、`lang` 恢复（TM 与 MV3 两种形态各测一次，`reports/06-install-regression.md`）
- [x] 悬浮按钮在 Status 页不遮挡关键内容（右下角固定，回归时确认可见且不盖数据区）

## 已知非目标

- `/docs` 文档页不汉化。
- 不替换 OpenCode 官方 `zh-Hans` 语言切换。
- 不翻译品牌、模型名、模型 ID、邮箱、URL、命令、代码。
- 不操作支付、订阅、删除、退出登录。
  - 2026-11-22 用户补充（m02860）：支付类**入口**可以点开看显示，但不实际付款；到支付中转页/支付界面时不注入翻译（脚本本就只 `@match` `opencode.ai`）。删除、退出登录仍不做。
