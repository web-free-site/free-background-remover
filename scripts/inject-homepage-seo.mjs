#!/usr/bin/env node
/**
 * Injects homepage SEO guide + FAQ into built index.html and syncs JSON-LD in dist.
 */
import fs from "node:fs";
import path from "node:path";
import {
  buildHomepageSeoHtml,
  buildFaqJsonLd,
  WEB_APPLICATION_JSON_LD,
  HOMEPAGE_SEO_STYLES,
  HOME_TITLE,
  HOME_DESCRIPTION,
} from "../content/homepage-seo.mjs";

function wranglerAssetDir() {
  for (const name of ["wrangler.toml", "wrangler.jsonc", "wrangler.json"]) {
    if (!fs.existsSync(name)) continue;
    const t = fs.readFileSync(name, "utf8");
    const m = t.match(/directory\s*=\s*"([^"]+)"/) || t.match(/"directory"\s*:\s*"([^"]+)"/);
    if (m) return path.resolve(m[1]);
  }
  return path.resolve("dist");
}

const target = process.argv[2] ? path.resolve(process.argv[2]) : path.join(wranglerAssetDir(), "index.html");

if (!fs.existsSync(target)) {
  console.error(`inject-homepage-seo: missing ${target}`);
  process.exit(1);
}

let html = fs.readFileSync(target, "utf8");

const seoBlock = buildHomepageSeoHtml();
const rootOpen = html.match(/<div id="root">\s*/);
if (!rootOpen) {
  console.error("inject-homepage-seo: could not find <div id=\"root\">");
  process.exit(1);
}

const insertAt = rootOpen.index + rootOpen[0].length;
if (!html.includes("homepage-seo-guide")) {
  html = html.slice(0, insertAt) + "\n" + seoBlock + "\n" + html.slice(insertAt);
}

if (!html.includes("homepage-seo-styles")) {
  html = html.replace(
    "</head>",
    `<style id="homepage-seo-styles">${HOMEPAGE_SEO_STYLES}</style>\n</head>`,
  );
}

html = html.replace(/<title>[^<]*<\/title>/, `<title>${HOME_TITLE}</title>`);
html = html.replace(
  /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
  `<meta name="description" content="${HOME_DESCRIPTION.replace(/"/g, "&quot;")}" />`,
);

const webAppScript = `<script type="application/ld+json">\n${JSON.stringify(WEB_APPLICATION_JSON_LD, null, 2)}\n    </script>`;
const faqScript = `<script type="application/ld+json">\n${JSON.stringify(buildFaqJsonLd(), null, 2)}\n    </script>`;

/** Replace only the script block that contains the given @type (avoids cross-script greedy matches). */
function replaceJsonLdByType(html, type, replacement) {
  return html.replace(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,
    (full, jsonBody) => {
      try {
        const data = JSON.parse(jsonBody);
        if (data["@type"] === type) return replacement;
      } catch {
        /* keep block */
      }
      return full;
    },
  );
}

html = replaceJsonLdByType(html, "FAQPage", faqScript);
html = replaceJsonLdByType(html, "WebApplication", webAppScript);
if (!html.includes('"@type": "WebApplication"')) {
  html = html.replace(
    /<meta name="twitter:card" content="summary_large_image" \/>/,
    `<meta name="twitter:card" content="summary_large_image" />\n    ${webAppScript}`,
  );
}

fs.writeFileSync(target, html);
console.log(`inject-homepage-seo: updated ${target}`);