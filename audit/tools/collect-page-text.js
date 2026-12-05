/*
 * collect-page-text.js —— 页面文本采集器（在页面里执行，不在 Node 里）
 *
 * 用法（由调用方注入执行）：
 *   <读取本文件全文> + "\n__ocCollectPageText(JSON.stringify(opts))"
 *
 * 返回 JSON 字符串：{ url, lang, title, items:[{ i, section, landmark, tag, en, text, translated }], attrs:[...] }
 *   - en      引擎记录的英文源（node.__ocEn）；未译节点为 null
 *   - text    当前显示的文本（英文模式下就是原文，中文模式下是译文）
 *   - i       文档顺序里的文本节点序号，用来配对「英文页 / 中文页」两次采集
 *
 * 设计说明：引擎只改文本节点值与属性值，不改结构，所以两次加载的 i 可以一一对应；
 * 配对时以 i 为键，en 取英文页的 text，zh 取中文页的 text。
 */
globalThis.__ocCollectPageText = function (optsJson) {
  var opts = {};
  try { opts = JSON.parse(optsJson || "{}"); } catch (e) { opts = {}; }
  var SKIP = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TEMPLATE", "CODE", "PRE", "KBD", "SAMP", "TEXTAREA", "SELECT", "OPTION", "CANVAS", "SVG"]);
  var visible = function (el) {
    if (!el) return false;
    if (typeof el.checkVisibility === "function") return el.checkVisibility();
    var s = getComputedStyle(el);
    return s.display !== "none" && s.visibility !== "hidden";
  };
  var squash = function (s) { return String(s || "").replace(/\s+/g, " ").trim(); };
  var items = [];
  var section = "(页首/无标题)";
  var landmark = "body";
  var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, null);
  var node = walker.nextNode();
  var idx = 0;
  var SKIP_ROOT = "#oc-zh-web-toggle,[data-oc-zh-web-skip],[translate=no]";
  while (node) {
    if (node.nodeType === 1) {
      var tag = node.tagName;
      if (tag === "H1" || tag === "H2" || tag === "H3") {
        var ht = squash(node.innerText || node.textContent);
        if (ht) section = ht.slice(0, 80);
      }
      if (tag === "HEADER" || tag === "FOOTER" || tag === "MAIN" || tag === "NAV" || tag === "ASIDE" || tag === "DIALOG") landmark = tag.toLowerCase();
      node = walker.nextNode();
      continue;
    }
    idx++;
    var el = node.parentElement;
    if (!el || SKIP.has(el.tagName) || (el.closest && el.closest(SKIP_ROOT)) || !visible(el)) { node = walker.nextNode(); continue; }
    var cur = squash(node.nodeValue);
    if (!cur) { node = walker.nextNode(); continue; }
    var en = node.__ocEn !== undefined ? squash(node.__ocEn) : null;
    var translated = node.__ocZh !== undefined && node.__ocZh === node.nodeValue;
    items.push({ i: idx, section: section, landmark: landmark, tag: el.tagName.toLowerCase(), en: en, text: cur, translated: translated });
    node = walker.nextNode();
  }
  var attrs = [];
  var ATTRS = ["title", "placeholder", "aria-label", "alt", "aria-description"];
  var els = document.querySelectorAll("[title],[placeholder],[aria-label],[alt],[aria-description]");
  for (var a = 0; a < els.length; a++) {
    var e = els[a];
    if (e.closest && e.closest("#oc-zh-web-toggle,[data-oc-zh-web-skip]")) continue;
    if (!visible(e)) continue;
    for (var b = 0; b < ATTRS.length; b++) {
      var name = ATTRS[b];
      if (!e.hasAttribute(name)) continue;
      var v = squash(e.getAttribute(name));
      if (!v) continue;
      attrs.push({ section: section, tag: e.tagName.toLowerCase(), name: name, text: v });
    }
  }
  return JSON.stringify({
    url: location.href,
    lang: document.documentElement.lang,
    title: document.title,
    items: items,
    attrs: attrs
  });
};
