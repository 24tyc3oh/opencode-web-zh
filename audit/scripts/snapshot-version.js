/**
 * 版本快照脚本（P0-4 可选项）
 *
 * 用途：把当前工作区复制成 versions/<name>/ 并生成 SHA256SUMS.txt + ZIP，
 * 替代 versions/README.md 第 2 步手抄清单。
 *
 * 两阶段，因为 VERSION.md 必须由人写，且必须写在校验和之前：
 *   1) node audit/scripts/snapshot-version.js --name v2.4.0-status --init
 *      复制 audit/src、audit/scripts、audit/tools、audit/data、audit/reports、dist、
 *      package.json、audit/README.md（改名 AUDIT-README.md）、audit/LOCALIZATION-GUIDE.md。
 *   2) 在 versions/<name>/VERSION.md 写完版本、方法、验证、哈希、已知限制。
 *   3) node audit/scripts/snapshot-version.js --name v2.4.0-status --finish
 *      生成 SHA256SUMS.txt（按相对路径排序，HASH + 两个空格 + 相对路径）与
 *      versions/<name>.zip（不含顶层目录），最后打印产物哈希、ZIP 哈希与索引行草稿。
 *
 * 安全约束：
 * - 不覆盖已有快照：--init 仅在目标目录不存在时执行；--finish 只补缺失的校验和/ZIP。
 * - ZIP 哈希每次重压都会变，所以 --finish 不允许在 ZIP 已存在时重跑（要重做先手动删）。
 * - 根 README/HANDOVER/CHANGELOG 不进快照：它们记录快照 ZIP 哈希，复制进来会形成自指，
 *   与 versions/README.md 第 2 步的旧描述不同，这里以实际做法为准。
 *
 * 依赖：Node >= 18 + PowerShell（.NET ZipFile）。
 */
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { spawnSync } = require("child_process");

const root = path.resolve(__dirname, "..", "..");
const versionsDir = process.env.OCZH_SNAPSHOT_ROOT || path.join(root, "versions");

const COPY_DIRS = [
  ["audit/src", "src"],
  ["audit/scripts", "scripts"],
  ["audit/tools", "tools"],
  ["audit/data", "data"],
  ["audit/reports", "reports"],
  ["dist", "dist"],
];
const COPY_FILES = [
  ["package.json", "package.json"],
  ["audit/README.md", "AUDIT-README.md"],
  ["audit/LOCALIZATION-GUIDE.md", "LOCALIZATION-GUIDE.md"],
];
const SKIP_DIR_NAMES = new Set([".git", "node_modules"]);

function parseArgs(argv) {
  const opts = { name: "", init: false, finish: false, dryRun: false, verify: true };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--name") opts.name = argv[++i] || "";
    else if (a === "--init") opts.init = true;
    else if (a === "--finish") opts.finish = true;
    else if (a === "--dry-run") opts.dryRun = true;
    else if (a === "--no-verify") opts.verify = false;
    else if (a === "-h" || a === "--help") opts.help = true;
    else throw new Error("未知参数：" + a);
  }
  return opts;
}

function usage() {
  console.log([
    "用法：",
    "  node audit/scripts/snapshot-version.js --name v<version>-<method> --init   [--dry-run] [--no-verify]",
    "  node audit/scripts/snapshot-version.js --name v<version>-<method> --finish [--dry-run]",
    "说明：先 --init 复制工作区，写完 VERSION.md，再 --finish 生成校验和与 ZIP。",
  ].join("\n"));
}

function readVersion() {
  const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
  const head = fs.readFileSync(path.join(root, "audit/src/main.user.js"), "utf8").split("\n").slice(0, 12).join("\n");
  const m = head.match(/@version\s+(\S+)/);
  const scriptVersion = m ? m[1] : "";
  if (!pkg.version || pkg.version !== scriptVersion) {
    throw new Error("版本不一致：package.json=" + pkg.version + "，main.user.js @version=" + scriptVersion);
  }
  const manifestPath = path.join(root, "dist/extension/manifest.json");
  if (fs.existsSync(manifestPath)) {
    const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
    if (manifest.version !== pkg.version) {
      throw new Error("dist manifest 版本 " + manifest.version + " 与 package.json " + pkg.version + " 不一致，先 npm run build");
    }
  }
  return pkg.version;
}

function runStep(label, args) {
  console.log("\n[snapshot] " + label);
  const r = spawnSync(process.execPath, args, { cwd: root, stdio: "inherit" });
  if (r.error) throw new Error(label + " 启动失败：" + r.error.message);
  if (r.status !== 0) throw new Error(label + " 失败，退出码 " + r.status);
}

function sha256(file) {
  return crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex").toUpperCase();
}

function copyTree(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    if (SKIP_DIR_NAMES.has(entry.name)) continue;
    const from = path.join(src, entry.name);
    const to = path.join(dest, entry.name);
    if (entry.isDirectory()) copyTree(from, to);
    else if (entry.isFile()) fs.copyFileSync(from, to);
  }
}

function listFiles(dir, prefix, out) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIR_NAMES.has(entry.name)) continue;
    const rel = prefix ? prefix + "/" + entry.name : entry.name;
    const abs = path.join(dir, entry.name);
    if (entry.isDirectory()) listFiles(abs, rel, out);
    else if (entry.isFile() && rel !== "SHA256SUMS.txt") out.push({ rel, abs });
  }
  return out;
}

function writeSums(targetDir) {
  const files = listFiles(targetDir, "", []).sort((a, b) => (a.rel < b.rel ? -1 : a.rel > b.rel ? 1 : 0));
  const lines = files.map((f) => sha256(f.abs) + "  " + f.rel);
  fs.writeFileSync(path.join(targetDir, "SHA256SUMS.txt"), lines.join("\n") + "\n", "utf8");
  return lines.length;
}

function makeZip(targetDir, zipPath, dryRun) {
  if (fs.existsSync(zipPath)) throw new Error("ZIP 已存在，不覆盖：" + zipPath);
  if (dryRun) return;
  const script = [
    "Add-Type -AssemblyName System.IO.Compression.FileSystem;",
    "[IO.Compression.ZipFile]::CreateFromDirectory('" + targetDir.replace(/'/g, "''") + "', '" + zipPath.replace(/'/g, "''") + "', [IO.Compression.CompressionLevel]::Optimal, $false)",
  ].join(" ");
  const r = spawnSync("powershell", ["-NoProfile", "-Command", script], { stdio: "inherit" });
  if (r.error) throw new Error("创建 ZIP 失败：" + r.error.message);
  if (r.status !== 0) throw new Error("创建 ZIP 失败，退出码 " + r.status);
}

function zipStats(zipPath) {
  const ps = "Add-Type -AssemblyName System.IO.Compression.FileSystem; " +
    "$z=[IO.Compression.ZipFile]::OpenRead('" + zipPath.replace(/'/g, "''") + "'); ($z.Entries.Count)";
  const r = spawnSync("powershell", ["-NoProfile", "-Command", ps], { encoding: "utf8" });
  const count = r.status === 0 ? parseInt(r.stdout.trim(), 10) : NaN;
  return { size: fs.statSync(zipPath).size, hash: sha256(zipPath), entries: count };
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help || !opts.name || (opts.init === opts.finish)) {
    usage();
    return opts.help ? 0 : 1;
  }
  if (!/^v[0-9]/.test(opts.name)) throw new Error("快照目录名必须以版本号开头，例如 v2.4.0-status");

  const targetDir = path.join(versionsDir, opts.name);
  const zipPath = path.join(versionsDir, opts.name + ".zip");
  const version = readVersion();
  console.log("[snapshot] version=" + version + " target=" + targetDir + (opts.dryRun ? " (dry-run)" : ""));

  if (opts.init) {
    if (fs.existsSync(targetDir)) throw new Error("目标目录已存在，不覆盖：" + targetDir);
    if (opts.verify) {
      runStep("test-all.js", [path.join(root, "audit/scripts/test-all.js")]);
      runStep("检查产物语法", ["--check", path.join(root, "dist/opencode-console-zh.user.js")]);
    }
    if (opts.dryRun) {
      for (const [from, to] of COPY_DIRS.concat(COPY_FILES)) console.log("  copy " + from + " -> " + to);
      console.log("  然后写 " + path.join(targetDir, "VERSION.md") + "，再运行 --finish");
      return 0;
    }
    for (const [from, to] of COPY_DIRS) copyTree(path.join(root, from), path.join(targetDir, to));
    for (const [from, to] of COPY_FILES) fs.copyFileSync(path.join(root, from), path.join(targetDir, to));
    const count = listFiles(targetDir, "", []).length;
    console.log("\n[snapshot] 已复制 " + count + " 个文件到 " + targetDir);
    console.log("[snapshot] 下一步：写 VERSION.md（版本/日期/方法/变更/验证/哈希/已知限制）");
    console.log("[snapshot] 然后：node audit/scripts/snapshot-version.js --name " + opts.name + " --finish");
    return 0;
  }

  // --finish
  const versionMd = path.join(targetDir, "VERSION.md");
  if (!fs.existsSync(versionMd)) throw new Error("缺少 " + versionMd + "：VERSION.md 必须在校验和之前写好");
  if (opts.dryRun) {
    console.log("  would write SHA256SUMS.txt（排除自身）");
    console.log("  would create " + zipPath + "（不含顶层目录）");
    return 0;
  }
  const lines = writeSums(targetDir);
  console.log("[snapshot] SHA256SUMS.txt：" + lines + " 条");
  makeZip(targetDir, zipPath, false);
  const z = zipStats(zipPath);
  const userScript = path.join(root, "dist/opencode-console-zh.user.js");
  console.log("\n[snapshot] 完成");
  console.log("  用户脚本 SHA-256：" + sha256(userScript) + "（" + fs.statSync(userScript).size + " 字节）");
  console.log("  快照 ZIP：" + zipPath);
  console.log("  ZIP SHA-256：" + z.hash + "（" + z.size + " 字节，" + z.entries + " 条目）");
  console.log("  索引行草稿：| \u0060" + opts.name + "\u0060 | " + version + " | <方法> | <状态> | <说明> |");
  console.log("  记得更新：versions/README.md、CHANGELOG.md、README.md、HANDOVER.md");
  return 0;
}

try {
  process.exitCode = main();
} catch (e) {
  console.error("[snapshot] " + e.message);
  process.exitCode = 1;
}
