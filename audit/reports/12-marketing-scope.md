# 12 · 营销四页改用作用域白名单（0.2.12）

- 版本：0.2.12（2026-11-22）
- 范围：`/console/teams`、`/console/enterprise`、`/console/support`、`/console/integrations`
- 前情：0.2.11 给引擎加了 scope 机制、只对 `/console/changelog*` 生效（见 `11-changelog-scope.md`）。本版把剩余四张营销页从整页 `@exclude` 迁到同一机制，`@exclude` 归零。

## 1. 为什么要改

四张营销页从 2.5.0 起整族 `@exclude`，理由是单词级词库拆译长文会产生「Low-cost 模型」「Included 模型」这类夹生结果。代价是导航与页脚也是英文：从 Console App 进入 Teams 页时，站壳突然换语言，`@match` 明明覆盖 `/console/*` 却不生效，这类「漏译」反复被当成 bug 报上来。

scope 机制落地后，同一页可以「只译站壳、正文保持英文」，比整页排除更接近真实诉求，所以不再需要 `@exclude`。

## 2. 实测 DOM（2026-11-22，CDP 常驻桥 + 已登录 Chrome）

| 页面 | header | footer | h1（正文，保持英文） |
| --- | --- | --- | --- |
| `/console/teams` | `header.console-landing-nav` | `footer.console-landing-footer` | `Manage agents across your team` |
| `/console/enterprise` | 同上 | 同上 | `Talk to our team` |
| `/console/support` | 同上 | 同上 | `Get help with OpenCode Console` |
| `/console/integrations` | 同上 | 同上 | `OpenCode` |

四页共用同一个站壳组件，类名完全一致，所以 `scopes` 只写一条 `marketing`（8 条 path：4 页各含 `/*`），`scope` 两个选择器即可：

```json
{
  "label": "marketing",
  "paths": ["/console/teams", "/console/teams/*", "/console/enterprise", "/console/enterprise/*", "/console/support", "/console/support/*", "/console/integrations", "/console/integrations/*"],
  "scope": ["header.console-landing-nav", "footer.console-landing-footer"]
}
```

站壳内容（四页一致）：导航 `Console / Models / Subscriptions / Teams / Enterprise / Open Console`（`Open Console` 渲染两份，桌面与移动各一）、页脚三栏 `Product / Legal / Connect` 与 17 条链接、页脚品牌长句、`Degraded performance` 状态链接。

## 3. 实现要点

| 项 | 变更 |
| --- | --- |
| `audit/src/pages.json` | `excludes` 8 → 0（`$excludes_note` 改为「当前没有整页排除」）；新增 `scopes` 第二项 `marketing` |
| `audit/src/main.user.js` | 删掉 8 行 `// @exclude`；`@version` 0.2.12 |
| 构建 | 无代码改动：`build-all.js` 已把全部 `scopes` 序列化成 `globalThis.OPENCODE_ZH_SCOPES`；本版日志 `excludes: 0, scopes: [ 'changelog', 'marketing' ]` |
| 测试 | `test-metadata.js` 自动跟着变：`excludes=0` 时不再比对 `exclude_matches`，仍校验每条 scope 的 path 被 `@match` 覆盖；本版 `[metadata] version=0.2.12 … excludes=0, scopes=2` |
| 词条 | `Open Console` 打开控制台（新）、`Console docs` 控制台文档（原「Console 文档」）、`Console home` 控制台首页（原「Console 首页」）——Console 全站译「控制台」，旧值属中英混排 |
| 术语表 | `terms.json` 新增三条 `Open Console` / `Console docs` / `Console home`（带 forbid），术语 228 → 231，`[terms] violations=0` |

manifest 侧：`exclude_matches` 从 8 条变 0 条，manifest 由 1,401 字节缩到 954 字节。

## 4. 构建与测试

```
node audit/scripts/build.js
version: '0.2.12', pages: [ 'console', 'status' ], matches: 8, excludes: 0,
scopes: [ 'changelog', 'marketing' ], dictBytes: 365221, totalBytes: 488495

node audit/scripts/test-all.js
[validate-rules] rules 975 issues 0
[test-rules] ok: cases=9
[test-rule-index] rules 975 fallback 446 by2Buckets 96 corpus 6010 checks 5859750 matches 988 failures []
[metadata] ok: version=0.2.12, pages=console,status, matches=8, excludes=0, scopes=2
[guards] ok: cases=85
[terms] ok: terms=231 dictHits=186 keep=0 violations=0 baseline=0 new=0
[status] ok: cases=37 rules=2 coverage=218
[test-all] passed 7 test scripts
```

词条 4,752 → 4,753（新增 `Open Console` 一条，另两条是改值）。

## 5. 真机验证（真实 Tampermonkey 0.2.12，非注入）

安装方式：本机起 `127.0.0.1:8798` 静态服务指向 `dist/`，导航到 `opencode-console-zh.user.js` 触发 TM 安装页，点「更新」；TM 面板 `已安装脚本` 显示 `0.2.12 / 386 KB / 0 分钟`。

| 路由 | 结果 |
| --- | --- |
| `/console/teams` | 导航「控制台 / 模型 / 订阅 / 工作区 / 企业版 / 打开控制台」（`打开控制台` 出现两次，桌面 + 移动）；页脚「产品 / 法律 / 连接」+ 「模型 / Go / 工作区 / 企业版 / 更新日志 / OpenCode / 控制台文档 / 服务条款 / 隐私政策 / 联系我们 / 支持 / 社区」；aria-label「OpenCode 首页 / 控制台首页 / OpenCode 产品 / 菜单 / 站点导航 / OpenCode 的 GitHub」；h1 `Manage agents across your team` 与正文英文，`main` 内含中文的元素数 = 0；`document.title` = `Teams | OpenCode Console`；`lang` = `en` |
| `/console/enterprise` | 同上（h1 `Talk to our team`） |
| `/console/support` | 同上（h1 `Get help with OpenCode Console`） |
| `/console/integrations` | 同上（h1 `OpenCode`） |
| `/console/changelog`（回归） | 导航/页脚/日期仍中文（「2026 年 11 月 14 日」），`#main-content` 内中文段落数 = 0，标题与 `lang` 未变 |
| `/console/<org>`（回归） | 未受作用域影响：整页翻译，`title` = 「动态 | OpenCode 控制台」、`lang` = `zh-CN`、正文中文 |
| 开关 | 作用域页 `Alt+Shift+Z` → 导航回英文、正文不动；再点悬浮按钮 → 中文恢复；状态经 `localStorage['oc-zh-web-enabled']` 持久化，刷新后保持 |

## 6. 附带结论：通知中心面板与 `/console/login`

`TASKS.md` 里挂着的两项「剩余」在本轮查清，都不需要改代码：

**通知中心面板不存在。** 之前一直试着点击 `[aria-label="通知 alt+T"]`，它其实是 react-aria 的 `aria-live="polite"` 提示区（`data-react-aria-top-layer`，空内容），不是铃铛按钮，所以点/`Alt+T` 都不会出面板。逐页扫 `/models`、`/activity`、`/billing`、`/`：

- `[aria-label*="通知"]` 命中数 = 1，且都是那个空 `section`；
- `use[href*="notif"]` = 0（`opencode-v2-icon-notifications`、`-new-notifications` 只存在于 SVG sprite 定义里，页面没有实例）；
- `[class*="notif"]` = 0；全站 `aria-label` 清单里没有铃铛/收件箱。

结论：这一版 UI 没有通知中心面板，`I-012` 的该项按「无该 UI」结案。若后续版本上线铃铛，再按新 DOM 加词条。

**`/console/login` 只能在登出态验证。** 已登录时访问会 302 到 `/console/<org>`；用 `fetch('/console/login', { credentials: 'omit' })` 拿到未登录 SSR（200，7,549 字节），去掉标签与脚本后纯文本只有 `OpenCode Console` 一个词——登录表单完全由 JS 渲染，静态壳没有可译文案。不登出就不做，维持 `I-012` 的「未验证」并写明原因。

## 7. 已知边界

- 四页正文（h1、卖点、CTA、价格表、集成商列表）按设计保持英文；只译站壳。
- 页脚版权句 `©2026 Anomaly. All rights reserved` 保持英文：品牌名在 `<a>` 内被拆成独立文本节点，整句词条匹配不到（与 changelog 同一处已知边界）。
- `Teams` 仍译「工作区」（`terms.json` 既有口径），不写「团队版」。
- 作用域页始终不改 `<html lang>`（保持 `en`），这是设计而非缺陷；屏幕阅读器按英文读正文、中文读导航，属已知取舍。
- `/console/login` 仍未验证（需登出）。

## 8. 回退

- 整版回退：装 `versions/v0.2.11-scope/dist/opencode-console-zh.user.js`（本版快照 `versions/v0.2.12-marketing/`，ZIP `8D052463DBDCEE9126CAA33CC12C3CC7539E2BC7BE74BE6292F462D1E819499E` / 377 条目 / 2,725,058 字节，`SHA256SUMS.txt` 376 条）。
- 只回退四张营销页：从 `pages.json` 删掉 `marketing` 那条 `scopes`，把 8 行 `// @exclude` 加回 `main.user.js` 头部，`excludes` 填回 8 条，重新构建。
- 只回退词条：把 `dict.extra.json` 里 `Open Console` / `Console docs` / `Console home` 三条改回原值（`打开 Console` / `Console 文档` / `Console 首页`），并同步回退 `terms.json` 三条。
