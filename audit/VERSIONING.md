# 版本号规则

本文件是版本号的唯一规范。

## 1. 格式

`0.<major>.<minor>`，三段都是十进制数字。

| 段 | 含义 | 什么时候动 |
| --- | --- | --- |
| `0` | 尚未正式发布、仍在开发 | 正式对外发布时才改成 `1` |
| `major` | 大改动 | 重写、架构或机制级变更（例如参考同类项目全面重写、翻译链路改造） |
| `minor` | 小改动 | 词条、规则、守卫、注释、脚本、文档等；每次改动 +1，范围 `0`–`100` |

- 小改动优先加 `minor`；只有大改动才动 `major`。
- `minor` 到 `100` 时进位到 `major`，并把 `minor` 归零。
- 旧编号 `2.6.0` 与 `0.2.6` 是同一份构建，仅小数点前移；`0.2` 对应“参考 github-chinese 等同类项目全面重写”那一代，`.6` 是这代里的第 6 个小改动。历史记录里出现 `2.x` 编号时按此换算。

## 2. 必须同步的位置

改版本号时以下几处一起改，缺一个 `npm test` 就会失败：

1. `package.json` 的 `version`
2. `audit/src/main.user.js` 头部的 `@version`
3. `dist/extension/manifest.json`（由 `npm run build` 生成，不手改）
4. 文档：`README.md`、`CHANGELOG.md`、`audit/ARCHITECTURE.md`

`audit/scripts/test-metadata.js` 会校验 1、2、3 三者一致；文档里的版本号靠人工核对（改完用 grep 搜旧号确认清零）。

## 3. 发布流程

```
改源码 + 改词条（package.json / @version 同步）
  → node audit/scripts/test-all.js        # 全部测试脚本通过
  → npm run build                          # 重建 dist/ 与 manifest
  → npm run check
  → 真机回归（Tampermonkey 用户脚本或 MV3 扩展）
  → 提交 dist/ 与源码
  → 打 tag，发 GitHub Release，附 user.js / extension.crx / extension.zip
  → 下载附件校验 SHA-256
```

历史版本的快照与真机证据在本地维护，不随仓库公开。
