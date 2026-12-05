# 同类项目调研（2026-11-21）

> 目的：只借鉴结构和工程方法，不复制代码。各项目许可证不同，落地时以本仓库自己的实现和许可证为准。

## 对照表

| 项目 | 类型/规模 | 结构要点 | 可借鉴 | 不采用 |
| --- | --- | --- | --- | --- |
| [maboloshi/github-chinese](https://github.com/maboloshi/github-chinese) | GitHub 汉化 userscript，约 3.9 万 star，GPL-3.0 | `main.user.js` 引擎；`locals.js` 大词库；`script/` 工具；`test/*.test.cjs` 用 `node --test`；`tools/perf/`；`docs/terminology.md`；`package.json` 只做测试入口 | 引擎/词库分离；按页面懒加载词库；规则预筛；术语文档；Node 原生测试；独立性能基准台 | 远程 `@require` 词库；把所有页面词条塞进单个巨大文件；依赖体积大的构建链 |
| [52cik/github-hans](https://github.com/52cik/github-hans) | 早期 GitHub 汉化 userscript | 单脚本 + 词库表，直接替换文本 | 词典驱动的简单模型；可读的英文→中文映射 | 缺少页面分层、动态规则和现代测试 |
| [GoodWay0223/devin-zh](https://github.com/GoodWay0223/devin-zh) | Devin 网页 + Windows 客户端汉化，MIT | `src/`、`scripts/`、`test/`、`docs/`、`dist/`；`CHANGELOG.md`、`START_HERE.md`、`AGENTS.md`、`UPDATE_GUIDE.md`；共享词典、兼容检查、回滚 | 交接入口/AGENTS 文档；共享词典 + 兼容检查；回滚说明；版本记录 | 客户端二进制替换方案；与本项目无关的桌面端逻辑 |
| [3304711297/openrouter-chinese-plus](https://github.com/3304711297/openrouter-chinese-plus) | OpenRouter 汉化 userscript，MIT | `build.mjs`；`sources/`；`scripts/`；`tests/`；`playwright.config.mjs`；`upstream.config.json` / `upstream.state.json` | 构建脚本单一入口；上游词库同步状态；Playwright 回归；`sources/` 分层 | 人民币价格等业务增强；自动跟随上游词库（会引入不可控变更） |
| [1186258278/OpenCodeChineseTranslation](https://github.com/1186258278/OpenCodeChineseTranslation) | OpenCode 桌面发行版汉化，MIT | 每日同步官方版本，自动构建 Win/Mac/Linux 安装包 | 说明 OpenCode 汉化有真实需求；自动同步/构建思路 | 桌面二进制替换；与网页 DOM 汉化不是同一问题 |

## 结论与落地

1. **保留当前引擎/词库分离**：`main.user.js` 只放引擎，词条和规则由 `build-dict.js` 生成 `local.js`。
2. **加页面清单单一来源**：`audit/src/pages.json` 控制 `@match`、manifest 和页面词条层，`test-metadata.js` 防止漂移。
3. **Status 用独立层**：`audit/src/status/dict.json`、`rules.json`、`status.js`，不污染 Console 词库；`enabled=false` 时不影响构建产物（2.4.0 已启用）。
4. **测试分层**：Node 纯字符串/规则测试进 `npm test`；浏览器 DOM 回归留在 `audit/TASKS.md` P2，避免无浏览器环境失败。
5. **文档分层**：`HANDOVER.md`（入口）→ `TASKS.md`（优先级）→ `ARCHITECTURE.md`（数据流）→ `REQUIREMENTS.md` / `ISSUES.md` / `CHANGELOG.md`（记录）→ `LOCALIZATION-GUIDE.md`（术语）。
6. **暂不引入新依赖**：当前 Node 脚本足够；等需要 DOM 回归再评估 Playwright，不为了“像参考项目”而加构建链。
7. **后续可评估**：页面级词库懒加载（当前 441KB 可接受）；未命中词条管理器（对 AI 补词有帮助）；性能基准台自动化。

## 参考链接

- github-chinese 仓库：https://github.com/maboloshi/github-chinese
- github-chinese 术语表：https://github.com/maboloshi/github-chinese/blob/gh-pages/docs/terminology.md
- devin-zh：https://github.com/GoodWay0223/devin-zh
- openrouter-chinese-plus：https://github.com/3304711297/openrouter-chinese-plus
- OpenCodeChineseTranslation：https://github.com/1186258278/OpenCodeChineseTranslation
