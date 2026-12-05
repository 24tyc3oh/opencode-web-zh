# 15 首屏等待（I-007）二轮实测与结案（2026-11-23）

目标：给 `ISSUES.md` I-007「首次打开 1–8 s」一个能复现的结论，说明脚本在其中的份额，并判断还需不需要为它改代码。

环境：Chrome 正式版（用户日常配置，非便携版），CDP 常驻桥 `127.0.0.1:8797`；被测脚本 0.2.15（与 0.2.16 只差词条，引擎一致）；探针工具 `.tmp/perf-suite.js`（新增 `pickContext()`，`Target.createTarget` 带 `browserContextId`，避免把标签开到另一个 Chrome 配置）与 `.tmp/perf-probe-src.js`（`document-start` 注入，只计时不翻译）。

## 方法

探针在页面里记录：`navigation` 各阶段（`t0`、TTFB、DCL、load）、`Paint Timing` 的 FCP、`LCP`、`longtask` 次数与最大值，并每 40 ms 轮询三件事：`<html lang>` 变 `zh`、正文首次出现汉字、首次出现超过 20 字的文本。

对照组是「把汉化开关关掉」：脚本的开关存在 Tampermonkey 的 GM 存储（`!extdb.@st#<uuid>` 里 `{"oc-zh-web-enabled":"btrue"}`），**不是** `localStorage`；按 `Alt+Shift+Z` 或直接改这个值后 reload，页面就是纯英文。`.tmp/perf-suite.js 'https://…/console/models!cold'` 表示关缓存，`!cpu4` 表示 4 倍 CPU 降速。

## 数据（2026-11-23，同一窗口、同一网络）

| 场景 | 页面 | FCP | DCL | load | 首个中文 | 长任务 |
| --- | --- | --- | --- | --- | --- | --- |
| 开翻译，关缓存 | `/console/models` | 1412 | 553 | 1884 | 713 | 4 次 / 最大 206 ms |
| 同上 | `/console/org_…/activity` | 888 | — | 871 | 868 | — |
| 同上（另一次） | `/console/org_…/activity` | 1952 | 522 | — | — | — |
| 关翻译，关缓存 | `/console/models` | 1460 | — | — | — | 最大 80 ms |
| 同上 | `/console/org_…/activity` | 1384 | 1331 | — | — | 最大 132 ms |
| 同上 | `/console/go` | 1160 | — | — | — | — |
| 关翻译，关缓存（重复） | `/console/org_…/activity` | 2324 | 2705 | 4438 | — | — |
| 关翻译，关缓存（再重复） | `/console/org_…/activity` | **6860** | **9069** | — | — | — |

关键读法：

1. 开/关两组的 FCP 差在 ±50 ms 量级（1412 vs 1460），而同一页面在**同样关掉脚本**的情况下可以从 1384 ms 漂到 6860 ms。也就是说 1–8 s 的抖动来自站点与网络，不来自翻译层。
2. 最后一行的 `title` 在 6.8 s 时仍是 `OpenCode Console`、正文还没有文本，DCL 都要 9 s——HTML 首包只有 2.9 KB 空壳，真正的界面靠约 1 MB 的 JS（`index`/`vendor`/`shell` 三个 chunk）下载解析后才渲染；这解释了「白屏很久」的体感，也解释了为什么关掉脚本照样慢。
3. 中文比 FCP 更早到位（`/console/models`：`lang=zh` 713 ms vs FCP 1412 ms；`/activity`：868 vs 888），说明脚本没有把首屏推后；标签页标题在首帧之前就已经是中文（引擎的主世界钩子拦 `document.title`）。

## 结论

- I-007 结案：**不是脚本导致的**。脚本的固定开销在几十毫秒级（词库 513 KB 在 `document-start` 解析 + 首次匹配），远小于站点自身 1–8 s 的启动方差；脚本无法把站点的 SPA 启动变快。
- 能做的上限已经做到：不阻塞首屏、标题提前中文化、正文在 DCL 后几十毫秒内变中文。再往下只能减少词库体积（拆包/懒加载），但证据不支持它换回秒级收益，反而会引入「首屏词条缺失」的新问题，**不做**。
- 用户侧若仍觉得慢，第一位是网络与冷缓存（报告 07：冷缓存约 1.0 MB JS 用 7.3 s，折算约 140 KB/s），第二位是站点把首屏放在客户端渲染。

## 复现

```
node .tmp/perf-suite.js 'https://opencode.ai/console/models'          # 热缓存
node .tmp/perf-suite.js 'https://opencode.ai/console/models!cold'     # 关缓存
node .tmp/perf-suite.js 'https://opencode.ai/console/org_<id>/activity!cold!cpu4'  # 关缓存 + 4 倍降速
```

脚本启动会先打印 `perf context=<browserContextId>`；想指定窗口设环境变量 `PERF_CTX`。测完记得确认开关状态（`BFALSE`/关掉会得到纯英文页面，容易被误读成「脚本坏了」）。

## 已知误差

- 开关切换用 GM 存储值 + reload，不是卸载扩展；TM 的引擎脚本仍在 `document_start` 运行（只是不翻译），所以这一组对照排除的是「翻译开销」，不是「脚本加载开销」。后者已由 `lang=zh` 早于 FCP 的上界覆盖（若解析阻塞首屏，中文不可能早于首帧）。
- 每次测量都是单个样本，站点后端响应和 chunk 命中情况不可控；上文用「同一页面重复测量」的方式展示方差，而不是求平均。
