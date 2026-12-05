const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ctx = { globalThis: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, "..", "src", "local.js"), "utf8"), ctx);
const rules = ctx.globalThis.OPENCODE_ZH_RULES;

let literal = 0;
let fallback = 0;
const by = Object.create(null);
const fallbackExamples = [];
for (const [re] of rules) {
  const source = re.source;
  const m = /^\^([A-Za-z0-9$€£¥₹'"“”‘’《【（(])/.exec(source);
  if (m) {
    literal++;
    const key = m[1].toLowerCase();
    by[key] = (by[key] || 0) + 1;
  } else {
    fallback++;
    if (fallbackExamples.length < 30) fallbackExamples.push(source.slice(0, 90));
  }
}

console.log({ total: rules.length, literal, fallback, buckets: Object.keys(by).length });
console.log(Object.entries(by).sort((a, b) => b[1] - a[1]).slice(0, 40));
console.log(fallbackExamples);
