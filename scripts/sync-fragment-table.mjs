// Regenerates the canonical FRAGMENT_TABLE block in DESIGN.md §3 from the
// runtime string exports of src/styles/fragments.ts. Run after adding or editing
// fragments (tokens-contract.test.tsx asserts every export appears in the table).
//   node scripts/sync-fragment-table.mjs

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as fragments from "../src/styles/fragments.ts";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const target = join(ROOT, "DESIGN.md");
const entries = Object.entries(fragments)
  .filter((pair) => typeof pair[1] === "string")
  .map(([k, v]) => [`\`${k}\``, `\`${String(v).replaceAll("|", "\\|")}\``])
  .sort(([a], [b]) => a.localeCompare(b));

const keyW = Math.max("Fragment".length, ...entries.map(([k]) => k.length));
const valW = Math.max("Value".length, ...entries.map(([, v]) => v.length));
const row = (a, b) => `| ${a.padEnd(keyW)} | ${b.padEnd(valW)} |`;
const table = [
  row("Fragment", "Value"),
  `| ${"-".repeat(keyW)} | ${"-".repeat(valW)} |`,
  ...entries.map(([k, v]) => row(k, v)),
].join("\n");

const md = readFileSync(target, "utf8");
const startMarker = "<!-- FRAGMENT_TABLE:START -->";
const endMarker = "<!-- FRAGMENT_TABLE:END -->";
const s = md.indexOf(startMarker);
const e = md.indexOf(endMarker);
if (s < 0 || e < s) throw new Error("FRAGMENT_TABLE markers missing in DESIGN.md");

const updated = `${md.slice(0, s + startMarker.length)}\n\nThe canonical list of every string fragment exported by \`src/styles/fragments.ts\` (regenerated via \`node scripts/sync-fragment-table.mjs\`; the package contract test asserts every export appears between these markers). Values are the exact runtime strings after \`cn()\` merging:\n\n${table}\n\n${md.slice(e)}`;
writeFileSync(target, updated);
console.log(`wrote DESIGN.md §3 FRAGMENT_TABLE (${entries.length} fragments)`);
