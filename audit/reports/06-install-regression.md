# 06 真实安装回归（MV3 侧载 + Tampermonkey）

日期：2026-11-22
对象：`dist/extension/`（2.4.0，manifest 8 条 `matches`）
环境：便携版 Chrome 154.0.8037.58，远程调试端口 52892（`DevToolsActivePort` = `52892` + `/devtools/browser/41eba98f-e81e-4844-a2b5-7b0adcd583be`）

## 方法

不装第三方工具，直接走 CDP：

1. 连接 browser WebSocket，调用 `Extensions.loadUnpacked({ path: "dist/extension" })` 侧载 → 返回扩展 ID `jccijhpefpolaemnhbchpilfnlmpdbpe`。
2. `Target.createTarget` 打开 `https://opencode.ai/status/?oczh=mv3` 与 `https://opencode.ai/console/.../activity?oczh=mv3c`（带唯一 query 便于定位，也保证每次都是新文档，避免旧注入脚本干扰）。
3. `Runtime.evaluate` 读 DOM 断言；`Page.captureScreenshot` 截图存证。
4. 开关测试点页面内真实按钮 `#oc-zh-web-toggle`，不伪造 `localStorage`。

## 结果（全部通过）

| 项目 | 实测 |
| --- | --- |
| 扩展侧载 | `Extensions.loadUnpacked` 成功，content script 在 `document_start` 生效 |
| `/status` 标题 | `性能下降 · OpenCode 状态`，`documentElement.lang = zh-CN` |
| 主标题/摘要 | `性能下降`；`发往 控制台 API 的部分请求失败。` |
| 图例 | `暂无数据` / `服务中断` / `性能下降` / `运行正常` |
| 服务行 | `控制台 API 仪表盘、工作区与密钥 性能下降`、`请求日志 用量与请求历史 运行正常`、`推理 API 所有托管模型的网关 运行正常` |
| 进行中事件 | `错误率升高` + `开始于 11 月 20 日 20:46 UTC · 已持续 1 天 9 小时` + `请求失败比平时更频繁。` |
| 事件列表 | `11 月 22 日 响应缓慢 按量付费 · 11 月 22 日，03:01–03:08 UTC 7 分钟` |
| 速度 | `1.6 秒 · 158 Token/秒` |
| aria-label | `OpenCode 首页`、`OpenCode 产品`、`控制台 API，最近 7 天的状态`、`Go，最近 7 天的状态` |
| 关于本页 | 5 个问题全中文；第 5 段整句 `可以。 GET /api/status 返回当前状态、事件，以及最近一周按三小时分段的历史记录，格式为 JSON。无需身份验证。` |
| 页脚 | `©2026 Anomaly。保留所有权利`、`时间均为 UTC`、`OpenCode 控制台与托管推理的实时状态，每分钟检查一次。` |
| 30 秒重建 | 第 6 秒与第 46 秒两次采样一致，标题、`lang`、图例保持中文 |
| 开关 | 点击按钮 → 标题回 `Degraded performance · OpenCode Status`、`lang=en`、图例英文、`oc-zh-web-enabled=false`；再点 → 全部恢复中文 |
| Console 回归 | `/console/.../activity` 标题 `动态 | OpenCode 控制台`，`lang=zh-CN`，导航/正文中文；状态层未注册（`OPENCODE_ZH_PRE` 在 content script 隔离环境内，主世界不可见属正常） |
| 残留 | 全页仅 `GET /api/status`（有意保留的 API 路径）与 `<noscript>` 文本（脚本启用时不渲染） |

## 结论

MV3 侧载形态在真实浏览器中可用：Status 汉化、开关、30 秒重建、Console 回归全部通过，无新增缺陷。

## 未覆盖

- ~~Tampermonkey 形态需人工安装~~：已补做，见下节。
- 扩展在真实用户配置下的长期行为（自动更新、存储同步）不在本次范围。

## Tampermonkey 安装回归（2026-11-22）

1. 用临时 Node 静态服务（`127.0.0.1:8799`，`content-type: text/javascript`）提供 `dist/opencode-console-zh.user.js`，新标签导航到该地址。
2. Tampermonkey 测试版 v5.6.6242 拦截并打开 `ask.html` 更新页：显示“OpenCode Console 中文界面（独立版）v2.4.0”、已安装版本 v2.3.10、`@match` 变更 diff。
3. 点“更新”→ TM 仪表盘显示 `2.4.0 / 370 KB / 1 分钟前更新`。
4. 先 `Extensions.uninstall` 移除 MV3，再开新标签 `https://opencode.ai/status/?oczh=tm`，即只有 TM 在跑：`title` 性能下降 · OpenCode 状态、`lang` zh-CN、`h1` 性能下降、图例 暂无数据/服务中断/性能下降/运行正常、服务行与摘要全中文、`#oc-zh-web-toggle` 存在。
5. 点真实按钮关：`title` 回 `Degraded performance · OpenCode Status`、`lang` en、图例回英文；再点开：恢复中文，`localStorage.oc-zh-web-enabled` 为 `true`。
6. 等 35 秒（页面 30 秒重建 DOM）：仍全中文，`title`/`lang` 不变。
7. 收尾：`Extensions.loadUnpacked` 装回 MV3，删除测试标签，关闭 8799 静态服务。

结论：`GM_*` 分支（`GM_getValue`/`GM_setValue`/`GM_registerMenuCommand`）在真实 TM 下正常工作；产物哈希未变（`5D6D5941…`）。

## MV3 侧载 2.5.0 回归（2026-11-22，TM 关闭后单实例）

1. 在 Tampermonkey 仪表盘点脚本行的启用开关关闭本脚本（`tr.scripttr .enabler` 的 `enabler_enabled` 消失），确保页面上只有扩展在注入。
2. `Extensions.loadUnpacked({ path: "dist/extension" })` 侧载 2.5.0（ID `jccijhpefpolaemnhbchpilfnlmpdbpe` 不变），逐页 `Page.reload` 后读数。
3. 结果：

| 页面 | 实测 |
| --- | --- |
| `/console/org_*/models` | `模型 \| OpenCode 控制台`、`lang=zh-CN`、CJK 141、单开关 |
| `/status/` | `性能下降 · OpenCode 状态`、`lang=zh-CN`、CJK 436 |
| `/console/teams` | `Teams \| OpenCode Console`、`lang=en`、CJK 0、无开关 → manifest `exclude_matches` 生效 |
| `/console/changelog` | `Changelog \| OpenCode Console`、`lang=en`、CJK 0、无开关 → 生效 |

4. 开关（点真实按钮）：关闭后 `title` 回 `Degraded performance · OpenCode Status`、`lang=en`、CJK 0、图例回 `No data/Outage/Degraded/Operational`、`localStorage.oc-zh-web-enabled=false`；再开恢复中文、`lang=zh-CN`、CJK 436。
5. 等 35 秒（页面 30 秒重建）：仍全中文，`title`/`lang` 不变。

### 排查到的坑：两种形态同时启用会双实例

第一次测 MV3 时每页出现 **2 个** `#oc-zh-web-toggle`，两个按钮提示相反（一个“点击切换为中文”、一个“切换为英文”）；点其中一个关闭后 `lang` 变 `en`、`oc-zh-web-enabled=false`，但正文仍有 146 个汉字、标题仍是中文。

原因：Tampermonkey 与扩展同时在注入，两个实例各持一份开关状态——扩展读 `localStorage`（false），TM 读 `GM_getValue`（历史遗留 true），于是“一个关、另一个继续译”。`gmSet` 双写只能让之后写入的两种存储一致，无法消除两实例并存本身。

结论：**同一时间只启用一种形态**。本次回归结束时 MV3 启用、TM 脚本关闭；切换形态时先关掉另一种再刷新页面。`manifest.json` 只有一个 `content_scripts` 条目（matches 8 + exclude_matches 10），不是 manifest 重复注入。

## 0.2.6 复验（2026-11-22，TM 0.2.6 与 MV3 侧载 0.2.6）

| 形态 | 页面 | 结果 |
| --- | --- | --- |
| TM 0.2.6（MV3 卸载，单实例） | `/console/org_*/models` | `模型 \| OpenCode 控制台`、lang=zh-CN、CJK 233、单开关；读屏标签 50 条全中文（`Beam 已启用`、`Big Pickle 已启用`、`Claude Fable 5.1 已启用`、`Claude Haiku 4.5 已启用`） |
| TM 0.2.6 | `/status` | `性能下降 · OpenCode 状态`、lang=zh-CN、CJK 436 |
| TM 0.2.6 | `/console/teams`、`/console/changelog` | title 英文、lang=en、无开关、CJK 0 → `@exclude` 生效 |
| MV3 侧载 0.2.6（TM 关闭，单实例） | `/models`、`/status`、`/console/teams` | CJK 233 / 436 / 0；开关关 → `Models \| OpenCode Console`、CJK 0、`oc-zh-web-enabled`=false，再开恢复中文 |

补充两条实测经验（写进 I-021）：

- **卸载扩展或停用 TM 不会清掉已打开页面里已注入的实例**：判断实例数要在**新加载**的页面上数 `document.querySelectorAll('#oc-zh-web-toggle').length`；旧标签页残留会让人误判为“关不掉”。
- TM 更新到新版本时，`ask.html` 的“更新”按钮用 `element.click()` 不生效，需走 CDP `Input.dispatchMouseEvent`（`mousePressed` + `mouseReleased`）在按钮坐标上真点；点完 `ask.html` 自动关闭，仪表盘 `tr.scripttr` 的版本随之更新。

## 0.2.7 复验与两个悬浮开关的溯源（2026-11-22）

现象：`/status` 上出现两个 `#oc-zh-web-toggle`，关掉一个后另一个仍把页面译回中文。先怀疑代码重复建按钮，实测排除。

排查路径：

1. 新开的探针标签 `https://opencode.ai/status/?oczh=probe1`：`toggles=2`，但 `data-oc-zh-web-beat` 只被写一次，主世界 `OPENCODE_ZH_DICT` 为 `undefined`（说明不是我用 `addScriptToEvaluateOnNewDocument` 注入的残留）。
2. 一个跑旧构建的标签只有 1 个开关、没有 `beat` 属性 —— 差异点在构建版本。
3. 深读 `chrome://extensions` 的 shadow DOM，`chrome.developerPrivate.getExtensionsInfo()` 显示两条与本项目相关的注入源：
   - `jccijhpefpolaemnhbchpilfnlmpdbpe`「OpenCode Console 中文界面（独立版）」版本 **2.6.0**（无租约的旧构建），当时为 ENABLED；
   - `gcalenpjmijncebpfijmoaglllgpjagf`「篡改猴测试版 5.6.6242」，脚本是 0.2.7（有租约）。
   两者各注入一次 → 2 个开关。

处置与结果：

- `Extensions.uninstall` 返回 `{"code":-32000,"message":"Uninstall failed. Reason: could not find extension."}`；`chrome.developerPrivate` 只有 `reload(id,{failQuietly:true})`，没有卸载方法；`#removeButton` 会弹 Chrome 原生确认框，CDP 点不到。
- 改用 `#enableToggle`（CDP `Input.dispatchMouseEvent` 点两次）把 MV3 旧构建置为 **DISABLED**，未卸载。之后 `/status` 只 1 个开关、`beat` 正常续租。
- 0.2.7 单实例回归（TM 0.2.7 单跑）：`/status` 开关 1 个、title `性能下降 · OpenCode 状态`、lang=zh-CN、CJK 436；点开关 → `Degraded performance · OpenCode Status`/lang=en/CJK 0/`localStorage`=false，再点恢复；等 35 秒（页面 30 秒重建）仍 CJK 436、`beat` 继续续租。
- `about:blank` 连续注入两次 `dist` 产物：第一次后 `toggles=1`、`beat` 写入；第二次后仍 `toggles=1`。

结论：**租约能约束有租约的构建；旧构建仍会各建一个开关**，所以“同一时间只启用一种形态”的约束保留。

## 现场清理

侧载的扩展在 `chrome://extensions`（名称“OpenCode Console 中文界面（独立版）”，版本 2.6.0 旧构建）目前是**停用**状态，不需要时点“移除”（需原生确认框）。测试标签 URL 带 `?oczh=mv3` / `?oczh=mv3c` / `?oczh=v027`，可直接关闭。
