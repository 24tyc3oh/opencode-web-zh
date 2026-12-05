const fs = require("fs");
const path = require("path");

const dir = path.join(__dirname, "..", "data", "captures");
const onlyFinal = process.argv.includes("--final");
const prefixArg = process.argv.find((a) => a.startsWith("--prefix="));
const prefix = prefixArg ? prefixArg.slice("--prefix=".length) : null;
const files = fs.readdirSync(dir).filter((f) => {
  if (!f.endsWith(".json")) return false;
  if (prefix) return f.startsWith(prefix);
  return !onlyFinal || f.startsWith("final-");
});

const brands = new Set([
  "Go", "API", "OpenCode", "Anthropic", "OpenAI", "Google", "Azure", "AWS Bedrock", "Google Vertex AI",
  "Beam", "Big Pickle", "NVIDIA", "xAI", "Mistral", "DeepSeek", "Kimi", "Qwen", "Claude", "GPT", "Gemini",
  "Muse Spark", "MiMo", "GLM", "MiniMax", "Hy4", "Codex", "Pi", "Hermes", "Slack", "Email", "X", "GitHub",
  "YouTube", "Discord", "WeChat", "Personal", "Windows", "macOS", "Linux", "SDK", "CLI", "MCP", "Link", "UPI",
  "OpenRouter", "Groq", "Cohere", "Cerebras", "Baseten", "Chutes", "Databricks", "DeepInfra", "DigitalOcean",
  "Fireworks AI", "Together AI", "Thinking Machines", "Hugging Face", "Poolside", "SiliconFlow", "Vultr",
  "Venice AI", "Vercel AI Gateway", "Xiaomi", "LiteLLM", "Meta", "Z.AI", "Moonshot AI", "Alibaba",
  "Cloudflare AI Gateway", "SAML 2.0", "OIDC", "SSO", "SCIM", "SAML", "OpenID", "IdP",
]);
const modelRe = /^(?:Claude|GPT|Gemini|GLM|Qwen|Kimi|DeepSeek|MiMo|MiniMax|Muse|Nemotron|Grok|Hy\d|Iceman|Inkling|Jev|LongCat|Flint|Nano Banana|Step|Big Pickle|Beam|o\d|text-|gpt-|claude-|gemini-)/i;
const idLike = (s) => /^[a-z0-9][a-z0-9._:/@-]*$/i.test(s) && (/[-_./]/.test(s) || /\d/.test(s));
const brandLike = (s) => brands.has(s) || /@/.test(s) || /^https?:/.test(s) || /^\$?[\d,.]+(?:\s*[A-Za-z%]+)?$/.test(s) || /^[A-Z]{2,}$/.test(s);
const modelLike = (s) => modelRe.test(s) && s.length < 60;

function suspicious(s) {
  if (!s || !/[A-Za-z]{2,}/.test(s)) return false;
  if (s.length > 240) return false;
  if (brandLike(s) || idLike(s) || modelLike(s)) return false;
  if (/^[\w.+-]+@[\w.-]+$/.test(s)) return false;
  if (/^\/[\w./-]+$/.test(s)) return false;
  return true;
}

const byText = new Map();
for (const f of files) {
  const data = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
  if (!data.after || !data.after.nodes) continue;
  for (const n of data.after.nodes) {
    const text = n.text;
    if (!suspicious(text)) continue;
    if (!byText.has(text)) byText.set(text, { pages: new Set(), mixed: /[\u3400-\u9fff]/.test(text), sample: n });
    byText.get(text).pages.add(f.replace(/\.json$/, ""));
  }
}

const rows = [...byText.entries()].sort((a, b) => b[1].pages.size - a[1].pages.size || a[0].localeCompare(b[0]));
console.log("candidates", rows.length);
for (const [text, info] of rows.slice(0, 160)) {
  console.log((info.mixed ? "[MIX] " : "") + JSON.stringify(text) + " — " + [...info.pages].slice(0, 4).join(", "));
}
