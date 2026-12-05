/**
 * 统一构建入口：npm run build
 *
 * build-dict -> validate-rules -> build-all
 * 只依赖 Node 与 PowerShell（Windows 下压缩扩展 ZIP）。
 */
const path = require("path");
const { spawnSync } = require("child_process");

const root = path.resolve(__dirname, "..", "..");
const steps = ["build-dict.js", "validate-rules.js", "build-all.js"];

for (const step of steps) {
  console.log(`\n[build] ${step}`);
  const result = spawnSync(process.execPath, [path.join(__dirname, step)], { cwd: root, stdio: "inherit" });
  if (result.error) {
    console.error(`[build] ${step} 启动失败：${result.error.message}`);
    process.exit(1);
  }
  if (result.status !== 0) {
    console.error(`[build] ${step} 失败，退出码 ${result.status}`);
    process.exit(result.status || 1);
  }
}

console.log("\n[build] done");
