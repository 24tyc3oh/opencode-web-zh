# 架构与扩展点

> 目标：让后续 agent 用最短路径定位代码、理解数据流、安全地增加新页面。
> 当前版本 0.2.22（0.2.22 只补 3 条站壳词条 `exceptions`/`Security Review`/`Trust Center`，`dict.extra` 1,011 → 1,014，并确认真机复扫后营销 `/changelog` 站壳无真缺口；词条 5,244 / 规则 1,030 / 脚本 543,940 字节）；`scopes` 只剩一条：`changelog-marketing`（0.2.21 起 `/console/changelog` 的 `changelog` scope 已删除，该页整页翻译）——（营销版 `/changelog`、`/changelog/*` 共 206 页，10 个根：顶栏/侧栏/菜单抽屉/工具栏/返回/相邻/卡片底/页脚/`time[datetime]`/分页，正文与 `lang`、标题保持英文；需求记录 的取舍是「翻译量大就只译必要内容」）。另有 `zhRoutes` 11 条（`/` `/brand` `/desktop` `/mini` `/mobile` `/press` `/sdk` `/terminal` `/legal` 精确，`/product*`、`/data*` 前缀）表示 **站点自带官方中文** 的营销路径：中文模式在解析期换到 `/zh…`，这些页不翻译、只留悬浮开关（详见 §4b-2）。四张营销页 `/console/teams|enterprise|support|integrations` 自 0.2.16 起整页翻译，`excludes` 为空（`@exclude` 0 条，manifest `exclude_matches` 0 条）；Status 页面层已启用（`status.js` + `status/dict.json` + `status/rules.json`）；引擎含三道守卫（值/夹生/残留英文，`KEEP_WORDS` 白名单含 `GET`/`BYOK` 等）、名字槽放行 `nameLikeSlot`、面包屑路径列表 `translatePathList`（含 `›` 的列表逐段翻译、用顿号连接）、型号名保留判定 `isPreservedIdentifier`（原文里原样出现的 `gemini-decision-1` 这类不算未译英文）与单实例租约（`data-oc-zh-web-beat` 心跳 5 s / 失效 20 s），`pages.json` 的 `excludes` 为空，生成 0 条 `@exclude` 与 0 条 `exclude_matches`（历史上曾用它整页排除四张营销页与 changelog，0.2.11–0.2.12 迁到 scope）。**注意规则顺序即优先级**：`rules.extra.json` 里越靠前越先命中，活动流审计日志的整行规则必须在通用 `^Updated (.+)$`／`^Created (.+)$` 之前，箭头规则必须在最后（0.2.14 的 `View more`/`Showing 6 of 29 models` 乱码就是这么来的：通用模板抢在专有整句之前命中）；新增「型号 + 状态」类规则时用 preserve 标志（规则第 4 位，见 §4e），不要把型号塞进词库。

## 1. 构建数据流

```text
src/base/local.js             原始 v1.3.0 词库/规则
data/oc-catalog-en-zh.json    Console 官方 zh-CN 词条
src/dict.extra.json           Console 人工词条
src/rules.extra.json          Console 人工规则
src/pages.json                页面清单（enabled 控制 @match/manifest/页面层；scopes 控制作用域白名单）
  ├─ status/dict.json         Status 固定词条（43 条）
  ├─ status/rules.json        Status 简单规则（2 条）
  └─ status.js                Status 复杂预翻译（23 个函数）
        │
        ▼
scripts/build-dict.js
        │  合并基础、官方、人工、已启用页面层
        ▼
src/local.js                  生成文件，勿手改
data/dict-stats.json          构建统计（含 pageStats）
        │
        ▼
scripts/build-all.js
        │  读 pages.json 生成 manifest.matches
        │  读已启用页面的 pre 生成“页面预翻译层”
        ├── dist/opencode-console-zh.user.js
        ├── dist/extension/content.js
        ├── dist/extension/manifest.json
        ├── dist/opencode-console-zh-extension.zip
        └── audit/build/（本地测试副本）
```

`npm run build` 依次执行 `build-dict.js` → `validate-rules.js` → `build-all.js`。

## 2. 运行时数据流

```text
document-start
  ├─ 读取内嵌 OPENCODE_ZH_DICT / OPENCODE_ZH_RULES
  ├─ 执行已打包的页面预翻译层（当前无）
  ├─ 安装 document.title 主世界钩子
  └─ 写入初始中文标题占位

DOMContentLoaded
  ├─ fullPass()
  │    ├─ refreshScope()   ← 有匹配的 scope 时只走 walkScope(null)
  │    ├─ walk(document.documentElement)
  │    │    ├─ processAttrsIn()       aria-label/title/placeholder...
  │    │    └─ walkElement()
  │    │         ├─ processTransparentSentence()
  │    │         ├─ processBrGroup()
  │    │         └─ processRuns()
  │    ├─ updateTitle()
  │    └─ ensureTabStyle() / syncTabIndicators()
  └─ MutationObserver
       ├─ characterData / childList / attributes
       ├─ queueMicrotask(flush)
       └─ flush() 内再次 walk、updateTitle、必要时重算标签指示条
           （作用域模式下丢弃作用域外的变更，只下探命中选择器的子树）
```

翻译入口是 `trCoreEx(text)`：

1. 单字母、空文本直接跳过。
2. 预翻译层（2.4.0 已接入）：若 `globalThis.OPENCODE_ZH_PRE` 中有函数，按顺序调用，首个非 `null` 结果直接使用；实现见 `trCoreUncached` 开头，必须在词库查询之前。
3. 精确词条 → 首字母大小写变体 → 规范化空白 → 不区分大小写 → 前后分隔符 → 值守卫（`looksLikeValue`：纯数字/日期/价格/ID 不译）→ 面包屑路径列表（`translatePathList`：含 `›` 时按顶层逗号切列表、逐段 `trCore`、译不出的句子段整串放弃、用顿号连接）→ 规则。
4. 规则命中后，未覆盖的残余文本用 `translateResidual()` 逐词翻译；规则槽位走 `applyRuleWithResidual()` 的逐槽 `trCore`。
5. 夹生守卫在 `trTrimmed` 收尾判定：长句里仍有未译英文就整条退回原文；`KEEP_WORDS`（品牌/HTTP 方法/`BYOK`）与原样保留的型号名（`isPreservedIdentifier`）不算未译。
6. 结果写入文本节点时同时记录 `__ocEn`（英文源）和 `__ocZh`（中文），用于关闭汉化时恢复。

属性翻译在 `processAttrs()`，单独维护 `attrStore` 的英文/中文值。

标题翻译在 `decideTitle()`；页面主世界钩子保证 `document.title` 的英文写入先同步翻译再提交。`TITLE_BY_PATH` / `TITLE_BY_ACTION` 只服务 Console 路由预写，不影响其他页面。

启动与单实例（0.2.7）：`whenDocumentElement` 的回调最先调用 `claimInstance()` —— 读 `<html>` 上的 `data-oc-zh-web-beat`，`isOwnerAlive()` 判定 20 s 内的心跳有效就整实例退出（只打印一行 `console.info`），否则写入 `Date.now()` 并每 5 s 续租；之后才 `startEarlyTitle()`、绑 `DOMContentLoaded`、`boot()`。两份注入（TM + MV3、或同一脚本被注入两次）共享同一 DOM，所以租约是跨隔离世界生效的；心跳过期允许接管，避免崩溃后永久锁死。

解析期观察器（0.2.17）：同一回调里在 `refreshScope(); startEarlyTitle();` 之后加 `if (enabled && document.readyState === "loading") startObserver();` —— `whenDocumentElement` 在 `document.documentElement` 出现时（解析早期）就执行，此时 `readyState` 仍是 `loading`，观察器立刻生效；SSR 落地页（`/console`、`/console/models`、`/console/go` 等营销页）的英文 HTML 每个 chunk 解析完都会在同一 microtask 内被翻译，赶在首帧绘制前。若用户脚本被 TM 拖到 `interactive`/`complete` 才注入，条件不成立，仍走 `DOMContentLoaded → boot()` 的老路径（那是站点本身已经绘制完的情况，脚本无能为力）。

## 3. 文件职责

| 文件 | 职责 | 修改注意 |
| --- | --- | --- |
| `src/main.user.js` | 引擎、观察器、标题、按钮 | 改遍历/规则时先跑 `npm test`；保持跳过规则 |
| `src/pages.json` | 页面清单单一来源 | 改 `matches` 后同步 `main.user.js` 的 `@match`，再跑 `npm test` |
| `src/dict.extra.json` | Console 静态词条 | 键必须是完整英文原文；不要放动态句式 |
| `src/rules.extra.json` | Console 动态句式 | 用 `^...$` 锚定；捕获用户数据时加 `preserve` |
| `src/status/dict.json` | Status 静态词条 | 只放固定文案（43 条）；长句放 `status.js` |
| `src/status/rules.json` | Status 简单动态规则 | 复杂日期/时长优先放 `src/status.js` |
| `src/status.js` | Status 专用预翻译 | IIFE，向 `globalThis.OPENCODE_ZH_PRE` 注册翻译函数；Node 下导出 `translate`；已由 `pages.json` 的 `status.pre` 打包 |
| `scripts/lib/pages.js` | 页面清单读取器 | build/test 共用，不要在别处重复解析 |
| `scripts/build-dict.js` | 词库/规则合并 | 新增分层时更新统计和加载顺序 |
| `scripts/build-all.js` | 打包与 manifest | 不要手写 `matches`；从 `pages.json` 生成 |
| `scripts/build.js` | 构建入口 | 只串行调用现有步骤，不藏逻辑 |
| `scripts/test-all.js` | 测试入口 | 新增测试脚本加到这里 |
| `scripts/test-metadata.js` | 元数据一致性 | 版本、`@match`、manifest、层文件 |
| `tools/server.js` | 本地 8788 测试服务器 | 默认不启动 |
| `tools/page-capture.js` | 页面采集 | 依赖 8788 |
| `tools/perf-probe.js` | 性能探针 | 可测首次翻译、路由、长任务 |

## 4. 新增页面层的步骤

以 Status 页为例（2.4.0 已完成 1–8，可作为新页面模板）：

1. 在 `src/<site>/dict.json` 放固定词条，`rules.json` 放简单正则。
2. 在 `src/pages.json` 增加页面项，先 `enabled=false`，写清 `matches`、`dict`、`rules`、`pre`。
3. 复杂动态文案（日期、时长、状态组合、标题）放 `src/<site>.js` 的预翻译函数。
4. 启用时把 `enabled` 改为 `true`；`build-all.js` 会自动把 `pre` 打进“页面预翻译层”。
5. 在 `main.user.js` 的 `@match` 增加同样的四条匹配；`npm test` 会校验一致性。
6. 在 `main.user.js` 的 `trCoreUncached` 中按顺序调用 `OPENCODE_ZH_PRE` 数组，首个非 `null` 结果直接返回（2.4.0 已实现，页面层无需再改引擎）。
7. 在 `scripts/test-<site>.js` 写纯字符串断言；`test-all.js` 发现文件存在会自动纳入。
8. 构建后先做 DOM 回归，再在真实 Tampermonkey/扩展中复测。

## 4b. 作用域白名单（scope，0.2.11 新增，0.2.12 扩到营销页，0.2.18 扩到营销版 changelog，0.2.21 只剩一条，0.2.22 复核无缺口）

用于「整页排除太狠、整页翻译太乱」的页面。当前只剩一条 scope：`changelog-marketing`，覆盖营销站 `/changelog` 与 `/changelog/*`（206 个版本页）。另一条 `changelog`（`/console/changelog*`）是 0.2.11 引入的，已在 **0.2.21 删除**：用户要求该页整页中文，而正文 12 条发布说明的词条 0.2.12–0.2.15 采集时已进 `dict.extra.json`，删掉 scope 即可生效（`scopes` 2 → 1，标题也随之译为「更新日志 | OpenCode 控制台」）。四张营销页 `/console/teams*`、`/console/enterprise*`、`/console/support*`、`/console/integrations*` 自 0.2.16 起改整页翻译，不再走 scope。与页面层的区别：页面层是**整页**换词库/规则，scope 是**限定 DOM 范围**、共用主词库。营销页之所以只包站壳：正文是英文营销写作（h1/卖点/CTA），整页汉化会毁掉语气，而站壳与 Console App 共用同一套类名（`header.console-landing-nav` / `footer.console-landing-footer`），所以一条 scope 覆盖四页。

数据结构（`src/pages.json` 顶层，`lib/pages.js` 的 `scopeEntries` 读取）：

```json
"scopes": [
  {
    "label": "changelog",
    "paths": ["/console/changelog", "/console/changelog/*"],
    "scope": ["header.console-landing-nav", "footer.console-landing-footer", "time.console-changelog-date", "a.console-changelog-back"]
  },
  {
    "label": "changelog-marketing",
    "paths": ["/changelog", "/changelog/*"],
    "scope": ["header[data-component=\"topbar\"]", "header[data-component=\"sidebar\"]",
              "[data-component=\"site-menu-sheet\"]", "div[data-component=\"changelog-toolbar\"]",
              "nav[data-slot=\"entry-nav\"]", "nav[data-component=\"changelog-neighbours\"]",
              "footer[data-slot=\"meta\"]", "footer[data-component=\"site-footer\"]",
              "time[datetime]", "nav[data-component=\"changelog-pages\"]"]
  }
]
```

营销版 changelog 为什么不整页译：正文在 `div[data-component="changelog-entry"]`（含 21 页分页与 `Improvements 16 / Fixes 26` 折叠组），是高频变动的英文发布说明；只包站壳与控件既保留原文，又不会把技术名词译乱。注意该页由分析水合（`header[data-component="sidebar"]` 在宽视口才出现），首帧的 DOM 与分析后的 DOM 有差异，所以作用域页额外有 `scheduleScopeSettle()`（见下）。

- `paths`：`location.pathname` 前缀匹配；结尾 `/*` 表示该目录下所有子路径（`/console/changelogs` 不会误命中 `/console/changelog/*`）。
- `scope`：CSS 选择器数组，`querySelectorAll` 一次取根；`walkScopeRoot` 遇到「父元素已在作用域内」会跳过，避免嵌套重复。
- 引擎侧：`refreshScope()` 在 `whenDocumentElement` 与 `fullPass` 开头按当前路径刷新 `SCOPE_SEL`；作用域模式下 `fullPass` 只调 `walkScope(null)`，不调 `updateTitle()`，`setLanguageTag(false)`；`flush` 丢弃作用域外变更，只下探作用域内新节点；`decideTitle` 与 `startEarlyTitle` 都不写标题。
- 构建：`build-all.js` 注入 `globalThis.OPENCODE_ZH_SCOPES`；`test-metadata.js` 校验 label 唯一、`paths` 以 `/` 开头、被某条 `@match` 覆盖、不被 `@exclude` 吃掉、`dist` 含该全局。
- 作用域页的水合收尾（0.2.18）：`scheduleScopeSettle()` 只在 `SCOPE_SEL` 非空时挂载，`load` 后 800 ms 依次执行 `restoreAll()` → `setTitleBridgeEnabled(true)` → `fullPass()` → `syncNavIndicators()` → `updateTitle()`，整段在同一个任务里同步跑完，浏览器不会绘制中间态；作用是清掉「分析水合前写入、之后被站点替换」的槽位，并补上首帧之后才出现的节点（侧栏、分页）。
- 加一条 scope 的完整步骤：`pages.json` 写 `scopes` 条目 → 从 `excludes` 删掉对应通配（`excludes` 现为 `[]`，新页面默认整页翻译）→ 删掉 `main.user.js` 头部对应 `// @exclude` → 需要的新词条进 `dict.extra.json` + `terms.json` → `node audit/scripts/build.js && node audit/scripts/test-all.js`（`[metadata] … scopes=N` 应 +1）→ 真机确认「作用域内中文、作用域外英文、关闭能回滚」。0.2.12 加 `marketing` 时四页共用同一套站壳类名，所以一条 scope 够；0.2.18 的营销站 changelog 类名与 Console 完全不同（`data-component` 体系），所以另加一条 label；若某页类名不同，同样另加一条即可。

## 4b-2. 站点语言路由（0.2.19）

**为什么不是「再译一遍首页」**：`opencode.ai` 自带官方多语言站（`[data-component="language-picker"]` 里有 `/zh` `/zht` `/ko` `/de` `/es` `/fr` `/it` `/da` `/ja` `/pl` `/ru` `/uk` `/ar` `/no` `/br` `/th` `/tr`），官方中文覆盖 `/`（即 `/zh`）、`/brand`、`/desktop`、`/mini`、`/mobile`、`/press`、`/product`、`/product/browse`、`/sdk`、`/terminal`（sitemap-pages.xml 实测 392 条里的 zh 路由）与导航里的 `/zh/data`、`/zh/legal`；**没有**中文的是 `/changelog`、`/console/*`、`/docs`、`/font`、`/status`。需求记录 报「首页没汉化」，根因就是 `@match` 只覆盖 console/changelog/status 三条路径族。所以这里做的是**换页面而不是翻页面**，首页与 `/data` 的英文原样留给英文模式。

- 数据：`pages.json` 的 page `site`（`label: "Marketing site (official zh routing)"`）带 `zhRoutes` 11 条 —— `brand`/`desktop`/`mini`/`mobile`/`press`/`sdk`/`terminal`/`legal` 与 `/`↔`/zh` 为精确项，`{en:"/product",zh:"/zh/product",prefix:true}`、`{en:"/data",zh:"/zh/data",prefix:true}` 覆盖子路径；`matches` 共 26 条（每个 opencode.ai / www.opencode.ai 各 `/`、`/zh`、`/zh/*`、`/brand`、`/desktop`、`/mini`、`/mobile`、`/press`、`/sdk`、`/terminal`、`/legal`、`/product*`、`/data*`），头部总 `@match` 12 → 38（由 build 从 pages.json 生成，勿手写真值）。
- 纯函数（`main.user.js`，用 `/*@@ROUTES_BEGIN@@*/` 与 `/*@@ROUTES_END@@*/` 包住，供 `test-guards.js` 抽到 vm 里单测）：`routeHits(path, route)`、`isZhPath(path)`（`/zh` 或 `/zh/` 开头，`/zht` 不算）、`hasNativeZh(path)`、`nativeZhPage(path) = isZhPath || hasNativeZh`、`siteLangTarget(path, on)`（中文页 + off → 去 `/zh`；英文页 + on → 命中路由则 `item.zh + path.slice(item.en.length)`）、`routeSiteLanguage(on, explicit)`（host 只认 `opencode.ai`/`www.opencode.ai`；`location.replace(target + location.search + location.hash)`）。
- 接线四处：① `setEnabled(on)` 先 `enabled = !!on; gmSet(LS_KEY, enabled);` **再** `if (routeSiteLanguage(enabled, true)) return;`（先落盘再跳，否则新页面读到旧状态来回跳；只有显式切换才双向跳）；② `boot()` 里 `if (nativeZhPage(location.pathname)) { showBtn(); registerMenu(); return; }`；③ 入口整个 `whenDocumentElement(...)` 包在 `if (!routeSiteLanguage(enabled)) { ... }` 里，`startEarlyTitle()` 与解析期观察器 `startObserver()` 都加 `!nativeZhPage(...)` 条件；④ `if (!explicit && isZhPath(location.pathname)) return false;` —— 站点自带语言选择器把用户送到 `/zh` 时不该被弹回英文。
- 两个踩过的真实缺陷：`boot()` 只挡 `fullPass` 不够，keydown/click 监听、`pushState` 包装与 `fire()` 仍会装 → 官方 `/zh` 页内的 SPA 跳转会走 `fire()` → `fullPass()` → `setLanguageTag(true)`，把 `zh-Hans` 改成 `zh-CN` 并整页重翻；入口无条件 `startEarlyTitle()` 会在 `!document.title` 时写占位「OpenCode 控制台」，把官方页标题改坏。两处都用 `nativeZhPage` 早退。
- 构建/校验：`build-all.js` 注入 `globalThis.OPENCODE_ZH_ROUTES`（在 `local.js` 之后、scopeBundle 之前，userscript 与 content.js 两套模板都插）；`test-metadata.js` 校验每条 route 的 `en` 与 `zh`（prefix 时含 `/*`）都被 `@match` 覆盖，并允许「自带中文页面被 @match 覆盖」——命中 `isZhPath` 或 `routedPath` 即通过。
- 加一条路由：`pages.json` 的 `site.zhRoutes` 追加 → `matches` 补 en 与 zh 两侧（prefix 加 `*`）→ `node audit/scripts/build.js`（自动重算头部 `@match`）→ `node audit/scripts/test-all.js`。

## 4c. 规则匹配与两个「值/句子」修正（0.2.13）

- **规则部分命中不放弃**（`trCoreUncached` 内的规则循环）：命中但 `rr.uncovered === true` 时先存进 `partial` 再 `continue`，只有全覆盖才立即 `return`；循环结束若有 `partial` 则返回它（仍标记 `uncovered`）。这样通用模板（如 `^(?<p0>.+?) → (?<p1>.+)$`）先命中也不会挡住后面的专有整句模板——透明整句机制（`processTransparentSentence`）只接受全覆盖结果。
- **`looksLikeValue` 整串锚定**：`/^[\d.,]+\s*(tok|tokens|k|m|ms|s|min|hr|h|d)$/i`。旧版用 `\b`，会让 `52m ago` 里的 `52m` 命中，相对时间被当数字值原样保留。
- **透明整句的值槽保护**：`processTransparentSentence` 拼出整串后，对每个槽跑 `looksLikeValue`，命中就直接 `return false`（整句交回逐节点翻译）。否则 `alignTranslation` 按源长度比例切分，会把邮箱/URL/金额切进别的槽位，出现重复片段。

## 4d. 顶部标签指示条重算（0.2.13）

- DOM：`div[data-tab-nav] > div[data-tab-nav-scroll]`，首个子元素是指示条 `span[aria-hidden="true"]`（`position:absolute; bottom:0; height:1px; width:1px; transform-origin:left`），其后是标签 `a`（当前页没有 `inactive` 类）。
- 站点只按**英文**标签量一次并写死内联 `transform: translateX(Npx) scaleX(M)`；中文变窄或 SPA 换页后不重算，于是下划线偏移。README 里那张截图（「动态」下划线 52px、中文只有 26px）就是 SSR 的英文几何 `translateX(16px) scaleX(47.25)` 留在了页面上。
- 引擎：`syncNavIndicator(scroll)` 取指示条 + 激活 `a`，算 `x = Math.round((active.offsetLeft + (labelRect.left - aRect.left)) * 1000)/1000`、`w = Math.round(labelRect.width * 1000)/1000`，写回 `translateX(x)px scaleX(w)`；首次写入前把原 `transform` 存到 `data-oc-zh-nav-tf`。`syncNavIndicators()` 遍历所有 `[data-tab-nav-scroll]`，在 `flush` 末尾调用；`resetNavIndicators()` 关闭翻译时写回原值并删属性。
- **0.2.17 活动项判定**：`navActiveTab(scroll)` 只认 `aria-current` / `classList.contains("active")` 的唯一命中；都没有时才退回「唯一没有 `inactive` 类的 `a`」；多命中返回 `null`（不写、交还站点）。旧版三者并列，SPA 切换瞬间会同时命中多个 tab，旧代码 `if (active) return;` 直接放弃重算——这是指示条「永久停在英文几何」的根因。**站点会在我们写完后用 rAF 再写一次**，所以写对之后还要复核：`syncNavIndicators()` 末尾 `scheduleNavVerify()` 双 rAF 再核一次，`boot()` 里捕获阶段 `transitionend`（目标带 `NAV_TF_ATTR`）也再核一次。
- **1px 容差**：`parseNavTransform()` 解析内联值，`if (Math.abs(curX - x) < 1 && Math.abs(curW - w) < 1) return;` 直接跳过——站点写 `157.375` 我们写 `157`，不设容差会互相覆盖、抖动。
- 观察器只监听 `childList/subtree/characterData/attributes(ATTRS)`，写 `style.transform` 不会回环触发 `flush`。

## 4e. 型号 + 状态（preserve 规则）与未译清单（0.2.15）

- **preserve 规则**：`rules.extra.json` 的规则可以是 `[pattern, replacement, { "preserve": true }]`，`build-dict.js` 把第 3 位转成 `1` 写进 `OPENCODE_ZH_RULES`，引擎按 `RULES_CI[i][3]` 取 `preserveCaptures`；`applyRuleWithResidual` 里 `if (preserveCaptures) return g;` 直接返回捕获段原文，不再送 `translateResidual`，也不会因「捕获段没译出」记 `uncovered`。
- 为什么需要：`^(.+?) enabled$` → `$1 已启用` 早存在，但捕获段 `GPT-5 Codex` 送进残句翻译后译不动 → `uncovered` → 调用方（透明整句的 `sentenceHit`）拒掉整条规则 → 整句保持英文。`Beam enabled` 能译只是因为 `Beam` 恰好在词库里。
- 现有两条：`^((?=[A-Za-z .\-]*[A-Z])[\w.\- ]*\d[\w.\- ]*) enabled$` 与同形 `disabled`，条件是「串内带数字 + 至少一个大写字母」，`Two-factor authentication enabled` 这类普通句子不命中（交给词条）。
- **未译清单工具** `audit/tools/inventory-untranslated.js`：走 CDP 常驻桥逐路由开临时标签页取可见文本节点与 `placeholder`/`aria-label`/`title`/`alt`，按最近 `h1/h2/h3` 分板块，`kind` 分 `brand`/`prose`/`phrase`，`scope` 路由正文单独计数，输出 `audit/data/captures/untranslated-<日期>.json` + `.md`。口径改动要同步 `KEEP` 表与 `nameLike` 判定，否则数字会漂。
## 5. Status 页要点

- 2.4.0 已由三层覆盖：`status.js`（预翻译，23 个函数 + 8 条整句 + 4 段 FAQ）、`status/dict.json`（43 条短标签）、`status/rules.json`（2 条兜底规则）。
- 实页证据 `data/captures/status-page-2026-11-21.html` 的 218 条文本由 `scripts/test-status.js` 守护覆盖率。
- 页面是独立静态应用，脚本 `https://opencode.ai/status/app.js` 和 `view.js`。
- 数据来自 `status/api/status`，每 30 秒刷新；DOM 会整体重建，必须依赖观察器。
- 所有文案在 `view.js` 和 `app.js` 中生成，HTML 里只有首屏快照。
- 标题规则：`OpenCode Status` 或 `${headline} · OpenCode Status`。
- 进度条 `aria-label` 形如 `Sat, Nov 14, 06:00–09:00 UTC: Operational`；还有 `Today, ...`。
- 动态文本包括：
  - 状态：`Operational` / `Degraded` / `Outage` / `No data` / `No data yet`
  - 事件：`Recovered` / `Resolved` / `Ongoing` / `Monitoring` / `Detected`
  - 时间：`Updated 2 minutes ago`、`Started Nov 20, 20:46 UTC · 7 hr 12 min`
  - 区间：`Nov 21, 03:18–03:21 UTC`
  - 速度：`0.9 s · 84 tok/s`
  - 计数：`Show 161 more incidents`、`View all 3 updates`
- Status 页不使用 Console 的 `.tabs` 和标签组指示条；相关函数应保持无副作用。

## 6. 测试策略

```text
npm test
  ├─ validate-rules.js      正则合法、分组引用、模板锚定
  ├─ test-rules.js          典型动态句子命中
  ├─ test-rule-index.js     前缀索引不漏规则
  ├─ test-metadata.js       版本/@match/manifest/层文件
  └─ test-status.js         存在时自动纳入（2.4.0）
npm run check
  ├─ node --check dist/opencode-console-zh.user.js
  ├─ node --check dist/extension/content.js
  └─ test-metadata.js
```

页面回归：

1. `node audit/tools/server.js`（需要时）。
2. 注入 `audit/build/opencode-console-zh.user.js` 或用扩展加载 `dist/extension/`。
3. 对 `/status` 检查：标题、状态标签、日期区间、aria-label、动态刷新、关闭汉化恢复英文。
4. 对 Console 回归至少检查 `/activity` 标签组、`/settings`、`/models`。

## 7. 代码注释约定

- 每个大区块保留 `/* ==================== 名称 ==================== */`。
- 新函数上方写 2–4 行：输入、输出、为什么要这样做。
- 动态规则旁写一个真实英文样例和期望中文，方便后续定位。
- 不要复制大段报告到代码里；报告放 `audit/reports/`，代码只留约束和原因。
