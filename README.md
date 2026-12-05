# opencode-web-zh

[![license: AGPL-3.0](https://img.shields.io/badge/license-AGPL--3.0-blue.svg)](LICENSE)
[![version](https://img.shields.io/badge/version-0.2.23-informational.svg)](CHANGELOG.md)
[![ci](https://github.com/24tyc3oh/opencode-web-zh/actions/workflows/ci.yml/badge.svg)](https://github.com/24tyc3oh/opencode-web-zh/actions/workflows/ci.yml)

把 **opencode.ai 网页界面**（Console 控制台、Status 状态页、更新日志、官网营销页）自动翻译成简体中文的浏览器端汉化层。产物有两种形态，功能一致：

- **Tampermonkey 用户脚本**：`dist/opencode-console-zh.user.js`（单文件，词库内置，无远程依赖）
- **Chromium MV3 扩展**：`dist/opencode-console-zh-extension.zip`
- **Chromium MV3 扩展（.crx）**：`dist/opencode-console-zh-extension.crx`（Chrome / Edge 直接安装）

不是 OpenCode 官方项目，也不是 pooneyy 原版脚本的更新版：本项目有独立的脚本名、`@namespace` 与存储键，可与原版共存；中文词库与语料源自 [pooneyy/opencode-console-zh](https://github.com/pooneyy/opencode-console-zh) v1.3.0（AGPL-3.0），翻译引擎为独立实现，详见 [NOTICE](NOTICE)。

**当前版本 0.2.23** — 词条 5,244 条、规则 1,030 条；用户脚本 544,297 字节，SHA-256 `f1c11f767ddabd3c0307c71690270668f61de9294499212f74fa772680dcea55`。

## 目录

- [安装](#安装)
- [覆盖范围](#覆盖范围)
- [功能](#功能)
- [开发](#开发)
- [文档](#文档)
- [版本与发布](#版本与发布)
- [贡献](#贡献)
- [License](#license)

## 安装

### 方式一：Tampermonkey（推荐）

1. 浏览器装 [Tampermonkey](https://www.tampermonkey.net/)（Chrome / Edge / Firefox / Safari 均可）。
2. 打开下面的 raw 链接，Tampermonkey 会弹出安装页，点「安装」：

   <https://raw.githubusercontent.com/24tyc3oh/opencode-web-zh/main/dist/opencode-console-zh.user.js>

3. 打开 <https://opencode.ai/console>，页面右下角出现悬浮按钮（中文态显示「中」，英文态显示「EN」），点一下即可切换。

脚本头部已带 `@updateURL` / `@downloadURL`，以后本仓库发新版时，Tampermonkey 的「检查更新」会直接升级。

### 方式二：Chromium MV3 扩展

1. 到 [Releases](https://github.com/24tyc3oh/opencode-web-zh/releases) 下载 `opencode-console-zh-extension.crx`（推荐，直接安装）或 `opencode-console-zh-extension.zip`（开发者模式加载）。
2. `.crx`：打开 `chrome://extensions`（Edge 为 `edge://extensions`），开启「开发者模式」，把 `.crx` 拖进页面并按提示确认；`.zip`：解压后点「加载已解压的扩展程序」选择解压出的目录。
3. 同样用页面右下角悬浮按钮切换中英文。

## 覆盖范围

| 范围 | 处理方式 |
| --- | --- |
| `/console` 及 `/console/*`（登录、模型、提供商、控制、设置、组织页等） | 整页翻译 |
| `/status`、`/status/*` | 整页翻译（独立「页面层」词条与规则） |
| `/console/changelog` | 整页翻译（含发布说明正文） |
| `/changelog`、`/changelog/*`（营销版更新日志与 206 个版本页） | 只译站壳：顶栏、侧栏、菜单、工具栏、返回/相邻链接、页脚、日期、分页；正文保持英文 |
| 官网营销页（首页、`/brand`、`/desktop`、`/mini`、`/mobile`、`/press`、`/sdk`、`/terminal`、`/legal`、`/product*`、`/data*`） | 整页翻译 |
| 站点自带官方中文的路径（`/zh`、`/zh/*` 等 11 组） | 不翻译，改为**语言路由**：中文模式跳到官方中文页，英文模式跳回英文页，保留 query 与 hash |
| `/docs` 文档页 | 不处理 |

设计上的「不译」清单：品牌与产品名（OpenCode、Go、GitHub…）、模型名与型号 ID、邮箱/金额/编号/URL、版本号（`v2.4.1`）、快捷键提示。

## 功能

- **SPA 支持**：MutationObserver 跟随 React 渲染，路由切换、懒加载、弹窗、下拉都能继续翻译；首屏在解析期即挂观察器，SSR 英文不会先闪一帧。
- **一键中英切换**：悬浮按钮，状态存 `localStorage`（与 Tampermonkey 存储双向同步），刷新后保持。
- **词库内置**：单文件零依赖，不请求任何远程词库；整句模板 + 词条替换两层，译文不会「夹生」。
- **三道守卫**：值守卫（纯数字/日期/价格/ID 不译）、夹生守卫（模板槽像散文就放弃整条规则）、残留英文守卫（整句仍含未译英文则回退原文）。
- **页面作用域**：`src/pages.json` 声明哪些页面整页翻译、哪些只译站壳、哪些走语言路由；新增页面只改这一处。
- **顶部标签指示条自愈**：站点按英文宽度写死的下划线，会在译文变窄或 SPA 换页后由脚本重算（含双 rAF 与 `transitionend` 复核）。

## 开发

零运行时依赖，只需要 Node.js ≥ 18（无 `npm install` 步骤）：

```bash
npm run build        # 由 src 生成 dist/opencode-console-zh.user.js 与 dist/extension/content.js
npm run build:package # 重新打包 dist/opencode-console-zh-extension.zip 与 manifest.json
npm test             # 7 个测试脚本：规则校验、回归用例、规则索引、元数据、守卫、术语门禁、状态页
npm run check        # 语法检查 + 元数据校验
```

目录结构：

```text
src/        引擎（main.user.js）、词库（dict.extra.json + local.js）、增补规则（rules.extra.json）、页面清单 pages.json
scripts/    构建与校验脚本（build.js / build-all.js / check-terms.js / …）
test/       Node 测试入口与断言脚本（test-all.js / test-*.js）
data/       CI 需要的固定数据集（词条统计、页面字符串、状态页快照）
tools/      采集与扫描工具（真机页面导出、未译清单、残留扫描）
docs/       开发文档（架构、术语、研究与版本规则）
dist/       构建产物（已提交，CI 校验与源码同步）
```

想加词条或规则：先读 [docs/LOCALIZATION-GUIDE.md](docs/LOCALIZATION-GUIDE.md)，词条进 `src/dict.extra.json`，整句模板进 `src/rules.extra.json`，然后 `npm run build && npm test`；新增页面改 `src/pages.json`。提交前请确认 `dist/` 与源码一致（CI 会跑 `git diff --exit-code dist/`）。

## 文档

| 文件 | 内容 |
| --- | --- |
| [CHANGELOG.md](CHANGELOG.md) | 逐版本变更记录（当前 0.2.23） |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | 构建与运行时数据流、文件职责、新增页面层步骤 |
| [docs/LOCALIZATION-GUIDE.md](docs/LOCALIZATION-GUIDE.md) | 术语表、页面位置、易错点 |
| [docs/RESEARCH.md](docs/RESEARCH.md) | 同类项目对照（github-chinese 等）与取舍 |
| [docs/VERSIONING.md](docs/VERSIONING.md) | 版本号规则与发布流程 |
| [docs/README.md](docs/README.md) | 源码、脚本、数据与工具索引 |
| [CONTRIBUTING.md](CONTRIBUTING.md) | 贡献方式与词条/规则改法 |

## 版本与发布

版本号规则 `0.<major>.<minor>`，小改动加 minor（见 [docs/VERSIONING.md](docs/VERSIONING.md)）。每个版本：

1. 改源码与词条 → `npm run build && npm test && npm run check`；
2. 重建 `dist/` 并随源码一起提交；
3. 打 tag 并发 Release，附 `dist/opencode-console-zh.user.js`、`dist/opencode-console-zh-extension.crx` 与 `dist/opencode-console-zh-extension.zip`；
4. 用户脚本通过 `@updateURL` 自动收到新版本。

## 贡献

欢迎提 Issue 报告漏译/错译（附页面 URL、截图、浏览器与脚本版本）。词条与规则的改法见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## License

[AGPL-3.0](LICENSE)。本项目中文词库与语料源自 pooneyy/opencode-console-zh v1.3.0（AGPL-3.0），沿用同一许可证；分发或修改后提供网络服务时，请按 AGPL-3.0 开放对应源码。

**免责声明**：本项目为第三方非官方汉化，与 OpenCode 官方无隶属关系，不包含 OpenCode 的源代码或素材；「OpenCode」等名称与商标归其权利人所有。使用本脚本造成的任何问题由使用者自行承担。
