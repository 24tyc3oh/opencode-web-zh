# 交接入口

> 给接手的 agent：先读本文件，再按“文档地图”读 2–3 个文件。不需要从头翻完 `audit/reports/`。
> 用户 2026-11-21 确认的顺序（按用户原编号）：先完成 2.3.10 收尾和工程结构（1、4），再做 Status 汉化和全站分析（2、3），避免返工。

## 0. 30 秒接手检查

- [ ] `node audit/scripts/test-all.js` 通过（7 个脚本），输出包含 `[test-rules] ok: cases=9`、`[metadata] ok: version=0.2.22, pages=console,changelog,status,site, matches=38, excludes=0, scopes=1`、`[guards] ok: cases=114`、`[terms] ok: terms=231 … new=0` 与 `[status] ok: cases=37 rules=2 coverage=218`
- [ ] `npm run check` 通过
- [ ] `audit/src/pages.json` 中 `console.enabled` 与 `status.enabled` 均为 `true`；`main.user.js` 的 `@match` 共 **38 条**、`@exclude` **0 条**（0.2.12 起营销页改用作用域，0.2.16 起整页翻译，0.2.18 新增 `/changelog` 站壳作用域，0.2.19 把营销站 13 条路径 × 2 台主机整页纳入但走**语言路由**），由 `test-metadata.js` 与页面清单比对（含 manifest `exclude_matches`）；`pages.json` 的 `scopes` 只剩 **`changelog-marketing` 一条**（0.2.21 把 `/console/changelog` 的 scope 删掉、改为整页翻译），另有 page `site` 的 `zhRoutes` **11 条**
- [ ] `dist/opencode-console-zh.user.js` 的 SHA-256 为 `88F3B92AD91F67E5E18B037AF7DC51138BC9330F4A5D75B99BB4434EEA5E8D26`（543,940 字节）；若重新构建后变化，先查原因，不要直接改文档
- [ ] 本机 `npm` 可能被 shim 抢占（参数丢失只打印帮助），用 `npm.cmd test` 或直接 `node audit/scripts/test-all.js`
- [ ] 本机 Tampermonkey 已装**当前**版本（`R-035`，每版收尾必做，不能只注入验证）：`node .tmp/serve-dist.js` 起 `127.0.0.1:8798` 静态服务指向 `dist/` → 新标签页打开 `http://127.0.0.1:8798/opencode-console-zh.user.js` → TM 更新页点「更新」→ 重开同一地址应显示「已安装版本 v<当前版本>」；真机页面 `lang=zh-CN` 才算通过
- [ ] 读 `audit/TASKS.md` 的 P0-22 与 `audit/PLAN.md` 的 D20，确认下一步（`/console/login` 登出态与 0.2.17 首屏/指示条均已在 0.2.19 验证结案；当前剩「官方中文页的漏译片段要不要补」「站内 SPA 软导航不触发路由」「/changelog body 顶部 `Skip to content` 在作用域外」三项按设计保留的开放项；I-007 已在 0.2.16 结案）

## 1. 项目是什么

`op-zh-web` 是 OpenCode 网页界面的独立汉化项目，产物有两种：

- `dist/opencode-console-zh.user.js`：Tampermonkey 用户脚本，词库和规则内嵌。
- `dist/extension/` + `dist/opencode-console-zh-extension.zip`：Chromium MV3 扩展。

当前覆盖 `https://opencode.ai/console`（2.3.10 基线）和 `https://opencode.ai/status/`（2.4.0 新增页面层）；0.2.11 把 `/console/changelog*` 从 `@exclude` 改为**作用域白名单**（只译导航、页脚、日期、返回链接），**0.2.21 起改成整页翻译**（`scopes` 只剩营销版 `changelog-marketing`）；0.2.18 新增营销版 `https://opencode.ai/changelog` 与 `/changelog/*` 版本页的 scope（只译顶栏/侧栏/菜单/工具栏/返回/相邻/卡片底/页脚/日期/分页，正文与 `lang`、标题保持英文；0.2.22 复核该 scope 无真缺口，只剩语言名/品牌/版本号）；`teams`/`enterprise`/`support`/`integrations` 四页 0.2.12 曾只译站壳，**0.2.16 起整页翻译**；`@exclude` 为 0 条。0.2.19 把营销站整页纳入 `@match`（38 条），但**自带官方中文的路径不翻译而是换页面**：`zhRoutes` 11 条（`/`↔`/zh`、brand/desktop/mini/mobile/press/sdk/terminal/legal 精确，`/product*`、`/data*` 前缀）在中文模式下解析期 `location.replace` 到官方 `/zh…`（保留 query 与 hash），英文模式只在用户点开关时回英文页；官方 `/zh` 页只留悬浮开关，不翻译、不改 `lang` 与标题。`test-metadata.js` 的 `NATIVE_ZH_SAMPLES` 改为「命中时必须 `isZhPath || routedPath`」；`/docs` 与高频变动的文档页不汉化。

## 2. 当前状态（2026-11-25）

- 运行版本：**0.2.22**（2026-11-25），收口 Console 站壳最后 3 条非专名缺口（`exceptions`→例外、`Security Review`→安全审查、`Trust Center`→信任中心），并在真机核对「营销版 `/changelog` 站壳已无真缺口」（scope 内只剩语言名/品牌/版本号）；词条 5,241 → 5,244、规则 1,030 不变，脚本 543,843 → 543,940 字节。0.2.21 把 `/console/changelog` 从作用域白名单改为**整页翻译**（`pages.json` 删掉 scope `changelog`，`scopes` 2 → 1；标题变「更新日志 | OpenCode 控制台」）；0.2.20 修 `gmGet()` 的读取优先级（`audit/src/main.user.js:2336` 改为 localStorage 优先、GM 兜底并回写）。
- 0.2.19 新增**官方中文站语言路由**（用户报「首页没汉化」的根治方式）：page `site` + `zhRoutes` 11 条，`@match` 12 → 38，中文模式下营销站英文路径在**解析期**换到官方 `/zh…`（保留 query/hash），官方中文页不翻译只留开关；反向只在用户点开关时回英文页。`test-guards` 新增 21 条路由单测 + 4 条接线检查（89 → 114 例），当场抓到 `/zh/data/x` 回英文被截成 `/data` 的真 bug。脚本 536,156 → 542,979 字节。
- 0.2.18 新增营销版更新日志站壳作用域汉化（`@match` 8 → 12，page `changelog` + scope `changelog-marketing`，词条 5,215 → 5,238、规则 1,011 → 1,030，脚本 +4,458 字节；作用域页新增 `scheduleScopeSettle()` 在 `load`+800ms 整体回滚重译一次）。0.2.17 修用户新反馈的两处**时序**缺陷：① SSR 落地页首屏英文闪现（`readyState === "loading"` 就挂 `MutationObserver`，不再等 `DOMContentLoaded`；首帧即中文，改前英文可见约 320 ms）；② 顶部指示条停在英文宽度（`navActiveTab()` 唯一命中优先，1px 容差 + 双 rAF + `transitionend` 复核）。词条 5,215 / 规则 1,011 不变，脚本 +2,407 字节。0.2.16 是在 0.2.15 之上把四张营销页改为整页翻译（`pages.json` 删除 `marketing` scope，`scopes` 2 → 1）；I-007 首屏 1–8 s 结案（见 `reports/15-first-paint-i007.md`）。
- 0.2.10 修三处真机可见缺陷：面包屑路径列表只译开头一段（改用新引擎函数 `translatePathList` 逐段翻译）、活动流审计日志整行 `aria-label` 未译（两条规则前移到规则表最前 + 夹生守卫新增 `isPreservedIdentifier` 放行原文里的型号名）、排行榜 `Period:` 区间未译（旧规则收窄 + 短日期/箭头规则）；另补 `Chart grouping` → 图表分组。术语核查结论：所谓「8 条漂移」在 0.2.6 已判为合法语境变体，本版只改文档表述。详见 `audit/reports/10-term-consistency.md`。
- 0.2.9 修 I-024（保留）：`title` 长散文未译的根因是残留英文守卫白名单缺 `GET`/`BYOK`（官方词库里本来有中文，译文被判“还没译完”而整句退回英文）；`KEEP_WORDS` 补 `get/post/put/curl/byok`，另补 `List price`/`Model type` 词条、放宽 `40B` 参数量名字槽，新增可见性残留扫描器 `audit/tools/scan-residue.js`。
- 用户脚本 SHA-256：`88F3B92AD91F67E5E18B037AF7DC51138BC9330F4A5D75B99BB4434EEA5E8D26`（543,940 字节；0.2.21 是 `934DBB2E…` / 543,843，0.2.19 是 `DFE60DDD…` / 542,979，0.2.20 是 543,499；0.2.18 是 `90A6CECF…` / 536,156，0.2.17 是 `40C14703…` / 531,698，0.2.16 是 `4F911AFB…` / 529,291，0.2.15 是 `697EC01B…` / 513,575，0.2.13 是 `78624B90…` / 502,455，0.2.12 是 `74177234…` / 488,495，0.2.11 是 `088C953D…` / 488,573 字节；0.2.10 是 `F396CBAE…` / 484,312 字节，0.2.9 是 `3F87BA18…` / 479,631 字节）。
- 当前快照：`versions/v0.2.22-shell-gaps/`（快照前为 `versions/v0.2.21-console-changelog/`；0.2.20 因卡在「无法自动安装」未单独出快照，与 0.2.21 合并）
- 快照 ZIP SHA-256：`FADC34A36E7D20477772C0A00EC6582BDDAB08250439641785744A1AFA6CF63E`（406 条目，3,095,283 字节；`SHA256SUMS.txt` 405 条；上一版 `v0.2.21-console-changelog` 是 `28115DD0…` / 406 条目 / 3,095,604 字节）
- 构建统计：词条 5,244、规则 1,030、`matches` 38、`excludes` 0、`scopes` 1、`routes` 11、`dictBytes` 405,093、用户脚本 543,940 字节。
- 当前验证范围：7 个测试脚本（114 条守卫断言 + 37 条 Status 用例 + 231 条术语棘轮，violations=0）+ `npm run check` + 真实形态回归；`@exclude` 由 `test-metadata.js` 与 manifest 互校。证据见 `versions/v0.2.7-single-instance/VERSION.md`、`versions/v2.6.0-slot-names/VERSION.md` 与 `audit/reports/06-install-regression.md`。
  - Tampermonkey 0.2.6（旧回归）：`/status` CJK 436 全中文；`/console/*/models` CJK 233，读屏标签 50 条全中文（`Beam 已启用`、`Big Pickle 已启用`、`Claude Fable 5.1 已启用`）；`/console/teams` 当时保持英文（0.2.12 起改为作用域：导航/页脚中文、正文英文）。
  - 0.2.7 单实例实测（TM 0.2.7，CDP 常驻桥）：`/status` 开关只有 1 个、`data-oc-zh-web-beat` 每 5 秒续租；开关关→`Degraded performance · OpenCode Status`/lang=en/CJK 0/`localStorage`=false，再开恢复；等 35 秒（页面 30 秒重建）仍全中文；about:blank 连续注入两次 dist 仍只有 1 个开关。
  - 0.2.10 真机实测（TM 0.2.10，`scan-residue.js` 经常驻 CDP 桥采样）：`/activity/audit` 残留 8 条（4 条是中文句里的型号 slug）、`/policies/new` 2 条、`/activity/leaderboard|usage|overview` 各 4 条，剩余全是设计保留项（工作区名 `Personal`、模型名、`通知 alt+T`、`搜索控制台（Ctrl K）`）；审计行整串变「已更新提供商 OpenCode：模型 › … 等 8 项，由 kiznd@outlook.com，11 月 20 日 11:27」。证据 `audit/data/captures/z-*.json`。
  - 0.2.11 真机实测（注入 `dist/` 构建到真实标签页；TM 0.2.10 因 `@exclude` 在 changelog 上不运行，无双实例）：`/console/changelog` 导航变「控制台/模型/订阅/工作区/企业版/打开 Console」、页脚变「产品/法律/连接」+ 12 条中文链接、日期变「2026 年 11 月 14 日」，正文含中文 `<p>` 数 = 0、`document.title` 仍 `Changelog | OpenCode Console`、`lang` 仍 `en`；详情页日期与「← 全部更新」为中文；`Alt+Shift+Z` 关→英文回滚、再开→中文恢复；向 header 注入的 `<a>Privacy policy</a>` 被译、向 `#main-content` 注入的 `<p>Terms of service</p>` 不被译；非作用域页 `/console/<org>/activity/audit` 仍整页翻译。见 `audit/reports/11-changelog-scope.md`。
  - 0.2.12 真机实测（真实 Tampermonkey 0.2.12，不是注入：本地 `127.0.0.1:8798` 静态服务指向 `dist/`，导航到 `.user.js` 触发 TM 安装页点「更新」，TM 面板显示 `0.2.12 / 386 KB / 0 分钟`）：`/console/teams`、`/enterprise`、`/support`、`/integrations` 四页导航变「控制台/模型/订阅/工作区/企业版/打开控制台」、页脚「产品/法律/连接」+「模型/Go/工作区/企业版/更新日志/OpenCode/控制台文档/服务条款/隐私政策/联系我们/支持/社区」、aria-label「OpenCode 首页/控制台首页/OpenCode 产品/菜单/站点导航」，h1 与正文英文、`main` 内含中文的元素数 = 0、`document.title` 与 `lang` 未变；`/console/changelog` 与登录后 `/console/<org>` 回归正常；作用域页 `Alt+Shift+Z` 关→导航回英文、再点悬浮按钮→中文恢复，`localStorage['oc-zh-web-enabled']` 刷新后保持。见 `audit/reports/12-marketing-scope.md`。
  - 0.2.15 真机实测（真实 Tampermonkey 0.2.15，`install-tm.js --force` 装好后逐页扫）：`/console/go` 的 FAQ 段落变「可以。Go 适用于 OpenCode，……见 客户端配置要求.」（英文残留 0）；`/console/<org>/models` 的 `GPT-5 Codex enabled` 变「GPT-5 Codex 已启用」；`/console/models` 显示「显示 6 / 29 模型」「查看更多」。全量清单：21 页未译 649 条（品牌/型号 344、需处理 305），5 条 scope 路由占 300 条（按设计保留），非 scope 页仅剩 5 条 `aria-label`/`alt` 型号名。见 `audit/reports/14-untranslated-inventory.md`。
  - 0.2.19 真机实测（真实 Tampermonkey 0.2.19，`install-tm.js --force` 后 `verifiedInstalled 0.2.19`）：`/` → `/zh`（`lang=zh-Hans`、h1「开源编程代理」、CJK 846）；`/data#geo-breakdown` → `/zh/data#geo-breakdown`（hash 保留、h1「模型数据」、CJK 534）；`/zh/data/reflection/beam-1-0-501b-a23b` ↔ `/data/reflection/beam-1-0-501b-a23b` 双向正确；`/zh/product` 中文态原地不动、点开关 → `/product`（h1 `Product`）再点回 `/zh/product`（h1「产品」）；英文模式下直接打开 `/zh/product` 不被弹走；`/changelog` 站壳中文（CJK 300、标题正文英文）、`/console/models` 整页中文（CJK 518）回归正常。`/console/login` 登出态用 CDP **隐身上下文**验证（未登出、未碰密码）：`lang=zh-CN`、标题「OpenCode 控制台」、正文「登录 OpenCode 控制台 / 使用 Google 继续 / 使用 GitHub 继续 / 使用电子邮箱继续 / 还没有账户？/ 创建账户」。0.2.17 指示条截图复核：`translateX(16px) scaleX(25.9271)` 与「动态」标签 `lx=16 lw=25.9` 完全一致。见 `versions/v0.2.19-site-routing/VERSION.md`。
  - 0.2.22 真机实测（真实 Tampermonkey 0.2.22，人工点 TM 安装页）：`/console/models` 数据管控段链接由 `exceptions` 变「例外」、标题「模型 | OpenCode 控制台」、`lang=zh-CN`、CJK 521；`/console/enterprise` 卡片标题「安全审查」、正文「…你也可以浏览我们的 信任中心 ，查看安全文档和资源。」、CJK 547；`/changelog` 回归 `lang=en`、title 英文、CJK 300、导航中文。见 `versions/v0.2.22-shell-gaps/VERSION.md`。
  - 0.2.21 真机实测（真实 Tampermonkey 0.2.21，人工点 TM 安装页）：`/console/changelog` 标题「更新日志 | OpenCode 控制台」、`documentElement.lang=zh-CN`、正文 CJK 698 / 总长 1,192，读到「跳到主要内容 / 控制台 / 模型 / 订阅 / 工作区 / 企业版 / 打开控制台 / 更新日志 / 控制台新功能 / OpenCode 控制台的产品更新、新功能和改进。」与 12 条发布说明全中文（如「2026 年 11 月 14 日 使用微信支付开通 Go」「阅读更多」）；`/console/org_<org>` 标题「动态 | OpenCode 控制台」、`lang=zh-CN`、`localStorage['oc-zh-web-enabled']='true'`；0.2.20 的 `gmGet` 修复复验：冷启动新标签 `https://opencode.ai/` → `/zh`（`lang=zh-Hans`、h1「开源编程代理」）。见 `versions/v0.2.21-console-changelog/VERSION.md`。
  - 0.2.17 真机实测（真实 Tampermonkey 0.2.17）：`/console/models` 从 document-start 逐 rAF 采样，首个有内容帧 t≈1083 即中文（`控制台 开始使用`、CJK 507），全程无英文帧（0.2.16 是 t≈1854 英文、t≈2174 才中文）；`/console/<org>/activity` 指示条 32/25.9、`/console/<org>/models` 123/25.9，与中文标签实测一致；手动把指示条写回 SSR 英文几何 `translateX(16px) scaleX(47.25)` 后 1.2 s 内自动回正。见 `versions/v0.2.17-timing/VERSION.md`。
  - 0.2.16 真机复扫（同一窗口逐路由）：teams 已译 222 / 未译 49（全部品牌级）/ 需处理 0；enterprise 9（9/0）、support 9（9/0）、integrations 10（10/0）；`/console/go` 65（65/0）、`/console/<org>/go` 19（19/0）。全量 21 页未译 389 / 品牌 346 / 需处理 43（全部 changelog 正文）/ 可疑译文 1（`user agent` 技术词），见 `audit/data/captures/untranslated-0.2.16-full.json`。
  - 0.2.13 真机实测（CDP 常驻桥把 `dist` 注入登录态 org 标签页，注入前先 `Alt+Shift+Z` 关掉 TM 仿例、`localStorage['oc-zh-web-enabled']='1'`、`data-oc-zh-web-beat='0'`）：`/providers` 指示条 `expX=157 expW=38.885` / 实测 `157.375 / 38.8854`（站点原值 `198.375 / 59.0833` 是英文 Providers 宽），`/activity` `16 / 25.927`；引导卡第 2 步与 `In the app, choose …` 无英文残留；`/models` 搜 `zzzz` 出「没有模型匹配你的搜索或筛选条件。」；`time` 全变「1 小时前」；`/settings/billing` 国家/地区 246 项全中文；`/settings/security` SSO 回调段中文；`/reservations/new` 对话框全中文；六条 org 路由复扫 0 条真残留。见 `audit/reports/13-app-defects-0.2.13.md`。
  - 0.2.9 真机实测（TM 0.2.9，`scan-residue.js` 经常驻 CDP 桥采样）：`/console/<org>/activity` 可见英文残留 25 → 11 条（余下全是工作区名 `Personal`、命令 `/models`、中文句里保留的品牌名与邮箱日期），工作区用量卡片 tooltip 变中文；`/console/<org>/models` 残留 105 → 5 条非模型名，`List price`/`Model type`/`Flint 40B` 全部修好；`/status` 回归通过（title「性能下降 · OpenCode 状态」、CJK 434）。证据 `audit/data/captures/app-residue-after-029.json`。
  - 0.2.8 登录后路径实测（TM 0.2.8，真实账号）：活动流 `Updated OpenCode`→`更新了 OpenCode`、`Created kiznd@outlook.com`→`创建了 kiznd@outlook.com`；账单/设置/成员/服务账号/安全/隐私/账户/动态/提供商/控制 14 条路由标题与正文基本全中文；支付入口可看但不付款，`checkout.stripe.com` 不注入。见 `audit/reports/09-logged-in-coverage.md`。
  - 本机 Tampermonkey 已是 **0.2.22**（2026-11-25 人工安装，同一套路：本地 8799 端口供 `dist` + TM 安装页点「安装」；此前 0.2.21 也是 2026-11-24 人工安装：本机 Chrome 没有 `--remote-debugging-port`，`DevToolsActivePort` 里的端口已失效、`install-tm.js` 不可用，改为 `.tmp/serve-dist-8799.js` 供 `dist` + 打开 `.user.js` 由 TM 接安装页点「安装」）；0.2.19 那次是 `node audit/tools/install-tm.js --force`，输出 `{"verifiedInstalled":"0.2.19","ok":true}`；同版本号改了 dist 必须 `--force`，否则打印「已是最新」不重装）。0.2.18 那次的历史记录：本机 TM 里原是旧编号 `2.6.0`（≡0.2.6），护栏会拦「降级」，`--allow-downgrade` 后按钮文案是「降级」而不是「更新」，工具已补这条分支。装完在真实窗口 `/console/models` 实测：脚本已注入（`data-oc-zh-web-beat` 有值、悬浮按钮存在），点一次开关后 `lang=zh-CN`、h1「最便宜的推理遍布全球」、CJK 518 字——即 TM 分发恢复正常；首屏默认中文取决于 `oc-zh-web-enabled`，若某次刷新显示 `EN` 点一下即可）。
  - **两个开关的溯源**：曾以为代码重复建按钮，实测是两种形态各注入一次（TM 0.2.7 有租约、MV3 2.6.0 没有）。租约只能约束有租约的构建，旧构建仍会各建一个开关，见 `ISSUES.md` I-021。
- Status 三层分工：`audit/src/status.js`（预翻译层：标题/状态/日期/时长/速度/FAQ 段落）、`audit/src/status/dict.json`（43 条短标签）、`audit/src/status/rules.json`（2 条兜底规则）；引擎在 `trCoreUncached` 的词库查询前调用 `OPENCODE_ZH_PRE`。
- 工程结构：`pages.json` 单一来源（含 `excludes` 与 `scopes`，当前 `excludes` 为空）、统一 `build`/`test`/`check`、元数据校验、页面层骨架、`snapshot-version.js` 快照脚本、术语门禁（`check-terms.js` + `terms.json` + baseline）、守卫纯函数测试（`test-guards.js`）均已完成；引擎 15 个段首注释与 `status.js` 的归一化/日期/分派注释已在 0.2.6 补齐；函数级细节注释按需补，不再单独排期（`TASKS.md` P0-4、`PLAN.md` D1）。
- 首次打开 1–8s 已在 0.2.16 结案（`reports/15-first-paint-i007.md`）：开/关翻译 FCP 差 ±50 ms，关掉汉化同页仍能 1.4 s → 6.9 s 漂移，瓶颈是站点 SPA 启动与网络；不拆词库。`reports/07-first-load-cost.md` 记录第一轮（冷缓存 1 MB JS / 7.3 s）。
- 本机调试：Chrome DevTools MCP 已按用户决定**停用**（配置 `D:\data\DSH_Data\dsh\.dsh\profiles\web\cordis.patch.yml` 中该 insert 块被注释），改用自建常驻 CDP 桥 `127.0.0.1:8797`（单进程、单连接、断线指数退避），避免 DSH 重启 MCP 时反复触发 Chrome 的“允许远程调试”授权。桥脚本在 `%TEMP%\oczh-cdp\daemon.mjs`，端点与用法见 `ISSUES.md` I-008。

## 3. 优先级

1. **P0** 2.3.10 收尾：文档一致性、快照校验、历史记录。
2. **P0** 工程结构：统一入口、页面分层、AI 友好注释、同类项目调研。
3. **P0** Status 页汉化（2.4.0，已完成）。
4. **P1** 分析 `opencode.ai` 其余非文档页面，输出紧凑优先级表。
5. **P1** 首次打开 1–8s 对照定位。

先做 1、2，再做 3、4、5。

## 4. 工作区结构

```text
op-zh-web/
├─ README.md                 项目概览 + 文档入口
├─ HANDOVER.md               本文件，agent 接手入口
├─ CHANGELOG.md              版本记录
├─ package.json              npm build/test/check
├─ dist/                     可安装产物（文件名固定）
├─ versions/                 版本快照 + ZIP + README 索引
├─ mok-script/               原始参考来源，不要覆盖
└─ audit/
   ├─ README.md              audit 文件/工具索引
   ├─ ARCHITECTURE.md        构建/运行时数据流、文件职责、新增页面
   ├─ TASKS.md               当前任务与验收
   ├─ PLAN.md                可调整的阶段/顺序建议
   ├─ REQUIREMENTS.md        要求记录（含历史）
   ├─ ISSUES.md              问题索引（含历史）
   ├─ RESEARCH.md            同类汉化项目调研
   ├─ LOCALIZATION-GUIDE.md  术语、页面位置、易错点
   ├─ src/                   引擎、词条/规则、pages.json、Status 页面层
   ├─ scripts/               构建、测试、打包、词库工具
   ├─ tools/                 本地服务器、采集、性能探针、CDP
   ├─ data/                  页面快照、官方词库、性能证据
   ├─ reports/               详细问题/安全/性能/覆盖/测试报告
   └─ build/                 构建生成的本地测试副本
```

> 不单独建 `docs/`：根目录是入口，`audit/` 是技术与证据，`versions/` 是快照。这样只有一套索引；文档入口变多时再评估拆分。

## 5. 文档地图

| 文件 | 用途 | 什么时候读 |
| --- | --- | --- |
| `README.md` | 项目概览、快速命令、文档入口 | 第一次打开仓库 |
| `HANDOVER.md` | 接手入口、现状、约束、阻塞 | 每次接手先读 |
| `CHANGELOG.md` | 版本变更历史 | 查某版本做了什么 |
| `audit/TASKS.md` | 当前优先级、验收条件 | 决定下一步做什么 |
| `audit/PLAN.md` | 阶段 A–D 的顺序建议、暂缓项、回退条件 | 想知道“为什么先做这个”时读 |
| `audit/ARCHITECTURE.md` | 构建/运行时数据流、文件职责、新增页面步骤 | 改引擎、加页面、查数据流 |
| `audit/REQUIREMENTS.md` | 用户要求、验收、状态（含历史） | 确认“为什么做/做到什么程度” |
| `audit/ISSUES.md` | 开放/已解决问题索引 | 查已知问题、避免重复踩坑 |
| `audit/RESEARCH.md` | 同类项目结构对照与取舍 | 改工程结构前 |
| `audit/LOCALIZATION-GUIDE.md` | 术语、页面位置、易错点、风格 | 补词条/规则前 |
| `audit/VERSIONING.md` | 版本号规则（`0.<major>.<minor>`）、必须同步的位置、发版流程、快照命名 | 改版本号前必读 |
| `audit/README.md` | `audit/` 文件与工具索引 | 找脚本/工具/数据 |
| `audit/reports/README.md` | 详细报告索引与结论摘要 | 需要证据时按需读 |
| `versions/README.md` | 版本快照索引、回退、发版流程 | 发版/回退/对比 |
| `audit/src/status/README.md` | Status 页面层字段与启用步骤，可作新页面模板 | 已启用 |

## 6. 关键文件

| 文件 | 说明 |
| --- | --- |
| `audit/src/main.user.js` | 翻译引擎、DOM 遍历、观察器、标题钩子、切换按钮 |
| `audit/src/pages.json` | 页面清单单一来源：`enabled`、`@match`、manifest、词条层 |
| `audit/src/dict.extra.json` | Console 人工词条（最高优先级） |
| `audit/src/rules.extra.json` | Console 动态规则 |
| `audit/src/status/dict.json` | Status 固定词条（43 条，已启用） |
| `audit/src/status/rules.json` | Status 简单规则（2 条，已启用） |
| `audit/src/status.js` | Status 预翻译层（已随构建打包，`pages.json` 的 `status.pre`） |
| `audit/src/local.js` | 构建生成，勿手改 |
| `audit/scripts/lib/pages.js` | 读取 `pages.json`，build/test 共用 |
| `audit/scripts/build.js` | `npm run build` 入口 |
| `audit/scripts/test-all.js` | `npm test` 入口 |
| `audit/scripts/test-metadata.js` | 版本、`@match`、manifest、页面层文件一致性 |
| `audit/scripts/build-dict.js` | 合并基础/官方/人工/页面层词条与规则 |
| `audit/scripts/build-all.js` | 生成 userscript、扩展、ZIP；manifest 从 `pages.json` 生成 |
| `audit/tools/server.js` | 本地测试服务器 `127.0.0.1:8788` |
| `audit/tools/perf-probe.js` | 页面内性能探针 |
| `audit/tools/scan-residue.js` | 逐路由扫描可见英文残留（`--route`/`--out`，经 8797 常驻桥） |
| `audit/tools/inventory-untranslated.js` | 逐页导出「仍是英文」的可见文本 + 可疑译文，按 h1/h2/h3 板块分组，落盘 `audit/data/captures/untranslated-<日期>.json`（同名 `.md` 是表格版；`--route` 只跑指定页） |
| `audit/tools/install-tm.js` | 把 `dist/` 用户脚本覆盖安装到本机 TM 并回读「已安装版本」核对（R-035 每版收尾必跑；已是最新则跳过，避免 TM 重置脚本设置） |
| `audit/tools/inventory-untranslated.js` | 按页面/板块导出全部仍未翻译的英文文本与属性（JSON+MD，`--route`/`--org`/`--wait`/`--merge`）；`kind` 分 brand/prose/phrase，并做译文质量体检 |

## 7. 快速命令

```powershell
npm test         # validate-rules + rules + rule-index + metadata
npm run build    # build-dict -> validate-rules -> build-all
npm run check    # node --check userscript/content + metadata
```

只依赖 Node ≥18，不需要 `npm install`。

单独步骤：

```powershell
node audit/scripts/build-dict.js
node audit/scripts/validate-rules.js
node audit/scripts/build-all.js
node --check dist/opencode-console-zh.user.js
node --check dist/extension/content.js
```

## 8. 接手顺序

1. 读本文件 + `audit/TASKS.md`。
2. 读 `audit/ARCHITECTURE.md` 的“构建数据流”“运行时数据流”“新增页面层”。
3. 读 `audit/REQUIREMENTS.md` 和 `audit/ISSUES.md`，确认未完成项。
4. 运行 `npm test` 和 `npm run check`，记录基线。
5. 核对 `dist/opencode-console-zh.user.js` 哈希；不一致先查构建/改动。
6. 选一个 TASKS 项开始；任何新方案前先在 `versions/` 建快照。

## 9. 环境与权限

- 系统：Windows，工作区不是 git 仓库，没有提交/推送状态。
- 浏览器：便携版 Chrome，配置目录 `D:\Program Files\Chrome\x64\Data`，调试端口 `52892`。
- Chrome DevTools MCP 配置在 `D:\data\DSH_Data\dsh\.dsh\profiles\web\cordis.patch.yml` 的 `magpie-mcp-chrome-devtools` 块；命令是桥脚本 `D:\data\DSH_Data\dsh\.dsh\mcp\chrome-devtools-bridge.mjs`（读 `DevToolsActivePort` 取端口与 UUID，再以 `--wsEndpoint` 启动 `chrome-devtools-mcp`）。本机 Chrome 是 `--portable` 启动 + `chrome://inspect` 远程调试服务器，只有 WS、没有 `/json/*`，所以不能用 `--browserUrl`。
- 只操作 `opencode.ai` 页面；不操作其他站点标签页，不关闭/重启浏览器，不操作支付、删除、退出登录。
- 远程调试连接和浏览器操作必须先说明并获得同意。

## 10. 约定与非目标

> **编号说明**：2026-11-22 之前的所有记录（含 `versions/` 里的历史快照与真机回归表）用的是旧编号 `2.6.0`，与现在的 `0.2.6` 是同一份构建，只是小数点前移；规则见 [`audit/VERSIONING.md`](audit/VERSIONING.md)。

- 版本号：遵循 [`audit/VERSIONING.md`](audit/VERSIONING.md)（`0.<major>.<minor>`；小改动加 `minor`，大改动才动 `major`；`0` 表示未正式发布）。改版本号要同步 `package.json`、`@version`、构建产物与 6 处文档，`test-metadata.js` 会校验前三者一致。

- 不翻译品牌、模型名/ID、邮箱、URL、命令、代码；工作区名（如 `Personal`）保留原文。
- `/docs` 文档页不汉化；不替换官方 `zh-Hans` 语言切换。
- 保持产物文件名：`opencode-console-zh.user.js`、`opencode-console-zh-extension.zip`。
- 不在词库、脚本、文档中写入账号、密码、Cookie、API Key。
- 历史快照和 `mok-script/` 只读，不覆盖。
- 注释和文档写给后续 AI/维护者：输入、输出、约束、易错点，不写长篇汇报。
- 新方案开始前先建 `versions/` 快照。

## 11. 已知阻塞与风险

- Chrome DevTools MCP 若 `list_pages` 报连接失败：先确认 Chrome 在跑且 `chrome://inspect/#remote-debugging` 的调试服务器已开启，再重启 DSH 会话让 MCP 服务重读 `DevToolsActivePort`。
- 0.2.6 已构建并做 TM 与 MV3 双形态回归；本机现只保留 Tampermonkey（MV3 已卸载，避免双实例）。
- 卸载扩展/停用 TM **不会**清掉已打开标签页里已注入的实例，判断实例数要在新加载的页面上数 `#oc-zh-web-toggle`。
- 首次打开 1–8s 已有实测（`audit/reports/07-first-load-cost.md`）：热缓存 0.6–0.8 s、冷缓存 FCP 7.5 s / LCP 11 s，翻译在 DCL 后 +19 ms，归因网络与页面 JS 体积；真正的“卸载脚本”对照需重启浏览器后补。旧结论保留：根因未定位；不要在没有“禁用/启用脚本”对照数据前归因给脚本。
- 扩展尚未在 `chrome://extensions` 重新加载做真实回归。
- `audit/reports/` 是历史证据，部分文件名/版本描述较旧；当前结论以 `TASKS.md`、`REQUIREMENTS.md`、`ISSUES.md` 和最新 `VERSION.md` 为准。
- 构建大小按版本不同：2.3.5 = 431,791、2.3.9 = 438,201、2.3.10 = 441,819 字节，不是矛盾。

## 12. 文档维护规则

- 每版收尾固定顺序（`R-035`）：构建 → 跑 `node audit/scripts/test-all.js` → **覆盖安装到本机 Tampermonkey**（`127.0.0.1:8798` 静态服务 + TM 更新页「更新」，真机确认 `lang=zh-CN`）→ 快照 → 同步文档。
- 版本变化：更新 `CHANGELOG.md`、`versions/README.md`、根 `README.md` 和本文件的版本/哈希。
- 要求变化：更新 `audit/REQUIREMENTS.md`；完成时补证据。
- 问题发现/修复：更新 `audit/ISSUES.md`；详细分析放 `audit/reports/`。
- 任务变化：更新 `audit/TASKS.md`，完成项补“验收证据”。
- 架构/构建变化：更新 `audit/ARCHITECTURE.md` 和 `audit/README.md` 的目录表。
- 新增页面：先改 `audit/src/pages.json`，再同步 `main.user.js` 的 `@match`，跑 `npm test`。
- 文档只写当前有效结论；历史信息保留在版本快照和报告里，不反复复制。
