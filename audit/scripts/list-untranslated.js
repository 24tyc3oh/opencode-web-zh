const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");
const dir = path.join(root, "data", "captures");
const prefix = process.argv[2] || "";
const files = fs
  .readdirSync(dir)
  .filter((f) => f.endsWith(".json") && (!prefix || f.startsWith(prefix)));

const brands = new Set([
  "Go", "Go Plus", "Go Teams", "API", "OpenCode", "Anthropic", "OpenAI", "Google", "Azure", "AWS Bedrock",
  "Google Vertex AI", "Beam", "Big Pickle", "NVIDIA", "xAI", "Mistral", "DeepSeek", "Kimi", "Qwen", "Claude",
  "GPT", "Gemini", "Muse Spark", "MiMo", "GLM", "MiniMax", "Hy4", "Codex", "Pi", "Hermes", "Slack", "Email",
  "X", "GitHub", "YouTube", "Discord", "WeChat", "Personal", "Windows", "macOS", "Linux", "SDK", "CLI", "MCP",
  "Link", "UPI", "SAML 2.0", "OIDC", "SSO", "SCIM", "SAML", "OpenID", "IdP", "OpenRouter", "Groq", "Cohere",
  "Cerebras", "Baseten", "Chutes", "Databricks", "DeepInfra", "DigitalOcean", "Fireworks AI", "Together AI",
  "Thinking Machines", "Hugging Face", "Poolside", "SiliconFlow", "Vultr", "Venice AI", "Vercel AI Gateway",
  "Xiaomi", "LiteLLM", "Meta", "Z.AI", "Moonshot AI", "Alibaba", "Cloudflare AI Gateway", "Acme Inc.",
]);
const idLike = (s) => /^[a-z0-9][a-z0-9._:/@-]*$/i.test(s) && (/[-_./]/.test(s) || /\d/.test(s));
const modelLike = (s) =>
  /^(?:Claude|GPT|Gemini|Qwen|Kimi|DeepSeek|GLM|MiMo|MiniMax|Muse|Hy|Nemotron|Mistral|Big Pickle|Beam)/i.test(s) &&
  s.length < 60;
const brandLike = (s) =>
  brands.has(s) ||
  /@/.test(s) ||
  /^https?:/.test(s) ||
  /^[A-Z]{2,}$/.test(s) ||
  /^\$?[\d,.]+(?:\s*[A-Za-z%]+)?$/.test(s);
const real = (s) => {
  if (!s || s.length < 2 || s.length > 240) return false;
  if (!/[A-Za-z]{2,}/.test(s)) return false;
  if (/[\u3400-\u9fff]/.test(s)) return false;
  if (brandLike(s) || idLike(s) || modelLike(s)) return false;
  if (/^\/(?:[\w.-]+\/?)+$/.test(s)) return false;
  return true;
};

const byText = new Map();
const attrs = new Map();
for (const f of files) {
  const data = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
  const summary = data.summary || {};
  const page = f.replace(/\.json$/, "");
  for (const n of summary.untranslated || []) {
    const text = typeof n === "string" ? n : n.text;
    if (!real(text)) continue;
    if (!byText.has(text)) byText.set(text, new Set());
    byText.get(text).add(page);
  }
  for (const a of summary.untranslatedAttrs || []) {
    if (!real(a.value)) continue;
    if (!attrs.has(a.value)) attrs.set(a.value, new Set());
    attrs.get(a.value).add(a.attr + " @" + page);
  }
}

const lines = [];
lines.push("# 未汉化候选（自动过滤品牌/模型名/ID）\n");
lines.push(`生成时间：${new Date().toISOString()}\n`);
lines.push(`扫描文件：${files.length}（前缀 ${prefix || "*"}）\n`);
lines.push(`## 文本节点（${byText.size}）\n`);
for (const [t, pages] of [...byText.entries()].sort(
  (a, b) => b[1].size - a[1].size || a[0].localeCompare(b[0])
)) {
  lines.push(`- ${JSON.stringify(t)}  — ${[...pages].slice(0, 5).join(", ")}`);
}
lines.push(`\n## 属性（${attrs.size}）\n`);
for (const [t, where] of [...attrs.entries()].sort(
  (a, b) => b[1].size - a[1].size || a[0].localeCompare(b[0])
)) {
  lines.push(`- ${JSON.stringify(t)}  — ${[...where].slice(0, 5).join(", ")}`);
}
fs.writeFileSync(path.join(root, "data", "untranslated-candidates.md"), lines.join("\n"), "utf8");
console.log("files", files.length, "text", byText.size, "attrs", attrs.size);
console.log(lines.slice(0, 160).join("\n"));
