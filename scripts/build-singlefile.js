#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const DIST_DIR = path.join(ROOT, "dist");
const OUT_FILE = path.join(DIST_DIR, "itep-mastery-offline.html");

function readUtf8(relPath) {
  return fs.readFileSync(path.join(ROOT, relPath), "utf8").replace(/^\uFEFF/, "");
}

function escapeInlineScript(js) {
  return js.replace(/<\/script>/gi, "<\\/script>");
}

let html = readUtf8("index.html");

// Inline local stylesheet
const cssLinkRe = /<link\s+rel="stylesheet"\s+href="([^"]+)"\s*\/?>/gi;
html = html.replace(cssLinkRe, (match, href) => {
  if (/^https?:\/\//i.test(href)) {
    throw new Error(`External stylesheet forbidden: ${href}`);
  }
  const css = readUtf8(href);
  return `<style>\n/* Inlined: ${href} */\n${css}\n</style>`;
});

// Inline local scripts
const scriptRe = /<script\s+src="([^"]+)"><\/script>/gi;
let inlinedCount = 0;
html = html.replace(scriptRe, (match, src) => {
  if (/^https?:\/\//i.test(src)) {
    throw new Error(`External script forbidden: ${src}`);
  }
  const js = escapeInlineScript(readUtf8(src));
  inlinedCount++;
  return `<script>\n/* Inlined: ${src} */\n${js}\n</script>`;
});

// Safety check: zero external script src or stylesheet links
if (/<script[^>]+src=["']https?:\/\//i.test(html)) {
  throw new Error("Output contains forbidden external <script src>.");
}
if (/<link[^>]+rel=["']stylesheet["'][^>]+href=["']https?:\/\//i.test(html)) {
  throw new Error("Output contains forbidden external stylesheet <link>.");
}

fs.mkdirSync(DIST_DIR, { recursive: true });
fs.writeFileSync(OUT_FILE, html, "utf8");

const kb = (Buffer.byteLength(html, "utf8") / 1024).toFixed(1);
console.log(`Built ${path.relative(ROOT, OUT_FILE)} (${kb} KB, ${inlinedCount} scripts inlined, 0 external deps).`);
