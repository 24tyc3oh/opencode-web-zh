# 贡献指南

感谢帮忙把 OpenCode 网页界面译得更准。最小的贡献只需要改两处 JSON，不需要动引擎。

## 报告漏译 / 错译

提 Issue 时请附上：

- 页面 URL（例如 `https://opencode.ai/console/models`）
- 截图（含可见的英文原文）
- 浏览器与脚本版本（Tampermonkey 管理面板里能看到 `0.2.x`）
- 如果是错译，写出「原文 → 当前译文 → 期望译文」

## 加词条（单词 / 短语）

编辑 `audit/src/dict.extra.json`（键为英文原文，值为简体中文）：大小写与标点要和页面文本一致，句子里出现的词也要单独一条。改完：

```bash
npm run build && npm test
```

## 加整句规则（带变量的句子）

编辑 `audit/src/rules.extra.json`：数组元素是 `[正则, 译文]`。要求：

- 正则必须整句锚定 `^...$`；
- 译文里用 `$1`、`$2` 引用捕获组；
- 优先用 `(?<p0>.+?)` 这种命名捕获，避免与通用规则抢匹配。

不确定时先看 [audit/LOCALIZATION-GUIDE.md](audit/LOCALIZATION-GUIDE.md) 里的「易错点」，再跑：

```bash
npm run validate && npm test
```

## 改页面范围

新页面/新作用域只改 `audit/src/pages.json`（页面清单的单一来源）：`pages` 决定 `@match` 与是否整页翻译，`scopes` 决定只译哪些选择器，`zhRoutes` 决定语言路由。改完跑 `npm run build && npm test`，`test-metadata.js` 会校验 `@match`、manifest 与作用域的一致性。

## 提交前

```bash
npm run build && npm test && npm run check
git status   # 确认 dist/ 已随源码一起重建
```

CI 会额外跑 `git diff --exit-code dist/`：源码改了但没重建产物会直接失败。若改了词条，也请顺便更新 `CHANGELOG.md` 的 Unreleased / 当前版本段。

## 不欢迎的改动

- 把 `/zh`、`/brand`、`/docs` 等站点自带中文或明确跳过的路径加进 `@match`；
- 改 `@namespace`、脚本名或存储键（会让已安装用户的升级链断掉）；
- 引入运行时依赖或远程词库（本项目刻意保持单文件、零网络请求）；
- 提交 `audit/data/captures/` 下的原始采集（只允许 CI 必需的 `final8-*.json` 与 `status-page-*.html`）。
