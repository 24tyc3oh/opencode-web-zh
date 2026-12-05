# 16 英文原文 / 译文双语导出（2026-11-23）

> 对应交付：0.2.20 的工具链 + `audit/data/captures/source-text-2026-11-23.{json,md,csv}`。
> 目的：用户要「把页面上仍是英文的地方导出成表格」，用于人工判断哪些该译、哪些该保留。

## 1. 做法

两次加载（开关切成英文再切回中文）已被排除：引擎在翻译时把英文源写在每个文本节点的 `__ocEn`、译文写在 `__ocZh`（`audit/src/main.user.js` 的 `trNode` 路径），所以**一次加载就能拿到 en↔zh 配对**。

工具两个：

| 工具 | 作用 |
| --- | --- |
| `audit/tools/collect-page-text.js` | 在页面里定义 `globalThis.__ocCollectPageText(optsJson)`，遍历可见文本节点，输出 `items:[{i, section, landmark, tag, en, text, translated}]` 与 `attrs:[{section, tag, name, text}]` |
| `audit/tools/export-source-text.js` | 读采集 JSON，输出 Markdown 表格（总览 + 未译清单 + 每页全量对照）与 CSV（UTF-8 BOM） |

采集口径：

- `section` = 最近前置 `h1/h2/h3` 的文本（没有则「(页首/无标题)」）；`landmark` = 最近的 `header/main/nav/footer/aside/dialog`，用于把同一个词在不同区块区分开。
- 跳过 `SCRIPT/STYLE/CODE/PRE/NOSCRIPT/TEXTAREA`、`#oc-zh-web-toggle`、`[data-oc-zh-web-skip]`、`[translate=no]`、隐藏节点、纯数字/符号。
- 属性只取 `title/placeholder/aria-label/alt/aria-description`。引擎的属性英文源存在 IIFE 内的 WeakMap（`attrStore`，见 `audit/src/main.user.js:1897` 附近），页面拿不到，所以属性的 `en` 由**词库反查**（zh→en，5,238 条里能倒推 4,832 条）补上，补不到就留 `null`。

## 2. 覆盖与结果

22 个路由、3,106 条 en/zh 配对、未译 643 条（采集时运行版本 0.2.19）。

| 页面 | 条目 | 未译 |
| --- | ---: | ---: |
| `/console` | 123 | 3 |
| `/console/models` | 154 | 43 |
| `/console/go` | 165 | 46 |
| `/console/teams` | 316 | 83 |
| `/console/enterprise` | 71 | 7 |
| `/console/support` | 74 | 11 |
| `/console/integrations` | 61 | 9 |
| `/console/changelog` | 92 | 42 |
| `/status` | 463 | 4 |
| `/console/org_EXAMPLE/activity` | 123 | 3 |
| `…/activity/usage` | 44 | 2 |
| `…/activity/audit` | 154 | 26 |
| `…/activity/leaderboard` | 32 | 2 |
| `…/models` | 563 | 103 |
| `…/providers` | 35 | 8 |
| `…/controls` | 53 | 2 |
| `…/settings` | 56 | 2 |
| `…/settings/billing` | 52 | 2 |
| `…/settings/security` | 42 | 2 |
| `…/go` | 89 | 20 |
| `…/policies/new` | 32 | 0 |
| `/changelog` | 312 | 223 |

## 3. 643 条未译到底是什么

| 类别 | 条数 | 判断 |
| --- | ---: | --- |
| 产品名 / 模型名 / 型号 ID / 邮箱 / 价格串（`Claude Fable 5.1`、`claude-fable-5-1`、`Go: 147; Go Plus: 588`、`alan@anoma.ly`） | 498 | **应保留英文**，翻了反而错（型号 ID 是接口入参） |
| `/changelog` 营销正文 | 99 | 用户此前定「量大只译必要内容」，正文英文属设计保留 |
| `/console/changelog` 发布说明正文 | 22 | **真缺口**，0.2.21 已改为整页翻译解决 |
| 零散单词（`exceptions`、`Read more`、`Skip to content`） | 24 | 漏词条，0.2.21 补了 `Skip to content` 等 10 条 |

结论：**没有大面积漏译**，用户看到的英文绝大多数是专名；真正需要处理的是 Console Changelog 的正文，已在 0.2.21 处理。

## 4. 复用方式

```powershell
# 1) 采集（需要能注入页面的通道：CDP 常驻桥或 dsh-chrome-use 的 chrome_*；脚本本身只是页面函数）
node -e "..."   # 见 .tmp/bi-*.json 的生成方式：chrome_evaluate 执行 collect-page-text.js + __ocCollectPageText('{}')
# 2) 导出表格
node audit/tools/export-source-text.js            # 默认读 audit/data/captures/source-text-2026-11-23.json
node audit/tools/export-source-text.js <json> --out <目录>
```

## 5. 局限

- 属性的英文源拿不到（引擎内部 WeakMap），只能靠词库反查，反查不到时 `en` 为 `null`。
- 只覆盖静态可见文本；点开弹窗、下拉、tab 才出现的内容需要先触发再采集（0.2.13–0.2.15 的 `explore-*.json` 就是那类交互采集）。
- 采集时运行的是 0.2.19；0.2.21 之后 `/console/changelog` 的未译数应归零，可用同一工具复采核对。
