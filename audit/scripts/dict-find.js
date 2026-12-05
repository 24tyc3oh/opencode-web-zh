const fs = require("fs");
const path = require("path");
const vm = require("vm");
const ctx = { globalThis: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, "..", "src", "local.js"), "utf8"), ctx);
const D = ctx.globalThis.OPENCODE_ZH_DICT;
const term = process.argv[2] || "";
for (const [k, v] of Object.entries(D)) {
  if (v.includes(term)) console.log(JSON.stringify(k), "=>", v);
}
