# Status 页面层

这是 `https://opencode.ai/status/` 的专用词条、规则和预翻译层，2.4.0 **已启用**（`pages.json` 中 `status.enabled=true`，`main.user.js` 的 `@match` 共 8 条，`status.js` 随构建打包）。

## 文件

| 文件 | 内容 | 何时用 |
| --- | --- | --- |
| `dict.json` | 固定文案：`{"English": "中文"}` | 状态标签、按钮、说明、服务名 |
| `rules.json` | 简单动态格式：`[["^regex$", "替换", {"preserve": true, "template": false}]]` | 计数、简单日期、固定前后缀 |
| `../status.js` | 复杂动态预翻译（纯函数） | 时间区间、时长、状态组合、标题、aria-label |

固定词条优先放 `dict.json`；能用一条锚定正则稳定表达的放 `rules.json`；日期/时长/速度/多段组合放 `status.js`（注册到 `globalThis.OPENCODE_ZH_PRE` 数组）。

当前规模：`dict.json` 43 条、`rules.json` 2 条、`status.js` 23 个函数（日期/时长/速度/事件/标题等格式处理）+ 8 条整句 + 4 段 FAQ 对照、1 条原样认领（`GET /api/status`）。引擎在 `trCoreUncached` 的词库查询之前调用预翻译层，返回 `null` 才继续走词库/规则。

## 约束

- 只放 Status 页文案，不要把 Console 词条复制过来。
- 动态数值、模型名、服务名中的品牌、URL、代码保留原文。
- 规则必须用 `^...$` 锚定，避免误伤 Console 或其他站点。
- 预翻译函数只处理 Status 格式，识别不了返回 `null`，交回主引擎。
- 新增条目后运行 `npm test`；`test-status.js` 会重新扫描 `data/captures/status-page-2026-11-21.html` 的 218 条文本，覆盖率掉下来会直接失败。

## 启用步骤（2.4.0 已完成，保留作新页面模板）

1. 在 `audit/src/pages.json` 把 `status.enabled` 改为 `true`。
2. 在 `audit/src/main.user.js` 增加四条 `@match`（`opencode.ai/status`、`/status/*` 及 `www` 版本）；`test-metadata.js` 会校验与 `pages.json` 一致。
3. `build-all.js` 已支持 `preBundle`：确认 `pages.json` 的 `status.pre` 指向 `status.js`，启用后会自动放在 `local.js` 之后、`main.user.js` 之前。
4. 新增 `audit/scripts/test-status.js`；`test-all.js` 发现文件后会自动纳入。
5. 运行 `npm run build && npm test && npm run check`，再做页面回归。
