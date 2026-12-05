# 07 首屏加载成本（Console / Status，2026-11-22）

目标：判断 `ISSUES.md` I-007「首次打开 1–8 s」是否由脚本造成。
环境：便携版 Chrome 154.0.8037.58，52892 远程调试；MV3 侧载 2.4.0；同一标签内通过 CDP 复用，不新开标签；`document_start` 注入仅含计时的探针（不翻译）。

## 方法

探测点：`responseStart`(TTFB)、`responseEnd`、FCP、LCP、`DOMContentLoaded`、`load`、以及「首个中文文本出现」时间（20 ms 间隔轮询 `body.innerText`）。缓存对照组用 `Network.setCacheDisabled(true)`。

## 数据（Console activity）

| 场景 | TTFB | responseEnd | FCP | LCP | DCL | load | 首个中文 | 中文 − DCL |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 热缓存 + 扩展 | 207 | 439 | 768 | 1220 | 699 | 759 | 755 | +56 |
| 热缓存 + 扩展（复用标签） | 447 | 448 | 656 | 1008 | 614 | 632 | 628 | +14 |
| 冷缓存 + 扩展 | 438 | 439 | **7516** | **11032** | 7482 | 10781 | 7501 | **+19** |

冷缓存下关键资源（缓存全关）：`index` 398 KB / 6634 ms、`vendor` 313 KB / 6970 ms、`shell` 196 KB / 7336 ms、`agent` 69 KB、`activity` 62 KB、`dist` 37 KB——约 1.0 MB JS 用了约 7.3 s，折算约 140 KB/s。

## 结论

1. 「1–8 s」与冷缓存强相关：热缓存下 Console 首屏 0.6–0.8 s，冷缓存下 FCP 7.5 s、LCP 11 s，与页面自身 JS 体积和本机到 opencode.ai 的带宽一致。
2. 脚本开销不在首屏那条路径上：冷缓存 `首个中文 − DCL = +19 ms`，热缓存 `+14 ~ +56 ms`；即翻译发生在 DCL 之后几十毫秒内，不是秒级等待的来源。
3. 页面本身在冷缓存下 7 s 才出 FCP，说明瓶颈是网络与 1 MB 级 JS 下载/解析，不是词库或规则匹配。

## 还需补的对照

- 真正的「禁用脚本」对照（卸载扩展/停止 Tampermonkey 后同机同网重测）尚未取得——`Extensions.uninstall` 在 Chrome 154 上返回成功但当前文档仍执行已加载的 content script，需要重启浏览器才生效；本次用「首个中文时间 vs DCL」代替该对照。
- 若后续要更精确的脚本解析成本，可在 `content.js` 里用 `performance.mark` 包住词库构建与首次 `fullPass`（会改产物，随下一版）。

## 建议

- 不因 I-007 做词库拆分等大改：现有证据不支持「脚本导致秒级首屏」。
- 如仍感觉慢，优先验证网络：冷缓存实测约 140 KB/s 下载速度，可用同一网络访问其它大站对比。
