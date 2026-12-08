// The CJK audit gate: the family's standing rule is that Chinese lives ONLY
// in the i18n material — the package wordbooks (src/i18n/), the playground
// wordbook (playground/src/lib/i18n/) and the playground demo sample copy
// (playground/src/demos/markdown.tsx, which deliberately demos CJK markdown
// behavior). Every other shipped source (library src, playground, build
// tooling, scripts, favicons, config comments, workflows) is English-only,
// so language can never leak into code the locale system does not own.
// This script enforces it inside `pnpm run lint` (part of the lint gate,
// `pnpm run ci`). Tests are not scanned (asserting zh catalog text and CJK
// markdown parsing is their job) — same policy as ZJBlog's audit-cjk.
//
// Two character classes, two policies:
//   - Han ideographs (\u3400-\u9fff etc.) are ALWAYS a violation outside
//     the allowlist — comments, strings, JSX text, anything.
//   - CJK punctuation (fullwidth forms U+FF01-U+FF5E such as the fullwidth
//     colon and comma, CJK symbols U+3000-U+303F such as corner brackets)
//     is allowed ONLY on regex/code-context lines — pattern data like a
//     regex character class that contains a fullwidth comma is functional,
//     a hardcoded fullwidth colon in a UI label is not.

import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import process from "node:process";

const ROOT_ROOT = process.cwd();

// Explicit dot-path files the ext filter would otherwise skip (walk skips
// dot directories).
const EXTRA_FILES = [
  join(ROOT_ROOT, ".github", "workflows", "release.yml"),
  join(ROOT_ROOT, ".github", "workflows", "deploy-playground.yml"),
];

const ROOTS = [
  join(ROOT_ROOT, "src"),
  join(ROOT_ROOT, "playground"),
  join(ROOT_ROOT, "scripts"),
  join(ROOT_ROOT, "favicons"),
  join(ROOT_ROOT, "tsdown.config.ts"),
  join(ROOT_ROOT, "vitest.config.ts"),
  ...EXTRA_FILES,
  ...process.argv.slice(2),
];

const EXTS = new Set([".ts", ".tsx", ".js", ".mjs", ".cjs", ".css", ".html", ".svg", ".yml", ".jsonc"]);
// Exact filenames scanned regardless of extension.
const EXTRA_NAMES = new Set(EXTRA_FILES.map((file) => file.replaceAll(sep, "/")));

const HAN = /[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/;
const CJK_PUNCT = /[\u3000-\u303f\uff01-\uff5e\uffe0-\uffef]/;
// a CJK-punctuation carrier that reads as pattern data, not display text
const CODE_CONTEXT =
  /(re\.(compile|split|match|sub|search|fullmatch|findall)|\.split\(|\.matchAll\(|\.match\(|\.exec\(|\.test\(|\.replace\(|new RegExp|=\s*\/|===|!==)/;

/** @param {string} relPath @returns {boolean} */
function isAllowlisted(relPath) {
  const path = relPath.replaceAll(sep, "/");
  return (
    path.startsWith("src/i18n/") ||
    path.startsWith("playground/src/lib/i18n/") ||
    path === "playground/src/demos/markdown.tsx" ||
    // the deck template (the zh presentation the playground previews and
    // exports to .pptx) is zh copy by design
    path.startsWith("playground/src/deck/") ||
    path === "playground/src/lib/deckPptx.ts"
  );
}

/** @param {string} path @returns {Generator<string>} */
function* walk(path) {
  const stat = statSync(path);
  if (stat.isFile()) {
    yield path;
    return;
  }
  for (const entry of readdirSync(path)) {
    if (entry === "node_modules" || entry === "dist" || entry.startsWith(".")) {
      continue;
    }
    yield* walk(join(path, entry));
  }
}

const violations = [];
for (const root of ROOTS) {
  let files;
  try {
    files = [...walk(root)];
  } catch {
    console.error(`audit-cjk: cannot walk ${root}`);
    process.exit(2);
  }
  for (const file of files) {
    const rel = relative(ROOT_ROOT, file);
    if (isAllowlisted(rel)) {
      continue;
    }
    if (!EXTS.has(file.slice(file.lastIndexOf("."))) && !EXTRA_NAMES.has(file.replaceAll(sep, "/"))) {
      continue;
    }
    const lines = readFileSync(file, "utf8").split("\n");
    for (const [i, line] of lines.entries()) {
      if (HAN.test(line)) {
        violations.push({ rel, line: i + 1, text: line.trim(), kind: "Han" });
      } else if (CJK_PUNCT.test(line) && !CODE_CONTEXT.test(line)) {
        violations.push({ rel, line: i + 1, text: line.trim(), kind: "CJK punctuation" });
      }
    }
  }
}

if (violations.length > 0) {
  console.error(
    `audit-cjk: ${violations.length} violation(s) — Chinese lives ONLY in the i18n material (src/i18n/, playground/src/lib/i18n/, playground/src/demos/markdown.tsx):\n`,
  );
  for (const v of violations) {
    console.error(`  ${v.kind}  ${v.rel}:${v.line}\n    ${v.text.slice(0, 140)}`);
  }
  process.exit(1);
}
console.log("audit-cjk: clean — no CJK outside the i18n material");
