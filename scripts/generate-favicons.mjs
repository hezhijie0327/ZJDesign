// Favicon generator: the family's single favicon source (SKILL.md spec —
// skills/zj-brand-favicon). Each product's adopted artwork renders onto the
// shared 100x100 canvas: transparent ground, #F6C84C→#E2A318 diagonal
// gradient, signature anchor dot at (81,81) r8, strokes 10–13 round caps.
// Output: favicons/<product>.svg — byte-stable, committed.
//
// PNG suites (apple-touch / 192 / 512 / maskable) come from
// scripts/rasterize-favicons.mjs, which rasterizes these SVGs.
//
//   node scripts/generate-favicons.mjs

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = join(HERE, "..", "favicons");

/** Per-product artwork: unique gradient id (SKILL.md gotcha) + body
 *  primitives verbatim (≤2 shapes + the anchor dot). */
const FAVICONS = {
  blog: {
    name: "ZJBlog",
    body: `<path d="M 22 22 H 76 L 22 74 H 56" fill="none" stroke="url(#zjBlogGrad)" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" />
  <circle cx="81" cy="81" r="8" fill="#E2A318" />`,
  },
  kvm: {
    name: "ZJKVM",
    body: `<path d="M 78 55 V 27 A 11 11 0 0 0 67 16 H 26 A 11 11 0 0 0 15 27 V 63 A 11 11 0 0 0 26 74 H 60" fill="none" stroke="url(#zjKvmGrad)" stroke-width="10.5" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M 32 37 L 45 45 L 32 53" fill="none" stroke="url(#zjKvmGrad)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" />
  <circle cx="81" cy="81" r="8" fill="#E2A318" />`,
  },
  search: {
    name: "ZJSearch",
    body: `<circle cx="42" cy="42" r="22" fill="none" stroke="url(#zjSearchGrad)" stroke-width="13" />
  <line x1="58" y1="58" x2="68" y2="68" stroke="url(#zjSearchGrad)" stroke-width="13" stroke-linecap="round" />
  <circle cx="81" cy="81" r="8" fill="#E2A318" />`,
  },
  studio: {
    name: "ZJStudio",
    body: `<path d="M 45 14 C 48 34, 58 44, 76 45 C 58 48, 48 58, 45 76 C 42 58, 32 48, 14 45 C 32 44, 42 34, 45 14 Z" fill="url(#zjStudioGrad)" stroke="url(#zjStudioGrad)" stroke-width="4" stroke-linejoin="round" />
  <circle cx="81" cy="81" r="8" fill="#E2A318" />`,
  },
  design: {
    name: "ZJDesign",
    body: `<rect x="18" y="18" width="42" height="64" rx="8" fill="url(#zjDesignGrad)" />
  <rect x="70" y="18" width="14" height="44" rx="7" fill="url(#zjDesignGrad)" />
  <circle cx="81" cy="81" r="8" fill="#E2A318" />`,
  },
};

/** Render the family frame as a standalone SVG string. */
function faviconSvg(product, { name, body }) {
  const grad = `zj${product.charAt(0).toUpperCase()}${product.slice(1)}Grad`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <title>${name}</title>
  <defs>
    <linearGradient id="${grad}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F6C84C" />
      <stop offset="100%" stop-color="#E2A318" />
    </linearGradient>
  </defs>
  ${body}
</svg>
`;
}

mkdirSync(OUT, { recursive: true });
for (const [product, art] of Object.entries(FAVICONS)) {
  const file = join(OUT, `${product}.svg`);
  writeFileSync(file, faviconSvg(product, art));
  console.log("wrote", file);
}
console.log(`\n${Object.keys(FAVICONS).length} favicons generated from the family frame.`);
