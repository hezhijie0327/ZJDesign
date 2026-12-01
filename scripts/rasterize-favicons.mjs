// Favicon rasterizer: renders favicons/<product>.svg (the family's single
// source, see generate-favicons.mjs) into each product's PNG suite:
//
//   favicons/png/<product>/icon-192.png           transparent glyph (PWA any)
//   favicons/png/<product>/icon-512.png           transparent glyph (PWA any)
//   favicons/png/<product>/icon-maskable-512.png  warm paper #faf9f6 ground,
//                                                 glyph at the 80% safe zone
//   favicons/png/<product>/apple-touch-icon.png   warm paper ground, 180
//
// Consumed by the family repos (copy + commit): ZJBlog public/, ZJKVM
// public/icons/, ZJSearch searx/static/themes/zjsearch/img/ (Python app —
// assets are committed, provenance = this package).
//
//   node scripts/rasterize-favicons.mjs

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { Resvg } from "@resvg/resvg-js";

const HERE = dirname(fileURLToPath(import.meta.url));
const IN = join(HERE, "..", "favicons");
const OUT = join(IN, "png");

const PAPER = "#faf9f6"; // family warm paper (light) — the maskable/apple ground

const PRODUCTS = ["blog", "kvm", "search", "studio", "design"];

/** Render an SVG string to PNG bytes at the given pixel width. */
function render(svg, width) {
  return new Resvg(svg, { fitTo: { mode: "width", value: width } }).render().asPng();
}

/** Wrap the glyph SVG on a paper ground; `insetPct` scales the glyph into
 *  the centered safe zone (10 = maskable's 10% margin). */
function onPaper(glyphSvg, insetPct = 0) {
  const inner = glyphSvg.replace(/^<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "");
  const inset =
    insetPct > 0
      ? ` x="${insetPct}" y="${insetPct}" width="${100 - insetPct * 2}" height="${100 - insetPct * 2}" viewBox="0 0 100 100"`
      : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <rect width="100" height="100" fill="${PAPER}" />${inset ? `\n  <svg${inset}>${inner}</svg>` : inner}
</svg>
`;
}

mkdirSync(OUT, { recursive: true });
for (const product of PRODUCTS) {
  const glyphSvg = readFileSync(join(IN, `${product}.svg`), "utf8");
  const dir = join(OUT, product);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "icon-192.png"), render(glyphSvg, 192));
  writeFileSync(join(dir, "icon-512.png"), render(glyphSvg, 512));
  writeFileSync(join(dir, "icon-maskable-512.png"), render(onPaper(glyphSvg, 10), 512));
  writeFileSync(join(dir, "apple-touch-icon.png"), render(onPaper(glyphSvg), 180));
  console.log("wrote", dir, "(192 / 512 / maskable-512 / apple-touch-180)");
}
console.log(`\n${PRODUCTS.length} PNG suites rasterized.`);
