# 路线（2026-11-22，第 2 版）

> 这份文件回答三件事：用户最初的四项任务各自做到哪一步、下一步按什么顺序动手、每个版本节点必须补哪些记录。
> 完成状态以 [TASKS.md](TASKS.md) 为准，需求以 [REQUIREMENTS.md](REQUIREMENTS.md) 为准，问题以 [ISSUES.md](ISSUES.md) 为准。
> 调整规则：前提变了先改这里再动手；不在计划未更新的情况下偷偷改优先级。

## 0. 四项任务对照（用户 2026-11-22 重申的原始指令）

原话要点：「1、做好上个版本的工作（整理完成，上个版本） 2、在新版本中添加 https://opencode.ai/status/ 的汉化 3、分析 https://opencode.ai/ 整个网页还有哪些必要的汉化（文档页面除外） 4、优化工程结构，搜索其他汉化脚本/插件开源项目参考」，并指定「优先 1 和 4，之后再看 2、3，避免返工」，另要求「添加版本记录、要求和问题的记录（含历史）」。

| # | 任务 | 状态 | 证据 | 剩余 |
| --- | --- | --- | --- | --- |
| 1 | 上个版本（2.3.10）整理收口 | ✅ 完成 | `versions/v2.3.10-tab-indicator/`、`HANDOVER.md`、`README.md`、`CHANGELOG.md` | 无 |
| 4 | 工程结构优化 + 同类项目参考 | ✅ 完成（2.5.0 守卫/排除管路 + 0.2.6 注释与术语收口） | `pages.json` 单一来源、`build.js`/`test-all.js`、`check-terms.js`（参考 github-chinese 的术语门禁机制）、`snapshot-version.js`、`PLAN.md`、`RESEARCH.md`；0.2.6 补引擎 15 个段首注释与 `status.js` 注释 | 懒加载只在有数据时做（§7 暂缓） |
| 2 | Status 页汉化 | ✅ 完成（2.4.0） | `versions/v2.4.0-status/`、`reports/06-install-regression.md` | 无（MV3 与 Tampermonkey 均已真机回归） |
| 3 | 全站必要汉化分析 | ✅ 完成（2.5.0 落地排除方案） | `reports/08-site-scope.md`、`audit/data/captures/site-scan-2026-11-22/`、`@exclude` 10 条 | Console 营销页补全（可选，见 §6） |
| — | 版本/要求/问题记录（含历史） | ✅ 持续维护 | `CHANGELOG.md`、`REQUIREMENTS.md`（R-001–R-021）、`ISSUES.md`（I-001–I-020）、`versions/README.md` | 每个版本节点按 §1 补一次 |

当前顺序判断：四项均已在 2.4.0/2.5.0/0.2.6 落地。2.5.0（2026-11-22）收掉 4 的守卫/排除管路与 3 的排除方案；0.2.6（2026-11-22）收掉 4 的注释与术语基线，并把「模型名是否放宽」的取舍一次做完，避免再改一次产物。

## 1. 记录维护规则

- **版本号**：遵循 [`VERSIONING.md`](VERSIONING.md)（`0.<major>.<minor>`，小改动加 `minor`、大改动才动 `major`），改版本号时同步 `package.json`、`@version`、产物与 6 处文档。（每个版本节点必做）

一次版本节点必须同时留下六处痕迹，缺一条都算没收尾：

1. `CHANGELOG.md`：新版本段（日期、变更、产物哈希、证据链接）；未发布阶段写进 `## Unreleased`。
2. `audit/REQUIREMENTS.md`：涉及的要求行更新状态 + 证据；新要求追加新 ID，不覆盖旧行。
3. `audit/ISSUES.md`：新问题进开放表；解决后在开放表删除、在已解决表追加一行（现象、方案、证据）。
4. `versions/<name>/`：`VERSION.md`（方法、分工、验证输出、哈希、回退、已知限制）+ `SHA256SUMS.txt` + `versions/<name>.zip`，由 `node audit/scripts/snapshot-version.js --init/--finish` 生成。
5. `versions/README.md`：索引加一行（版本、日期、内容、ZIP 哈希、条目数）。
6. `audit/TASKS.md` 勾选与遗留；`HANDOVER.md` §0 检查清单里的版本号、脚本数、哈希；新报告登记到 `audit/reports/README.md`。

## 2. 阶段 A：收口（已完成）

- ✅ A1 不进产物的注释：`build-dict.js` 合并优先级、`build-all.js` 的 `preBundle` 位置、`pages.json` 的 `pre` 语义（返回字符串即采用，`null` 继续查词库）。当时 `dist/` 哈希未变。
- ✅ A2 术语门禁：`audit/data/terms.json`（228 条）+ `audit/scripts/check-terms.js` + `audit/data/terms-baseline.json`（存量 8 条漂移，只拦新增），已接进 `test-all.js`。
- ✅ A3 快照脚本：`audit/scripts/snapshot-version.js`（`--init` / `--finish`），流程写入 `versions/README.md`。

## 3. 阶段 B：把「能跑」变成「敢装」（主体完成）

- ✅ B1 真实安装回归（I-011）：MV3 侧载（CDP `Extensions.loadUnpacked`，扩展 ID `jccijhpefpolaemnhbchpilfnlmpdbpe`）与 Tampermonkey 测试版 v5.6.6242 均验证：Status 全中文、30 秒重建、开关、Console 回归。
- ✅ B2 首屏成本实测（I-007）：冷缓存 FCP 7.5 s / LCP 11 s 由页面约 1 MB JS 与约 140 KB/s 带宽决定；翻译在 DCL 后 +19 ms。见 `reports/07-first-load-cost.md`。
- ⏸ B3 词库切片/懒加载：暂不做。数据不支持「脚本是秒级来源」，改动只会增加漏译风险；留到出现「解析耗时 >200 ms」实测再议。
- ✅ B4 调试链路：Chrome DevTools MCP 改为桥脚本 + `--wsEndpoint`（读 `DevToolsActivePort`），另有常驻 CDP 桥 `127.0.0.1:8797`（supervisor 托管）。见 `reports/06-install-regression.md`、`ISSUES.md` I-008。

## 4. 阶段 C：全站范围（C1–C4 完成，用户 2026-11-22 拍板「只译标签」）

- ✅ C1 清单：`sitemap.xml` 四个子图共 2040 条 URL，按路由归组（`audit/data/captures/site-scan-2026-11-22/route-groups.json`）。
- ✅ C2 分级：`reports/08-site-scope.md` 给出必译 / 可译 / 保留英文三档，含理由与实测数据。
- ✅ C3 取证：29 页语言/文本量抽样、13 页浏览器实测残留英文（`page-samples.json`、`console-marketing-residue.json`）。
- ✅ C4 已定（用户 2026-11-22「只译标签」+ 页面划分「可以」）：登录后的 App 内页（`/console/*/models`、`/go`）只译标签、动态值保持原文；营销长页与每周变动内容排除。2.5.0 已按此落地 `@exclude` 10 条。以下两条路线保留作历史记录：
  - **C4-a 补全**：新建 `console-mkt` 页面层（`src/console-mkt/{dict.json,rules.json,pre.js}`），整句走预翻译表、标签走词条；先 `/console/models` 与 `/console/go` 两个定价页，其余分批。估 800–950 条整句。
  - **C4-b 排除**：`@match` 保留 `/console/*`，用 `@exclude` 排除 `/console/models`、`/go`、`/teams`、`/enterprise`、`/support`、`/integrations*`、`/changelog*`；TM 与 MV3 两边同步，`test-metadata.js` 校验。
  - 建议：C4-a 的定价页优先（购买决策会看），其余长期不译则走 C4-b，不要维持半译。

范围边界（写死在报告里，避免反复讨论）：官方 `/zh` 已覆盖首页、Product、Desktop、Terminal、Mobile、Mini、SDK、Brand、Press、Data（含厂商/模型详情）与 Legal 导航层 —— 这些不扩 `@match`；`/docs` 不译；`/legal` 正文保留英文。

## 5. 阶段 D：2.5.0（已发布 2026-11-22）

- ✅ D0 决策落地：`pages.json` 增 `excludes` 10 条 → `main.user.js` 头部 `@exclude` + manifest `exclude_matches`，`test-metadata.js` 双向比对。
- ✅ D1 段首/关键路径注释（0.2.6 完成；函数级细节注释按需补，不再单独排期）：`main.user.js` 15 个段首注释（含 `trCoreUncached` 顺序）、`status.js` 归一化/日期/分派优先级注释。
- ➖ D2 页面层：C4 走了排除路线，本版不建 `console-mkt`；若后续要补全，照 Status 三层做法并加覆盖率用例。（0.2.10 补充：`/changelog` 导航层翻译需要引擎的「只译指定选择器」scope 机制，目前没有，见 I-026 与 E1）
- ✅ D3 术语修正（0.2.6 完成）：漏词 `Personal`、`Embeddings` 已补；8 条漂移经复核判定为合法语境变体（补 `also`、清掉过度 `forbid`），`check-terms` 由 `violations=8` 变 `violations=0`，baseline 清零（棘轮保留，只拦新增）。
- ✅ D4 发布动作：build → test-all（7 脚本）→ check → TM 真机（CDP 常驻桥）→ `snapshot-version.js --init/--finish` → §1 六处记录。产物 `8EC11FD3…`，快照 `versions/v2.5.0-guards/`。
- 新增 D5（2.5.0 实际交付的守卫）：值守卫 `looksLikeValue`、夹生守卫 `unsafeSlot`+`slotProse`、残留英文守卫 `hasUntranslatedEnglish`+`sentenceLength`、存储双写；单测 `test-guards.js` 39 条。
- 新增 D6（0.2.6 实际交付）：名字槽 `nameLikeSlot`（模型名/版本号放行）、`test-guards.js` 46 条、引擎与状态层注释、术语基线清零；产物 `61F70AC1…`、快照 `versions/v2.6.0-slot-names/`。
- 新增 D8（0.2.9 实际交付）：I-024 长散文未译按根因修掉（`KEEP_WORDS` 补 `get/post/put/curl/byok`，两句原文在官方词库里本来就有中文）+ `List price`/`Model type` 词条 + `40B` 参数量名字槽 + 可见性残留扫描器 `tools/scan-residue.js`；`test-guards.js` 64 条。**决策**：Console 整句预翻译层（`src/console.js`）建好后回退——根因是白名单缺词而非缺层，多一层只会多一份维护面。产物 `3F87BA18…`、快照 `versions/v0.2.9-whitelist/`。
- 新增 D9（0.2.10 实际交付）：以真机残留为唯一证据源——引擎加 §translatePathList§（面包屑路径列表逐段翻译）、夹生守卫加 §isPreservedIdentifier§（原文里的型号名放行）、两条审计日志 aria-label 规则前移到规则表最前、§^Period: (.+)$§ 收窄 + 短日期/箭头规则、策略页两条整句规则、§Chart grouping§ 词条；§test-guards.js§ 70 条。**决策（术语议题）：**"8 条漂移"在 0.2.6 已判为合法语境变体，本版只改文档表述；45 条未覆盖术语因当前免费 Personal 工作区无账单/发票/服务账号数据而不批量加词，报告写"无法在当前账号验证"。**决策（模型名列表）：** §21 models · Big Pickle, …§ 这条 aria-label 保留原文——整串是模型名，逐词翻译会出夹生结果，不为消灭扫描数字而制造缺陷。产物 §F396CBAE…§、快照 §versions/v0.2.10-pathlist/§。
- 新增 D10（0.2.11 实际交付）：E1 的前置条件落地——引擎加 scope 白名单（`scopePathMatches`/`activeScope`/`refreshScope`/`walkScope`/`walkScopeRoot`/`inScope`），`pages.json` 顶层 `scopes` 声明 `changelog` 四个选择器，`/console/changelog*` 从 `@exclude` 放开（10 → 8 条）；`flush` 过滤作用域外节点，`decideTitle` 与早期占位标题都不译。**决策**：不做整页翻译也不整页排除，选「按根选择器限定范围」，因为 changelog 正文是英文写作，整页汉化会破坏可读性；scope 数据放进 `pages.json` 而不是写死域名，保持单一来源。`test-metadata.js` 校验 scope 必须被 `@match` 覆盖且不被 `@exclude` 吃掉，`test-guards.js` 85 条。产物 `088C953D…`、快照 `versions/v0.2.11-scope/`。
- 新增 D11（0.2.12 实际交付）：`scopes` 加第二条 `marketing`（`/console/teams|enterprise|support|integrations` 各含 `/*`，共 8 条 path；选择器仍只用 `header.console-landing-nav` + `footer.console-landing-footer`），`excludes` 8 → 0、`main.user.js` 的 8 行 `@exclude` 删除、manifest 954 字节；词条归一三条（`Open Console`→打开控制台、`Console docs`→控制台文档、`Console home`→控制台首页）并同步 `terms.json`（231）。**决策**：不做「整页翻译」也不保留「整页排除」——四页正文是英文营销写作（h1/卖点/CTA），整页汉化会毁掉语气；用同一套 scope 机制只包站壳，等于把 Console App 与营销页的边界统一成一条规则。**决策（不新增页面层）**：scope 只是选择器白名单，`dict.extra.json` 与规则表已够用，不再建 `console-mkt` 层，避免多一份维护面。**决策（login/通知中心）**：结论是「无该 UI / 需登出」，写进 I-012 结案而不是留 TODO。产物 `74177234…`、快照 `versions/v0.2.12-marketing/`。
- 新增 D12（0.2.13 实际交付）：用户 9 张截图（m04981–m04997）的缺陷按四类根因修——引擎「规则部分命中不放弃」、`looksLikeValue` 整串锚定、透明整句值槽保护、顶部指示条重算（`syncNavIndicator`/`syncNavIndicators`/`resetNavIndicators`）；词条 513 → 795（国家/地区全量 `Intl.DisplayNames` + 8 条站点写法手补）、规则 98 → 108。**决策**：① 修在引擎而不是继续堆整句规则——「第一条命中即返回」是系统性遮蔽，堆规则只能逐个绕；② `looksLikeValue` 用整串锚定（`^…$`）而不是加黑名单，因为 `\b` 让任何「数字+单位」都在句中命中；③ 指示条由脚本自算写回（站点只按英文量一次，等官方修不现实），原 `transform` 存 `data-oc-zh-nav-tf`，关闭翻译时写回，保证可回滚；④ 「自带中文页面」按**审计 + 守卫**处理而不是移除页面——实测唯一自带简体中文的是官方 `/zh/*` 站，它从来不在 `@match` 内，所以没有可移除的对象，加 `NATIVE_ZH_SAMPLES` 守卫防止以后为「补几页」把它拖进来；⑤ 指示条与 I-006（2.3.10 引导卡标签组）不是同一处，本版修的是 `[data-tab-nav-scroll]` 顶部标签。产物 `78624B90…`（502,455 字节）、快照 `versions/v0.2.13-app-defects/`。
- 新增 D14（0.2.14 / 0.2.15 实际交付）：先修 `/console/models` 的计数句乱码（8 条专有规则前移 + `Showing`/`of` 词条），再按用户要求把 `/console/models`、`/console/go` 补齐中文（词条 854 → 865），并交付未译清单工具 `audit/tools/inventory-untranslated.js`（21 条路由、JSON+MD、brand/prose/phrase 分级、scope 区分、译文体检）。**决策（计数句怎么修）**：加专有规则并前移，而不是删掉通用模板 `^(?<p0>.+?) more$`——通用模板对真实计数（`3 more`）仍有用，问题只是「谁先命中」，规则表顺序就是优先级；同理站点把一句拆成五个节点时，整句规则拆不回，只能靠词条逐节点拼（`Showing`→显示、`of`→`/`），两条路都要留。**决策（models/go 不进 scope）**：这两页是功能性页面（定价、模型目录、额度表、FAQ），不是营销长文，收进 scope 只留英文会违反用户诉求；营销四页（teams/enterprise/support/integrations）仍走 scope，两者的区别是「有没有用户需要读懂并据此做决定的内容」。**决策（型号+状态用 preserve 规则）**：不把型号逐条塞进词库，也不改 `hasUntranslatedEnglish` 的判定，而是让规则声明「捕获段原样保留」（规则第 4 位），因为型号是开放集合，词库永远追不上；`^(.+?) enabled$` 这类旧规则保留给普通句子。**决策（清单工具口径）**：品牌/型号单独一级（`brand`），否则扫描数字永远降不下来；`scope` 路由的正文不计缺陷；产品名 `KEEP` 表可维护，避免每轮把品牌名当漏译。产物 `697EC01B…`（513,575 字节）、快照 `versions/v0.2.15-inventory/`。
- 新增 D7（0.2.7 实际交付）：版本编号规范 `audit/VERSIONING.md` + 全量改号（2.6.0 → 0.2.6 → 0.2.7）、单实例租约（`data-oc-zh-web-beat`）、`test-guards.js` 57 条；产物 `39DA9739…`、快照 `versions/v0.2.7-single-instance/`。
- 新增 D15（0.2.16 实际交付）：**回退 0.2.12 的「营销页只译站壳」决策**——用户 2026-11-23 明确要求正文也要中文，`pages.json` 删除 `marketing` scope（`scopes` 2 → 1，只剩 `changelog`），营销四页改整页翻译；词条 865 → 976（四页 103 条整句/片段 + 8 条质量），规则 132 → 134（`^Expires (.+)$` 改「有效期至 $1」、月支出整句、`: limited regions` preserve）。同日扫描器口径修正（品牌 `KEEP` 扩表、`@ai-sdk/` 类包名前缀不计、含数字短串不算空格毛病、`: limited regions` 归品牌），营销四页 actionable 257 → 0；`install-tm.js`/`inventory-untranslated.js` 加 `pickContext()` 修「搞错窗口」（`Target.createTarget` 必须带 `browserContextId`），扫描器加 `navigateTab()`。**决策（I-007）：** 不拆词库——开/关翻译 FCP 差 ±50 ms，关掉汉化同页仍 1.4 s → 6.9 s 漂移，60 页 21 页全量清单 389 未译 / 43 需处理（全是 changelog 正文）。产物 `4F911AFB…` / 529,291 字节，快照 `versions/v0.2.16-marketing-full/`。

- 新增 D16（0.2.17 实际交付）：需求记录/m07709 反馈两处**时序**缺陷。① 首屏英文闪现：落地页是 SSR 英文 HTML，`boot()` 挂在 `DOMContentLoaded`，首帧已绘制（CDP 逐 rAF：t≈1854 英文、t=2174 中文，约 320 ms）；改为 `whenDocumentElement` 里 `readyState === "loading"` 就 `startObserver()`，每个 chunk 的 microtask 内完成翻译（改后 t≈1083 首帧即中文）。② 指示条停在英文宽度：站点 SSR 写死英文几何（`activity translateX(16px) scaleX(47.25)`、`models translateX(128.771px) scaleX(45.6042)`），旧 `isActive` 三条件并列在 SPA 切换瞬间多命中 → `if (active) return;` 放弃重算，且站点会在我们写完后用 rAF 再写一次；新增 `navActiveTab()`（`aria-current`/`.active` 唯一命中优先，多命中返回 `null`）、`parseNavTransform()`、`scheduleNavVerify()` 双 rAF、`transitionend` 复核、1px 容差。词条/规则不变（5,215 / 1,011），脚本 529,291 → 531,698 字节；快照 `versions/v0.2.17-timing/`。

- 新增 D17（0.2.18 实际交付）：营销版更新日志站壳作用域。按需求记录 的取舍「翻译量大就只译必要内容」，新增 page `changelog`（4 条 matches）与 scope `changelog-marketing`（10 个根，正文 `div[data-component="changelog-entry"]` 不译、`lang`/标题不动）；词条 +23（`Brand`→品牌、`Older/Newer updates`、主题/Markdown/字母位置 aria 等）、规则 +19（12 条缩写月份日期、`Page N of M`、主题循环、字母位置）。作用域页新增 `scheduleScopeSettle()`（`load` + 800ms `restoreAll()` + `fullPass()`，清掉与水合交错的槽位；同任务同步执行不绘制中间态）。

- 新增 D18（0.2.19 实际交付）：官方中文站语言路由。用户报「首页没汉化」后先核实站点自带 `/zh` 系列官方中文页（sitemap 392 条里 10 条 zh 路由 + 导航 `/zh/data`、`/zh/legal`），确认「该换页面而不是该翻译」：`pages.json` 新增 page `site` 与 `zhRoutes` 11 条、`@match` 12 → 38；引擎在**解析期** `location.replace`（保留 `search`/`hash`），官方中文页 `boot()` 早退只留开关、不挂观察器也不改 `lang`/标题；反向只在用户点开关时回英文页（`if (!explicit && isZhPath(path)) return false;` 保护站内语言选择器）。踩坑：`boot()` 只挡 `fullPass` 会让官方页的 `pushState` 触发整页重翻并改 `lang`；入口无条件 `startEarlyTitle()` 会写占位标题。`test-guards` 新增 ROUTES 区间 21 条单测，抓到 `/zh/data/x` 回英文被截成 `/data` 的 bug（`rest.slice` → `path.slice`）。词条/规则不变，脚本 536,156 → 542,979 字节。

- 新增 D19（0.2.20 / 0.2.21 实际交付）：**两件独立的收尾**。① 0.2.20 修 `gmGet()` 的存储读取优先级（localStorage 优先、GM 兜底并回写），根治「localStorage 是 `true` 但界面英文」的长期错位；同版交付英文原文双语导出工具链（`collect-page-text.js` 读引擎写在文本节点上的 `__ocEn`/`__ocZh`，一次加载即得 en↔zh 配对；`export-source-text.js` 出 Markdown 表与 UTF-8 BOM CSV），产出 22 页 / 3,106 条 / 未译 643 条（498 条专名、99 条营销正文、22 条 Console 更新日志正文、24 条零散）。② 0.2.21 **回退 0.2.11 的「`/console/changelog` 只译站壳」决策**——需求记录 要整页中文，而正文词条早在 0.2.12–0.2.15 采集时入库，所以删掉 scope `changelog`（`scopes` 2 → 1）即可，另补 10 条缺词条；标题随之译为「更新日志 | OpenCode 控制台」。**决策依据**：scope 机制的价值是「整页翻译会毁语气」的营销页，而 Console 更新日志是产品发布说明，语气本就中性，且词条已在库，白名单反而成了漏译的主要原因。0.2.20 之所以没有独立快照：构建完成后卡在「本机 Chrome 无远程调试端口、`install-tm.js` 不可用」，人工安装落定后紧接着做了 0.2.21，两版合并进 `versions/v0.2.21-console-changelog/`。

- 新增 D20（0.2.22 实际交付）：**站壳收尾，不再扩面**。① 营销版 `/changelog` 站壳复核结论是「无真缺口」：按 `pages.json` 的 10 个 scope 根逐节点核对 `/changelog` 与 `/changelog/v2.4.1`，scope 内剩下的只有语言名、品牌与产品名（GitHub/Anomaly/SDK）、版本号，全部属于「按设计保留」；0.2.20 清单里两条疑似缺口（`Like letters?`、`Check out the OpenCode font`）实际已在站点页脚改版中消失。② Console 站壳最后 3 条非专名缺口（`exceptions`、`Security Review`、`Trust Center`）补进 `dict.extra.json`（1,011 → 1,014），词条 5,244 / 规则 1,030 不变、脚本 543,940 字节。**决策依据**：这三条都不是专名，却被当成专名留在英文里，靠「词库扩容」解决比继续靠 preserve 规则猜更稳；反过来，语言名、品牌、版本号一律不进词库——它们每次站点改版都会变，硬编码只会换来下一轮假缺口。③ 结论层面的取舍：站壳层面的活到此为止，后续若再出现英文，先按 `ISSUES.md` I-037 的顺序排查（`scopes`/`excludes` → 词库 → 时序），不要直接加词条。
完成定义：新快照有 `VERSION.md`（含真机记录与哈希）、ZIP 哈希进 `versions/README.md`；旧快照未被改动；`test-all` 全绿；三份记录均已更新。

## 6. 阶段 E：之后（2.7.0 起，按需）

- ✅ E1（0.2.11 完成机制，`/console/changelog*` 全族生效）`/changelog` + 各版本页：只译导航、页脚、日期与版本标签（约 60 条），正文保留英文（含命令与代码）。作为独立小页面层，别混进 Console 层。**前置条件（0.2.10 记录）：** 引擎需要 scope 机制（按根选择器限定翻译范围），否则只能在整页排除与整页翻译之间二选一（I-026）。0.2.11 已实现：`scopes` 一条 `changelog`（`/console/changelog` + `/console/changelog/*`），选择器 `header.console-landing-nav`、`footer.console-landing-footer`、`time.console-changelog-date`、`a.console-changelog-back`；其他营销页要复用只需加一条 scope。（0.2.12 已复用：`marketing` 一条覆盖四张营销页，选择器只取导航与页脚，正文英文——见 D11）
- ✅ E2 I-012（0.2.8 完成主体）：已实测 14 条登录后路由（账单/设置/成员/服务账号/安全/隐私/账户/动态/提供商/控制/模型/Go），见 `reports/09-logged-in-coverage.md`；顺带修掉活动流倒装（I-023）并让 `test-rules.js` 变成带期望值的回归。0.2.12 结案：**通知中心面板不存在**（`[aria-label="通知 alt+T"]` 是 react-aria 的 `aria-live="polite"` 提示区，逐页扫描 `use[href*="notif"]`=0、`[class*="notif"]`=0）、`/console/login` 需登出且未登录 SSR 纯文本只有 `OpenCode Console`（表单全 JS 渲染），支付中转页仍不注入（`checkout.stripe.com` 不在 `@match`）。
- E3 若 B3 的实测前提出现（解析耗时变高），再评估懒加载或切片。
- ✅ E4 I-021（0.2.7 完成）：用 `<html>` 上的 `data-oc-zh-web-beat` 心跳做先到先得租约（5 s 续租 / 20 s 失效接管），抢不到就整实例退出 —— 不是 DOM 标记（标记会在单页应用重渲染时丢）。旧构建（无租约）仍会各建一个开关，所以“只启用一种形态”的约束保留。

## 7. 暂缓 / 不做

- 官方 zh-Hans 替换：不做（不接管官方语言包，也不在 `/zh` 上叠加翻译）。
- `/docs`：不汉化；`/legal` 正文：保留英文。
- 全站逐页翻译：不做，只做分级后的必要页面。
- 词库远程 `@require`：不做（2.1.0 已因 404 与 1–3 s 延迟回退）。
- 词库切片/懒加载：暂不做（见 B3）。

## 8. 风险与回退

| 风险 | 触发信号 | 回退 |
| --- | --- | --- |
| 营销页文案频繁改版导致整句表过期 | 补全后实测残留回升 | 该批页面改走 C4-b 排除，或加「残留扫描」检查 |
| `@exclude` 与 `@match` 不一致 | TM 生效、MV3 仍注入（或反之） | `test-metadata.js` 校验两边集合；先修再发版 |
| 新增页面层污染 Console | Console 出现怪译 | 预翻译层按 host/path 早退（照 `status.js` 的 `ON_STATUS` 做法），补负向用例 |
| 术语表与既有词条冲突 | `check-terms` 大量失败 | 冲突先写进 baseline，只拦新增；批量修正放版本节点 |
| 快照被就地修改 | `SHA256SUMS.txt` 校验不符 | 从 ZIP 还原，不改历史快照 |
| 注释/词条改动让 `dist` 哈希漂移 | 与 `VERSION.md` 记录不符 | 只在版本节点改并重出快照；平时以 `test-all` 为门 |
