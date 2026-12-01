// Favicon generator: renders every product's favicon.svg from the family
// frame (ICON-FAMILY.md golden geometry) — the single source for all
// product favicons. Output: favicons/<product>.svg (a static wrapper SVG
// with the gradient inlined; drop into each product's public/).
//
//   node scripts/generate-favicons.mjs
//
// PNG rasters (apple-touch / 192 / 512 / maskable) stay with each product's
// own raster pipeline (e.g. ZJKVM scripts/generate-icons.mjs) — feed them
// the generated SVG.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { GLYPHS } from "../src/brand/glyphs.ts";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = join(HERE, "..", "favicons");

/** Render the family frame as a standalone SVG string. */
function faviconSvg(glyph) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-8 -8 116 116">
  <defs>
    <linearGradient id="zj-gold" gradientUnits="userSpaceOnUse" x1="10" y1="10" x2="92" y2="92">
      <stop offset="0" stop-color="#f5c84c"/>
      <stop offset="1" stop-color="#e09f0a"/>
    </linearGradient>
  </defs>
  <path d="${glyph}" fill="none" stroke="url(#zj-gold)" stroke-linecap="round" stroke-linejoin="round" stroke-width="14"/>
  <circle cx="85" cy="85" r="7" fill="url(#zj-gold)"/>
</svg>
`;
}

mkdirSync(OUT, { recursive: true });
for (const [product, glyph] of Object.entries(GLYPHS)) {
  const file = join(OUT, `${product}.svg`);
  writeFileSync(file, faviconSvg(glyph));
  console.log("wrote", file);
}
console.log(`\n${Object.keys(GLYPHS).length} favicons generated from the family frame.`);
