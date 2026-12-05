# OpenCode Console 中文界面（独立版）审计

> 接手项目先读 `../HANDOVER.md`。本文件是 `audit/` 的文件与工具索引，不重复项目优先级。

本目录是 OpenCode Console 中文界面（独立版）脚本的源码、词库、测试工具和审计记录。该版本为独立重写版，不是 pooneyy 原版脚本的更新，使用独立名称、命名空间、存储键和按钮 ID，可与原版同时安装。

## 交付物

| 文件 | 说明 |
| --- | --- |
| `../dist/opencode-console-zh.user.js` | 自包含油猴脚本（词库和规则已内嵌） |
| `../dist/extension/` | Chromium Manifest V3 扩展（`manifest.json` + `content.js`） |
| `../dist/opencode-console-zh-extension.zip` | 扩展的侧载压缩包（根目录为 `manifest.json`） |
| `../dist/README.md` | 安装说明与功能说明 |

## 源码结构

| 路径 | 用途 |
| --- | --- |
| `src/main.user.js` | 翻译引擎、DOM 过滤、观察器、切换按钮和菜单 |
| `src/pages.json` | 页面清单单一来源：已启用页面、`@match`、manifest、词条层；顶层 `scopes` 声明作用域白名单（0.2.11：`changelog`） |
| `src/local.js` | 由 `build-dict.js` 生成的最终词库和规则，请勿手改 |
| `src/base/local.js` | 原始 v1.3.0 词库和规则 |
| `src/dict.extra.json` | 人工校对/覆盖词条（优先级最高） |
| `src/rules.extra.json` | 动态数量、时间、金额、状态和标题规则 |
| `src/status/dict.json` | Status 固定词条（2.4.0 已启用，43 条） |
| `src/status/rules.json` | Status 简单规则（2.4.0 已启用，2 条） |
| `src/status.js` | Status 复杂预翻译（2.4.0 已随构建打包） |
| `src/status/README.md` | Status 层字段说明和启用步骤 |
| `LOCALIZATION-GUIDE.md` | 中英术语、页面位置、易错点和风格指南（内部维护用） |
| `VERSIONING.md` | 版本号规则与发版流程（改版本号前必读） |
| `ARCHITECTURE.md` | 构建/运行时数据流、文件职责、新增页面步骤 |
| `TASKS.md` | 当前任务和验收条件 |
| `REQUIREMENTS.md` | 历史/当前要求记录 |
| `ISSUES.md` | 开放/已解决问题索引 |
| `RESEARCH.md` | 同类汉化项目调研与取舍 |
| `reports/README.md` | 详细报告索引与结论摘要 |
| `data/oc-catalog-en-zh.json` | Console 自带 `zh-CN` 词条（官方词库） |
| `data/js-strings.json` | 从站点 JS 提取的 UI 字符串 |
| `data/captures/` | 页面/弹窗实测快照 |
| `data/untranslated-candidates.md` | 最近一次未汉化候选扫描结果 |
| `scripts/lib/pages.js` | 读取 `pages.json`，供构建和测试共用 |
| `scripts/build-dict.js` | 合并基础词库、官方词库、人工词条、页面层和占位符模板 |
| `scripts/build-all.js` | 生成自包含油猴脚本、扩展和 ZIP；manifest 从 `pages.json` 生成 |
| `scripts/build.js` | `npm run build` 入口 |
| `scripts/test-all.js` | `npm test` 入口 |
| `scripts/snapshot-version.js` | 版本快照：`--init` 复制工作区、`--finish` 生成 `SHA256SUMS.txt` 与 ZIP |
| `scripts/test-metadata.js` | 版本、`@match`、manifest、页面层文件一致性 |
| `scripts/test-rules.js` | 规则回归用例（9 条带期望值，不匹配退出码 1；含活动流“更新了/创建了”倒装回归） |
| `scripts/validate-rules.js` | 检查非法正则、错误分组引用和未锚定模板 |
| `scripts/check-terms.js` | 按 `data/terms.json` 校验词条译法，棘轮只拦新增漂移 |
| `scripts/test-guards.js` | 3 道守卫（值/夹生/残留英文）+ 名字槽 `nameLikeSlot` + 单实例租约（`isOwnerAlive`）与接线的 57 条断言；从 `/*@@GUARDS_BEGIN@@*/` 区间抽纯函数执行 |
| `scripts/test-status.js` | Status 预翻译/词条/规则用例与实页语料覆盖率 |
| `data/terms.json` | 术语表（唯一数据源，来自 LOCALIZATION-GUIDE） |
| `data/terms-baseline.json` | 术语漂移存量豁免，只应随修正收缩 |
| `scripts/list-untranslated.js` | 扫描 captures，输出未汉化候选 |
| `scripts/scan-captures.js` | 扫描 captures 中的可疑残留英文 |
| `scripts/perf-summary.js` | 汇总 `perf-*` 性能探针结果 |
| `scripts/test-rule-index.js` | 验证规则首字符索引不会漏掉任何命中规则 |
| `scripts/check-extra.js` | 检查人工词条与官方词库的覆盖/冲突 |
| `scripts/dict-find.js` | 按英文/中文查询词条 |
| `scripts/dict-report.js` | 词库覆盖统计 |
| `scripts/rule-index-report.js` | 规则索引分布统计 |
| `tools/server.js` | 本地测试服务器（默认 `127.0.0.1:8788`） |
| `tools/page-capture.js` | 注入脚本、等待渲染、采集页面并保存快照 |
| `tools/page-explore.js` | 自动点击安全的按钮/标签页，采集弹窗和切换后的界面 |
| `tools/perf-probe.js` | 页面内性能探针：注入、首屏翻译、SPA 路由、长任务 |
| `tools/analyze-catalog.js` | 分析官方词库 |
| `tools/cdp.js` / `cdp-daemon.js` | CDP 连接与守护 |
| `tools/cpu-profile-real-load.js` | 真实加载 CPU 采样 |
| `tools/run-chrome-devtools-mcp.js` | Chrome DevTools MCP 启动辅助 |
| `tools/scan-bundles.js` | 扫描线上 bundle 字符串 |
| `tools/scan-residue.js` | 用常驻 CDP 桥逐路由扫描页面英文残留（只算可见节点，落盘 `data/captures/app-residue-*.json`） |
| `tools/inventory-untranslated.js` | 逐页导出未翻译英文（按页面 / 板块分组的 JSON + Markdown，含可疑译文检测；`--route` 指定路由，默认 21 条） |
| `tools/install-tm.js` | 起 8798 静态服务 → 打开 `.user.js` 让 TM 拦截 → 读「已安装版本」，与 `dist` 的 `@version` 不同才点「更新/安装」（R-035） |
| `tools/inventory-untranslated.js` | 逐路由导出未译英文（可见文本 + `placeholder`/`aria-label`/`title`/`alt`），按最近 `h1/h2/h3` 分板块，`kind` 分 brand/prose/phrase，落盘 `data/captures/untranslated-<日期>.json` + `.md` |
| `tools/collect-page-text.js` | 页面内采集器 `globalThis.__ocCollectPageText()`：利用引擎写在文本节点上的 `__ocEn`/`__ocZh`，**一次加载即得 en↔zh 配对**（不用中英各加载一次）；按最近 `h1–h3` 分板块、按 landmark 分组，另采 `title`/`placeholder`/`aria-label`/`alt`（属性 en 由词库反查补） |
| `tools/export-source-text.js` | 把采集 JSON 转成 Markdown 表（总览 + 未译清单 + 每页全量对照）与 UTF-8 BOM 的 CSV；`node audit/tools/export-source-text.js [json] --out <目录>` |
| `tools/tm-perf-observer.js` / `tm-perf-run.js` | Tampermonkey 性能观测与运行 |

## 相关文档

- 交接入口：`../HANDOVER.md`
- 架构与扩展点：`ARCHITECTURE.md`
- 当前任务：`TASKS.md`
- 要求/问题/调研：`REQUIREMENTS.md`、`ISSUES.md`、`RESEARCH.md`
- 版本快照：`../versions/README.md`

## 构建

```powershell
npm run build
```

等价于 `build-dict.js` → `validate-rules.js` → `build-all.js`。只构建单步时：

```powershell
node audit/scripts/build-dict.js
node audit/scripts/validate-rules.js
node audit/scripts/build-all.js
node --check dist/opencode-console-zh.user.js
node --check dist/extension/content.js
```

`build-all.js` 会同时写入 `audit/build/`，供本地测试服务器和回归脚本使用。

## 统一测试

```powershell
npm test
npm run check
```

- `node audit/scripts/test-all.js`：规则合法性、典型命中、规则索引、元数据（含 `@exclude`/`exclude_matches`/`scopes`）、守卫单测、术语门禁、Status 用例，共 7 个脚本。
- `npm run check`：`node --check` 两个产物 + 元数据一致性。
- 浏览器/DOM 回归仍按下面的“可复用测试流程”手动执行。

## 可复用测试流程

### 1. 启动本地测试服务器

```powershell
node audit/tools/server.js
```

- 健康检查：`http://127.0.0.1:8788/health`
- 实时测试包：`http://127.0.0.1:8788/test/bundle.user.js`（每次请求重新拼接 `src/local.js` + `src/main.user.js`）
- 构建产物：`http://127.0.0.1:8788/build/opencode-console-zh.user.js`
- 扩展内容脚本：`http://127.0.0.1:8788/build/content.js`
- 快照保存：`POST /capture?name=...`

### 2. 在 Console 页面注入

```js
(async () => {
  const code = await (await fetch('http://127.0.0.1:8788/test/bundle.user.js?t=' + Date.now())).text();
  (0, eval)(code);
})();
```

确认 `localStorage` 中的开关为开启（或点击右下角按钮）：

```js
localStorage.setItem('oc-zh-web-enabled', 'true');
```

### 3. 页面巡检

对以下路由逐一打开，等待加载完成后执行 `page-capture.js`：

```text
/activity
/activity/usage?range=mtd
/activity/leaderboard
/activity/logs
/activity/audit
/go
/models
/providers
/controls
/policies/new
/reservations/new
/settings
/settings/members
/settings/service-accounts
/settings/billing
/settings/security
/settings/privacy
```

快照默认等待 2.2 秒；对含异步表格/图表的页面建议把 `settleMs` 设为 `3000` 以上。

### 4. 弹窗/抽屉/菜单探索

```js
window.__ocExploreOpts = {
  name: 'explore-members',
  baseUrl: location.href,
  maxClicks: 10,
  settleMs: 1200
};
const src = await (await fetch('http://127.0.0.1:8788/tools/page-explore.js')).text();
eval(src);
```

探索器只点击安全的按钮/标签页，会跳过删除、支付、订阅、退出、撤销等危险操作，并在点击后保存发生变化的界面快照。弹窗内的异步内容通常在 1–2 秒后才完成翻译，判断时应以 2 秒后的快照为准。

### 5. 性能基准与热点分析

页面内探针会测量：注入耗时、首次全量翻译、观察器 flush、SPA 路由首个目标文案出现时间、长任务，并保存为 `perf-*.json`：

```js
window.__OC_PERF_OPTS = {
  name: 'perf-models',
  bundle: 'http://127.0.0.1:8788/build/content.js',
  settleMs: 1800,
  save: true,
  routes: [
    { name: 'activity', path: '/activity', expect: '连接客户端' },
    { name: 'billing', path: '/settings/billing', expect: '管理额度、支付方式和账单' }
  ]
};
const src = await (await fetch('http://127.0.0.1:8788/tools/perf-probe.js')).text();
await eval(src);
```

`routes[].expect` 应选择目标页独有的中文短语，并同时检查 URL，避免把侧边栏中的同名导航当成页面已渲染。

生成汇总表：

```powershell
node audit/scripts/perf-summary.js perf-
```

需要定位具体热点时，再用浏览器工具：

- `browser.cpu.start` → 注入或切换路由 → `browser.cpu.stop` → `browser.cpu.analyze`
- `browser.trace.start` → 注入/刷新 → `browser.trace.stop` → `browser.trace.analyze`
- 页面内 `PerformanceObserver({ entryTypes: ['longtask'] })` 记录超过 50ms 的任务
- 引擎探针 `window.__OC_ZH_PERF_DATA__` 提供 `fullPass`、`flush`、`mutationBatches` 和计数器

规则索引回归：

```powershell
node audit/scripts/test-rule-index.js
```

### 6. 未汉化扫描

```powershell
node audit/scripts/list-untranslated.js final8-
node audit/scripts/scan-captures.js --prefix=final8-
```

扫描结果会过滤品牌、模型名、模型 ID、邮箱、API 地址和纯数字，剩下的才是需要处理的文案。

### 7. 动态内容回归

在页面里创建临时节点，验证规则是否按预期生效：

```js
const tests = [
  'Spent $1,234.56. Forecast $2,345.67 by month end.',
  'Spent $1,234.56 this week.',
  'Every 5 hours',
  'per 1M tokens',
  '1,000 / 10,000 tokens',
  '3 of 10 members',
  'Updated 2 hours ago',
  'Period: Nov 1 – Nov 30',
  'Your workspace'
];
```

结果应分别包含“已花费/预计月底/本周已花费/每 5 小时/每 100 万 Token/1,000 / 10,000 个 Token/3 / 10 位成员/更新于 2 小时前/周期/你的工作区”。

### 8. 开关、恢复与热键

- 点击悬浮按钮：中文 → 英文 → 中文。
- `Alt+Shift+Z`：切换语言。
- `Alt+Shift+H`：显示/隐藏悬浮按钮；双击按钮也可隐藏。
- 关闭时检查：页面文本恢复英文，`document.title` 恢复英文，`lang` 恢复原值。
- 标签页标题：点击顶部导航后应在下一帧内变成中文；`TITLE_BY_PATH` 覆盖路由，`TITLE_BY_ACTION` 覆盖“连接提供商”“添加策略”等无 `href` 按钮。2.3.9 起页面主世界钩子会同步翻译 Console 的 `document.title` 写入，页内切换不应出现英文标题。`Ctrl/Cmd+点击`、中键和新标签页打开不处理。
- 标签组指示条：2.3.10 起已翻译的 `.tabs` 组按内容宽度布局，白色活动指示条随当前标签文字重算。在 `/activity` 的“连接客户端”中逐一切换“桌面端、终端、无头 / CI、其他智能体、SDK”，指示条应与文字等宽且保留滑动动画；关闭汉化后按钮宽度应恢复英文布局。
- 模拟 React 重新渲染：把已翻译文本节点的 `nodeValue` 改成新的英文（如 `Billing`），观察器应在 1 秒内把它翻译为“账单”；再关闭汉化，应恢复为 `Billing` 而不是旧文本。

## 文档版本约定

- Console 属于 V2 文档：`https://opencode.ai/v2/docs/console`。
- V1 文档（`https://opencode.ai/v1/docs/llms.txt`）只覆盖 OpenCode V1 CLI，不包含 Console 页面。
- 术语优先使用 Console 自带 `zh-CN` 词条和 V2 文档，例如 `workspace` 译为“工作区”，`provider` 译为“提供商”。

## 测试账号与安全

- 测试使用的账号凭据不写入仓库、词库或脚本。
- 测试结束后应修改账号密码，并检查会话/API 密钥是否需要轮换。
- 探索器不点击支付、订阅、删除、撤销、退出等操作；购买/订阅类界面只做只读检查。
- 详细审计结论见 `reports/`。
