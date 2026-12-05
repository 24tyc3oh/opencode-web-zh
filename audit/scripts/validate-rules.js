const fs = require("fs");
const path = require("path");
const vm = require("vm");
const ctx = { globalThis: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, "..", "src", "local.js"), "utf8"), ctx);
const rules = ctx.globalThis.OPENCODE_ZH_RULES;

function countGroups(src) {
  let n = 0;
  let inClass = false;
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (c === "\\") { i++; continue; }
    if (c === "[") { inClass = true; continue; }
    if (c === "]") { inClass = false; continue; }
    if (inClass) continue;
    if (c === "(") {
      if (src[i + 1] === "?") {
        if (src[i + 2] === "<" && src[i + 3] !== "=" && src[i + 3] !== "!") n++;
      } else {
        n++;
      }
    }
  }
  return n;
}

let issues = 0;
for (const [re, rep, tpl] of rules) {
  const src = re.source;
  let groupCount = 0;
  try {
    new RegExp(src, re.flags);
    groupCount = countGroups(src);
  } catch (e) {
    console.log("INVALID REGEX", re.toString(), e.message);
    issues++;
    continue;
  }
  const refs = [...rep.matchAll(/\$<([A-Za-z0-9_]+)>|\$(\d+)/g)];
  for (const ref of refs) {
    if (ref[2]) {
      const n = Number(ref[2]);
      if (n > groupCount) {
        console.log("BAD GROUP", re.toString(), "=>", rep, "groups", groupCount);
        issues++;
      }
    }
  }
  if (tpl && !(src.startsWith("^") && src.endsWith("$"))) {
    console.log("TEMPLATE NOT ANCHORED", re.toString());
    issues++;
  }
}
console.log("rules", rules.length, "issues", issues);
