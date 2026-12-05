const fs = require("fs");
const path = require("path");
const file = path.join(__dirname, "..", "src", "dict.extra.json");
const raw = fs.readFileSync(file, "utf8");
const re = /^\s*"((?:[^"\\]|\\.)*)"\s*:/gm;
const seen = new Map();
let m;
while ((m = re.exec(raw))) {
  const key = JSON.parse('"' + m[1] + '"');
  seen.set(key, (seen.get(key) || 0) + 1);
}
for (const [k, n] of seen) if (n > 1) console.log(n, JSON.stringify(k));
console.log("total keys", seen.size);
