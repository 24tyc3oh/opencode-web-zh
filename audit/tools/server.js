const http = require("http");
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const workspace = path.resolve(root, "..");
const port = Number(process.env.OC_AUDIT_PORT || 8788);
const dataDir = path.join(root, "data", "captures");
fs.mkdirSync(dataDir, { recursive: true });

const mime = {
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
};

function send(res, status, body, headers = {}) {
  res.writeHead(status, {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
    "Access-Control-Allow-Headers": "content-type",
    "Cache-Control": "no-store",
    ...headers,
  });
  res.end(body);
}

function safeName(name) {
  return String(name || "capture")
    .replace(/[^a-zA-Z0-9._-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120) || "capture";
}

function readBundle() {
  const dict = fs.readFileSync(path.join(workspace, "audit", "src", "local.js"), "utf8");
  const main = fs.readFileSync(path.join(workspace, "audit", "src", "main.user.js"), "utf8");
  return `/* OpenCode Console 中文界面（独立版） test bundle: local.js + main.user.js */\n${dict}\n${main}\n`;
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  if (req.method === "OPTIONS") return send(res, 204, "");

  if (url.pathname === "/health") {
    return send(res, 200, JSON.stringify({ ok: true, root, workspace }), { "Content-Type": "application/json" });
  }

  if (url.pathname === "/test/bundle.user.js") {
    try {
      const body = readBundle();
      return send(res, 200, body, { "Content-Type": mime[".js"] });
    } catch (e) {
      return send(res, 500, `Bundle build failed: ${e.message}`);
    }
  }

  if (url.pathname === "/capture" && req.method === "POST") {
    const chunks = [];
    let size = 0;
    req.on("data", (c) => {
      size += c.length;
      if (size > 40 * 1024 * 1024) req.destroy();
      else chunks.push(c);
    });
    req.on("end", () => {
      try {
        const raw = Buffer.concat(chunks).toString("utf8");
        const payload = JSON.parse(raw);
        const name = safeName(url.searchParams.get("name") || payload.name || `capture-${Date.now()}`);
        const file = path.join(dataDir, `${name}.json`);
        fs.writeFileSync(file, JSON.stringify(payload, null, 2), "utf8");
        console.log("capture", file, size, "bytes");
        send(res, 200, JSON.stringify({ ok: true, file }), { "Content-Type": "application/json" });
      } catch (e) {
        send(res, 400, JSON.stringify({ ok: false, error: e.message }), { "Content-Type": "application/json" });
      }
    });
    return;
  }

  // Static files under audit/ (for reports and fixtures)
  const rel = decodeURIComponent(url.pathname).replace(/^\/+/, "");
  const file = path.resolve(root, rel);
  if (!file.startsWith(root + path.sep) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    return send(res, 404, "Not found");
  }
  send(res, 200, fs.readFileSync(file), { "Content-Type": mime[path.extname(file)] || "application/octet-stream" });
});

server.listen(port, "127.0.0.1", () => {
  console.log(`audit server listening on http://127.0.0.1:${port}`);
  console.log(`bundle: http://127.0.0.1:${port}/test/bundle.user.js`);
  console.log(`capture dir: ${dataDir}`);
});
