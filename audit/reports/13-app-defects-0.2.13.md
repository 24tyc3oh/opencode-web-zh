# 13. Console App 九项缺陷修复与「自带中文页面」审计（0.2.13）

> 证据报告。当前任务清单看 `../TASKS.md`，开放问题看 `../ISSUES.md`。
> 上一版：`12-marketing-scope.md`（0.2.12，营销页作用域）。本版含引擎三处修正 + 词条/规则增补 + 国家/地区全量词条 + 顶部指示条重算。

## 1. 起因

用户在登录态 Console 里截了 9 张图（m04981–m04997），指出中英混排、标签指示条偏移、下拉国家名全英文；同时要求：**有些页面本身带简体中文（例：`https://opencode.ai/zh/data/`），如果待翻译或已翻译的页面存在自带中文，就不要去动它；要移除就得先存历史版本备份**。

## 2. 根因分类（四类，全部经夹具/真机确认）

| 类别 | 表现 | 根因 |
| --- | --- | --- |
| A 规则遮蔽 | `In the app, choose … pick Personal.` 整句不译 | 规则循环**第一条命中即返回**，通用箭头规则 `^(?<p0>.+?) → (?<p1>.+)$` 抢先吞掉整句；捕获槽里是整段英文 → `uncovered` → 调用方拒绝整句，后面的官方专有模板永远轮不到 |
| B 值判定过宽 | `44m ago` 不译，`44 minutes ago` 能译 | `looksLikeValue` 用 `/^[d.,]+s*(tok|tokens|k|m|ms|s|min|hr|h|d)/i`，`` 让 `52m` 在 `52m ago` 里也算“值”，相对时间被当数字原样保留 |
| C 透明整句切分错位 | `No policies or reservations apply to a@b.com.` 出现重复片段 | `processTransparentSentence` 按源长度比例把译文切回各槽位；槽里夹邮箱/URL/金额时比例切分必然错位 |
| D 站点不重算 | 顶部标签指示条（下划线）落在旧位置 | `div[data-tab-nav-scroll]` 的首个 `span[aria-hidden="true"]` 就是指示条，位置由内联 `transform: translateX(Npx) scaleX(M)` 写死；站点只按**英文**标签量一次，译文变窄或 SPA 换页后不再重算 |

另有一类是**文案漂移**：官方模板写的是旧文案（`No models match your search.` vs 站点 `… or filter.`、`Choose who this integration is reserved for.` vs `extension`、`Console makes the exact callback URL…` vs `Console creates this connection's exact callback URL…`），这类只能补词条/规则，不能靠引擎修。

## 3. 引擎改动（`audit/src/main.user.js`，+76 / −3 行）

1. **规则部分命中不放弃**（`trCoreUncached` 规则循环）：
   `var partial = null;` → 命中但 `rr.uncovered` 时 `if (!partial) partial = rr; continue;` → 全覆盖命中直接 `return { … uncovered: false }` → 循环结束 `if (partial) return { … uncovered: true }`。既保留旧行为，又让专有模板有机会胜出。
2. **`looksLikeValue` 收紧**：`` 改为整串锚定 `/^[d.,]+s*(tok|tokens|k|m|ms|s|min|hr|h|d)$/i`，注释写明「必须整串都是数字+单位才算值，`52m ago` 这类相对时间要留给规则翻译」。
3. **透明整句的“值槽”保护**：`processTransparentSentence` 拼槽位前先跑一遍 `looksLikeValue(pv)`，命中则 `return false`，整句交回逐节点翻译，避免比例切分把邮箱/URL/金额切进别的槽位。
4. **顶部标签指示条重算**（3 个新函数）：
   - `syncNavIndicator(scroll)`：在 `[data-tab-nav-scroll]` 的子元素里找首个 `span[aria-hidden="true"]` 作指示条、找唯一“激活”的 `a`（有 `aria-current`/`active` 或**没有** `inactive` 类）；公式与站点一致：`x = active.offsetLeft + (label.left - a.left)`、`w = label.width`，写回 `transform: translateX(x)px scaleX(w)`，四舍五入到 3 位小数；原值首次写入前存 `data-oc-zh-nav-tf`，多候选激活时宁可不动。
   - `syncNavIndicators()`：遍历所有 `[data-tab-nav-scroll]`；在 `flush` 末尾调用，SPA 换页、字体到位、译文改宽后都能纠正。
   - `resetNavIndicators()`：关闭翻译时把 `data-oc-zh-nav-tf` 里的原 `transform` 写回并删属性，恢复站点原样。
   - 观察器只监听 `childList/subtree/characterData/attributes(ATTRS)`，我们写 `style.transform` 不回环触发 `flush`。

## 4. 词条与规则

- `audit/src/dict.extra.json`：513 → **795** 键（+282）。其中约 250 条是**国家/地区**全量名称（`Intl.DisplayNames(['zh-CN'],{type:'region'})` 生成，加上站点写法差异的手工条目），另有 8 条手补：`Falkland Islands (Islas Malvinas)` 福克兰群岛（马尔维纳斯群岛）、`Hong Kong` 中国香港、`Macao` 中国澳门、`Netherlands (Holland)` 荷兰、`Palestine` 巴勒斯坦、`United Arab Emirates (UAE)` 阿拉伯联合酋长国、`United Kingdom (UK, Britain, England)` 英国、`United States (USA, America)` 美国。这些手工项**不能**被重新生成覆盖。
- 其余新增键：引导卡第 2 步整句、`In the app, choose`、`. Your browser opens; approve the sign-in and pick`、`No models match your search or filter.`、`Extension`、`Choose who this extension is reserved for.`、`No API keys`、`Members create personal API keys from Account settings.`、`No policies or reservations apply to`，以及 SSO 长段（站点现文案 `Console creates this connection's exact callback URL when you save, in this form. Once saved, copy it into your app's allowed redirect URIs; sign-in fails until you do.` → 「保存时，Console 会按此格式生成此连接的确切回调 URL。保存后，请将它复制到应用允许的重定向 URI 列表中；在此之前登录会失败。」）。
- `audit/src/rules.extra.json`：98 → **108**（+10）：`In the app, choose … pick …` 整句模板、`(?<p0>d+) models? can't be matched`（单复数都收）、`No policies or reservations apply to …`、以及 `s/m/h/d/w/mo/y ago` 七条相对时间。
- 原生 `select/option` 里的国家名不需要词条（`SKIP_TAGS` 按设计跳过）；本次是**自定义 listbox**（`UL[role=listbox] > LI[role=option]`）才需要词条。

## 5. 逐项对照

| 截图 | 现象 | 修法 | 状态 |
| --- | --- | --- | --- |
| m04981 | 引导卡第 2 步两句英文 | 整句词条（透明整句机制本来就支持「文字+strong+文字」） | 真机已中文 |
| m04981 | `In the app, choose …` 碎片 | 规则遮蔽（A）+ 整句模板 | 真机无残留 |
| m04983 | `No models match your search or filter.` | 词条（站点文案已变） | 真机已中文 |
| m04984 | 标签指示条偏移 | 引擎 D：`syncNavIndicators` | 真机偏差 <0.5px |
| m04986 | `Extension` / `Choose who this extension is reserved for.` | 词条 | 真机对话框全中文 |
| m04988 | `1 model can't be matched` | 新规则（含单数） | 夹具覆盖 |
| m04990 | `No policies…` / `No API keys` / `Members create…` | 词条 + 规则 + 值槽保护（C） | 夹具覆盖 |
| m04992 | 国家/地区下拉 246 项英文 | 词条全量 + 8 条手工 | 真机 246 项全中文 |
| m04994 | SSO 回调段英文 | 整段词条（站点文案已变） | 真机已中文 |

## 6. 验证

### 6.1 夹具（`.tmp/fixture.html` + `.tmp/serve-fixture.js`，端口 8811）

`node .tmp/fixture-run.js http://127.0.0.1:8811/.tmp/fixture.html 3000` 开临时标签页跑 `dist` 全文，读 `window.__fx`。夹具基线（0.2.12）里未译的 12 条，改完后除「站点造数据才能出现的 3 条」外全部通过。

### 6.2 真机（CDP 常驻桥 `127.0.0.1:8797`，把 `dist` 注入登录态标签页）

注入前必须做三步（否则看起来像 bug）：① `documentElement.lang==='zh-CN'` 时先派发 `Alt+Shift+Z` 关掉 TM 实例 ② `localStorage.setItem('oc-zh-web-enabled','1')` ③ 失效单实例租约 `data-oc-zh-web-beat='0'`。原因：TM 实例切换开关会**同时**写 GM 与 `localStorage`，残留 `'0'` 会传给注入实例；租约心跳见 `main.user.js:2806-2825`、跳过逻辑见 `main.user.js:2898-2909`。

- `/providers` 指示条：站点原 `translateX(198.375px) scaleX(59.0833)` → 修复后 `expX=157 expW=38.885 gotX=157.375 gotW=38.8854 ok:true`（截图 `.tmp/shots/tabbar-providers.png`）。
- `/activity`：`exp 16 / 25.927`，站点原 `16 / 47.25`（英文 Activity 宽），修复后一致。
- `time` 元素全变「1 小时前」（`.tmp/times.js` 4 条全中）。
- `/models` 搜索 `zzzz` → 「没有模型匹配你的搜索或筛选条件。」。
- `/settings/billing` → 添加详情 → 国家/地区：`input[aria-label="国家/地区"]`（`role=combobox`）点开 246 项，全中文；支付方式卡表单在 `js.stripe.com` iframe 内，跨域不注入。
- `/settings/security` → 配置 SSO → OpenID Connect → Google Workspace：段落全中文；`APIs & Services`、`Create Credentials`、`OAuth client ID`、`Application Type`、`Callback URL` 按既有规则保留英文（Google 控制台产品标签）。
- `/reservations/new` 对话框：添加预留 / 预留给 / 预留对象 / 选择要预留的提供商。/ 取消 / 保存。
- 六条 org 路由复扫：`/activity/usage` 1 条、`/models` 0 条（只剩型号名与「xxx 已启用」）、`/settings` 品牌组合、`/providers` 拆节点后正确、`/controls` 分句正确、`/policies/new` 0 条。

### 6.3 测试

`node audit/scripts/test-all.js` 7 脚本全绿：`[metadata] ok: version=0.2.13, pages=console,status, matches=8, excludes=0, scopes=2`、`[guards] ok: cases=85`、`[terms] terms=231 violations=0`、`[test-rule-index] rules 985 … failures []`、`[test-rules] ok: cases=9`、`[status] ok: cases=37`、`[validate-rules] rules 985 issues 0`。

## 7. 「自带中文页面」审计与守卫

用户要求「页面自带中文就不要动，要移除先备份」。实测（`Invoke-WebRequest` 带 `Accept-Language: zh-CN,zh;q=0.9`，统计 CJK 字符数）：

| URL | 状态 | 字节 | CJK |
| --- | --- | --- | --- |
| `https://opencode.ai/status` | 200 | 171,657 | 0 |
| `https://opencode.ai/console` | 200 | 90,321 | 0 |
| `https://opencode.ai/console/changelog` | 200 | 34,033 | 0 |
| `https://opencode.ai/zh/data` | 200 | 415,979 | **1085** |
| `https://opencode.ai/data` | 200 | 418,027 | 11 |

结论：**唯一真正自带简体中文的是 `/zh/*` 官方中文站，它从来不在 `pages.json` 的 `matches` 里**（`matches` 只有 `/console`、`/console/*`、`/status`、`/status/*`，含 `www` 共 8 条），所以没有可移除的页面，也没有需要改动的匹配范围；`/zh/console` 会 302 到 `/console`，App 本身 0 中文。**注意**：`/zh/data/…#hash` 这类页面上开关本来就不注入（`document.documentElement.lang=zh-Hans`、页面无 `#oc-zh-web-toggle`），属预期行为，不要当成「漏译」上报。

已加自动化守卫（`audit/scripts/test-metadata.js`）：新增 `NATIVE_ZH_SAMPLES`（`https://opencode.ai/zh`、`/zh/data`、`/zh/data/thinkingmachines/inkling-2-small`、`https://www.opencode.ai/zh/data`、`https://opencode.ai/data`）与 `wildcardToRegExp` 路径比对，任何 `@match` 覆盖到这些路径就直接 `fail`。以后若有人为「补几页」顺手把 `/zh/*` 加进 `matches`，测试会立刻拦住。

## 8. 回退

- 覆盖安装：`versions/v0.2.12-marketing/dist/opencode-console-zh.user.js` 直接装回即可，词库与引擎一体，无需清理存储。
- 只回退指示条修复：把 `syncNavIndicators()` 的调用从 `flush` 里删掉，保留 `resetNavIndicators`——原值仍在 `data-oc-zh-nav-tf` 里，关闭开关时会写回。
- 只回退规则部分命中：删掉 `partial` 分支，恢复 `return { … uncovered: rr.uncovered }`。
- 国家/地区词条可以整块删除，删后下拉回英文，其他译文不受影响。

## 9. 产物（0.2.13）

| 文件 | SHA-256 | 字节 |
| --- | --- | --- |
| `dist/opencode-console-zh.user.js` | `78624B90275EF76749FC4809CE8578D249088B78D1173496C6CE4B6B6C230AED` | 502,455 |
| `dist/extension/content.js` | `E625E560CC9F0F96A042446BDBF027B11E3C07486FF603B1319F29F5F0298963` | 500,920 |
| `dist/extension/manifest.json` | `CA36636FD3E0D022DCE81B5D961AE43EB0D1C8DA33E2ADC85FD651AA6AA28CD4` | 954 |
| `dist/opencode-console-zh-extension.zip` | 见快照行（ZIP 含时间戳，每次构建哈希不同，以文档记录的那次为准） | 150,122 |

构建统计：`finalDict 5034`、`extraRules 108`、`finalRules 985`、`dictBytes 375,668`、`totalBytes 502,455`。

## 10. 已知限制

- 指示条重算依赖官方类名 `[data-tab-nav-scroll]` 与「首个 `span[aria-hidden]` 是指示条」的结构；官方改版后需复核（与站壳 scope 同一类风险）。
- 国家/地区全量词条是「静态快照」，官方新增地区要手工补；重新生成时务必保留 8 条手工覆盖。
- `.tmp/` 下的夹具与注入脚本是临时工具，不进快照，也无测试覆盖。
