# 测试流程

## 1. 环境

- Windows PowerShell / Node.js 18+
- Chromium 内核浏览器，已登录 OpenCode Console
- 本地测试服务器绑定 `127.0.0.1:8788`
- 测试账号凭据只在本地使用，不写入仓库
- 真实 Tampermonkey 测试使用“用户1”Chrome 配置；测量前关闭 DevTools 性能面板，避免额外开销
- CDP 守护进程默认 `127.0.0.1:8791`；Chrome DevTools MCP 通过 `audit/tools/run-chrome-devtools-mcp.js` 连接

## 2. 启动本地服务器

```powershell
node audit/tools/server.js
```

验证：

```powershell
Invoke-RestMethod http://127.0.0.1:8788/health
```

服务器每次请求 `test/bundle.user.js` 时都会重新拼接 `audit/src/local.js` 和 `audit/src/main.user.js`，因此改完源码/词库后无需重启。

## 3. 手动注入

在 Console 页面开发者工具中执行：

```js
(async () => {
  localStorage.setItem('oc-zh-web-enabled', 'true');
  const code = await (await fetch('http://127.0.0.1:8788/test/bundle.user.js?t=' + Date.now())).text();
  (0, eval)(code);
})();
```

检查：

- 右下角出现悬浮按钮，文本为“中”，按钮 ID 为 `oc-zh-web-toggle`
- 开关存储键为 `oc-zh-web-enabled`；旧版 `opencode-console-zh-enabled` 不会影响本版
- 导航变为“动态 / Go / 模型 / 提供商 / 控制 / 设置”
- `document.documentElement.lang === 'zh-CN'`
- 标签页标题为中文（如“设置 | OpenCode 控制台”）

## 4. 页面巡检

### 4.1 固定路由

```text
/activity
/activity/overview?range=mtd
/activity/usage?range=mtd
/activity/leaderboard
/activity/logs
/activity/audit
/go
/models
/providers
/providers/connect
/controls
/policies/new
/reservations/new
/settings
/settings/members
/settings/service-accounts
/settings/billing
/settings/security
/settings/privacy
/console/account
/console/changelog
```

### 4.2 自动采集

```js
const captureSrc = await (await fetch('http://127.0.0.1:8788/tools/page-capture.js')).text();
const base = location.origin + '/console/<org-id>';
for (const path of ['/activity', '/models', '/settings/billing']) {
  history.pushState({}, '', base + path);
  dispatchEvent(new PopStateEvent('popstate'));
  await new Promise(r => setTimeout(r, 2500));
  window.__ocCaptureOpts = { name: 'check-' + path.replace(/\W+/g, '-'), waitMs: 20000, settleMs: 3000 };
  await eval(captureSrc);
}
```

实际批量测试可直接复用本仓库执行过的循环：逐路由 `browser.navigate`，等待 `load`，再执行 `page-capture.js`。采集结果保存到 `audit/data/captures/`。

### 4.3 判断标准

- `summary.counts.untranslated` 中的业务文案应为 0。
- 允许残留：品牌、模型名、模型 ID、邮箱、URL、代码命令、纯数字/货币。
- `summary.counts.untranslatedAttrs` 中的业务属性应为 0；允许模型名等专有名称。
- 标题、`lang`、悬浮按钮均存在。

### 4.4 性能回归

性能探针会测注入、首次全量翻译、观察器 flush、SPA 路由首个目标文案和长任务：

```js
window.__OC_PERF_OPTS = {
  name: 'perf-regression',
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

汇总：

```powershell
node audit/scripts/perf-summary.js perf-
```

规则索引回归：

```powershell
node audit/scripts/test-rule-index.js
```

判定标准：

- 首次全量翻译在本机保持在 100ms 以内；
- 单次 flush 不超过 50ms，且无 >50ms 长任务；
- 路由首个目标文案出现时间不因汉化明显增加（探针值包含页面自身数据加载）；
- `ruleChecks` 不应回到 10 万级。

### 4.5 真实 Tampermonkey 加载（v2.2.0–v2.3.10）

> 构建大小按版本不同：2.3.5 = 431,791 字节，2.3.9 = 438,201 字节，2.3.10 = 441,819 字节。不要跨版本比较，也不要把旧值当成当前值。

安装：

```text
http://127.0.0.1:8788/build/opencode-console-zh.user.js
```

在“用户1”Tampermonkey 中确认版本为 `2.3.10`，然后运行：

```powershell
node audit/tools/tm-perf-run.js <targetId> 1
node audit/tools/cpu-profile-real-load.js <targetId> 2000
```

2026-11-20 实测：

- `/models` → `/settings` 路由切换：主内容 57.5ms 出现，英文 57.8ms，中文 65.4ms；**本地化延迟 7.9ms**（v2.1.0 约 44ms）。
- `/settings` 冷加载第一次：DCL 4,768ms；首个中文 mutation 4,766ms；标题/`lang`/按钮 4,788ms；导航中文 21,677ms；主内容出现与变中文均为 24,005ms；LCP 24,028ms。
- `/settings` 冷加载第二次：DCL 6,521ms；首个中文 mutation 6,519ms；标题/`lang`/按钮 6,574ms；导航中文 27,062ms；主内容出现与变中文均为 28,278ms；LCP 28,288ms。
- 结论：两次都是主内容出现时已是中文，页面 21–28s 的延迟来自 Console 自身数据加载，不是脚本。
- CPU 采样 25.6s：用户脚本 `own` 36.6ms、`boot` 23.4ms、`trCoreUncached` 5.8ms、`buildDictIndex` 4.4ms；页面 idle 约 25.0s。
- v2.2.1 仅补充 `Only enabled models are available with Go.` 词条，调度与 2.2.0 相同；已安装并验证 `/go` 页面与合成节点。

2026-11-20 2.3.5 实测（同一“用户1”窗口，真实 Tampermonkey）：

- Tampermonkey 仪表盘显示版本 `2.3.5`，脚本启用，大小 340 KB；安装页的“更新”按钮可正常覆盖。
- 顶部工作区切换器显示 `P Personal`，`title` 为 `切换工作区：Personal`；菜单显示 `P Personal` 和 `新建工作区…`；设置 → 名称输入框仍为 `Personal`。
- 逐个打开 21 个 Console 路由（19 个 org 路由 + `/console/account`、`/console/changelog`）：`document.documentElement.lang === 'zh-CN'`，`document.title` 均为中文，渲染文本中 `您` 出现 0 次，21/21 通过。
- 直接整页重载 21 个路由复测：标题在 0.5–2.4 s 内稳定为预期中文，`您` 均为 0；逐路由结果保存在 `audit/data/captures/sweep-v235-2026-11-20.json`。
- 标签页标题：点击“模型”后 5.3 ms 预写“模型 | OpenCode 控制台”，6.1 ms 完成，未观察到英文标题。点击“用量详情”后 5.5 ms 预写“用量 | 动态”；Console 在 83.2 ms 写入 `Usage | Activity`，脚本在 86.6 ms 翻回中文，锁定期间没有闪回“动态”。
- 点击“我的用量”后 7.6 ms 预写“我的用量 | 动态”；Console 在 100.6 ms 写入 `My usage | Activity`，脚本在 102.6 ms 翻回中文。
- 点击“连接提供商”（`button`，无 `href`）后 5.8 ms 预写“连接提供商 | 提供商”；Console 在 47.1 ms 写入 `Connect provider | Providers`，脚本在 73.2 ms 翻回中文；英文目标标题与该页渲染批次重叠约 26 ms。
- 悬浮按钮中/EN 切换：关闭后 `lang=en`、标题恢复 `Activity | OpenCode Console`、正文恢复英文；再切回后 `lang=zh-CN`、标题恢复“动态 | OpenCode 控制台”。
- 规则索引回归：980 条规则，5,889,800 次检查，`failures: []`。构建统计：4,696 条词条、980 条规则、`dictBytes` 362,148、用户脚本 431,791 字节。
- 未发现脚本自身 console error/warn；未操作其他 Chrome 窗口或标签页。

2026-11-20 2.3.9 实测（同一“用户1”窗口，真实 Tampermonkey）：

- Tampermonkey 仪表盘显示版本 `2.3.9`，脚本启用，大小 346 KB。同版本重装会重置脚本设置，测试后已重新确认启用、悬浮按钮可见。
- 页面主世界标题钩子已安装：`<html data-oc-zh-web-title-hook="1" data-oc-zh-web-title-enabled="1">`；`Document.prototype.title` 的 setter 是注入钩子，不再是原生实现。
- 21 个 Console 路由整页重载复测：21/21 为预期中文标题，`lang=zh-CN`，`您` 0 次，每个页面只有 1 个 `<title>`；首个目标中文标题在 0.54–3.27 s 内出现（取决于 Console 数据加载）。逐路由结果：`audit/data/captures/sweep-v239-2026-11-20.json`。
- “提供商 → 连接提供商”（`button`，无 `href`）：3 次 `document.title` 事件全部是“连接提供商 | 提供商”，rAF 帧从“提供商 | OpenCode 控制台”直接变为“连接提供商 | 提供商”，没有英文事件。
- “动态 → 模型”（顶部链接）：3 次标题事件全部是“模型 | OpenCode 控制台”，rAF 帧从“动态 | OpenCode 控制台”直接变为“模型 | OpenCode 控制台”。
- 用户菜单 → “账户设置”（整页跳转）：标题事件为“OpenCode 控制台” → “账户 | OpenCode 控制台”，没有英文事件。
- 整页重载 `/settings`：HTML 自带英文 `OpenCode Console` 在脚本启动前显示约 0.22–0.33 s，随后变为“OpenCode 控制台”，Console 数据挂载后变为“设置 | OpenCode 控制台”；这是脚本启动窗口，不是路由切换。窗口级证据：`audit/data/captures/cold-reload-v239-2026-11-20.json`（219 ms / 249 ms / 327 ms）。
- 悬浮按钮中/EN 切换：关闭后 `lang=en`、标题恢复 `Settings | OpenCode Console`、`data-oc-zh-web-title-enabled` 移除；再开启后 `lang=zh-CN`、标题恢复“设置 | OpenCode 控制台”。
- 规则索引回归：980 条规则，5,889,800 次检查，`failures: []`。构建统计：4,696 条词条、980 条规则、`dictBytes` 362,148、用户脚本 438,201 字节。
- 标题事件和 rAF 帧证据：`audit/data/captures/title-bridge-239-2026-11-20.json`。
- 扩展 manifest 的 `run_at` 同步改为 `document_start`；`node --check dist/extension/content.js` 通过，但本轮未在 `chrome://extensions` 重新加载做真实扩展回归。
- 临时探针清理：已把 “OC early inject probe (none)” 0.0.1 移入 Tampermonkey 垃圾箱；`内容脚本 API` 恢复为“用户脚本 API”，`沙盒模式` 恢复为“默认”。清理时批量操作一度把 2.3.9 也移入垃圾箱，已从垃圾箱恢复，并重载 Console 复验 `data-oc-zh-web-title-hook="1"`、`data-oc-zh-web-title-enabled="1"`、标题“设置 | OpenCode 控制台”。

2026-11-20 2.3.10 实测（同一“用户1”窗口，真实 Tampermonkey）：

- 更新：打开 `http://127.0.0.1:8788/build/opencode-console-zh.user.js`，Tampermonkey 安装页显示 2.3.9 → 2.3.10 的 diff，点击“更新”覆盖。仪表盘确认版本 `2.3.10`、已启用、大小 350 KB。
- 问题定位：中文“终端”按钮宽 76px，文字 `span` 仅 47.927px，指示条也按 76px 绘制，文字右侧多出约 28.07px；按钮宽度仍沿用英文标签尺寸。
- 修复：已翻译的 `.tabs` 组加 `oc-zh-tabs-fit`，`button.tab` 改为内容宽度；`syncTabIndicator` 按当前激活标签的 `span` 的 `getBoundingClientRect` 重算 `translateX` 与 `width`。`fullPass` 和涉及 `.tabs` 的 `flush` 触发重算，关闭汉化时移除类并恢复按钮宽度。
- 标签验证：整页重载 `/activity`，标签为“桌面端、终端、无头 / CI、其他智能体、SDK”，逐一点击五个标签；指示条相对文字 `span` 的最大 `leftDiff` 为 0.46875px、最大 `widthDiff` 为 0.34375px（Console 组件按整像素设置）。
- 精确重算：路由返回 `/activity` 或重新启用汉化后，`leftDiff` 0.0005px、`widthDiff` -0.0104px。
- 动画：点击“终端”→“其他智能体”后在 0/30/60/120/250ms 采样，指示条逐步移动；计算样式仍为 `transform 0.25s cubic-bezier(0.77, 0, 0.175, 1), width 0.25s ...`，未被修复逻辑截断。
- 英文对照：关闭汉化后按钮和文字均为英文宽度，原生指示条 `leftDiff` 0、`widthDiff` 0.458px（按钮宽度取整）；`oc-zh-tabs-fit` 已移除。
- 路由巡检：`/settings`、`/models`、`/providers`、`/go`、`/controls` 当前没有 `.tabs` 组；返回 `/activity` 后指示条恢复精确对齐，未发现布局回归。
- 证据：`audit/data/captures/tab-indicator-2310-2026-11-20.json`；截图 `audit/data/captures/tab-indicator-2310.png`。
- 构建：4,696 条词条、980 条规则、`dictBytes` 362,148、用户脚本 441,819 字节；`node --check` 通过 userscript 和扩展内容脚本。
- 扩展 manifest 已同步为 `2.3.10`，但本轮仍未在 `chrome://extensions` 重新加载做真实扩展回归。
- 结束时保留左右对照：中文侧 `/activity` 激活“无头 / CI”，英文侧激活 `Terminal`；全局存储保持启用，中文页刷新后仍为中文。

2026-11-20 线上 bundle 复核：当前入口已从 `index-B3ip_3Fk.js` 更新为 `index-DCIcVEr6.js`。复核 `page-BoYbby8w.js`（登录）、`providers-CYDSAfJe.js`（模型页）、`model-catalog-BLhXoH6H.js`（分类）后确认，本次补充的英文原文仍是完整字符串，精确词条继续有效。

注意：`tm-perf-observer.js` 的超时已从 20s 调到 45s，`tm-perf-run.js` 的等待上限调到 60s，否则慢加载会被误判为“全部 null”。

## 5. 弹窗/抽屉/菜单巡检

使用探索器自动点击：

```js
window.__ocExploreOpts = {
  name: 'explore-members',
  baseUrl: location.href,
  maxClicks: 10,
  settleMs: 1200
};
const src = await (await fetch('http://127.0.0.1:8788/tools/page-explore.js')).text();
await eval(src);
```

探索器会：

- 只点击可见、未禁用、非提交按钮的按钮/标签页。
- 跳过删除、移除、支付、购买、订阅、取消、退出、撤销、降级、退款等危险操作。
- 点击后等待 `settleMs`，保存弹窗文本和页面快照。
- 弹窗打开后按 Escape/关闭按钮恢复现场。

已重点检查：账单抽屉、支付方式、账单详情、邀请成员、服务账号创建、SSO 配置、提供商连接、搜索面板、策略/预留创建。

> 注意：弹窗内容常有一小段异步挂载时间。探索器默认 1.2 秒，若快照中弹窗仍是英文，应在 2 秒后重新采集再判断；`page-capture.js` 默认已改为 2.2 秒。

## 6. 未汉化扫描

```powershell
node audit/scripts/list-untranslated.js final8-
node audit/scripts/scan-captures.js --prefix=final8-
```

- `final8-` 是最近一次全量巡检前缀。
- 输出会过滤品牌/模型/ID/邮箱等。
- 发现新文案后，把英文加入 `src/dict.extra.json` 或 `src/rules.extra.json`。
- 重新构建并复测。

## 7. 动态内容断言

在页面中创建临时节点：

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
const root = document.createElement('div');
const items = tests.map((text) => {
  const div = document.createElement('div');
  div.textContent = text;
  root.appendChild(div);
  return div;
});
document.body.appendChild(root);
await new Promise(r => setTimeout(r, 1500));
console.log(items.map((d) => d.textContent));
root.remove();
```

期望输出：

```text
已花费 $1,234.56。预计月底达到 $2,345.67。
本周已花费 $1,234.56。
每 5 小时
每 100 万 Token
1,000 / 10,000 个 Token
3 / 10 位成员
更新于 2 小时前
周期：11 月 1 日 – 11 月 30 日
你的工作区
```

## 8. 开关与恢复

1. 点击悬浮按钮：中文 → 英文 → 中文。
2. 按 `Alt+Shift+Z` 切换。
3. 按 `Alt+Shift+H` 隐藏/显示按钮；双击按钮应只隐藏，不切换语言。
4. 关闭后检查：
   - 导航恢复英文
   - `document.title` 恢复英文
   - `document.documentElement.lang` 恢复原值
   - 页面新写入的英文不会被旧译文覆盖

> v2.2.0 使用 `queueMicrotask` 刷新：路由切换后应在同一帧内变中文。若仍看到明显英文残留，先检查是否安装的是旧版 2.1.0（40ms 防抖），或页面自身内容是否在 24s 后才挂载。

### 标签页标题预写

1. 打开 `/activity`，确认标题为“动态 | OpenCode 控制台”。
2. 点击顶部“模型”，标签页应在点击后一帧内变为“模型 | OpenCode 控制台”，不应先出现 `Models | OpenCode Console`。
3. 返回 `/activity`，点击“用量详情”，标签页应立即变为“用量 | 动态”；Console 过渡阶段写回 `Activity` 时不应闪回“动态”。
4. 返回 `/activity`，点击“我的用量”，标签页应立即变为“我的用量 | 动态”。
5. 打开 `/providers`，点击“连接提供商”（`button`），标签页应立即变为“连接提供商 | 提供商”。
6. 点击悬浮按钮切到英文，标题应恢复 `Activity | OpenCode Console`；再切回中文，标题应恢复“动态 | OpenCode 控制台”。
7. 用 `Ctrl+点击`、中键或 `target=_blank` 打开链接时不应改写当前标签页标题。

若标题不更新，检查 `TITLE_BY_PATH` 是否包含目标路径、`TITLE_ROUTE_RE` 是否能匹配，以及 Console 的标题格式是否已变化。

### 模拟 React 重新渲染

```js
// 找到任意已翻译节点
let probe = null;
const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
let n;
while ((n = w.nextNode())) {
  if (n.__ocEn && n.__ocZh && n.nodeValue === n.__ocZh && !/^\s+$/.test(n.nodeValue)) {
    probe = n;
    break;
  }
}
probe.nodeValue = 'Billing';
await new Promise(r => setTimeout(r, 800));
console.log(probe.nodeValue); // 账单
```

再按 `Alt+Shift+Z` 关闭，节点应恢复为 `Billing`。

## 9. 头像首字母回归

1. 打开 `/activity`。
2. 检查审计事件中的系统头像：应显示 `S`，不能显示“秒”。
3. 检查用户菜单头像：应显示 `K`/`P`，不能被翻译。

## 10. 油猴脚本与扩展手动测试

### 油猴

1. 在 Tampermonkey 中新建脚本，粘贴 `dist/opencode-console-zh.user.js`。
2. 保存并刷新 Console。
3. 检查悬浮按钮、菜单项“切换为英文/显示悬浮按钮”。

### 扩展

1. 打开 `chrome://extensions`，启用开发者模式。
2. “加载已解压的扩展程序”选择 `dist/extension/`。
3. 刷新 Console。
4. 检查内容脚本只在 `/console*` 生效，其他站点不注入。

## 11. 测试结束

- 修改测试账号密码。
- 检查并轮换不再需要的会话/API 密钥。
- 不要把账号凭据、Cookie、截图中的个人信息提交到仓库。
