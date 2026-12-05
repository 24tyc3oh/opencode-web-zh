/**
 * 统一测试入口：npm test
 *
 * 顺序执行 Node 侧测试；任何一步非零退出即停止。
 * 浏览器/DOM 回归不在本入口内，另行本地验证。
 */
const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const tests = [
  "../scripts/validate-rules.js",
  "test-rules.js",
  "test-rule-index.js",
  "test-metadata.js",
  "test-guards.js",
  "../scripts/check-terms.js",
];

// test-status.js 存在则自动纳入（2.4.0 起有用例）。
if (fs.existsSync(path.join(__dirname, "test-status.js"))) tests.push("test-status.js");

for (const test of tests) {
  const file = path.resolve(__dirname, test);
  console.log(`\n[test-all] ${test}`);
  const result = spawnSync(process.execPath, [file], { cwd: path.resolve(__dirname, ".."), stdio: "inherit" });
  if (result.error) {
    console.error(`[test-all] ${test} 启动失败：${result.error.message}`);
    process.exit(1);
  }
  if (result.status !== 0) {
    console.error(`[test-all] ${test} 失败，退出码 ${result.status}`);
    process.exit(result.status || 1);
  }
}

console.log(`\n[test-all] passed ${tests.length} test scripts`);
