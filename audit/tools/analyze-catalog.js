const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");
const cat = JSON.parse(fs.readFileSync(path.join(root, "data", "oc-catalog-en-zh.json"), "utf8"));
const needles = [
  "Live web search for agents",
  "Manage the Console from OpenCode",
  "This is your only workspace",
  "Create another workspace",
  "Pay for Go with WeChat Pay",
  "Subscribe to Go with WeChat",
  "Open billing drawer",
  "Search console",
  "Download Customer Terms",
  "Download Data Processing Agreement",
  "Popular providers",
  "What’s new",
  "Just now",
  "Recorded since",
];
for (const n of needles) {
  const hits = Object.entries(cat.en).filter(([, v]) => typeof v === "string" && v.includes(n));
  console.log("===", n, hits.length);
  for (const [k, v] of hits.slice(0, 5)) console.log(k, "|", v, "|", cat.zh[k]);
}
const noPh = [];
for (const k of Object.keys(cat.en)) {
  const e = cat.en[k], z = cat.zh[k];
  if (typeof e === "string" && typeof z === "string" && /[\u4e00-\u9fff]/.test(z)
      && !/\{[^}]+\}/.test(e) && !/\{[^}]+\}/.test(z)) noPh.push({ key: k, en: e, zh: z });
}
console.log("no-placeholder pairs", noPh.length);
fs.writeFileSync(path.join(root, "data", "catalog-no-placeholder.json"), JSON.stringify(noPh, null, 2), "utf8");
console.log(JSON.stringify(noPh.slice(-40), null, 2));
