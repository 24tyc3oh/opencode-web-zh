# 安全审计

范围：`audit/src/main.user.js`、`audit/src/local.js`、构建产物 `dist/opencode-console-zh.user.js` 和 `dist/extension/`。  
结论：未发现后门、数据外传、远程代码加载或 DOM XSS 路径；原始脚本存在供应链和无障碍属性覆盖问题，已在 v2.1.0 修复。

## 1. 原始脚本的问题

| 风险 | 说明 | 处置 |
| --- | --- | --- |
| 远程依赖 404 | 头部 `@require` 固定到不存在的提交，词库无法加载 | 删除 `@require`，词库内嵌；脚本不再下载任何代码 |
| 供应链风险 | 即使地址有效，远程 `local.js` 被替换即可注入任意逻辑 | 交付物只包含构建时确定的本地词库；构建可复现 |
| `unsafeWindow` | 把内部函数/状态暴露到页面上下文，页面脚本可读取或干扰 | 移除，所有逻辑封装在 IIFE 中 |
| 调试全局变量 | `ocZhDump` 暴露内部节点和状态 | 删除 |
| 属性覆盖不足 | 无障碍标签残留英文，影响屏幕阅读器用户 | 扩展属性列表并纳入观察器 |

未发现原始脚本包含向第三方发送账号、Cookie、页面内容或 API 密钥的代码。

## 2. 当前脚本的攻击面

### 不使用的 API

在 `main.user.js` 和构建产物中检索确认：

- 无 `fetch` / `XMLHttpRequest` / `GM_xmlhttpRequest` / `sendBeacon`
- 无 `eval` / `new Function`
- 无 `innerHTML` / `outerHTML` / `insertAdjacentHTML`
- 无 `document.cookie`
- 无 `unsafeWindow`
- 无动态 `<script>` 注入

翻译写入只使用 `node.nodeValue` 和 `element.setAttribute(...)`，不会把词条当作 HTML 解析，因此即使词条被污染也不能直接形成 DOM XSS。

### 存储

只写入两个布尔开关：

- `oc-zh-web-enabled`
- `oc-zh-web-btn-hidden`

优先使用 `GM_getValue/GM_setValue`，不可用时回退到页面 `localStorage`。不存储页面内容、账号、邮箱、Token 或 API 密钥。

### 权限（扩展）

`dist/extension/manifest.json` 只包含：

- `manifest_version: 3`
- `content_scripts` 匹配 `https://opencode.ai/console*` 和 `https://www.opencode.ai/console*`
- `run_at: document_end`
- `all_frames: false`

没有 `host_permissions`、`permissions`、后台 Service Worker、`web_accessible_resources` 或远程代码。扩展不能读取其他站点，也不能发起跨域请求。

### 词库内容

扫描 4,696 条词条：

- 不含 `<script>`、`javascript:`、事件处理器属性、`data:text/html`、`eval(`、`new Function`、`document.cookie` 等模式。
- 含 `https://` 的 3 条词条都是帮助文本中的示例 URL，仅作为纯文本显示，不会被渲染为链接。

## 3. 页面上下文风险

- 脚本运行在 Console 页面上下文（油猴）或隔离世界（扩展 content script）。翻译只读写 DOM 文本和指定属性，不修改页面业务逻辑、网络请求或表单值。
- `contenteditable`、`input`、`textarea`、`select`、`code`、`pre`、`kbd`、`script`、`style`、`svg` 等区域被跳过，避免影响用户输入、代码块和图标。
- 关闭汉化时只恢复仍处于译文状态的节点；页面新写入的内容不会被旧英文覆盖。

## 4. 测试环境说明

- `audit/tools/server.js` 仅绑定 `127.0.0.1`，用于本地注入和采集快照，不属于交付物。
- 测试脚本使用 `eval` 执行本地 bundle，这是审计工具的便利做法；生产脚本不包含 `eval`。
- 测试账号凭据不写入仓库、脚本、词库或快照。测试结束后应修改密码，并检查是否需要轮换会话/API 密钥。

## 5. 残余风险与建议

1. 油猴管理器本身是信任边界；请从官方商店安装 Tampermonkey/Violentmonkey。
2. 扩展以“加载已解压”方式侧载时，更新需手动替换目录；建议在发布时提供校验和。
3. 页面改版后可能出现新的未翻译文案，不会造成安全问题，但应通过 `list-untranslated.js` 定期巡检。
4. 若未来增加“导出词库”或“远程词库更新”功能，必须加签名/哈希校验，并避免 `eval` 远程内容。
