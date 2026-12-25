// Favicon generator: the family's single favicon source (SKILL.md spec —
// skills/zj-brand-favicon). Artwork primitives live in src/brand/familyMarks.ts
// and serialize through src/brand/familyMarkSvg.ts — the SAME data the React
// FamilyMark component renders, so inline brand marks and favicon files can
// never drift apart.
// Outputs (committed):
//   favicons/<product>.svg                    package canonical SVGs
//   playground/public/favicons/<product>.svg  playground static copies
//   playground/public/favicon.svg             playground tab icon (design)
// PNG suites come from scripts/rasterize-favicons.mjs.
//
//   node scripts/generate-favicons.mjs

import { copyFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { familyMarkSvg } from "../src/brand/familyMarkSvg.ts";
import { FAMILY_MARK_KEYS } from "../src/brand/familyMarks.ts";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..");
const OUT = join(ROOT, "favicons");
const PUBLIC_OUT = join(ROOT, "playground", "public", "favicons");

mkdirSync(OUT, { recursive: true });
mkdirSync(PUBLIC_OUT, { recursive: true });

for (const product of FAMILY_MARK_KEYS) {
  const file = join(OUT, `${product}.svg`);
  writeFileSync(file, familyMarkSvg(product));
  copyFileSync(file, join(PUBLIC_OUT, `${product}.svg`));
  console.log("wrote", file);
}
copyFileSync(join(OUT, "design.svg"), join(ROOT, "playground", "public", "favicon.svg"));

console.log(`\n${FAMILY_MARK_KEYS.length} favicons generated from familyMarks.ts (+ playground public copies).`);
