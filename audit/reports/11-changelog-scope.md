# 11 · /console/changelog 作用域白名单（0.2.11）

> 结论：营销/文档类页面不该整页汉化，但导航、页脚、日期值得译。0.2.11 给引擎加了 **scope 白名单**：只在 `pages.json` 声明的路径上，只处理声明的选择器，其余 DOM 一律不碰；`@exclude` 相应放开 `/console/changelog*`。真机验证：导航/页脚/日期为中文，正文与标签页标题保持英文，非作用域页面行为不变。

## 1. 背景与决策

- 0.2.10 之前 `/console/changelog*` 整族被 `@exclude` 挡住（`ISSUES.md` I-026）。用户要求在 11 篇索引 + 各细节页上「只译导航/页脚/日期」，正文保持英文原文。
- 为什么不用整页翻译：changelog 是英文写作正文，整页汉化会破坏可读性，也会把 `Read more`、hero 标题、版本号句一起改掉；官方中文站也没有这批文章。
- 为什么不写死域名判断：引擎已有 `pages.json` 作为单一来源，scope 也放进去，`@match`/`@exclude`/manifest 由同一份数据派生，避免两套真相。

## 2. 真机 DOM 事实（2026-11-22 实测 opencode.ai）

| 目标 | 选择器 | 备注 |
| --- | --- | --- |
| 顶部导航 | `header.console-landing-nav` | 内含 `nav#console-site-links`；节点文本本来就是小写，屏幕上的大写是 CSS `text-transform` |
| 页脚 | `footer.console-landing-footer` | 三个 `nav[aria-label=Product/Legal/Connect]`，标题用 `<h2 class="console-landing-label">`，品牌长句是一个 `<p>` |
| 日期 | `time.console-changelog-date` | `datetime` 属性保留，文本形如 `November 12, 2026`；class 里也带 `console-landing-label` |
| 详情页返回 | `a.console-changelog-back` | 文本 `← All updates` |

正文容器是 `#main-content > article.console-guide-page`，索引页共 11 篇 `article`，每篇另有独立 URL `/console/changelog/<slug>`。

## 3. 实现（引擎 + 构建 + 测试）

- `audit/src/pages.json`：顶层 `scopes` 数组，每项 `{ label, paths, scope }`；`paths` 支持结尾 `/*` 前缀匹配。当前一条：`label: "changelog"`、`paths: ["/console/changelog", "/console/changelog/*"]`、`scope` 为上面四个选择器。`excludes` 从 10 条降到 8 条（删掉两条 changelog 通配）。
- `audit/scripts/lib/pages.js`：新增 `scopeEntries(data)`；`build-all.js` 生成 `globalThis.OPENCODE_ZH_SCOPES = [...]` 插在 `${local}${scopeBundle}${preBundle}`，构建日志打印 `scopes: ['changelog']`。
- 引擎 `audit/src/main.user.js`：
  - 纯函数 `scopePathMatches(path, pattern)`（`/console/changelogs` 不会被 `/console/changelog/*` 误命中）与 `activeScope(path, list)`（无匹配返回 `null` 表示整页翻译）。
  - `refreshScope()` 在 `whenDocumentElement`、`fullPass` 开头各调一次，按当前 `location.pathname` 切换 `SCOPE_SEL`。
  - `fullPass`：`if (SCOPE_SEL) walkScope(null); else { walk(document.documentElement); updateTitle(); }`，并 `setLanguageTag(!SCOPE_SEL)`（作用域页面不改 `<html lang>`）。
  - `flush`（MutationObserver 回调）：作用域内节点照常处理，作用域外的节点只把其子树里命中选择器的元素交给 `walkScopeRoot`，其余 `continue`。
  - `decideTitle` 首行 `if (SCOPE_SEL) return cur;`——标签页标题不译；`startEarlyTitle` 的占位标题也加了 `&& !SCOPE_SEL`，避免先闪一下「OpenCode 控制台」。
  - `walkScope` 用 `querySelectorAll(SCOPE_SEL)` 一次取根，`walkScopeRoot` 遇到「父元素已在作用域内」就跳过，避免 header 里嵌套节点重复遍历。
- `audit/scripts/test-metadata.js`：校验 scope 的 `label` 唯一、`paths` 以 `/` 开头、必须被某条 `@match` 覆盖、不能被 `@exclude` 吃掉、`dist` 里确实含 `OPENCODE_ZH_SCOPES` 与各 label；指标行加 `scopes=1`。
- `audit/scripts/test-guards.js`：新增 11 条 `scopePathMatches`/`activeScope` 断言（含 `changelogs` 不误伤、`/console/changelog/send-identity` 命中）与 4 条接线断言，`cases=70 → 85`。
- `audit/src/dict.extra.json`（503 → 512 键）：`All updates`→全部更新、`Console docs`→Console 文档、`Privacy policy`→隐私政策、`Subscriptions`→订阅、`Terms of service`→服务条款、`Console home`→Console 首页、`Menu`→菜单、`Site navigation`→站点导航，以及页脚品牌长句 `Everything you need to work with AI, in one place. Leading models, simple subscriptions, and team controls like budgets, policies, and SSO.` → 「AI 工作所需，一处齐备。领先模型、简单订阅，以及预算、策略、SSO 等团队管控。」
- 术语沿用：词库里 `Teams` → 工作区（`terms.json` 记录「产品已把 Team 改称工作区」），所以导航显示「工作区」而不是「团队版」；本版不改这条既有口径。

## 4. 构建与测试

```
[build] version 0.2.11 / matches 8 / excludes 8 / scopes ['changelog']
        finalDict 4,752 / finalRules 975 / dictBytes 365,218 / totalBytes 488,573
[metadata] ok: version=0.2.11, pages=console,status, matches=8, excludes=8, scopes=1
[guards] ok: cases=85   [terms] ok: violations=0   [status] ok: cases=37
[validate-rules] rules 975 issues 0   [test-rule-index] checks 5,859,750 matches 988 failures []
```

产物：userscript `088C953D4BEE76F672BE815C513D2BC16D5F41B1F2D0B3E44814E939E1682D70`（488,573 字节）、`content.js` `E9F8862C6536593B2E5F2E1E985D1F09CE7C8A7F6A59D79387DF559086F483F2`（486,578）、`manifest.json` `B110D805D51BDAF10F84808F89D83116D6E4677AAFDBA1E4F6ECD2C0A6E20196`（1,401）、扩展 ZIP `A46C35FCE3E1196C1BCC771377F069AC7FF943859BC5D9AD0F9F671385AB13FB`（143,597）。

## 5. 真机验证（常驻 CDP 桥，注入 `dist/` 全文）

说明：TM 里的 0.2.10 因 `@exclude` 在 changelog 上不运行，注入不会产生双实例。

| 断言 | 索引页 `/console/changelog` | 详情页 `/console/changelog/send-identity` |
| --- | --- | --- |
| 导航 | 控制台 / 模型 / 订阅 / 工作区 / 企业版 / 打开 Console | 同左 |
| 页脚标题 | 产品 / 法律 / 连接 | 同左 |
| 页脚链接 | 模型 / Go / 工作区 / 企业版 / 更新日志 / OpenCode / Console 文档 / 服务条款 / 隐私政策 / 联系我们 / 支持 / 社区 | 同左 |
| 日期 | 2026 年 11 月 14 日 | 2026 年 11 月 12 日 |
| 正文 | `What’s new in Console` 与 article 标题保持英文，含中文的 `<p>` 数 = 0 | h1/正文英文，返回链接「← 全部更新」 |
| 标签页标题 | `Changelog | OpenCode Console`（不译） | 同左 |
| `<html lang>` | 仍 `en` | 仍 `en` |

交互与隔离断言：
- `Alt+Shift+Z` 关闭 → 导航回英文、`lang` 回 `en`；再开 → 中文恢复（`restoreAll` 只回滚作用域内节点）。
- 作用域过滤：往 header 注入 `<a>Privacy policy</a>` → 变「隐私政策」；往 `#main-content` 注入 `<p>Terms of service</p>` → 保持英文。
- 无回归：非作用域页 `/console/<org>/activity/audit` 仍整页翻译（`title` = 「审计 | 动态」、`lang` = `zh-CN`、正文中文），说明 `SCOPE_SEL` 清空后走原路径。
- 悬浮按钮（`#oc-zh-web-toggle`）在作用域页面仍存在，文本「中」。

## 6. 已知边界与后续

- 设计保留英文：正文（含 `Read more`）、hero 标题、标签页标题、`©2026 Anomaly. All rights reserved`（品牌名在 `<a>` 里，句子被拆成多段，未强行拼接）。
- footer 品牌长句由词条整句覆盖，属特例；若官方改文案，词条失效会退回英文（不报错）。
- 其他营销页（`/teams`、`/enterprise`、`/privacy` 等）仍是整族 `@exclude`；要不要也开作用域由用户按页决定，机制已就绪——在 `pages.json` 的 `scopes` 加一条即可，无需改引擎。
- 回退：删掉 `scopes` 条目，把两条 `// @exclude https://opencode.ai/console/changelog*`（含 `www.`）手写加回 `audit/src/main.user.js` 头部，并在 `pages.json` 的 `excludes` 加回两条，重跑 `node audit/scripts/build.js`。
