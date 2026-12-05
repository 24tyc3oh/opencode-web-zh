# 性能评估

## 1. 结论

v2.2.0 在 v2.1.0 基础上，针对“路由切换时英文残留”做了一次调度优化；此前的三类优化仍然有效：

1. **去掉启动阶段的网络等待**：v1.3.0 通过 `@require` 拉取远程词库，固定提交返回 404 时 Tampermonkey 会等待请求失败，直接表现为脚本迟迟不执行。v2.x 起词库已内嵌，启动不发起任何网络请求。
2. **降低单次全量翻译成本**：移除遍历中的布局读取、按属性选择器批量处理、规则前缀索引、跳过无意义子树。
3. **减少重复翻译**：修复观察器合批去重缺陷，避免同一批变更重复遍历整棵子树。

本机实测（Chromium，模型页约 3,200 个元素）：

| 指标 | 优化前 | v2.1.0 |
| --- | --- | --- |
| 稳定页面首次全量翻译 | 约 192ms | 50–78ms |
| 首次注入 `eval`（含初始化） | 约 211ms | 70–113ms |
| 规则尝试次数（模型页） | 109,322 | 49,000–52,000 |
| 单次大 batch flush | 约 209ms | 最大约 46ms |
| 遍历元素数（模型页） | 3,218 | 2,377 |
| 路由切换首个目标文案 | 未单独统计 | 16–695ms（含页面自身数据加载，波动大） |
| 长任务（>50ms） | 有 | 0（三次采样） |

> 数值来自本地审计环境，仅用于同一台机器上的前后对比。真实耗时受设备、页面数据量和浏览器扩展环境影响。

### 1.1 真实 Tampermonkey 复测（v2.2.0，2026-11-20）

在“用户1”Chrome 配置中安装真实用户脚本，关闭 DevTools 性能面板后测量。

**路由切换 `/models` → `/settings`：**

| 指标 | v2.2.0 |
| --- | ---: |
| 主内容首次变化 | 57.5 ms |
| 首次出现英文主内容 | 57.8 ms |
| 首次出现中文主内容 | 65.4 ms |
| 英→中本地化延迟 | **7.9 ms** |
| v2.1.0 同项（此前测量） | 约 44 ms |

**冷加载 `/settings`：**

| 指标 | 时间 |
| --- | ---: |
| responseEnd | 252 ms |
| DOMContentLoaded | 4,768 ms |
| 首个中文 mutation | 4,766 ms |
| 标题 / `lang=zh-CN` / 悬浮按钮 | 4,788 ms |
| 导航变中文 | 21,677 ms |
| 主内容出现 | 24,005 ms |
| 主内容变中文 | 24,005 ms |
| LCP | 24,028 ms |

第二次冷加载复测（同一环境）：DCL 6,521 ms；首个中文 mutation 6,519 ms；标题/`lang`/按钮 6,574 ms；导航中文 27,062 ms；主内容出现与变中文均为 28,278 ms；LCP 28,288 ms。两次都呈现同一模式：外壳在 DCL 前完成翻译，主内容出现时已经是中文；21–28 s 的延迟来自 Console 自身接口/数据挂载。CPU 采样窗口 25.6 s 中，用户脚本 `own` 约 36.6 ms、`boot` 约 23.4 ms、`trCoreUncached` 约 5.8 ms、`buildDictIndex` 约 4.4 ms，页面 idle 约 25.0 s。

v2.2.1 仅补充 `Only enabled models are available with Go.` 一个词条，调度逻辑与 2.2.0 相同，上表性能数字继续适用。2.3.x 的改动集中在词条/规则、标签页标题与 2.3.10 的标签组指示条，正文翻译仍使用同一套 DOM 遍历、`queueMicrotask` 刷新和规则索引，因此上述正文性能数字继续适用。

### 1.2 v2.3.9 标签页标题同步翻译（真实 Tampermonkey）

2.3.5 及以前采用“点击预写 + MutationObserver 异步翻回”。2.3.5 实测“连接提供商”时，Console 在 47.1 ms 写入 `Connect provider | Providers`，脚本到 73.2 ms 才翻回中文；英文标题在 DOM 中存在约 26 ms，浏览器标签栏仍可能看到一次英文闪烁。

2.3.6 曾尝试从沙箱改 `unsafeWindow.Document.prototype.title`，在 Chrome 154 + Tampermonkey 5.6 下无效。2.3.7 改为页面主世界钩子：注入 `<script>` 包住页面自己的 `Document.prototype.title` setter，英文写入时同步派发 `oc-zh-web-title-request` 事件，沙箱监听器调用 `decideTitle()` 后把中文写回，再调用原生 setter。2.3.8 提前到 `document-start`，只提前启动标题观察器；正文翻译仍等 `DOMContentLoaded`。2.3.9 在 `<title>` 解析前先写“OpenCode 控制台”占位标题。

实测 2.3.9（“用户1”，真实 Tampermonkey）：

| 入口 | `document.title` 事件 | rAF 帧标题 | 结果 |
| --- | --- | --- | --- |
| 提供商 → 连接提供商（`button`） | 3 次均为“连接提供商 \| 提供商” | 旧“提供商” → 新“连接提供商” | 无英文标题提交 |
| 动态 → 模型（顶部链接） | 3 次均为“模型 \| OpenCode 控制台” | 旧“动态” → 新“模型” | 无英文标题提交 |
| 用户菜单 → 账户设置（整页跳转） | “OpenCode 控制台” → “账户 \| OpenCode 控制台” | 旧“模型” → 新“账户” | 无英文标题提交 |

整页重载仍有无法完全消除的窗口：HTML 自带的 `<title>OpenCode Console</title>` 在用户脚本启动前可能显示约 0.22–0.33 s，随后变成“OpenCode 控制台”。这是 HTML 解析与用户脚本注入之间的时间，不是路由切换延迟；页内切换不再出现英文标题。窗口级证据见 `data/captures/cold-reload-v239-2026-11-20.json`（14 ms 轮询，三次重载为 219 ms、249 ms、327 ms）。

成本：标题钩子只在 `document.title` 变化时运行，约一次 DOM 事件 + 2–3 次属性读写，远低于 1 ms 量级；没有新增网络请求或持续定时器。`document-start` 会把 438 KB 脚本的解析提前到 HTML 解析阶段，但这是消除初始英文标题窗口的代价；正文翻译调度不变。

2.3.9 构建：词条 4,696 条、规则 980 条，`dictBytes` 362,148，用户脚本总计 438,201 字节；规则索引回归 5,889,800 次检查，0 漏配。

### 1.3 v2.3.10 标签组指示条重算

问题：Console 的 `.tabs` 组件按英文标签宽度生成按钮和白色活动指示条。翻译后中文标签变窄，按钮仍保留英文宽度；“终端”按钮 76px、文字 `span` 47.927px，指示条也按 76px 绘制，文字右侧多出约 28.07px。

修复：对已翻译的标签组加 `oc-zh-tabs-fit`，用 `button.tab { width: auto !important; }` 切到内容宽度；`syncTabIndicator` 读取当前激活标签 `span` 的 `getBoundingClientRect()`，重写指示条的 `translateX` 和 `width`。只在 `fullPass` 或涉及 `.tabs` 的 `flush` 中执行，没有新增 `ResizeObserver` 或定时器；每组一次布局读取、两次内联样式写入，并在写入前后暂时关闭 transition。

实测（真实 Tampermonkey 2.3.10）：五个标签逐一点击，指示条相对文字的最大 `leftDiff` 0.46875px、最大 `widthDiff` 0.34375px；路由返回或重新启用汉化后 `leftDiff` 0.0005px、`widthDiff` -0.0104px。点击标签时 Console 原生的 0.25s 滑动动画保留。

当前构建（2.3.10）：词条 4,696 条、规则 980 条，`dictBytes` 362,148，用户脚本总计 441,819 字节；规则索引回归 5,889,800 次检查，0 漏配。

## 2. 关键实现

| 机制 | 说明 |
| --- | --- |
| 词库自包含 | 词库和规则直接打包进脚本，不再使用 `@require`，没有网络等待和远程 404 风险 |
| 词典索引 | 启动时构建精确匹配、小写匹配和空白归一化索引 |
| 规则前缀索引 | 按锚定规则的前 1–2 个字符分桶；无法静态判断的规则进入兜底桶，查询时按原顺序归并 |
| 翻译缓存 | `Map` 缓存最近 6,000 条文本；超过上限整体清空，避免无界增长 |
| 属性批处理 | 每个根节点只用一次 `querySelectorAll` 取出带 `title/placeholder/aria-label/alt/...` 的元素，避免每个元素做 7 次属性检查 |
| 无布局读取 | 不再用 `getBoundingClientRect` / `checkVisibility` 判断 `aria-hidden`；无文本容器直接跳过，有文本内容直接翻译 |
| 观察器合批 | 变更进入 `Set`；v2.2.0 用 `queueMicrotask` 在绘制前刷新，同一祖先下的多个变更只遍历一次（v2.1.0 为 40ms 防抖） |
| 自写入过滤 | 文本/属性写入时记录译文，观察器发现当前值等于译文时忽略，避免自触发循环 |
| 快速跳过 | 不含拉丁字母的文本立即返回；脚本/样式/代码/输入框等区域直接跳过 |
| 路由补扫 | `pushState` / `replaceState` / `popstate` 后 150ms、700ms 各补一次，覆盖异步挂载 |
| 标题同步 | 页面主世界钩子拦截 `Document.prototype.title`，标题变化通过 DOM 事件同步翻译；点击链接/按钮时仍预写并锁定目标标题 |
| 关闭即停 | 关闭时断开观察器、清空队列和定时器；恢复时只做一次全量恢复 |

### 2.1 性能探针

`src/main.user.js` 内置默认关闭的探针：

```js
window.__OC_ZH_PERF__ = true; // 必须在注入脚本前设置
// 注入后读取：
window.__OC_ZH_PERF_DATA__;
```

记录字段：

- `fullPass[]`：每次全量翻译的起止时间、遍历元素数、耗时。
- `flush[]`：每次观察器 batch 的排队数、实际遍历元素数、耗时。
- `mutationBatches[]`：观察器收到的 mutation 数量和时间。
- `counters`：`walk`、`translateElement`、`attrElements`、`trCore`、`trCacheHit`、`ruleChecks` 等计数。

正式使用时该分支不执行，不产生额外全局变量。

## 3. 复现流程

### 3.1 页面内基准

```js
window.__OC_PERF_OPTS = {
  name: 'perf-models',
  bundle: 'http://127.0.0.1:8788/build/content.js',
  settleMs: 1800,
  save: true,
  routes: [
    { name: 'activity', path: '/activity', expect: '连接客户端' },
    { name: 'usage', path: '/activity/usage?range=mtd', expect: '监控工作区请求' },
    { name: 'billing', path: '/settings/billing', expect: '管理额度、支付方式和账单' },
    { name: 'providers', path: '/providers', expect: '未连接任何提供商' }
  ]
};
const src = await (await fetch('http://127.0.0.1:8788/tools/perf-probe.js')).text();
await eval(src);
```

探针会把结果保存到 `data/captures/perf-*.json`。`routes[].expect` 必须选目标页独有的文案，并同时检查 URL，否则侧边栏同名导航会造成误判。

### 3.2 汇总与对比

```powershell
node audit/scripts/perf-summary.js perf-
```

输出每个快照的注入耗时、全量翻译总耗时/最大值、flush 总耗时/最大值、路由 first hit 和长任务数量。

### 3.3 CPU / Trace 热点

```text
browser.cpu.start(tabID)
注入脚本或切换路由
browser.cpu.stop(tabID)
browser.cpu.analyze(tabID, fileID, limit)
```

Trace 用于检查长任务、脚本/渲染/绘制时间和事件总量：

```text
browser.trace.start(tabID, { durationMs: 8000 })
注入或刷新
browser.trace.stop(tabID)
browser.trace.analyze(tabID, fileID, limit)
```

### 3.4 规则索引回归

```powershell
node audit/scripts/test-rule-index.js
```

该脚本用 6,000 条站点字符串和 captures 文本，逐条验证“所有实际命中的规则都包含在索引候选中”，防止前缀索引漏规则。

## 4. 优化明细

### 4.1 去掉远程词库

v1.3.0 的 `@require` 指向固定提交，实际返回 404。Tampermonkey 在页面加载时仍会尝试请求，失败前脚本不会执行；网络慢时这段等待会达到 1–3 秒。v2.x 将词库和规则全部内嵌（2.3.10 为 4,696 条词条、980 条规则），构建产物中 `@require` 数量为 0。

### 4.2 移除布局读取

旧逻辑对每个 `aria-hidden` 元素调用 `isVisibleElement`，内部使用 `getComputedStyle` + `getBoundingClientRect`。在大量 `setAttribute` / `nodeValue` 写入之间穿插几何读取，会反复触发布局计算。CPU profile 中 `checkVisibility`/`getBoundingClientRect` 相关自耗时约 60–70ms。

新逻辑：

- `aria-hidden` 元素没有可翻译文本时直接跳过；
- 有文本时直接翻译，不再判断几何可见性；
- 隐藏内容翻译不会显示到界面上，但能覆盖命令面板等“可见但 aria-hidden”的分组标题。

### 4.3 规则前缀索引

规则按锚定前缀分桶：

- 前两个字符可静态确定：进入 `RULES_BY_2`；
- 只能确定一个字符：进入 `RULES_BY_1`；
- 含 `|`、字符类、转义或非锚定规则：进入 `RULES_FALLBACK`。

查询时按原始规则顺序归并候选，保证优先级不变。模型页的 `ruleChecks` 从 109,322 降到约 50,000；规则索引回归覆盖 5,799,650 次规则检查，0 漏配。

### 4.4 属性批处理

旧实现每个元素调用 `processAttrs`，内部对 7 个属性各做一次 `hasAttribute`/`getAttribute`。新实现每个遍历根只做一次：

```js
root.querySelectorAll("[title],[placeholder],[aria-label],[alt],[aria-description],[label],[abbr]")
```

模型页 `attrElements` 从 3,200+ 降到约 315。

### 4.5 修复 flush 去重

旧代码：

```js
var list = Array.from(pending);
pending.clear();
...
if (isAncestorInSet(el, pending)) continue; // pending 已为空，永远不成立
```

现在先建立 `batchSet`，再判断祖先是否也在本批中。大表格渲染产生 321 个新增节点时，不再重复遍历重叠子树。

### 4.6 早退与子树跳过

- 透明整句：无元素子节点或子节点少于 2 个时直接跳过；
- BR 分组：无元素子节点时直接跳过；
- 文本 run：所有子节点都是元素时直接跳过；
- 无文本的 `aria-hidden` 容器直接跳过；
- 单字母文本、头像首字母、代码/表单/SVG 等继续跳过；
- `SVG`、`CODE`、`PRE`、`TEXTAREA`、`SELECT`、`OPTION`、`translate=no`、头像组件等硬跳过容器直接剪枝，不再递归其子树。模型页遍历元素从 3,218 降到 2,377。

### 4.7 启动解析

`eval` 前设置 `window.__OC_ZH_PERF_T0__` 可测到脚本解析/编译耗时。模型页实测约 8ms，说明 1–3 秒延迟主要不是词库解析，而是远程词库等待和翻译阶段的重复工作。

### 4.8 微任务刷新（v2.2.0）

v2.1.0 的 `setTimeout(flush, 40)` 会在 SPA 路由切换时把翻译推迟最多 40ms；实测英→中延迟约 44ms。v2.2.0 改为：

```js
if (typeof queueMicrotask === "function") queueMicrotask(flush);
else Promise.resolve().then(flush);
```

同一批 mutation 仍在一次 flush 中合并处理，但 flush 在浏览器绘制前执行。实测英→中延迟从约 44ms 降到 7.9ms，小于 60Hz 的一帧（16.7ms）。脚本 CPU 成本仍在几十毫秒量级，没有成为瓶颈。

### 4.9 关于“渲染前替换”的验证

- Console 自带 `zh-CN` 词库（`zh-CN-*.js`，约 144KB），但只在 Simpler Console（`homeV2`）布局中启用；当前旧布局账号菜单没有语言入口。
- 通过动态 `import()` 调用导出的 locale setter 会被页面的 `homeV2` 副作用立即重置；强行启用也不能覆盖旧布局中大量硬编码英文。
- 旧布局的 UI 文案直接写在各 lazy chunk 中，不在 API JSON 里；userscript 无法拦截动态 `import()` 的 JS 响应体。因此当前架构下“在英文原文发送前替换”不可行，收益也不足以抵消 JS 重写风险。
- 已尝试的其他方向（document-start 早期观察、DOM 创建拦截）没有采用：前者收益受限于页面自身数据挂载；后者会绕过跳过规则、误翻模型名/用户内容，风险高于 7.9ms 的收益。

## 5. 复杂度

- 初始全量：O(N)，N 为可见文本节点/属性数量；属性通过原生选择器批量收集。
- 单次 DOM 变更：O(k)，k 为变更元素子树大小；同一批变更按祖先去重。
- 词典查找：平均 O(1)；缓存命中 O(1)。
- 规则匹配：先按首字符/前两字符缩小候选集，再按原始顺序执行正则。
- 缓存上限固定为 6,000 条，不会无界增长。

## 6. 仍需关注

1. 真实低端设备上的耗时需要通过 Tampermonkey/扩展安装后复测；本报告数据来自本地 Chromium。
2. 页面数据加载本身可能占路由切换的大部分时间，探针的 `firstHitMs` 是“页面文案 + 翻译”的上界，不是纯翻译耗时；v2.2.0 冷加载中主内容 24.0 s 才出现，而出现时已是中文。
3. 如果后续规则增加到数千条，可为兜底规则再增加“必需关键词”预过滤，进一步减少正则尝试。
4. 当前翻译仍在主线程执行；单页 3,000 元素规模下最大 flush 约 46ms，暂不需要引入 Worker 或分批调度。若页面规模继续增长，可按 200 个元素分批到 `requestAnimationFrame`。
5. 如果 OpenCode 未来把旧布局也接入官方 `oc:locale`/`zh-CN` 词库，应优先改为原生 locale；当前版本仍以 DOM 翻译为主。
6. **首次打开 1–8s 加载等待（2026-11-21 待定位）**：先用同一页面做“禁用脚本 / 启用脚本”对照，记录 `responseEnd`、FCP、DCL、LCP、首个中文 mutation、`boot`、`fullPass`；再分别测 Console 与 `/status`。若脚本侧占比高，优先检查 441KB 包解析、`buildDictIndex`、首屏全量遍历；若页面侧占比高，记录为页面自身加载，不误归因给脚本。
