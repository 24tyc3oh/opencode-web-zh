<div align="center">

# opencode-web-zh

[![license: AGPL-3.0](https://img.shields.io/badge/license-AGPL--3.0-blue.svg)](LICENSE)
[![version](https://img.shields.io/badge/version-0.2.29-informational.svg)](docs/CHANGELOG.md)
[![ci](https://github.com/24tyc3oh/opencode-web-zh/actions/workflows/ci.yml/badge.svg)](https://github.com/24tyc3oh/opencode-web-zh/actions/workflows/ci.yml)

把 **opencode.ai 网页界面**（Console 控制台、Status 状态页、更新日志、官网营销页）自动翻译成简体中文的浏览器端汉化脚本。

</div>

> [!IMPORTANT]
> **官方已原生支持简体中文，本项目作历史保留。**
> opencode.ai 现已自带简体中文界面——在站点语言菜单里选「简体中文」，或直接访问 <https://opencode.ai/zh>（另有繁體中文、한국어、日本語等十余种语言），**无需安装任何脚本**。
> 本仓库的汉化脚本仅作为早期方案和备用补充保留（官方中文尚未覆盖的页面仍可用它翻译）。新用户建议优先使用官方中文。

## 功能

- **SPA 支持**：MutationObserver 跟随 React 渲染，路由切换、懒加载、弹窗、下拉都能继续翻译；首屏在解析期即挂观察器，SSR 英文不会先闪一帧。
- **一键中英切换**：页面右下角悬浮按钮，状态存 `localStorage`（与 Tampermonkey 存储双向同步），刷新后保持。
- **词库内置**：单文件零依赖，不请求任何远程词库；整句模板 + 词条替换两层，译文不会「夹生」。
- **三道守卫**：值守卫（纯数字/日期/价格/ID 不译）、夹生守卫（模板槽像散文就放弃整条规则）、残留英文守卫（整句仍含未译英文则回退原文）。
- **页面作用域**：`src/pages.json` 声明哪些页面整页翻译、哪些只译站壳、哪些走语言路由；新增页面只改这一处。
- **顶部标签指示条自愈**：站点按英文宽度写死的下划线，会在译文变窄或 SPA 换页后由脚本重算（含双 rAF 与 `transitionend` 复核）。

## 覆盖范围

- **`/console` 及 `/console/*`** — 整页翻译：登录、模型、提供商、控制、设置、组织页等。
- **`/status`、`/status/*`** — 整页翻译（独立页面层词条与规则）。
- **`/console/changelog`** — 整页翻译（含发布说明正文）。
- **`/changelog`、`/changelog/*`** — 只译站壳：顶栏、侧栏、菜单、工具栏、返回/相邻链接、页脚、日期、分页；正文（营销版更新日志与 206 个版本页）保持英文。
- **官网营销页**（首页、`/brand`、`/desktop`、`/mini`、`/mobile`、`/press`、`/sdk`、`/terminal`、`/legal`、`/product*`、`/data*`）— 整页翻译。
- **站点自带官方中文的路径**（`/zh`、`/zh/*` 等 11 组）— 不翻译，改为语言路由：中文模式跳到官方中文页，英文模式跳回英文页，保留 query 与 hash。
- **`/docs` 文档页** — 不处理。

设计上的「不译」清单：品牌与产品名（OpenCode、Go、GitHub…）、模型名与型号 ID、邮箱/金额/编号/URL、版本号（`v2.4.1`）、快捷键提示。

## 安装

> 只想看中文界面的话**不必安装本脚本**：请优先使用官方中文 <https://opencode.ai/zh>。以下方式仅在你仍需本脚本补充时使用。

本项目提供两种安装方式，任选一种即可，功能一致，都不需要联网下载词库：

- **方式一：Tampermonkey 用户脚本** —— 单文件，Chrome / Edge / Firefox / Safari 均可，需先装 Tampermonkey。
- **方式二：Chromium MV3 扩展** —— 适合 Chrome / Edge，无需 Tampermonkey。

### 方式一：Tampermonkey

1. 浏览器安装 [Tampermonkey](https://www.tampermonkey.net/)（Chrome / Edge / Firefox / Safari 均可）。
2. 打开下面的 raw 链接，Tampermonkey 会弹出安装页，点「安装」：

   <https://github.com/24tyc3oh/opencode-web-zh/releases/latest/download/opencode-console-zh.user.js>

   也可以直接从 GreasyFork 安装（GreasyFork 会随 GitHub 发版自动同步新版本）：<https://greasyfork.org/zh-CN/scripts/609335-opencode-web-中文界面>

### 方式二：Chromium MV3 扩展（Chrome / Edge）

先到 [Releases](https://github.com/24tyc3oh/opencode-web-zh/releases) 下载扩展文件，下列两种格式**任选其一**（不是各下载一个）：

- **`.crx`（可直接安装）**：打开 `chrome://extensions`（Edge 为 `edge://extensions`），开启「开发者模式」，把 `opencode-console-zh-extension.crx` 拖进页面，按提示确认即可。
- **`.zip`（加载已解压）**：把 `opencode-console-zh-extension.zip` 解压到任意目录，打开扩展页并开启「开发者模式」，点「加载已解压的扩展程序」，选择解压出的目录。

## 开发

零运行时依赖，只需要 Node.js ≥ 18（无 `npm install` 步骤）：

```bash
npm run build         # 由 src 生成 dist/opencode-console-zh.user.js 与 dist/extension/content.js
npm run build:package # 重新打包 dist/opencode-console-zh-extension.zip 与 manifest.json
npm test              # 7 个测试脚本：规则校验、回归用例、规则索引、元数据、守卫、术语门禁、状态页
npm run check         # 语法检查 + 元数据校验
```

目录结构：

```text
src/        引擎（main.user.js）、词库（dict.extra.json + local.js）、增补规则（rules.extra.json）、页面清单 pages.json
scripts/    构建与校验脚本（build.js / build-all.js / check-terms.js / …）
test/       Node 测试入口与断言脚本（test-all.js / test-*.js）
data/       CI 需要的固定数据集（词条统计、页面字符串、状态页快照）
tools/      采集与扫描工具（真机页面导出、未译清单、残留扫描）
docs/       开发文档（架构、术语、版本规则、变更记录、贡献指南）
dist/       构建产物（已提交，CI 校验与源码同步）
```

想加词条或规则：先读 [docs/LOCALIZATION-GUIDE.md](docs/LOCALIZATION-GUIDE.md)，词条进 `src/dict.extra.json`，整句模板进 `src/rules.extra.json`，然后 `npm run build && npm test`；新增页面改 `src/pages.json`。提交前请确认 `dist/` 与源码一致（CI 会跑 `git diff --exit-code dist/`）。

## 文档

- [docs/CHANGELOG.md](docs/CHANGELOG.md) — 逐版本变更记录（当前 0.2.25）
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) — 构建与运行时数据流、文件职责、新增页面层步骤
- [docs/LOCALIZATION-GUIDE.md](docs/LOCALIZATION-GUIDE.md) — 术语表、页面位置、易错点
- [docs/VERSIONING.md](docs/VERSIONING.md) — 版本号规则与发布流程
- [docs/README.md](docs/README.md) — 源码、脚本、数据与工具索引
- [docs/CONTRIBUTING.md](docs/CONTRIBUTING.md) — 贡献方式与词条/规则改法

## 贡献

欢迎提 Issue 报告漏译/错译（附页面 URL、截图、浏览器与脚本版本）。词条与规则的改法见 [docs/CONTRIBUTING.md](docs/CONTRIBUTING.md)。

## License

本项目以 [AGPL-3.0](LICENSE) 发布。部分翻译参考自 [pooneyy/opencode-console-zh](https://github.com/pooneyy/opencode-console-zh)（AGPL-3.0）。

本项目非 OpenCode 官方项目，与官方无隶属关系；「OpenCode」等名称与商标归其权利人所有。
