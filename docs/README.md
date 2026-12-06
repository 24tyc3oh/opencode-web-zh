# 源码与文档索引

本目录是 opencode-web-zh 的开发文档；源码、脚本与数据在仓库根级的 `src/`、`scripts/`、`test/`、`data/`、`tools/`。项目入口见根目录 [README.md](../README.md)。

## 仓库结构

| 路径 | 内容 |
| --- | --- |
| `src/` | 翻译引擎 `main.user.js`、词库 `local.js`（构建生成）、增补词条 `dict.extra.json`、增补规则 `rules.extra.json`、页面清单 `pages.json`、Status 页面层 `status/` |
| `scripts/` | 构建、校验与报告脚本：`build.js`、`build-all.js`、`build-dict.js`、`check-terms.js`、`validate-rules.js` 等 |
| `test/` | Node 测试：`test-all.js` 入口与 `test-*.js` 各断言脚本 |
| `data/` | CI 固定数据集：`js-strings.json`、`final8-*.json`、`status-page-*.html`、`oc-catalog-en-zh.json`、`terms.json`、`dict-stats.json` |
| `tools/` | 采集与扫描工具（真机导出、未译清单、残留扫描） |

构建产物在根目录 `dist/`，随源码提交，CI 用 `git diff --exit-code dist/` 校验一致。

## 文档

| 文件 | 内容 |
| --- | --- |
| [CHANGELOG.md](CHANGELOG.md) | 逐版本变更记录 |
| [ARCHITECTURE.md](ARCHITECTURE.md) | 构建/运行时数据流、文件职责、新增页面层步骤 |
| [LOCALIZATION-GUIDE.md](LOCALIZATION-GUIDE.md) | 术语表、页面位置、易错点 |
| [VERSIONING.md](VERSIONING.md) | 版本号规则与发布流程 |
| [CONTRIBUTING.md](CONTRIBUTING.md) | 贡献方式与词条/规则改法 |

## 常用命令

```bash
npm run build               # 生成 local.js、dist/ 全部产物
npm test                    # 全部测试脚本
npm run check               # node --check + 元数据校验
node scripts/build.js        # 仅构建（等价于 npm run build 的第一段）
```

词条与规则基线的来源与许可见根目录 [NOTICE](../NOTICE)。
