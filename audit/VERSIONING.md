# 版本号规则

本文件是版本号的唯一规范。改版本号时按这里执行，别再临时决定。

## 1. 格式

`0.<major>.<minor>`，三段都是十进制数字。

| 段 | 含义 | 什么时候动 |
| --- | --- | --- |
| `0` | 尚未正式发布、仍在开发 | 正式对外发布时才改成 `1` |
| `major` | 大改动 | 重写、架构或机制级变更（例如参考同类项目全面重写、翻译链路改造） |
| `minor` | 小改动 | 词条、规则、守卫、注释、脚本、文档等；每次改动 +1，范围 `0`–`100` |

- 小改动优先加 `minor`；只有大改动才动 `major`。
- `minor` 到 `100` 时进位到 `major`，并把 `minor` 归零。
- 历史编号不追溯：`2.6.0` 只是把小数点前移，等价于 `0.2.6`；`0.2` 对应“参考 github-chinese 等同类项目全面重写”那一代，`.6` 是这代里的第 6 个小改动。

## 2. 必须同步的位置

改版本号时以下几处一起改，缺一个 `npm test` 就会失败：

1. `package.json` 的 `version`
2. `audit/src/main.user.js` 头部的 `@version`
3. `dist/extension/manifest.json`（由 `npm run build` 生成，不手改）
4. 文档：`README.md`、`HANDOVER.md`、`CHANGELOG.md`、`audit/TASKS.md`、`versions/README.md`、`audit/ARCHITECTURE.md`

`audit/scripts/test-metadata.js` 会校验 1、2、3 三者一致；文档里的版本号靠人工核对（改完用 grep 搜旧号确认清零）。

## 3. 流程

```
改源码 + 改 package.json/@version
  → node audit/scripts/test-all.js        # 7 个脚本全绿
  → npm run build                          # 产物与 manifest 更新
  → npm run check
  → 真机回归（Tampermonkey 或 MV3，见 audit/reports/06-install-regression.md）
  → node audit/scripts/snapshot-version.js --name v<version>-<slug> --init
  → 写 versions/<name>/VERSION.md
  → node audit/scripts/snapshot-version.js --name v<version>-<slug> --finish
  → 更新 CHANGELOG / versions/README / README / HANDOVER / TASKS
```

版本号一改，产物哈希必然变化，所以：**产物字节只在版本节点变化**，中间不要为了改文档去重建 `dist`。

## 4. 快照命名

- 目录与 ZIP：`versions/v<version>-<slug>/` 与 `versions/v<version>-<slug>.zip`，`slug` 用英文短横线描述本次改动（`single-instance`、`slot-names`）。
- 历史快照不改名：`v2.6.0-slot-names` 保留旧编号，索引里注明“旧编号，等价 0.2.6”。新快照一律用新规则。
- 不要在 `VERSION.md` 里写快照 ZIP 自己的哈希（ZIP 打包 `VERSION.md`，会自指）；ZIP 哈希放 `versions/README.md`、`README.md`、`HANDOVER.md`、`CHANGELOG.md`。

## 5. Tampermonkey 的版本比较

TM 按数字比较版本。`0.2.6 < 2.6.0`，从旧编号升级到新编号时 TM 会把它当“降级”，安装页会提示；用 `ask.html` 的“重新安装 / 更新”按钮照常安装即可，功能不受影响。
