# 审计报告索引

> 本目录是历史证据，不是当前任务清单。当前优先级看 `../TASKS.md`，开放问题看 `../ISSUES.md`。
> 首次打开 1–8s：`01-bugs.md` 4.9、`03-performance.md` 6（第 6 项）、`../ISSUES.md` I-007。
> 构建大小按版本不同：2.3.5 = 431,791、2.3.9 = 438,201、2.3.10 = 441,819 字节，不要混用。

| 报告 | 内容 |
| --- | --- |
| [01-bugs.md](01-bugs.md) | 原始脚本缺陷、翻译错误、观察器和交互问题，以及修复方式 |
| [02-security.md](02-security.md) | 远程依赖、权限、数据外传、DOM XSS、词库内容审计 |
| [03-performance.md](03-performance.md) | v2.1.0/v2.2.0 正文优化、v2.3.5 标题预写、v2.3.9 主世界标题钩子、v2.3.10 标签组指示条重算、性能探针/CPU/Trace 流程、前后对比与剩余优化项 |
| [04-translation-coverage.md](04-translation-coverage.md) | 页面/弹窗/动态内容覆盖、工作区名保留、保留英文清单、已知限制 |
| [07-first-load-cost.md](07-first-load-cost.md) | 首屏成本实测：热缓存 0.6–0.8 s、冷缓存 FCP 7.5 s / LCP 11 s，翻译在 DCL 后 +19 ms |
| [06-install-regression.md](06-install-regression.md) | MV3 侧载真实安装回归：CDP `Extensions.loadUnpacked`、Status/Console 断言、30 秒重建、开关、未覆盖项 |
| [08-site-scope.md](08-site-scope.md) | 全站必要汉化范围（排除 /docs）：2040 条 sitemap、官方 zh 覆盖、Console 营销页半译实测、必译/可译/保留英文三档 |
| [09-logged-in-coverage.md](09-logged-in-coverage.md) | 登录后路径覆盖（I-012）：账单/设置/成员/服务账号/安全/隐私/账户/动态/提供商/控制实测，活动流倒装缺陷与修法、支付跳 Stripe 不注入、未覆盖项；§6 为 0.2.9 复扫（tooltip 长句根因与修法、可见残留 25→11 / 105→5） |
| [10-term-consistency.md](10-term-consistency.md) | 术语一致性复核与 0.2.10 可见残留：8 条"漂移"的合法变体判定、45 条未覆盖术语的可验证性、面包屑路径列表/审计日志 aria-label/周期区间三处真机缺陷的根因与修法、五条路由复扫数字 |
| [11-changelog-scope.md](11-changelog-scope.md) | `/console/changelog` 作用域白名单（0.2.11）：为什么不整页译、真机 DOM 选择器、scope 引擎/构建/测试接线、索引页与详情页断言、回退方式与已知边界 |
| [12-marketing-scope.md](12-marketing-scope.md) | 四张营销页（teams/enterprise/support/integrations）由整页 `@exclude` 改为作用域白名单（0.2.12）：共用站壳的实测 DOM、`@exclude` 归零、Console 三条词条归一、真机四页断言；另附「通知中心面板不存在（是 aria-live 提示区）」与 `/console/login` 未登录 SSR 只有壳的结论 |
| [13-app-defects-0.2.13.md](13-app-defects-0.2.13.md) | 用户 9 张截图的缺陷修复（0.2.13）：四类根因（规则遮蔽/值判定过宽/透明整句切分错位/站点不重算）、引擎四条改动、国家/地区 246 项词条、顶部指示条重算公式与实测值、夹具与真机注入三步、官方 `/zh/*` 自带中文审计与 `NATIVE_ZH_SAMPLES` 守卫 |
| [14-untranslated-inventory.md](14-untranslated-inventory.md) | 未译清单工具 `audit/tools/inventory-untranslated.js`（0.2.14/0.2.15）：口径与参数、计数句乱码四条根因、型号+enabled 的 preserve 规则、`/console/go` 半句 FAQ、21 页逐页结果与 0.2.13 对比、复现与坑 |
| [15-first-paint-i007.md](15-first-paint-i007.md) | 首屏 1–8s 结案（0.2.16）：`perf-suite` 窗口感知测量法、开/关翻译两组数据、同一页面重复测量的方差（1384→6860ms）、为什么不是脚本、为什么不拆词库、复现命令与已知误差 |
| [16-en-source-text-export.md](16-en-source-text-export.md) | 英文原文双语导出（0.2.20）：为什么一次加载就能拿到 en↔zh（引擎的 `__ocEn`/`__ocZh`）、`collect-page-text.js` 与 `export-source-text.js` 的分工、22 页覆盖表、643 条未译的四类归属（498 专名 / 99 营销正文 / 22 Console 更新日志 / 24 零散）、复用命令与三条局限 |
| [17-marketing-changelog-shell-audit.md](17-marketing-changelog-shell-audit.md) | 营销版 `/changelog` 站壳复核（0.2.22）：按 scope 的 10 个根逐节点核对，结论「无真缺口」（只剩语言名/品牌/版本号）；两条疑似缺口因站点页脚改版消失；Console 侧最后 3 条非专名（`exceptions`/`Security Review`/`Trust Center`）的定位、改法与真机断言；边界面板：body 顶部 `Skip to content` 在 scope 外保持英文 |
| [05-testing.md](05-testing.md) | 可复用的测试流程、动态内容断言、标签页标题、开关/恢复/头像回归 |

## 结论摘要

- 独立版使用专用名称、命名空间、存储键和按钮 ID，不是 pooneyy 原版的更新，可与原版同时安装；A/B 对比时只启用其中一个。
- 修复了远程 `@require` 404、`unsafeWindow`、调试全局变量、恢复覆盖新内容、属性覆盖不足、头像首字母误译、金额千分位、嵌套标题等关键问题。
- v2.1.0 移除远程词库等待，优化规则匹配、属性处理和观察器合批；模型页首次全量翻译从约 192ms 降到 50–78ms，最大 flush 从约 209ms 降到约 46ms，实测无 >50ms 长任务。
- v2.2.0 改用 `queueMicrotask` 刷新，路由切换英→中延迟从约 44ms 降到 7.9ms；v2.3.5 在点击导航或按钮时预写并锁定标签页标题，点击后 5–8ms 显示中文标题；v2.3.9 用页面主世界钩子拦截 `document.title` 写入，页内切换不再提交英文标题；v2.3.10 修复中文标签变窄后白色活动指示条仍按英文宽度绘制的问题，五个标签逐一点击最大偏差 <0.5px。
- 0.2.11 起 changelog 只在「导航/页脚/日期/返回链接」四个作用域内翻译（引擎 scope 白名单），正文与标签页标题保持英文。
- 0.2.15 起有可重复的未译清单口径：`audit/tools/inventory-untranslated.js` 按页面/板块导出仍是英文的文本与属性（品牌/型号单独一级），全量 21 页未译 649 条、需处理 305 条，其中 300 条是 scope 路由按设计保留的正文，非 scope 页面只剩 5 条型号/供应商属性。
- 0.2.13 修「规则遮蔽」这一类系统性漏译：规则表改为部分命中不放弃（以前第一条命中即返回，通用箭头规则会吞掉整句、专有模板轮不到）；`looksLikeValue` 改整串锚定（`52m ago` 不再被当数字值）；透明整句加值槽保护（邮箱/URL 不会被比例切分）；顶部标签指示条由引擎自算写回（站点只按英文宽度量一次）。国家/地区全量词条 246 项；审计确认官方 `/zh/*` 是唯一自带简体中文的站、不在 `@match` 内，并加守卫防止误加。
- 0.2.12 把四张营销页（teams/enterprise/support/integrations）也从整页 `@exclude` 迁到作用域：只译导航与页脚，`@exclude` 归零，Console App 与营销页的站壳不再跳语言。
- 词库 4,696 条、规则 980 条；21 个 Console 路由的标题均为中文，渲染文本中无“您”，主要页面的业务文案残留为 0，仅保留品牌、模型名/ID/邮箱/命令等预期英文。
- 生产脚本无网络请求、无 `eval`、无 `innerHTML`、无 `unsafeWindow`；扩展只声明 Console 页面的内容脚本。
- 油猴脚本和 MV3 扩展均已生成，扩展 ZIP 根目录包含 `manifest.json` 与 `content.js`。
