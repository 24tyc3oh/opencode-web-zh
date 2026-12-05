const fs = require("fs");
const path = require("path");
const vm = require("vm");
const ctx = { globalThis: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, "..", "src", "local.js"), "utf8"), ctx);
const D = ctx.globalThis.OPENCODE_ZH_DICT;
const terms = process.argv.slice(2);
if (!terms.length) {
  terms.push("Pages", "Page", "Credits", "Credit", "Teams", "Team", "Workspaces", "Workspace", "Members", "Member", "Providers", "Provider", "Keys", "Key", "Tokens", "Token", "Usage", "Billing", "Invoices", "Invoice", "Subscriptions", "Subscription", "Plans", "Plan", "Seats", "Seat");
}
for (const t of terms) {
  if (Object.prototype.hasOwnProperty.call(D, t)) console.log(JSON.stringify(t), "=>", D[t]);
}
