const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");
const base = "https://opencode.ai";
const outFile = path.join(root, "data", "js-strings.json");

async function text(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return await r.text();
}

function unescape(s) {
  return s.replace(/\\(?:u\{([0-9a-f]+)\}|u([0-9a-f]{4})|x([0-9a-f]{2})|n|r|t|b|f|v|0|\\)/gi, (m, cp, u4, x2) => {
    if (cp) return String.fromCodePoint(parseInt(cp, 16));
    if (u4) return String.fromCharCode(parseInt(u4, 16));
    if (x2) return String.fromCharCode(parseInt(x2, 16));
    return { n: "\n", r: "\r", t: "\t", b: "\b", f: "\f", v: "\v", "0": "\0", "\\": "\\" }[m.slice(1)] ?? m;
  });
}

function extract(src) {
  const set = new Set();
  const re = /(?<![\w$])(?:`((?:[^`\\]|\\.)*)`|"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)')/g;
  let m;
  while ((m = re.exec(src))) {
    const raw = m[1] ?? m[2] ?? m[3];
    if (raw == null) continue;
    const s = unescape(raw);
    if (s.length < 2 || s.length > 220) continue;
    if (!/[A-Za-z]{2}/.test(s)) continue;
    if (!/[ A-Za-z]/.test(s)) continue;
    if (/^[a-z0-9_-]+$/.test(s)) continue;
    if (/^(?:https?:|\/|\.\/|\.\.\/|data:|mailto:)/.test(s)) continue;
    if (/^[A-Za-z0-9_$]+\(.*\)$/.test(s)) continue;
    if (/[{}<>]/.test(s) && !/[ A-Za-z]{3}/.test(s.replace(/[{}]/g, ""))) continue;
    if (/\b(?:function|return|const|let|var|import|export|document|window|=>)\b/.test(s)) continue;
    if (/^[a-z-]+(?: [a-z-]+)*$/.test(s) && !/^(?:just now|last used|sign in|log in|sign out|learn more|read more|show more|see all|view all|add credit|add credits)$/i.test(s)) continue;
    set.add(s);
  }
  return [...set];
}

(async () => {
  const seeds = ["/console/", "/console/assets/index-CZIcftOx.js", "/console/assets/shell-0m9sT68M.js"];
  const assets = new Set();
  for (const s of seeds) {
    const src = await text(base + s);
    for (const m of src.matchAll(/assets\/[A-Za-z0-9_.-]+\.js/g)) assets.add(m[0]);
  }
  // Also the preload list in HTML may contain assets not in shell map.
  const html = await text(base + "/console/");
  for (const m of html.matchAll(/\/console\/(assets\/[A-Za-z0-9_.-]+\.js)/g)) assets.add(m[1]);
  const list = [...assets].sort();
  console.log("assets", list.length);

  const results = [];
  const failures = [];
  let done = 0;
  const queue = list.slice();
  async function worker() {
    while (queue.length) {
      const a = queue.shift();
      const url = base + "/console/" + a;
      try {
        const src = await text(url);
        const strings = extract(src);
        if (strings.length) results.push({ asset: a, strings });
      } catch (e) {
        failures.push({ asset: a, error: String(e.message || e) });
      }
      done++;
      if (done % 25 === 0) console.log("done", done, "/", list.length);
    }
  }
  await Promise.all(Array.from({ length: 8 }, worker));
  const all = new Map();
  for (const { asset, strings } of results) {
    for (const s of strings) {
      if (!all.has(s)) all.set(s, []);
      all.get(s).push(asset);
    }
  }
  const payload = {
    generatedAt: new Date().toISOString(),
    assetCount: list.length,
    stringCount: all.size,
    failures,
    strings: [...all.entries()].map(([text, assets]) => ({ text, assets })).sort((a, b) => a.text.localeCompare(b.text)),
  };
  fs.writeFileSync(outFile, JSON.stringify(payload, null, 2), "utf8");
  console.log("written", outFile, "strings", all.size, "failures", failures.length);
})();
