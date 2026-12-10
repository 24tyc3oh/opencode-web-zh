# 版本记录

格式：版本（日期）— 变更摘要。历史版本的快照与真机回归记录在本地留存，不随仓库公开。

> **编号说明**：2026-11-22 之前的所有记录（含 `versions/` 里的历史快照与真机回归表）用的是旧编号 `2.6.0`，与 `0.2.6` 是同一份构建，只是小数点前移；当前版本 `0.2.30`。规则见 [`docs/VERSIONING.md`](docs/VERSIONING.md)。开源仓库不包含 `versions/` 快照目录，历史证据仅本地留存。

> 版本号规则：`0.<major>.<minor>`，小改动加 `minor`，大改动才动 `major`。

## 0.2.30（2026-12-11）

- 提示文案精简：按反馈删去「仅在官方中文未覆盖的页面作补充」「备用补充保留」一类表述，只保留「官方已原生支持简体中文」这一条说明。README 提示块与安装节说明、仓库 About、用户脚本 `@description`/`@description:en`、扩展 `manifest` 的 `description`、启动时的控制台提示、GreasyFork 附加信息全部同步为同一口径。
- 翻译逻辑与词条/规则不变（5,244 / 1,030）。
- 版本 0.2.29 → 0.2.30。
- 产物：用户脚本 545,041 字节（SHA-256 `545041 6a6d8c2b24d40cd4f4620f19b542f4b81898d4f6d848dc44b4602a2fac5197cf`）、`content.js` 541,676（`541676 837b76be7247c2ac0abf89bae44626470426746e37d5d768d8b30ea8b2bcd4a6 content.js`）、`manifest.json` 2,032（`2032 98e6a913d4f452b483914bfd54bf305d4d0f8245d53edf9e3e55ee7f21d8e8a1`）、`extension.zip` 165,678（`6fb9a43daa290420d5f9a1626f3f4e286c13308eb7f11e2274440308d37aafeb`）、`extension.crx` 168,006（`8700720029d99fcf8e85f839d0c8cd2f213ca442e537b5d4879db1c177ce8570`）。
- 测试 7 个脚本全绿。

## 0.2.29（2026-12-10）

- **官方已原生支持简体中文**：opencode.ai 现在自带简体中文界面（语言菜单选「简体中文」，或直接访问 <https://opencode.ai/zh>），无需安装脚本。按此在**仓库 README 顶部**与**脚本页描述/附加信息**加入显著提示，说明本项目作历史保留、仅供官方中文未覆盖的页面补充；仓库与脚本不删除，功能照常。
- 用户脚本 `@description` / `@description:en` 前置官方中文提示；扩展 `manifest` 的 `description` 同步（115 字符，满足 Chrome 132 上限）；页面启动时在控制台打印一次提示（`[oc-zh-web] 提示：opencode.ai 官方现已原生支持简体中文…`）。
- 翻译逻辑与词条/规则不变（5,244 / 1,030）。
- 版本 0.2.28 → 0.2.29。
- 产物：用户脚本 545,109 字节（SHA-256 `dd356de3340cf179f0fbd8724ef4caa59f51b03ab516e18558a5a6202e0b64aa`）、`content.js` 541,724（`0eb9c579022dc9c9b9e7ef2f00c3cd3ab0729e5e50cdf25eb8fdd9b41ef75c4f`）、`manifest.json` 2,054（`18ac081ce642ee3818f5bf2b68e31ae2ee64a513ca72c6fc5af257cbca54759d`）、`extension.zip` 165,728（`875f75a3897c394e85d09ec5637827982a91ea1a3d3c73524b11141e6b350b63`）、`extension.crx` 168,052（`62998bb95c0d0c3b7bfb265a61d0e6e3d20e250e56582e5c6826961d2ecf9722`）。
- 测试 7 个脚本全绿。

## 0.2.28（2026-12-06）

- 修复顶部标签指示条错位：指示条改按「文字内容盒」测量（`Range` 取文本矩形），不再依赖标签盒或内层 `span` 的宽度；水平位置改用「文字左缘 − 滚动容器左缘 + scrollLeft」计算，避免 `offsetLeft` 与滚动/内边距叠加造成的整体左移。修正后短标签（如 Go）下划线贴合文字、不再偏左或横跨整个标签。
- 修复模型名误译：规则 `/Step (\d+)/ → 第 $1 步` 会命中模型名「Step 5」，显示为「第 5 步」。改为仅在「Step N of M」句式下翻译（`/Step (\d+) of (\d+)/ → 第 $1 步（共 $2 步）`），模型名保持英文。
- 词条 5,244、规则 1,030 数量不变；仅 1 条规则语义收窄。
- 版本 0.2.27 → 0.2.28。
- 产物：用户脚本 544,519 字节（SHA-256 `dbe6107231825669079059807c932f8e6a44bbb9b54ab730b60fe320b31a73ed`）、`content.js` 541,185（`1f2ad0d2d47c07c1943087ade9208f9e65e0c36fae1999d0b6e64359e571f4fc`）、`manifest.json` 2,065（`93a96c1e16773bd8e9a025d53dcf51f281b9f0e433fbbde0847eb646bf1d29f0`）、`extension.zip` 165,554（`b8a09da49a617fd81a3d93ad658dcca6cc5b55781425fbdeb1a9a3b662a99d04`）、`extension.crx` 167,886（`7556c3be6b33ad41e7d9b901e856d0edeb201b89656f007496a3956254779d2a`）。
- 测试 7 个脚本全绿。

## 0.2.27（2026-12-06）

- 显示名微调：用户脚本 `@name` 由「OpenCode Web 中文界面」改为「**OpenCode Web 汉化**」（按反馈把「中文界面」换成更通用的「汉化」）；`@name:en` 保持「OpenCode Web Chinese UI」；扩展 `manifest` 的 `name`、产物横幅、`dist/README.md`、词库生成注释一并同步。翻译行为不变（词条 5,244、规则 1,030 不变）。
- 版本 0.2.26 → 0.2.27。
- 产物：用户脚本 544,030 字节（SHA-256 `48bd62c238680404a7f33606a9fb4fdfaf5731270f841b4d18d8c1e0edb25076`）、`content.js` 540,696（`f57d1d1ca6ba6117511663ed6b3cdcac6b398a365e065c8bdf212d635f3e669d`）、`manifest.json` 2,065（`6767184cd6f358c91c3629cddfa37ac01f2c5356c0b77337a79fd68871d461f7`，version 0.2.27、matches 38）、`extension.zip` 165,344（`38dfe622ae312eb8de72c3bd37f4d04243d863be6ec1e74820c3c3b9dbfb8d84`）、`extension.crx` 167,667（`5011607906ecb0d47352f81b4ae1331fa445568f58b643b23e0c56a6382cbef2`）。
- 测试 7 个脚本全绿。

## 0.2.26（2026-12-06）

- 脚本显示名与仓库名对齐：用户脚本 `@name` 由「OpenCode Console 中文界面」改为「OpenCode Web 中文界面」，`@name:en` 改为「OpenCode Web Chinese UI」；扩展 `manifest` 的 `name`、产物横幅、`dist/README.md` 一并同步。翻译行为不变（词条 5,244、规则 1,030 不变），`@namespace` 仍为 `oc-zh-web-standalone`。
- 版本 0.2.25 → 0.2.26。
- 产物：用户脚本 544,048 字节（SHA-256 `eac09ac3bb1e5522666b1c6bd6fd561f115ecc517aae067e88310078ee4f3278`）、`content.js` 540,708（`15b1f18c3ee58a04b6b0fab84136050909a0c3c613814df33e7e460e30f0e46f`）、`manifest.json` 2,071（`6a3f102cb81d827dc85b487ca3a934f2ba748d53b634098f03179215246ae482`，version 0.2.26、matches 38）、`extension.zip` 165,340（`5fc3d488b3ba0811b3d71bc00a0f1378a325d4e16410577488611f61e146f47c`）、`extension.crx` 167,666（`e7438b6b4ddc2d296699b25bcd9e4cd6e06a88a2c9401d371a1b9626f9aedcf9`，沿用 0.2.25 的签名密钥，扩展 ID 不变）。
- 测试 7 个脚本全绿。

## 0.2.25（2026-12-06）

- 更新地址切到 GitHub Release 稳定别名（为下一次正式发版做准备）：用户脚本头部 `@updateURL` / `@downloadURL` 由 `raw.githubusercontent.com/.../main/dist/...` 改为 `https://github.com/24tyc3oh/opencode-web-zh/releases/latest/download/opencode-console-zh.user.js`；README 安装方式一的链接同步改为该别名。
- 版本 0.2.24 → 0.2.25；翻译行为不变（词条 5,244、规则 1,030 不变）。
- 产物：用户脚本 544,064 字节（SHA-256 `108acd5fe80ae963ccfd7408e0348bce80ca0ed2cefe19a55d1df3ab232a040c`）、`content.js` 540,716（`d9640b5b4b46844b37b498da849e0bcfb43e2bd2f326a559c89da5841992dd42`）、`manifest.json` 2,075（`1628a21df74bec9a81e4b233acefccf620bb77042b36bb15a1b8cb9fe6fe298f`，version 0.2.25、matches 38）。
- 测试 7 个脚本全绿。正式发版时仍需按 `docs/VERSIONING.md` 打 tag、上传同名 `.user.js` 资产，GreasyFork 同步才会生效。

## 0.2.24（2026-12-06）

- 命名去掉「独立版」：用户脚本 `@name`、扩展 `manifest` 的 `name` / `short_name`、悬浮按钮提示、产物横幅与 `dist/README.md` 均改为「OpenCode Console 中文界面」；说明性描述里「独立重写版（非原版更新）」的措辞一并去掉，改为直接的功能描述。
  - 脚本显示名（`@name`）改变，Tampermonkey 按其身份规则可能识别为不同脚本；0.2.23 尚未公开发布、无存量安装用户，故无升级影响。`@namespace` 仍为 `oc-zh-web-standalone`。
- 仓库门面同步（承 0.2.23 的反馈整改）：README 去掉「（独立版）」并把覆盖范围改为规范两列表、安装节只保留安装步骤、免责声明移到文末 License、整体排版重排；仓库 About 描述去掉「（独立版）」；NOTICE 删除关于第三方 github-chinese 的一句。
- 版本 0.2.23 → 0.2.24；词条 5,244、规则 1,030 不变。
- 产物：用户脚本 544,064 字节（SHA-256 `eed06dbe5ea86139f750df0d6689ce0de44dd4408c0c0e7904b22dbb2f9dbd5d`）、`content.js` 540,716（`78fec9a2781dcc21ba90dd31c98845051fad0bfd91772cb6123dd1b3b432810f`）、`manifest.json` 2,075（`389fcdd3b9b6c0db625aa236de8c20a38f2b0c05bd248e71e8cb73eee17f9dcd`，version 0.2.24、matches 38）、`extension.zip` 165,333（`3bf59711b00d55fa918512987038e7e58dda63451084d03a32551b3c774fd1d8`）、`extension.crx` 167,660（`d9e584ca12ed0660ed44788866c3b46f2f5396e0d657ac767e12a4e70ff4737f`，新签名密钥，扩展 ID 变更）。
- `extension.zip` 打包时间戳不同会导致哈希变化，以本 Release 附件为准。
- 测试 7 个脚本全绿：`[validate-rules] rules 1030 issues 0`、`[test-rules] cases=9`、`[test-rule-index] matches 988 failures []`、`[metadata] version=0.2.24 pages=console,changelog,status,site matches=38`、`[guards] cases=114`、`[terms] terms=231 violations=0`、`[status] cases=37`。

## 0.2.23（2026-12-06）

- 开源准备版：仓库门面与分发链路就绪（README 重写为对外门面、新增 CONTRIBUTING / NOTICE / LICENSE / CI，隐私清洗，元数据补齐），翻译行为本身不变。
  - 用户脚本头部新增 `@homepageURL` / `@supportURL` / `@updateURL` / `@downloadURL`（指向本仓库 `main` 分支的 raw 产物），Tampermonkey「检查更新」从此可用；`@namespace` 仍保留 `oc-zh-web-standalone`，已安装用户按原脚本身份升级，不会变成新脚本。
  - 新增 `.github/workflows/ci.yml`：push / PR 跑 `npm test`、`npm run build`、`git diff --exit-code dist/`（源码改了没重建就红）、`npm run check`。
  - 新增 `LICENSE`（AGPL-3.0 全文，661 行）与 `NOTICE`（声明基于 pooney/opencode-console-zh v1.3.0 重写、与 OpenCode 官方无隶属关系、不含 github-chinese 的任何文件）。
  - 隐私清洗：org ID、本机用户名与路径、「默认项目」「用户 m#####」等内部标识共 30 个文件 58 处替换；复扫 0 命中。采集数据只保留 CI 必需的 17 个 `final8-*.json` 与 `status-page-2026-11-21.html`。
  - 删除无引用的 `scripts/__coverage-probe.js`。
  - `test-guards.js` 的「槽位 组织 ID」用例把假 ID 从 `org_EXAMPLE` 换成 `org_0123456789`（匿名化后的 7 位字符不再符合 `org_*` 值的形态），断言与产品行为不变。
- `build-dict.js` 的词典排序从 `localeCompare` 改为码点序（跨平台稳定），`src/local.js` 随之重排；CI 在 Linux 上重建的 `dist/` 与提交一致。
- 词条 5,244、规则 1,030 不变；`dictBytes 405,093`、`totalBytes 544,297`；用户脚本 544,297 字节（SHA-256 `F1C11F767DDABD3C0307C71690270668F61DE9294499212F74FA772680DCEA55`）。
- 产物：`content.js` 540,831 字节（`7DBEB23725FFDE4AED894F68F4BB56B0ACB0FBF19552C0C95F6E76B44A62242E`）、`manifest.json` 2,138（`EF677795ACCDD10BF738A3A1B82F8E4A93179A28109CE2B3B0CD91FBFA9D59F3`，version 0.2.23、matches 38）、`extension.zip` 164,973（`13821E08559801213456107224F59FDA99945161E00BCB92EB849A47B7797CCC`）。
- 测试 7 个脚本全绿：`[validate-rules] rules 1030 issues 0`、`[test-rules] cases=9`、`[test-rule-index] rules 1030 / corpus 6010 / checks 6190300 / matches 988 / failures []`、`[metadata] version=0.2.23 pages=console,changelog,status,site matches=38 excludes=0 scopes=1`、`[guards] cases=114`、`[terms] terms=231 dictHits=188 violations=0`、`[status] cases=37 rules=2 coverage=218`。

## 0.2.22（2026-11-25）

- 收口 Console 站壳最后 3 条非专名缺口，`dict.extra.json` 1,011 → 1,014：
  - `exceptions` → 例外：`/console/models`「数据管控」段内链接，整句读作「…默认零保留，例外。」
  - `Security Review` → 安全审查：`/console/enterprise` 卡片标题（`h3`）
  - `Trust Center` → 信任中心：`/console/enterprise` 正文链接（站外 `https://trust.opencode.ai`）
- 营销版 changelog 站壳审计（结论：已无真缺口）：用 0.2.21 在真实标签页按 `pages.json` 的 10 条 scope 根逐文本节点核对 `/changelog` 与 `/changelog/v2.4.1`。scope 内剩下的只有语言名（English/Deutsch/Español/…）、品牌与产品名（GitHub、Anomaly、SDK）以及版本号（v2.4.x），均按设计保留；0.2.20 清单里的 `Like letters?`、`Check out the OpenCode font` 因站点页脚改版为字母拖拽小游戏已不存在（引擎已译出操作提示）。
- 词条 5,241 → 5,244、规则 1,030 不变；`dictBytes 405,093`、`totalBytes 543,940`、用户脚本 543,940 字节。
- 测试 7 个脚本全绿：`[metadata] ok: version=0.2.22 … scopes=1`、`[guards] cases=114`、`[terms] terms=231 violations=0`、`[test-rule-index] failures []`、`[status] cases=37`。
- 真机（TM 0.2.22，人工点安装页）：`/console/models` 链接显示「例外」、title「模型 \| OpenCode 控制台」、CJK 521；`/console/enterprise` 显示「安全审查」与「…浏览我们的 信任中心 ，查看安全文档和资源。」、CJK 547；`/changelog` 回归 `lang=en`、title 英文、CJK 300、导航中文。
- 快照 `versions/v0.2.22-shell-gaps/`（404 文件、`SHA256SUMS.txt` 405 条），ZIP `FADC34A36E7D20477772C0A00EC6582BDDAB08250439641785744A1AFA6CF63E`（406 条目，3,095,283 字节）。
- 已知限制：`/changelog` body 顶部的 `Skip to content` 在作用域外保持英文（只在对焦时可见），记入 TASKS 的 P0-22 开放项。
## 0.2.21（2026-11-23）

- `/console/changelog` 从**作用域白名单**改为**整页翻译**（用户要求「汉化 Console 的 Changelog 页」）：
  - `src/pages.json` 删掉 scope `changelog`（原 4 个根：`header.console-landing-nav`、`footer.console-landing-footer`、`time.console-changelog-date`、`a.console-changelog-back`），`scopes` 2 → 1（只剩营销版 `changelog-marketing`）。该页随之恢复「翻译后改标题、改 `<html lang>`」，标签页标题从站点默认的 `Changelog | OpenCode Console` 变为「更新日志 | OpenCode 控制台」。
  - 正文 12 条发布说明（标题 + 摘要 + `Read more`）与 5 条图片 `alt` 早就在 `dict.extra.json` 里（0.2.12–0.2.15 采集时一并写入），这次只是解除作用域限制；另外补 10 条此前缺的词条（`Skip to content`→跳到主要内容、`Create your own API keys`、`Members and service accounts are now in Settings`、`See your workspace at a glance with Activity`、`Go Teams subscription in the Anomaly workspace, …` 等）。
  - 词条 5,238 → 5,241、规则 1,030 不变；`dictBytes 404,996`、用户脚本 543,843 字节。
  - 已知边界：站点以后新增的更新日志条目不在词库里，会保持英文，需要按新词条补；`/changelog` 营销版仍是站壳作用域（用户此前定「量大只译必要内容」）。

## 0.2.20（2026-11-23）

- 修「中文模式下首页 / 控制台仍显示英文、按钮是 `EN`」的存储读取优先级缺陷（需求记录 前后反馈）：
  - 根因在 `src/main.user.js` 的 `gmGet()`（约 2336 行）：旧实现**优先读 Tampermonkey 的 GM 存储**，只要 GM 里存的是 `false`（历史上某次只写了 GM 或只写了页面 localStorage），即使 `localStorage['oc-zh-web-enabled']` 是 `true`，引擎也按 disabled 启动，界面长期英文，用户只能点一次悬浮开关救回来。
  - 改为**以页面 `localStorage` 为准**，仅当它为 `null` 时回退 `GM_getValue`；两边不一致时把 localStorage 的值回写 GM（`if (typeof GM_getValue === "function" && GM_getValue(key, null) !== ls) GM_setValue(key, ls);`），两个存储不再分叉。
  - 词条 5,238 / 规则 1,030 不变；用户脚本 542,979 → 543,499 字节（+520）。
  - 真机（TM 0.2.20，冷启动新标签，未点开关）：`https://opencode.ai/` → `/zh`（`lang=zh-Hans`、h1「开源编程代理」、按钮「中」）。
- 交付**英文原文 / 译文双语导出**工具链（需求记录 要「把英文原文导出成表格」）：
  - `tools/collect-page-text.js`：注入页面的采集器 `globalThis.__ocCollectPageText()`，利用引擎写在每个文本节点上的 `__ocEn`/`__ocZh`，**一次加载即得 en↔zh 配对**（不需要中英各加载一次）；按最近前置 h1–h3 分板块、按 landmark 分组，另采 `title`/`placeholder`/`aria-label`/`alt` 属性（属性源存在引擎 IIFE 的 WeakMap 里，页面读不到，故属性的 en 由词库反查补）。
  - `tools/export-source-text.js`：把采集 JSON 转成 Markdown 表格（总览 + 未译清单 + 每页全量对照）与 CSV（UTF-8 BOM，Excel 直接可开）。
  - 落盘 `data/captures/source-text-2026-11-23.json` / `.md` / `.csv`：22 页、3,106 条 en/zh 配对、未译 643 条。其中 498 条是产品名/模型名/型号 ID/邮箱/价格串（应保留）、99 条是 `/changelog` 营销正文（按设计保留）、22 条是 `/console/changelog` 发布说明（0.2.21 已解决）、其余为 `exceptions` 这类零散单词。
- 阻塞记录：本机 Chrome 是 portable 版且**没有 `--remote-debugging-port`**，`D:\Program Files\Chrome\x64\Data\DevToolsActivePort` 里的端口是旧值，`/json/version` 404；CDP 常驻桥 `/targets` 503，`install-tm.js` 与 CDP 注入全部不可用。改用 `dsh-chrome-use` 插件桥（`chrome_*`）读写页面；安装改为「本机 HTTP 供 `dist` + 手动点 TM 安装页」。

## 0.2.19（2026-11-23）

- 新增**官方中文站语言路由**（用户报「https://opencode.ai/ 首页没有汉化」的根治方式）。站点自带 `/zh`、`/zh/data`、`/zh/product` 等官方中文页，正确做法不是翻译而是**换页面**：
  - `src/pages.json` 新增 page `site`（营销站，dict/rules/pre 均 `null`）+ 顶层 `zhRoutes` 11 条：`/`↔`/zh`、`/brand`↔`/zh/brand`、`/desktop`↔`/zh/desktop`、`/mini`↔`/zh/mini`、`/mobile`↔`/zh/mobile`、`/press`↔`/zh/press`、`/sdk`↔`/zh/sdk`、`/terminal`↔`/zh/terminal`、`/legal`↔`/zh/legal`（精确），`/product`↔`/zh/product`、`/data`↔`/zh/data`（prefix，保留子路径）；`@match` 12 → 38 条（13 条路径 × opencode.ai / www 两台主机，由脚本从 `pages.json` 生成，勿手写真值）。
  - 引擎新增「站点语言路由」模块（`src/main.user.js`，插在启动段之前）：`routeHits`/`isZhPath`/`hasNativeZh`/`nativeZhPage`/`siteLangTarget`/`routeSiteLanguage`。中文模式 ↓ 英文页且站点自带中文 → **解析期** `location.replace` 到官方 `/zh…`，保留 `search` 与 `hash`（不会先闪英文再跳）；英文模式仅在**用户点开关**时回英文页（站点自带语言选择器把用户送到 `/zh` 时 `if (!explicit && isZhPath(path)) return false;` 不弹回）。
  - 官方中文页**不翻译**：`boot()` 里 `if (nativeZhPage(location.pathname)) { showBtn(); registerMenu(); return; }`，解析期观察器、`startEarlyTitle`、`installTitleBridge`、`fullPass`、`scheduleScopeSettle`、keydown/click 监听与 `pushState` 包装全部跳过——否则 `<html lang>` 会被从 `zh-Hans` 改成 `zh-CN`、官方标题会被写成占位「OpenCode 控制台」。
  - `scripts/build-all.js` 新增 `routeBundle`（生成 `globalThis.OPENCODE_ZH_ROUTES`，插在 `local.js` 之后、`scopeBundle` 之前；build 日志新增 `routes: 11`）；`test-metadata.js` 的 `NATIVE_ZH_SAMPLES` 硬断言改为「命中时 `isZhPath || routedPath`」，并校验每条 `zhRoutes` 的两侧都在 `@match` 覆盖内。
- `scripts/test-guards.js` 新增 `/*@@ROUTES_BEGIN@@*/`~`/*@@ROUTES_END@@*/` 区间，把路由纯函数抽到 vm 里跑 **21 条**断言（反向映射、深子路径、`/zht` 不算 `/zh`、`/database` 不误伤、`/legal/privacy-policy` 不在表内等）+ 4 条静态接线检查；case 89 → 114。**这组用例当场抓到一个真 bug**：`/zh/data/x` 回英文被截成 `/data`（用了 `rest.slice(r.zh.length)` 而非 `path.slice(r.zh.length)`），已修。
- 词条 5,238 / 规则 1,030 不变；用户脚本 536,156 → 542,979 字节（+6,823，全是路由模块与接线）；manifest 1,130 → 2,138 字节（matches 38）。
- 真机（TM 已装 0.2.19）：`/` → `/zh`（`lang=zh-Hans`、h1「开源编程代理」、CJK 846）；`/data#geo-breakdown` → `/zh/data#geo-breakdown`（hash 保留、h1「模型数据」）；`/zh/data/reflection/beam-1-0-501b-a23b` ↔ `/data/reflection/beam-1-0-501b-a23b` 双向正确；`/zh/product` 中文态原地不动、点开关去 `/product`（h1 `Product`）再点回 `/zh/product`（h1「产品」）；英文模式下直接打开 `/zh/product` **不被弹走**；`/changelog` 与 `/console/models` 回归正常。
- `/console/login` **登出态**已用 CDP 隐身上下文验证（未登出、未碰密码）：`lang=zh-CN`、标题「OpenCode 控制台」、正文「登录 OpenCode 控制台 / 使用 Google 继续 / 使用 GitHub 继续 / 使用电子邮箱继续 / 还没有账户？/ 创建账户」→ 完整汉化，无缺陷；另注未登录 SSR 壳只有 7,513 字节、可见文本仅 `OpenCode Console`，表单是客户端渲染的。
- 0.2.17 时序修复用截图复核（`shot-activity-0219.png`，1521×881）：顶部导航「动态 Go 模型 提供商 控制 设置」全中文，指示条 `transform: translateX(16px) scaleX(25.9271)` 与「动态」标签 `lx=16 / lw=25.9` 完全一致，像素扫描白条 52 设备像素（dpr=2 → 26 CSS px）吻合。
- 测试：7 个脚本全绿（`[metadata] ok: version=0.2.19, pages=console,changelog,status,site, matches=38, excludes=0, scopes=2`、`[guards] cases=114`、`[terms] terms=231 violations=0`、`[test-rule-index] failures []`、`[status] cases=37`）。
- 产物：用户脚本 `DFE60DDD8BE5F8D35D329ECF65620B2531DD46DEFBF74C619ECF21ABFED11FF3`（542,979 字节）、content.js `C5399916AD2684297A1984E5BA7573E27E4606219FDC0822EE2A9B5921B56736`（539,870）、manifest `58BDD9C558CE14092FABF431518C9517E23C5AECBCD0BF2E52DAE6A91D79EFEE`（2,138）、extension.zip `86F0E9A22287C0AF304436AF14330B5B3F4C8301C10606028C5221C950F402F2`（164,484）。
- 安装：`node tools/install-tm.js --force` → 回读 `verifiedInstalled: 0.2.19`（同版本号改了 dist 必须 `--force`）。
- 快照：`versions/v0.2.19-site-routing/`（398 个文件，`SHA256SUMS.txt` 399 条）、ZIP `1C3ECCA2D90489C6330F5F258FDFEFE4EB118F3ECED077CD2968CA80735B8B0C`（2,939,029 字节，400 条目）。

## 0.2.18（2026-11-23）

- 新增**营销版更新日志**（`https://opencode.ai/changelog` 及 206 个 `/changelog/*` 版本页）的站壳作用域汉化，按用户取舍只译必要内容、正文保持英文：
  - `src/pages.json` 新增 page `changelog`（4 条 matches：http/https 与 www 变体）与 scope `changelog-marketing`（10 个根：`header[data-component="topbar"]`、`header[data-component="sidebar"]`、`[data-component="site-menu-sheet"]`、`div[data-component="changelog-toolbar"]`、`nav[data-slot="entry-nav"]`、`nav[data-component="changelog-neighbours"]`、`footer[data-slot="meta"]`、`footer[data-component="site-footer"]`、`time[datetime]`、`nav[data-component="changelog-pages"]`）；正文 `div[data-component="changelog-entry"]`、h1、`<html lang>` 与标签页标题保持英文。
  - 词条 `dict.extra.json` 新增 23 条：`Open menu`、`Secondary`、`More updates`、`Filter by area`、`All areas`、`Core`、`RSS feed`、`Watch releases on GitHub`、`Follow @opencode on X`、`Press`、`Brand`→品牌、`release on GitHub`（含前导空格变体）、`Share on X`、`Older updates`→较早的更新、`Newer updates`→较新的更新、`Theme and view`、`Language`、`View this page as Markdown`、`OpenCode wordmark letters`、四条 `Status: …` 整句、字标拖拽说明长句。
  - 规则 `rules.extra.json` 新增 19 条：12 条缩写月份日期（`^NOV (\d{1,2}), (\d{4})$` → `$2 年 11 月 $1 日`，靠 `RULES_CI` 命中 `Nov 23, 2026`）、`^(v[\d.]+) · Older$`/`Newer$`、`^Language: (?<p0>.+)$`、主题循环三条、`^([a-z]), position (\d+) of (\d+)$`、`^Page (\d+) of (\d+)$` → `第 $1 页，共 $2 页`。
  - 引擎：新增 `scheduleScopeSettle()`（只在 `SCOPE_SEL` 存在时，`load` 后 800ms 执行 `restoreAll()` + `fullPass()` 一次，清掉与水合写入交错的槽位；同任务同步执行不绘制中间态）。
- 词条 5,215 → 5,238、规则 1,011 → 1,030；用户脚本 531,698 → 536,156 字节（+4,458）；manifest 954 → 1,130 字节（matches 12）。
- 真机（干净窗口单次 CDP 注入，TM 本机独立窗口不注入见「已知限制」）：列表页侧栏/工具栏/日期/分页/页脚全中文（`第 1 页，共 21 页`、`较早的更新 →`），版本页 `2026 年 11 月 23 日`、`← 全部更新`、`v2.3.2 · 较早 → GPT-6.2 Prompt Caching`；h1/正文英文、`lang=en`、标题不动。
- 调试注记：页面上存在多份引擎实例时只有首个 boot 的实例真正翻译（其余打印「已有实例在运行，本实例跳过」但会覆盖 `globalThis.OPENCODE_ZH_DICT/RULES`），会造成「页内规则是新的、DOM 译文是旧的」假象；诊断前必须确认只有一份注入。
- 测试：7 个脚本全绿（`[metadata] ok: version=0.2.18, pages=console,changelog,status, matches=12, excludes=0, scopes=2`、`[guards] cases=89`、`[terms] terms=231 violations=0`、`[test-rule-index] failures []`）。
- 产物：用户脚本 `90A6CECF81C898B2358DDABAA20A99FC3C4803C50F61C77D30809AF372A4749D`（536,156 字节）、content.js `15F81FC118354C60772750FDED63A5F4570BCD8E561450DA4517E80CD0C81137`（534,211）、manifest `79DCA2BDC6FE0C09CF57E2CB33820FF406E4C75331CF33D7379D19317CA21075`（1,130）、extension.zip `47EE02DE5B18A5F434962A496C0B2C91F8C4F1D5BC641FCBE10A277F3D03E109`（162,473）。
- 快照：`versions/v0.2.18-changelog-shell/`（398 个文件，`SHA256SUMS.txt` 399 条）、ZIP `27715F6CE02040C5A95E7BD1EE295DEAF61F93164F1607C3D81C2BC894D1FF1E`（2,928,663 字节，400 条目）。

## 0.2.17（2026-11-23）

- 修用户新反馈的两个**时序**缺陷（都是「翻译比站点/首帧晚」）：
  1. **首屏英文闪现**（`/console/models` 等 SSR 落地页）：英文 HTML 先被绘制，`boot()` 挂在 `DOMContentLoaded` 太晚。现在 `whenDocumentElement` 里判断 `readyState === "loading"` 就 `startObserver()`，解析期每个 HTML chunk 的 microtask 内完成翻译。CDP 逐 rAF 采样：改前 t≈1854 首帧即英文（`CONSOLE GET STARTED`、CJK=0）到 t=2174 才中文，英文可见约 320ms；改后 t≈1083 首个有内容帧已是中文，全程无英文帧。
  2. **顶部指示条停在英文宽度**（用户截图里「动态」下划线宽 52px、中文只有 26px）：旧判定 `aria-current || .active || !.inactive` 在 SPA 切换瞬间会同时命中多个 tab，旧代码 `if (active) return;` 直接放弃重算。新增 `navActiveTab()`（`aria-current`/`.active` 唯一命中优先，退回非 inactive 唯一命中，多命中返回 `null` 交还站点）、`parseNavTransform()`、`scheduleNavVerify()`（双 rAF 复核）与 `transitionend` 捕获复核；`syncNavIndicator` 改为 1px 数值容差，避免和站点小数写回互相覆盖。真机 `/activity` 32/25.9、`/models` 123/25.9 与中文实测一致；手动写回 SSR 英文几何后 1.2s 内自动回正。
- 词条 5,215 / 规则 1,011 不变；用户脚本 529,291 → 531,698 字节（+2,407，全是引擎补丁）。
- 测试：7 个脚本全绿（`[metadata] version=0.2.17 … scopes=1`、`[guards] cases=89`、`[terms] terms=231 violations=0`、`[test-rule-index] rules 1011 matches 988 failures []`、`[status] cases=37`）；`node --check` 通过。
- 产物：用户脚本 `40C14703A237F8E047B0375E8E28968DD1DE89E96ACA2B8320660C14EBD62AF1`（531,698 字节）、content.js `AA574FBCCCBA5A5610760F472C5C3EED8A401ACA54F51F2E0BF3BB048F6132D2`（530,163）、manifest `A03C2B6FD40CC196E9A77951AADD7E27BC62DABCA756C387256917B060E239EF`（954 字节）、扩展 ZIP `F709E23691155DABB0F579F1219931CEACD57ABBC941CE1266C0B1B4603A187C`（161,193 字节）。构建统计：`finalDict 5215`、`finalRules 1011`、`dictBytes 401,946`、`totalBytes 531,698`。
- 安装：`node tools/install-tm.js --context C39F65AC2513F72093758FD1D4CD8FA8` → 点「更新」→ 回读「已安装版本 0.2.17」。
- 快照：`versions/v0.2.17-timing/`（398 个文件，`SHA256SUMS.txt` 399 条）、ZIP `07E952099EDA5E52DA066179C98FDB9FAABA2DE179686C4514DF136081302CF0`（400 条目，2,921,461 字节）。

## 0.2.16（2026-11-23）

- 营销四页改**整页翻译**（用户要求正文也要中文）：`pages.json` 删掉 `marketing` scope 整块，`scopes` 只剩 `changelog`；`/console/teams`、`/console/enterprise`、`/console/support`、`/console/integrations` 的正文、FAQ、插图标签、按钮全译，长文按**整句/片段词条**补（DOM 里被内联链接与加粗切开，所以片段保留首尾标点），不靠单词拆译。
- 词条 `dict.extra.json` 865 → 976：营销四页 103 条（`Manage agents across your team` → 在团队中管理智能体、`Bring the agents your team already uses`、`Manage your spend`、`Single sign-on and provisioning`、`Planning a rollout or working through specific security…`、`How it works`、`Data and privacy`、`two business days`、九条 aria-label 等），再加残留质量 8 条（`Connect your own providers, set up single sign-on, …`、`Connect your providers`、`Workspace budget`、`Set a default monthly budget …`、`All the features in Console …`、`SCIM 2.0 adds …`、`Set monthly limits in US dollars …`、`Get help`）。
- 规则 `rules.extra.json` 132 → 134：`^Expires (.+)$` 由 `$1 到期` 改 `有效期至 $1`（原来产出「11 月 2 日 到期」这种夹生串）；新增月支出整句 `^Spending grows to (\$[\d,.]+), then a month-end forecast crosses the (\$[\d,.]+) workspace budget on (.+)\.$`；新增型号元信息 preserve 规则 `^([A-Z][A-Za-z0-9 .\-]{1,40}): limited regions$` → `$1：仅限部分地区`。
- 未译清单工具的**判定口径**修正（都是扫描器自身假阳性，不是页面问题）：`KEEP` 增补集成/供应商品牌 `alibaba baseten chutes cohere nvidia z.ai datadog figma gmail linear notion sentry zai ai-sdk hy4 hy`；`cjk-spaced` 不再对含数字的串报警（`11 月 2 日`、`$6,516.17` 本来就该有空格）；新增 `pkgLike = /^@[\w.-]+\/?$/`（`@ai-sdk/` 这类包名 scope 前缀原样保留，曾让 teams 页多出 18 条假 actionable）；文本与属性两处都加 `modelMeta`（`X: limited regions` 归品牌级）。
- 复扫收敛（三轮）：营销四页 actionable 257 → 0，可疑译文 11 → 0；`/console/go` 1 → 0、`/console/<org>/go` 2 → 0。全量 21 页：未译 389 条、品牌/型号 346、需处理 **43**（全部是 `/console/changelog` 正文，scope 按设计保留）、可疑译文 1（`user agent` 技术词，可接受）。
- **窗口归属根因**（用户两次反馈「搞错窗口了」）：`Target.createTarget` 不带 `browserContextId` 会落到**最后聚焦**的 Chrome 窗口，用户同时开两个配置时安装页/扫描标签会开错地方（那边 TM 里存着旧脚本 2.6.0，所以被判「即将降级」）。`tools/install-tm.js` 与 `tools/inventory-untranslated.js` 新增 `pickContext()`（按「opencode.ai/console + 中文标题」打分，`--context` 可覆盖），扫描器另加 `navigateTab()`，一次扫描只开 1 个标签、逐路由导航。
- 安装脚本护栏：读到目标 TM 里「已安装版本」比 dist 新（如 2.6.0）且没给 `--allow-downgrade` 时**不点降级**、直接报错退出，避免把用户的旧环境降级。
- I-007「首次打开 1–8 s」结案（15-first-paint-i007 记录）：开/关翻译的 FCP 差只有 ±50 ms；同一页面把汉化关掉后仍能从 1384 ms 漂到 6860 ms（DCL 9069 ms、`title` 还是英文）；中文出现在 FCP **之前**。结论是站点 SPA 启动 + 网络抖动，不是脚本；不拆词库。
- 测试：7 个脚本全绿（`[metadata] version=0.2.16 … excludes=0, scopes=1`、`[guards] cases=89`、`[terms] terms=231 violations=0`、`[test-rule-index] rules 1011 matches 988 failures []`、`[status] cases=37`）。
- 产物：用户脚本 `4F911AFB4394F215F00E4C9576A45C629360F1164D9CF832CD7044ECB96911E7`（529,291 字节）、content.js `19ED2F21ED008A50A35BF6D96255661CD5BC7889E0478333B9CF16E452743309`（527,756）、manifest `EF4841558DA6AA9FCAD6728B775BB1964BC4275F8AA553B4596BE1DAAB145DBA`（954 字节）、扩展 ZIP `102CFB5FCD686AE82D07479DE61B27CAEEA965B84D51D098B5203F7706DB9FFE`（160,300 字节）。
- 安装：`node tools/install-tm.js --force` 装进用户正在用的窗口（`browserContextId=C39F65AC…`），回读「已安装版本 0.2.16」。
- 交付件：`data/captures/untranslated-0.2.16-full.json` + `.md`（21 页，按页面/板块分级）。
- 快照：`versions/v0.2.16-marketing-full/`（398 个文件，`SHA256SUMS.txt` 399 条）、ZIP `ADB3E5CF525E1768C664FE04AD5353A9883DAF36B73A1FB6D205CCD6D05E6CEC`（400 条目，2,918,396 字节）。

## 0.2.15（2026-11-23）

- 交付**未译清单工具** `tools/inventory-untranslated.js`（用户要求「所有没翻译的英文原文，按页面分板块，JSON 输出」）：走 CDP 常驻桥逐路由开临时标签页，导出可见文本节点与 `placeholder`/`aria-label`/`title`/`alt`，按最近的 `h1/h2/h3` 归板块，落盘 `data/captures/untranslated-<日期>.json` + `.md`；`kind` 三分 `brand`（型号/品牌，有意保留）/`prose`/`phrase`，并给出每页 `brandCount`/`actionable` 与全局 `totals`；`scope` 路由正文不计缺陷；另带 `qualityIssues` 体检（汉字被空格拆开、译文残留原文实词）。支持 `--route`（可多次）、`--org`、`--wait`、`--out`、`--merge`。
- `/console/models` 与 `/console/go` 两张功能性页面补齐中文（用户明确要求，不收进 scope）：`dict.extra.json` 854 → 865 键，覆盖 hero（`The cheapest inference`/`on the planet`）、三卡片（`Our industry-leading scale…`/`Plug every model into any SDK…`/`Choose which regions…`）、模型目录脚注、`Not listed`、`. All rights reserved`、`aria`「Benefits of models in Console」「Example model usage for October 2026」、`alt`「Tool use」「Image input」、Go 的说明段与 FAQ 六问六答、`Start your subscription`、`Plans start at $10 a month…`，以及 `/console/go` 那条半中半英的 FAQ 整段（站点只把末句做成链接，前面整段是一个文本节点，旧词条只覆盖了半句）。
- 型号 + 状态不译的通用修法：`rules.extra.json` 顶部新增两条 **preserve 规则** `^((?=[A-Za-z .\-]*[A-Z])[\w.\- ]*\d[\w.\- ]*) enabled$` → `$1 已启用`（`disabled` 同）——`applyRuleWithResidual` 把捕获段交给残句翻译，型号译不动就记 `uncovered`、整条规则被调用方拒掉，于是 `/console/<org>/models` 上 60 余条读屏标签 `GPT-5 Codex enabled` 一直英文（同一张表里 `Beam enabled` 能译，只因 `Beam` 在词库）。带数字 + 至少一个大写字母才算型号，普通句子不受影响。
- 长句夹生守卫误判：`hasUntranslatedEnglish` 新增 `isMidSentenceProperNoun(word, source)`——句中首字母大写、且不是 `-ed/-ing/-ly` 屈折形态的词（`Benefits of models in Console` 里的 `Console`）在译文里原样保留不算没译完。`test-guards.js` 4 条新断言，`cases=85 → 89`。
- 清单口径修正：`org-switcher`/`avatar-v2`/`translate=no` 子树与 `/model` 这类斜杠指令不再计入；`anomaly`/`youtube`/`beam` 进 `KEEP`；型号判定允许「单 token 带数字」（`GPT-5`、`GLM-5.3`）。改完 `/console/<org>/models` 的「需处理」从 98 条降到 **0**。
- 真机验证（TM 0.2.15，20 条 org/landing 路由逐页扫）：`/console/go` FAQ 段落变成「可以。Go 适用于 OpenCode，以及其他会发送典型编码智能体流量、以自身 user agent 标识自己并发送会话 ID 的编码智能体。……见 客户端配置要求.」；`/console/<org>/models` 的 `GPT-5 Codex enabled` 变「GPT-5 Codex 已启用」。全量 21 页结果：未译 649 条（品牌/型号 344 条、需处理 305 条），其中 5 条 scope 路由占 300 条（按设计保留），非 scope 页面只剩 5 条型号/供应商 `aria-label`/`alt`。
- 测试：7 个脚本全绿（`[metadata] version=0.2.15 … scopes=2`、`[guards] cases=89`、`[terms] terms=231 violations=0`、`[test-rule-index] rules 1009 failures []`）。
- 产物：用户脚本 `697EC01B25D5F3CA41718DFE2B983362A635B6CA328A43399C45C5E52EF95976`（513,575 字节）、content.js `8273E4DA9906228BC8087FBEA67C12445329E8ACBDE2EFA7AA1D3EC13E900604`（512,040）、manifest.json `C6157D373EC46B6F952C99F898C72D14DDCC489CE94582497C7F05223422A0D1`（954）、扩展 ZIP `6D121D68F21756D61EBF43D91431DE658296B2D3E6BAF543A55048432EB42984`（154,191）。构建统计：词条 5,104、规则 1,009、`dictBytes` 385,851、`totalBytes` 513,575。
- 安装：本机 Tampermonkey 已覆盖安装 0.2.15（`node tools/install-tm.js --force`，回读「已安装版本 0.2.15」）。
- 报告：`audit/reports/14-untranslated-inventory.md`。
- 快照：`versions/v0.2.15-inventory/`（385 个文件，`SHA256SUMS.txt` 386 条）、ZIP `E9AFDEDDD4E7A15AA58BA9A8D36AC7BDD37C980627B5588717EA11A0D7AA0E05`（387 个条目，2,837,399 字节）。

## 0.2.14（2026-11-23）

- 修 `/console/models` 计数句与按钮的乱码（用户截图「还有 视图 个」「显示 6 / 条 模型」「Looking for a 月度订阅?」）：根因是**通用规则比专有规则先命中**——`^(?<p0>.+?) more$` → 「还有 $<p0> 个」把 `View more` 当「数量 + more」，`^Showing (?<p0>.+?)$` → 「显示 $<p0> 条」把 `Showing 6 of 29 models` 整句吞掉。`rules.extra.json` 顶部加 8 条专有规则：`^View more$` → 查看更多、`^(?<p0>[\d,]+) more$` → 还有 $<p0> 个、`^Showing ([\d,.]+)\s*/\s*([\d,.]+) models$` 与 `^Showing ([\d,.]+) of ([\d,.]+) models$` → 显示 $1 / $2 个模型、`^Showing ([\d,]+)$` → 显示 $1 条、`^Other models$`、`^Looking for a monthly subscription\?$` → 想找按月订阅？、模型目录尾注整句。
- 站点把 `Showing 6 of 29 models` 拆成「Showing 」「6」「 of 」「29」「 models」五个节点，整句规则拆不回，补词条 `Showing` → 显示、`of` → `/`，逐节点拼出「显示 6 / 29 模型」（夹具三种拆分结构均已验证）。
- 价格句：`^Other models: (\$[\d,.]+) \(([\d.]+)%\)\.$`（置于通用价格规则之前）与 `^(.+): (\$[\d,.]+) \(([\d.]+)%\)\.$`、12 条 `^Example usage totals (\$[\d,.]+) for <月份> ([12][0-9]{3})\.$`。
- 测试：7 个脚本全绿；夹具与真机均确认 `/console/models` 出现「显示 6 / 29 模型」「查看更多」。

## 0.2.13（2026-11-23）

- 修掉用户 9 张截图里的缺陷。引擎四条：① 规则表改为**部分命中不放弃**（`trCoreUncached` 循环里 `partial` 先存、全覆盖命中才立即返回）——旧行为是「第一条命中的规则就算捕获槽没译出也返回」，于是通用箭头规则 `^(?<p0>.+?) → (?<p1>.+)$` 吞掉 `In the app, choose …` 整句、专有模板永远轮不到；② `looksLikeValue` 由 `\b` 改为整串锚定 `/^[\d.,]+\s*(tok|tokens|k|m|ms|s|min|hr|h|d)$/i`（`52m ago` 不再被当「值」）；③ `processTransparentSentence` 拼槽前对每个槽跑 `looksLikeValue`，命中就放弃整句切分（`No policies or reservations apply to …@….` 不再错位、重复片段消失）；④ 新增顶部指示条重算 `syncNavIndicator`/`syncNavIndicators`/`resetNavIndicators`（站点只按英文标签量一次宽度，译文变窄或 SPA 换页后不再重算，导致下划线偏移；原 `transform` 存 `data-oc-zh-nav-tf`，关闭翻译时写回）。
- 词条与规则：`dict.extra.json` 513 → 795 键（约 250 条国家/地区来自 `Intl.DisplayNames(['zh-CN'],{type:'region'})` + 8 条站点写法手补：Falkland Islands (Islas Malvinas)、Hong Kong、Macao、Netherlands (Holland)、Palestine、United Arab Emirates (UAE)、United Kingdom (UK, Britain, England)、United States (USA, America)），另补引导卡第 2 步整句、`In the app, choose`、`No models match your search or filter.`（站点文案已变）、`Extension`、`Choose who this extension is reserved for.`、`No API keys`、`Members create personal API keys from Account settings.`、SSO 回调长段；`rules.extra.json` 98 → 108（`models? can't be matched` 含单数、`No policies or reservations apply to …`、`s/m/h/d/w/mo/y ago` 七条相对时间）。
- 「自带中文页面」审计：带 `Accept-Language: zh-CN` 抓取计数，`/status` 171,657 字节/CJK 0、`/console` 90,321/0、`/console/changelog` 34,033/0，只有官方 `/zh/data` 415,979/**1085**。结论：唯一自带简体中文的是官方 `/zh/*` 站，它从来不在 `pages.json` 的 `matches` 里，**没有需要移除的页面、也不必改匹配范围**；`test-metadata.js` 新增 `NATIVE_ZH_SAMPLES` 守卫，任何 `@match` 覆盖这些路径直接失败。
- 真机验证（CDP 常驻桥把 `dist` 注入登录态 org 标签页；TM 旧版先 `Alt+Shift+Z` 关掉、`localStorage` 置 `1`、`data-oc-zh-web-beat` 置 `0` 再注入）：`/providers` 指示条 `expX 157 / expW 38.885`、实际 `157.375 / 38.8854`（站点原值 `198.375 / 59.0833` 是英文 Providers 宽度），`/activity` `16 / 25.927`；引导卡第 2 步、`In the app, choose …` 无英文残留；`/models` 搜索 `zzzz` 出「没有模型匹配你的搜索或筛选条件。」；`time` 全变「1 小时前」；`/settings/billing` 国家/地区 246 项全中文；`/settings/security` SSO 回调段中文（`APIs & Services` 等 Google 控制台标签按既有规则保留英文）；`/reservations/new` 对话框全中文；六条 org 路由复扫 0 条真残留。
- 测试：7 个脚本全绿（`[metadata] version=0.2.13 … excludes=0, scopes=2`、`[guards] cases=85`、`[terms] terms=231 violations=0`、`[test-rule-index] rules 985 failures []`、`node --check` 通过）。
- 产物：用户脚本 `78624B90275EF76749FC4809CE8578D249088B78D1173496C6CE4B6B6C230AED`（502,455 字节）、content.js `E625E560CC9F0F96A042446BDBF027B11E3C07486FF603B1319F29F5F0298963`（500,920）、manifest.json `CA36636FD3E0D022DCE81B5D961AE43EB0D1C8DA33E2ADC85FD651AA6AA28CD4`（954）、扩展 ZIP `7AB6809396908C1A8BA004BBFFB3E2A7420CDAED439C7E54D212CEEEDEB0552B`（150,122）。构建统计：词条 5,034、规则 985、`matches` 8、`excludes` 0、`scopes` 2、`dictBytes` 375,668、`totalBytes` 502,455。
- 快照：`versions/v0.2.13-app-defects/`（378 个文件，`SHA256SUMS.txt` 379 条）、ZIP `B81A97308B516CA1C8E8ACAB4F1D9D159F7F87936AA8C51ED9FA7F905E80F27E`（380 个条目，2,771,257 字节）。
- 安装：本机 Tampermonkey 已覆盖安装 0.2.13（TM 更新页点「更新」，随后重开安装页显示「已安装版本 v0.2.13」）；真机 `/console/<org>/providers` `lang=zh-CN`、标题「提供商 | OpenCode 控制台」、指示条 `157.375 / 38.8854`（站点原值 `198.375 / 59.0833` 存进 `data-oc-zh-nav-tf`），刷新后保持中文。按需求记录 新增长期要求 `R-035`：每版收尾必须装到本机 TM。

## 0.2.12（2026-11-22）

- 四张营销页（`/console/teams*`、`/console/enterprise*`、`/console/support*`、`/console/integrations*`）从整页 `@exclude` 迁到作用域白名单：`pages.json` 新增 `scopes` 第二项 `marketing`（8 条 path，`scope` 为 `header.console-landing-nav`、`footer.console-landing-footer`），`main.user.js` 头部删掉 8 行 `// @exclude`，`excludes` 8 → 0、manifest `exclude_matches` 8 → 0（manifest 1,401 → 954 字节）。正文（h1、卖点长文、CTA）按设计保持英文，站壳与 Console App 不再跳语言。四页共用同一套站壳类名，实测一致（见 `audit/reports/12-marketing-scope.md`）。
- 词条归一（Console 一律译「控制台」，去掉中英混排）：`Open Console` 打开 Console → **打开控制台**（新增）、`Console docs` Console 文档 → **控制台文档**、`Console home` Console 首页 → **控制台首页**；词条 4,752 → 4,753。`terms.json` 新增这三条（带 `forbid`），术语 228 → 231，`[terms] violations=0`。
- 真机验证（真实 Tampermonkey 0.2.12，非注入；本地 `127.0.0.1:8798` 静态服务 + TM 安装页点「更新」，TM 面板显示 `0.2.12 / 386 KB`）：四页导航「控制台/模型/订阅/工作区/企业版/打开控制台」、页脚「产品/法律/连接」+ 中文链接、aria-label「OpenCode 首页/控制台首页/OpenCode 产品/菜单/站点导航」，h1 与正文英文、`main` 内中文元素数 = 0、`document.title` 与 `lang` 未变；`/console/changelog` 与登录后 `/console/<org>` 回归正常；作用域页 `Alt+Shift+Z` 与悬浮按钮切换、`localStorage['oc-zh-web-enabled']` 持久化均正常。
- 查清两项遗留（`TASKS.md` 已挂两版）：**通知中心面板不存在**——`[aria-label="通知 alt+T"]` 是 react-aria 的 `aria-live="polite"` 提示区（空内容），不是铃铛按钮；逐页扫 `/models`、`/activity`、`/billing`、`/` 均无铃铛实例（`use[href*="notif"]` = 0、`[class*="notif"]` = 0）。**`/console/login` 仍不可验证**——已登录访问会 302 到 `/console/<org>`，未登录 SSR（`fetch` 带 `credentials: 'omit'`，200 / 7,549 字节）去掉标签后只剩 `OpenCode Console` 一词，登录表单由 JS 全量渲染。
- 测试：7 个脚本全绿（`[metadata] version=0.2.12 … excludes=0, scopes=2`、`[guards] cases=85`、`[test-rule-index] rules 975 checks 5859750 failures []`），`node --check` 通过。
- 产物：用户脚本 `7417723487BF749FE2F32BA70DB4096795CF8EEF9B9E6A9E8D3C1D21AA14C67F`（488,495 字节）、content.js `82029D04A7D1BE115A7A1753587B454E43F519715FE64C1A6B8440B72AA318C6`（486,960）、manifest.json `110C705B5604A5E07E7CA2CB475FEFC418CA5760E71E623F8159DD405EFA0AB5`（954）、扩展 ZIP `3D6D0C9F439455CEAB62193A56F6BE412763B9C33C2563A5EAE87768CB826637`（143,598）。构建统计：词条 4,753、规则 975、`matches` 8、`excludes` 0、`scopes` 2、`dictBytes` 365,221、`totalBytes` 488,495。
- MV3 扩展本版未重装（环境只保留 Tampermonkey），扩展侧为引擎字节同步。
- 快照：`versions/v0.2.12-marketing/`（375 个文件，`SHA256SUMS.txt` 376 条）、ZIP `8D052463DBDCEE9126CAA33CC12C3CC7539E2BC7BE74BE6292F462D1E819499E`（377 个条目，2,725,058 字节）。

## 0.2.11（2026-11-22）

- 新增**作用域白名单**（引擎 scope 机制，`ISSUES.md` I-026 结案）：`src/pages.json` 顶层加 `scopes`，声明「路径 + 选择器」；`main.user.js` 加纯函数 `scopePathMatches`/`activeScope`、`refreshScope`/`walkScope`/`walkScopeRoot`/`inScope`，`fullPass` 在作用域页只走 `walkScope(null)`、不调 `updateTitle()`、不改 `<html lang>`，`flush` 里把作用域外节点过滤掉（只下探命中选择器的子树）。当前一条：`changelog` → `header.console-landing-nav`、`footer.console-landing-footer`、`time.console-changelog-date`、`a.console-changelog-back`。
- `/console/changelog*` 从 `@exclude` 放开（`excludes` 10 → 8，`main.user.js` 头部删掉两行 `// @exclude`）：只译导航、页脚、日期与「← 全部更新」返回链接，正文（含 `Read more`）、hero 标题、标签页标题按设计保持英文。
- 构建/测试接线：`lib/pages.js` 导出 `scopeEntries`；`build-all.js` 产出 `globalThis.OPENCODE_ZH_SCOPES` 并打印 `scopes: ['changelog']`；`test-metadata.js` 校验 scope 的 label 唯一、paths 以 `/` 开头、必须被 `@match` 覆盖且不被 `@exclude` 吃掉、`dist` 里含该全局，指标行加 `scopes=1`；`test-guards.js` 新增 11 条 `scopePathMatches`/`activeScope` 断言（`/console/changelogs` 不误伤）与 4 条接线断言，`cases=70 → 85`。
- 词条（503 → 512 键）：`All updates`、`Console docs`、`Privacy policy`、`Subscriptions`、`Terms of service`、`Console home`、`Menu`、`Site navigation`，以及页脚品牌长句 `Everything you need to work with AI, in one place. …`。`Teams` 仍按既有口径译「工作区」（`terms.json` 记「产品已把 Team 改称工作区」）。
- 真机验证（注入 `dist/` 构建到真实标签页；TM 0.2.10 因 `@exclude` 在 changelog 上不运行，无双实例）：索引页导航「控制台/模型/订阅/工作区/企业版/打开 Console」、页脚「产品/法律/连接」与 12 条中文链接、日期「2026 年 11 月 14 日」，正文含中文的 `<p>` 数 = 0，`document.title` 仍 `Changelog | OpenCode Console`，`<html lang>` 仍 `en`；详情页日期与返回链接为中文；`Alt+Shift+Z` 关→英文回滚、再开→中文恢复；向 header 注入的新链接被译、向 `#main-content` 注入的句子不被译；`/console/<org>/activity/audit` 仍整页翻译。
- 产物：用户脚本 `088C953D4BEE76F672BE815C513D2BC16D5F41B1F2D0B3E44814E939E1682D70`（488,573 字节）、content.js `E9F8862C6536593B2E5F2E1E985D1F09CE7C8A7F6A59D79387DF559086F483F2`（486,578）、manifest.json `B110D805D51BDAF10F84808F89D83116D6E4677AAFDBA1E4F6ECD2C0A6E20196`（1,401）、扩展 ZIP `A46C35FCE3E1196C1BCC771377F069AC7FF943859BC5D9AD0F9F671385AB13FB`（143,597）。构建统计：词条 4,752、规则 975、`matches` 8、`excludes` 8、`dictBytes` 365,218、`totalBytes` 488,573。
- MV3 扩展本版未重装（环境只保留 Tampermonkey），扩展侧为引擎字节同步。

## 0.2.10（2026-11-22）

- 术语议题纠偏：所谓"8 条术语漂移"在 0.2.6 复核时已被判成合法语境变体（写进 `data/terms.json` 的 `also`、清空 `terms-baseline.json`），`check-terms` 现在是 `terms=228 dictHits=183 violations=0 baseline=0 new=0`。本版改的是文档表述（`TASKS.md`/`PLAN.md` 里"存量 8 条漂移待修"已过期），不是词库。
- 未覆盖术语核查：45 条里 2 条有覆盖，其余按页面归组用真机扫描逐条确认——多数要账单/发票/服务账号/模型详情数据才渲染，当前免费 Personal 工作区看不到；只补有证据的 `Chart grouping` → 图表分组，其余在 `audit/reports/10-term-consistency.md` 写明"无法在当前账号验证"。
- 面包屑路径列表：新增引擎函数 `translatePathList`（含 `›` 时按顶层逗号切列表、逐段 `trCore`、译不出的句子段让整串放弃、用"、"连接），修掉 `Models › gemini-decision-1 › Enabled` 只译开头一段的夹生串；同时删除 `^Models › (.+)$`、`^Providers › (.+)$` 两条只换开头的规则。
- 审计日志整行 `aria-label`：两条规则（含/不含 `and N more`）放到 `rules.extra.json` 最前面，避开通用 `^Updated (.+)$`/`^Created (.+)$` 抢先；夹生守卫新增 `isPreservedIdentifier`，原文里原样保留的型号名（`gemini-decision-1`、`big-pickle`）不再让整句退回英文。
- 周期区间：`^Period: (.+)$` 收窄为 `^Period: ([^,→]+)$`，新增 `^Period: (?<p0>.+?), (?<p1>.+)$` → `周期：$<p0>，$<p1>`、12 条短日期与通用箭头规则；排行榜 `aria-label` 变"周期：本周，11 月 16 日 → 11 月 22 日"。
- 策略页：新增 `applies to all N members and service accounts` 与 `can spend up to X a month combined across all spend` 两条规则，`/policies/new?template=workspace` 变"整个工作区每月合计最多可花费 $0"。
- 测试：`test-guards.js` 沙箱补 `trDictOnly` 桩、新增 6 条断言（型号名保留 / 原文没有的英文仍拦 / `Low-cost` 仍拦 / 不传 source 行为不变），接线断言同步新签名，`cases=64 → 70`。
- 真机复扫（TM 0.2.10）：`/activity/audit` 8 条（其中 4 条是中文句里的型号 slug，扫描器按英文 token 计数）、`/policies/new` 2 条、`/activity/leaderboard|usage|overview` 各 4 条，剩余全部是设计保留项（工作区名 `Personal`、模型名、`通知 alt+T`、`搜索控制台（Ctrl K）`）。
- 产物：用户脚本 `F396CBAE9E378A82543E9F46861F4221849C63CBC05F0B7FBB6803BF21A21C00`（484,312 字节）、content.js `D88CF3F7B4B532C9C862DD61B717BFA9E5CE8D8036E0DEF1F8196B41867CB3A0`（482,201）、manifest `678F2F6D8403E90232501B5BCA675FDEEAF38F87857642C4D64648CA81955B19`（1,505）、扩展 ZIP `6EF37BECE9F8A5212E7EBE9E77BEBDE13E86BDE3077E1CB1CE025E8176A02074`（142,170）；快照 `versions/v0.2.10-pathlist/`（374 个文件），ZIP `3D0B2EBEBF9AF3FF4FFD68A43C99045973A6870AC34570EFB2B632B42734BF0E`（375 条目，2,705,392 字节）。
- MV3 扩展本版未重装（环境只保留 Tampermonkey），扩展侧仅为引擎字节同步。

## 0.2.9（2026-11-22）

- 修掉 `title` 属性长散文未译（`ISSUES.md` I-024）的真实根因：这两句在官方词库里**本来就有中文**，卡在守卫白名单——译文里的 `GET`/`BYOK` 被残留英文守卫判成还没译完，整句退回英文。`src/main.user.js` 的 `KEEP_WORDS` 增加 `get/post/put/curl/byok`。
- 词条：`List price` → 标价、`Model type` → 模型类型（模型表表头与 aria-label），词条 4,740 → 4,742。
- 名字槽：`nameLikeSlot` 允许"数字 + 1–3 个字母"的参数量写法（`40B`、`70B`），修掉 `Flint 40B enabled` 保留英文。
- 测试：`test-guards.js` 增加 7 条（GET/POST/BYOK 不算夹生、小写散文仍拦截、`Flint 40B`/`Llama 70B`/`40B` 算名字），`cases=57 → 64`。
- 工具：新增 `tools/scan-residue.js`，用常驻 CDP 桥逐路由采样，只统计**可见**英文残留（`checkVisibility()` 为假的隐藏 tab 面板不计），结果落盘 `data/captures/app-residue-*.json`。
- 评估过但未采用：Console 整句预翻译层（`src/console.js` + `pages.json` 的 `console.pre`）建好后回退——根因是白名单而不是缺层，多一层只会多一份维护面。
- 真机回归（TM 0.2.9，真实账号）：`/console/<org>/activity` 可见残留 25 → 11 条（余下全是工作区名 `Personal`、命令 `/models`、中文句里保留的品牌名与邮箱日期），工作区用量卡片 tooltip 变中文；`/console/<org>/models` 残留 105 → 5 条非模型名（`List price`/`Model type`/`Flint 40B` 全部修好）；`/status` 回归通过（title「性能下降 · OpenCode 状态」、lang=zh-CN、CJK 434）。
- 产物：用户脚本 `3F87BA18EBFC1FC78F8D2AF3DF9EC4B9B5382231B7A222EDC195FC8E94E4E070`（479,631 字节）、content.js `EF0A0BBCBFCD2A36F4B56504F2FD635C1A5E09AD094C068DAB88C6FB8563DF29`（477,521）、manifest `A0E2E49EBB3411B064C35448E984962AA7A39EB43BD8A8226AD90E1398615E72`（1,504，matches 8 + exclude_matches 10）、扩展 ZIP `4CCAD1B666B1CBE464B6372413FBA5533701679880F4948234F47501A974831D`（140,642）。
- 快照：`versions/v0.2.9-whitelist/`（353 个文件）、ZIP `B651D250D7458ACB690E70F0B3A1343EC72ACD0EC3D9D7AD1ED6167778F19953`（355 个条目，2,676,449 字节）。
- MV3 扩展本版未重装（用户环境只保留 Tampermonkey），扩展侧仅为引擎字节同步。

## 0.2.8（2026-11-22）

- 规则修正：活动流动作句不再倒装。`rules.extra.json` 首条 `^Updated (.+)$` 拆成 4 条——`^Updated (今天|昨天|YYYY-MM-DD|Mon D[, YYYY])$` → `更新于 $1`，其余 `^Updated (.+)$` → `更新了 $1`，`Created` 同形拆成 `创建于 $1` / `创建了 $1`。原写法把动作句当日期，出现 `Updated OpenCode` → `更新于 OpenCode`、`Created kiznd@outlook.com` → `kiznd@outlook.com创建`。
- 规则去重：`build-dict.js` 新增 `seenSources`，同一正则来源只保留最先出现的一条（人工/页面层优先；官方模板遇到已存在来源跳过）。修掉官方 `agents.detail`（`{date}创建`）与 `scim.created`（`创建于{date}`）对同一正则给出相反替换的冲突；本版跳过 58 条重复模板，规则 982 → 970。
- 回归测试：`test-rules.js` 从“打印样例”改为 9 条带期望值的用例，不匹配退出码 1（含 `Updated OpenCode`、`Created kiznd@outlook.com`、`Created Nov 18`、`Updated Nov 20` 四条活动流用例）。
- 登录后路径覆盖（I-012 主体，`reports/09-logged-in-coverage.md`）：实测 14 条路由（账单/设置/成员/服务账号/安全/隐私/账户/动态/提供商/控制/模型/Go），标题与正文基本全中文，只剩品牌名、模型名/ID、工作区名 `Personal`（`isHardSkip` 刻意跳过）。
- 支付边界（用户 2026-11-22 授权）：控制台内自绘支付弹窗可点开查看；选银行卡会跳 `checkout.stripe.com`，脚本不匹配该域，**支付界面不注入翻译**；未提交任何表单。
- 真机回归（TM 0.2.8，真实账号）：`Updated OpenCode` → `更新了 OpenCode`、`Created kiznd@outlook.com` → `创建了 kiznd@outlook.com`；`@exclude` 页面（`/console/teams`、`/console/changelog`）仍完全不翻译。
- 未验证（留档）：通知中心面板（`aria-label="通知 alt+T"` 的矩形点击与 `Alt+T` 都未让面板出现）、`/console/login`（要登出，不做）、`title` 属性长散文（`ISSUES.md` I-024，计划按页面层整句表处理）。
- 产物：用户脚本 `1DD6114FDF7293FFD85D9CA1DF097D7FB0C0357B05C8777808ABE6D4D2597B4E`（479,124 字节）、content.js `2860A39CF6FD4184B7E568A42776E54CBADF7484436D21A00D9C94277634E757`（477,014）、manifest `E96CC92F46B68680C20B488D1D013FF3CBA6EA605FA11D84AE183D1C69E09368`（1,504）、扩展 ZIP `723D1B3F364CDD250835423B9CC75132BE35375ACDC8A6B4152E4F32AB4B5B4A`；快照 `versions/v0.2.8-rules/`，ZIP `7EE8B24CB9815F8A8D0D1330B5668F14D81FDA52D17E6E4DD38E1972F319C75B`（349 条目，2,662,943 字节）。

## 0.2.7（2026-11-22）

- 新增**单实例租约**：两个隔离世界共享 DOM，用 `<html data-oc-zh-web-beat>` 心跳做先到先得——拿到租约的实例每 5 秒续租（`HEARTBEAT_MS`），心跳超过 20 秒（`OWNER_STALE_MS`）允许新实例接管；未拿到租约的实例在 `whenDocumentElement` 最前面直接返回，不装标题钩子、不建按钮、不改存储。
- 触发原因：同一页面出现两个悬浮开关。实测溯源不是"代码重复建按钮"，而是 Chrome 里同时装着 **MV3 扩展 2.6.0（无租约的旧构建）** 与 **Tampermonkey 0.2.7**，两者各注入一次；新构建拿到租约，旧构建照旧建按钮，所以看到 2 个。
- 测试：`test-guards.js` 46 → 57 条（`isOwnerAlive` 8 条边界 + 3 条启动接线断言，并把三个常量与函数导出到测试沙箱）。
- 真机回归（TM 0.2.7，CDP 常驻桥）：`/status` 单开关、CJK 436、`data-oc-zh-web-beat` 正常续租；开关关 → `Degraded performance · OpenCode Status`/lang=en/CJK 0/`localStorage`=false；再开 → 恢复；等 35 秒（页面 30 秒重建）仍全中文。about:blank 连续注入两次 dist 后仍只有 1 个开关。
- 环境侧：本机 MV3 扩展（2.6.0）已停用，只保留 Tampermonkey 0.2.7；因此"两个开关"不再出现。
- 产物：用户脚本 `39DA9739AB04F622C56950DA48CA33B984EFD702DBD5394110B2561F80AAAF33`（479,634 字节）、content.js `8C434C69FA8977674C2D679FD282544812EB7A358E23B2F182E000BDB5C09C10`（477,524）、manifest `08A660279E647E5871FB26705003B57955216DA6D807C24FB168503488A88A1F`（1,504）；快照 `versions/v0.2.7-single-instance/`，ZIP `5869A01C351C73D65A73824FE50763EE5FC92A69F15716252773839F4D17B01D`（348 条目，2,657,694 字节）。

## 0.2.6（2026-11-22）

- 夹生守卫放宽：新增 `nameLikeSlot`——整段都是“大写开头或版本号”的词按模型名/产品名放行（`Big Pickle enabled`、`Claude Fable 5 enabled`、`Claude Fable 5.1 enabled`、`Claude Haiku 4.5 enabled`、`V2 Turbo` 均可译），`-ed/-ing/-ly` 屈折形态与含连字符/斜杠的仍判不安全，`Included Models`、`Low-cost`、`lower case` 继续放弃整条规则。
- 版本号 token：`nameLikeSlot` 允许 `5`、`5.1`、`4.5.2` 这类纯数字/版本号 token。
- 术语门禁收口：`data/terms.json` 为 8 条“漂移”补 `also` 语境变体并清掉过度 `forbid`（Switch team / Paid / Capabilities / Total / No requests / System / Expires / Loading...），`check-terms` 从 `violations=8` 变 `violations=0`，基线清零（棘轮保留，只拦新增）。
- 注释：`src/main.user.js` 补 15 个段首注释（全局状态/规则索引/词库/翻译主链/残句/遍历/分段/整句槽位/属性/标题/开关存储/观察/按钮/启动），`src/status.js` 补归一化、日期分支与分派优先级注释。
- 测试：`test-guards.js` 39 → 46 条（新增 `Big Pickle`、`Claude Fable 5`、`Claude Fable 5.1`、`Claude Haiku 4.5`、`V2 Turbo` 与两条负例）。
- 真机回归（TM 0.2.6）：`/console/*/models` CJK 233，读屏标签 50 条全中文（`Beam 已启用`、`Big Pickle 已启用`、`Claude Fable 5.1 已启用`）；`/status` CJK 436；`/console/teams`、`/console/changelog` 不翻译。
- 真机回归（MV3 侧载 0.2.6，TM 关闭单实例）：`/models` CJK 233、`/status` CJK 436、`/console/teams` lang=en/CJK 0，开关关→回英文、再开恢复。
- 使用约束补充：卸载扩展或停用 TM **不会**清掉已打开标签页里已注入的实例，判断实例数应在**新加载**的页面上数 `#oc-zh-web-toggle`；同一时间只启用一种形态（`ISSUES.md` I-021）。
- 产物：用户脚本 `61F70AC1C572ABB07CFAEAFD783AD4B84BB435C4271956134E403F905FA01BFA`（477,559 字节，这是旧编号 2.6.0 的构建；0.2.6 只改版本串，字节数相同、哈希不同，未单独留快照）；快照 `versions/v2.6.0-slot-names/`，ZIP `E1C5C451416988BF15CBD1A6E4BE8BC7559BB5D5D7C99B936278A762D86FE541`（348 条目，2,653,297 字节）。

> 以下为旧编号 2.x 段（止于 2.5.0）：2.6.0 与 0.2.6 为同一构建，仅小数点前移；本段与 0.2.x 不可直接比较。

## 2.5.0（2026-11-22）

- 新增三道守卫（不改注入方式，只在翻译链上加保护）：
  - 值守卫 `looksLikeValue`：纯数字、日期、价格、百分比、ID、路径、模型 ID 等动态值不翻译，避免把数据当英文句子。
  - 夹生守卫 `unsafeSlot`：模板规则的捕获槽若像散文（多词、含空格/连字符、小写开头、-ed/-ing/-ly 结尾）就放弃整条规则，消灭 `Low-cost 模型`、`Included 模型`、`Integration · Early访问权限` 这类碎片。
  - 残留英文守卫 `hasUntranslatedEnglish` + `sentenceLength`：整句翻译后仍含未译英文则回退原文，不再输出半句中文。
- 产品侧：`@exclude` 10 条（`/console/changelog*`、`/console/teams*`、`/console/enterprise*`、`/console/support*`、`/console/integrations*`，含 www），营销长页与每周变动内容保持英文；manifest 同步写 `exclude_matches`。
- 词条：新增 `Personal`→个人、`Embeddings`→嵌入（按 `terms.json`，禁用“向量”）；词条 4,740、规则 982。
- 修复：`gmSet` 同时写 GM 存储与 localStorage，修掉“Tampermonkey 与 MV3 扩展并存时关闭汉化后 localStorage 仍为 true”的真实缺陷。
- 测试：新增 `scripts/test-guards.js`（39 条断言，含接线检查：值守卫位置、槽标记、长句守卫、预翻译接入、存储双写）；`test-metadata.js` 比对 `@exclude` 与 `exclude_matches`。测试脚本 6 → 7 个。
- 真机回归（TM 2.5.0）：`/status` 全中文；`/console/*/models`（`Beam 已启用`、`嵌入`）与 `/go` 中文；`/console/teams`、`/console/changelog` 语言为 `en`、无开关、CJK 0 → `@exclude` 生效。
- 真机回归（MV3 侧载 2.5.0，TM 关闭单实例）：`/models` CJK 141、`/status` CJK 436、两处 `@exclude` 页面 `lang=en`、CJK 0、无开关（manifest `exclude_matches` 生效）；开关关 → CJK 0、图例回英文、`oc-zh-web-enabled=false`，再开恢复；35 秒重建仍中文。证据 `audit/reports/06-install-regression.md`。
- 已知使用约束：Tampermonkey 与扩展**同时启用**会双实例注入（两个开关、状态分裂、关不彻底），同一时间只启用一种形态（`ISSUES.md` I-021）。
- 产物：用户脚本 `8EC11FD344D4CAEAD9F8AEF87AD21C9569832920CE14C91DB6D6BC3CE40CC500`（472,607 字节）；快照 `versions/v2.5.0-guards/`，ZIP `B44B6BBB9EA315204D9D61A6AED3554FFE5E3540733003B78A95D3421D852725`。
- 随本版一并交付的工程侧改动：
  - 新增术语门禁：`data/terms.json`（228 条，来自 `LOCALIZATION-GUIDE.md`）、`scripts/check-terms.js`、`data/terms-baseline.json`（存量 8 条漂移，只拦新增）。已接入 `test-all.js`，测试脚本由 5 个增至 6 个。
  - 新增 `audit/PLAN.md`（第 2 版）：四项任务对照表（1 ✅ / 4 🟡 / 2 ✅ / 3 🟡 待拍板）、六处记录维护规则、A–E 五阶段（A 收口 / B 敢装 / C 全站范围 / D 2.5.0 / E 之后）与风险回退表。
  - `build-dict.js`、`build-all.js`、`pages.json` 补输入/输出与预翻译语义注释（不影响产物字节）。
  - 新增 `scripts/snapshot-version.js`（`--init` / `--finish`），快照流程写入 `versions/README.md`。
  - 产物哈希不变：用户脚本仍 `5D6D5941A78318DDFB0B076B8B2650913FCE392732FAA441B55B55C4DDCD2D1B`。
  - 首屏成本实测（`audit/reports/07-first-load-cost.md`）：热缓存 Console 首屏 0.6–0.8 s，冷缓存 FCP 7.5 s / LCP 11 s，翻译在 DCL 后 +19 ms——I-007 归因网络与页面 JS 体积，不是脚本。
  - 全站汉化范围分析（`audit/reports/08-site-scope.md`）：sitemap 2040 条 URL 归组 + 29 页抽样 + 13 页浏览器实测。结论：官方 `/zh` 已覆盖首页/产品/品牌/数据等，不需再译；Console 营销页 27 路由已 `@match` 但半译（残留 22–124 条/页，含 `Low-cost 模型` 类碎片），需在补全与 `@exclude` 之间定方案；`/zh/changelog`、`/zh/font` 官方回退英文。证据在 `data/captures/site-scan-2026-11-22/`。
  - `audit/REQUIREMENTS.md` 新增 R-020：按「1 上个版本收口 → 4 工程结构与同类项目参考 → 2 Status 汉化 → 3 全站必要汉化」推进并持续维护版本/要求/问题三类记录；R-007、R-009、R-015、R-016 状态更新为已完成并附证据，R-017 改为基本完成。
  - 调试链路打通：Chrome DevTools MCP 改为桥脚本 + `--wsEndpoint`（适配 `--portable` Chrome 只有 WS 没有 `/json/*` 的情况），`list_pages` / `evaluate_script` 实测可用。
  - Tampermonkey 测试版 v5.6.6242 真实安装 2.4.0（更新页点击“更新”），`GM_*` 分支验证通过；MV3 侧载在真实 Chrome 154 完成回归（CDP `Extensions.loadUnpacked`）：Status 全中文、40 秒重建、开关、Console 回归通过，见 `audit/reports/06-install-regression.md`。

## Unreleased

- （暂无）

## 2.4.0（2026-11-22）

- 新增 `https://opencode.ai/status/` 汉化：标题、状态、事件、服务行、日期区间、时长、速度、图例、aria-label、关于本页问答。
- 引擎新增页面预翻译层接入：`trCoreUncached` 在词库查询前遍历 `OPENCODE_ZH_PRE`，返回字符串即采用；`status.js` 只在 `/status` 注册，其他页面零开销。
- 新增 `src/status/dict.json`（43 条静态词条）与 `src/status/rules.json`（2 条全锚定兜底规则）。
- 新增 `scripts/test-status.js`：37 条固定用例 + 3 条负向用例 + 规则格式校验 + 实页快照覆盖率（218 条）。
- `pages.json` 启用 status；`@match` 由 4 条增至 8 条；manifest matches 由页面清单生成。
- 版本号同步：`package.json`、`@version`、manifest 均为 2.4.0；描述补 Status。
- 词条 4,739、规则 982；用户脚本 466,546 字节。
- 用户脚本 SHA-256：`5D6D5941A78318DDFB0B076B8B2650913FCE392732FAA441B55B55C4DDCD2D1B`
- 快照 ZIP SHA-256：`2F935BCAD0D08D68B6E32CF35E886101EF63B6C72E8AC43A160D1C1E85B2AD6B`
- 快照：`versions/v2.4.0-status/`
- 真机回归（CDP 注入 `dist/` 产物）发现并修复三处缺陷：`GET /api/status` 被 Console 词库误译成“开通”、FAQ 第 5 段含换行/弯引号导致整句未命中被拆成“不能为空”、“OpenCode products” 未覆盖；修复方式是预翻译层“原样认领”语义、键值归一化查表与补词条。
- 真机实测通过：全页中文、30 秒刷新不残留、`Alt+Shift+Z` 关闭恢复英文并可再开、`/console` 无回归。
- 未做：真实 Tampermonkey 安装与 MV3 侧载仍列在 `audit/TASKS.md` P2。

## 2.3.10（2026-11-20）

- 修复中文标签变窄后，标签组白色活动指示条仍按英文宽度绘制的问题。
- 已翻译 `.tabs` 组按内容宽度布局；指示条按当前标签文字重新测量。
- 真实 Tampermonkey 五标签验证：最大 `leftDiff` 0.46875px、`widthDiff` 0.34375px；路由重算后 <0.001px。
- 词条 4,696、规则 980；用户脚本 441,819 字节。
- 用户脚本 SHA-256：`9A8475D421B328BE0F01045B35335539CFE3F5C7CD206479CE329AE159B0F377`
- 快照 ZIP SHA-256：`0A80BA9933126D60ADD6933848F1A1E8A2F6B7173A55FF1A2EE000957E8AAD8D`
- 快照：`versions/v2.3.10-tab-indicator/`

## 2.3.9（2026-11-20）

- 增加 `document-start` 页面主世界标题钩子，拦截 `Document.prototype.title` 写入。
- 页内路由切换不再先提交英文标题；整页重载仍有约 0.22–0.33s 的 HTML 英文标题窗口。
- 快照：`versions/v2.3.9-localization-quality/`

## 2.3.5（2026-11-20）

- 补“我的用量”“连接提供商”等文案与按钮/菜单标题映射。
- 21 个 Console 路由标题均为中文；`Personal` 保持原文。
- 2.3.4 为中间构建，无单独快照。
- 快照：`versions/v2.3.5-localization-quality/`

## 2.3.3（2026-11-20）

- 标题预写/锁定；工作区名保留；术语清理（工作区、提供商）。
- 2.3.0–2.3.2 为连续中间构建，无单独快照。
- 词条 4,696、规则 980。
- 快照：`versions/v2.3.3-localization-quality/`

## 2.2.1（2026-11-20）

- 补 Go 模型页 `Only enabled models are available with Go.`。
- 调度逻辑与 2.2.0 相同。
- 快照：`versions/v2.2.1-coverage/`

## 2.2.0（2026-11-20）

- 观察器刷新从 40ms 防抖改为 `queueMicrotask`。
- 路由切换英→中正文延迟约 44ms → 7.9ms。
- 快照：`versions/v2.2.0-fast-flush/`

## 2.1.0（2026-11-19）

- 独立重写版：移除远程 `@require`、`unsafeWindow`、调试全局变量。
- 词库/规则内嵌；规则首字符索引；属性批处理；观察器合批去重。
- 模型页首次全量翻译约 192ms → 50–78ms；最大 flush 约 209ms → 约 46ms。
- 快照：`versions/v2.1.0-standalone/`

## 历史基线

- 1.3.0：pooneyy 原版，其 `local.js` 词库/规则基线保留在 `src/base/local.js`（原版引擎代码未随仓库分发），不再作为运行版本。
- 2.3.6–2.3.8：标题钩子试验，汇总在 2.3.9 快照。


