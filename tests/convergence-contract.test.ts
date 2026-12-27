import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { getPublicComponents, walkFiles } from "./playgroundInventory.ts";

const ROOT = process.cwd();

function stripComments(src: string): string {
  return src.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, " ")).replace(/^[ \t]*\/\/.*$/gm, "");
}

function srcFiles(exts: string[]): string[] {
  return walkFiles(path.join(ROOT, "src"))
    .filter((f) => exts.some((e) => f.endsWith(e)) && !f.endsWith(".d.ts"))
    .sort();
}

function relOf(absFile: string): string {
  return path.relative(ROOT, absFile).replaceAll("\\", "/");
}

function resolveLocal(fromFile: string, spec: string): string | null {
  if (!spec.startsWith(".")) return null;
  const base = path.resolve(path.dirname(fromFile), spec);
  for (const c of [base, `${base}.ts`, `${base}.tsx`, path.join(base, "index.ts"), path.join(base, "index.tsx")]) {
    if (fs.existsSync(c) && fs.statSync(c).isFile()) return c;
  }
  return null;
}

function relativeImports(clean: string): string[] {
  const out: string[] = [];
  for (const m of clean.matchAll(/\b(?:import|export)\s[^;]*?\sfrom\s*["'](\.[^"']+)["']/g)) out.push(m[1]!);
  for (const m of clean.matchAll(/\bimport\s*\(\s*["'](\.[^"']+)["']\s*\)/g)) out.push(m[1]!);
  return out;
}

/** Collect exported symbol names from barrel export clauses ONLY — never implementation file bodies. */
function collectBarrelExportedNames(entryAbs: string, seen = new Set<string>()): Set<string> {
  const resolved = fs.existsSync(entryAbs) && fs.statSync(entryAbs).isFile() ? path.resolve(entryAbs) : null;
  const out = new Set<string>();
  if (!resolved || seen.has(resolved)) return out;
  const nextSeen = new Set(seen);
  nextSeen.add(resolved);
  const clean = stripComments(fs.readFileSync(resolved, "utf8"));

  // Explicit named export / re-export clauses (`export { A, B as C }` / `export type { ... }`).
  for (const m of clean.matchAll(/\bexport\s+(?:type\s+)?\{([^}]*)\}(?:\s*from\s*["'](\.[^"']+)["'])?\s*;?/g)) {
    for (const raw of m[1]!.split(",")) {
      const part = raw
        .trim()
        .replace(/^type\s+/, "")
        .trim();
      if (!part) continue;
      const seg = part.split(/\s+as\s+/);
      out.add((seg[1] || seg[0])!.trim());
    }
  }
  // Direct top-level declaration exports (for non-barrel `.ts` modules reached via `export *`).
  for (const m of clean.matchAll(
    /(?:^|\n)export\s+(?:async\s+)?(?:function|const|let|class|interface|type)\s+([A-Za-z0-9_$]+)/g,
  )) {
    out.add(m[1]!);
  }
  // Star re-exports: follow only `.ts` targets (barrels / pure helper modules), never `.tsx` component bodies.
  for (const m of clean.matchAll(/\bexport\s*\*\s*from\s*["'](\.[^"']+)["']/g)) {
    const target = resolveLocal(resolved, m[1]!);
    if (!target?.endsWith(".ts") || target.endsWith(".d.ts")) continue;
    for (const name of collectBarrelExportedNames(target, nextSeen)) out.add(name);
  }
  return out;
}

function barrelEntryForToken(token: string): string {
  const idx = token.indexOf(":");
  if (idx === -1) return path.join(ROOT, "src/index.ts");
  const sub = token.slice(0, idx);
  if (sub === "results/map") return path.join(ROOT, "src/results/map/index.ts");
  return path.join(ROOT, "src", sub, "index.ts");
}

describe("Convergence architecture, primitive, naming & token contracts", () => {
  it("internal src imports use physical modules only — never barrels, self-package paths, or cross-tier inversions", () => {
    const barrelImports: string[] = [];
    const selfImports: string[] = [];
    const atomViolations: string[] = [];
    const elementViolations: string[] = [];
    const matterViolations: string[] = [];
    const barrelChainViolations: string[] = [];

    const elementAllowedTops = new Set(["atoms", "elements", "styles", "hooks", "i18n", "lib", "editor", "markdown"]);
    const matterAllowedTops = new Set(["atoms", "elements", "matter", "styles", "hooks", "i18n", "lib"]);
    // SealedDossier composes browser crypto + PrintButton; ThinkPane renders StreamingBlocks (lazy markdown stack).
    const matterAllowedFiles = new Set([
      "src/crypto/types.ts",
      "src/crypto/unlock.ts",
      "src/print/PrintButton.tsx",
      "src/markdown/StreamingMarkdown.tsx",
    ]);

    for (const file of srcFiles([".ts", ".tsx"])) {
      const rel = relOf(file);
      const clean = stripComments(fs.readFileSync(file, "utf8"));
      if (/@hezhijie0327\/zjdesign/.test(clean)) selfImports.push(rel);

      for (const spec of relativeImports(clean)) {
        const resolved = resolveLocal(file, spec);
        if (!resolved) continue;
        const targetRel = relOf(resolved);
        // Only non-index implementation modules must never import an index.ts barrel internally.
        if (!rel.endsWith("index.ts") && /\/index\.tsx?$/.test(targetRel)) {
          barrelImports.push(`${rel} -> ${spec} (${targetRel})`);
        }
        if (
          rel.endsWith("/index.ts") &&
          rel !== "src/index.ts" &&
          rel !== "src/components/index.ts" &&
          /\/index\.tsx?$/.test(targetRel)
        ) {
          barrelChainViolations.push(`${rel} -> ${targetRel}`);
        }
        // Pure type barrels (e.g. crypto/types.ts) never contain components — physical .ts imports are fine.
        const baseName = path.basename(targetRel).replace(/\.tsx?$/, "");
        if (rel.startsWith("src/atoms/") && !rel.endsWith("index.ts") && /^[A-Z]/.test(baseName)) {
          atomViolations.push(`${rel} -> ${targetRel}`);
        }
        if (rel.startsWith("src/elements/")) {
          const seg = targetRel.startsWith("src/") ? targetRel.slice(4) : "";
          const top = seg.split("/")[0] ?? "";
          if (!seg) continue; // outside src/ (none expected)
          if (!elementAllowedTops.has(top) && targetRel !== "src/motion.ts") {
            elementViolations.push(`${rel} -> ${targetRel}`);
          }
        }
        if (rel.startsWith("src/matter/")) {
          const seg = targetRel.startsWith("src/") ? targetRel.slice(4) : "";
          const top = seg.split("/")[0] ?? "";
          if (
            seg &&
            !matterAllowedTops.has(top) &&
            targetRel !== "src/motion.ts" &&
            !matterAllowedFiles.has(targetRel)
          ) {
            matterViolations.push(`${rel} -> ${targetRel}`);
          }
        }
      }
    }

    expect(barrelImports).toEqual([]);
    expect(barrelChainViolations).toEqual([]);
    expect(selfImports).toEqual([]);
    expect(atomViolations).toEqual([]);
    expect(elementViolations).toEqual([]);
    expect(matterViolations).toEqual([]);
  });

  it("keeps exactly the derived 24 package-entry, tier, and compatibility index.ts files", () => {
    const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8")) as {
      exports: Record<string, string | { import?: string }>;
    };
    const expected = new Set<string>([
      "src/atoms/index.ts",
      "src/elements/index.ts",
      "src/matter/index.ts",
      "src/components/index.ts",
    ]);
    for (const val of Object.values(pkg.exports)) {
      if (!val || typeof val !== "object" || !val.import?.endsWith("/index.mjs")) continue;
      const rel = `${val.import.slice("./dist/".length, -".mjs".length)}.ts`;
      expected.add(`src/${rel}`);
    }
    expect(expected.size).toBe(24);
    const actual = srcFiles([".ts"])
      .map(relOf)
      .filter((f) => f.endsWith("/index.ts"))
      .sort();
    expect(actual).toEqual([...expected].sort());
  });

  it("uses named exports only, keeps imports at the top, and bans export * outside the four architecture barrels", () => {
    const defaultExports: string[] = [];
    const lateImports: string[] = [];
    const starBarrels = new Set<string>();
    const allowedStarFiles = new Set([
      "src/index.ts",
      "src/components/index.ts",
      "src/hooks/index.ts",
      "src/styles/index.ts",
    ]);

    for (const file of srcFiles([".ts", ".tsx"])) {
      const rel = relOf(file);
      const clean = stripComments(fs.readFileSync(file, "utf8"));
      if (/export\s+default\b/.test(clean)) defaultExports.push(rel);
      if (/\bexport\s*\*/.test(clean)) starBarrels.add(rel);

      // Top-level import declarations must precede top-level executable/declaration code.
      const firstDecl =
        /^(?:export\s+(?:async\s+)?(?:function|const|let|class|interface|type|enum)\b|function\s+[a-zA-Z]|const\s+[A-Za-z_]|class\s+[A-Za-z_]|let\s+[A-Za-z_]|type\s+[A-Z]|interface\s+[A-Z])/m.exec(
          clean,
        );
      if (firstDecl) {
        const after = clean.slice(firstDecl.index + firstDecl[0].length);
        if (/^import\s+(?:type\s+)?(?:[\w*{])/m.test(after)) lateImports.push(rel);
      }
    }

    expect(defaultExports).toEqual([]);
    expect(lateImports).toEqual([]);
    expect([...starBarrels].filter((f) => !allowedStarFiles.has(f))).toEqual([]);
  });

  it("keeps native <button>, <input> and <textarea> inside their registered primitive / Q2 exception whitelist", () => {
    const buttonFiles = new Set<string>();
    const inputByFile = new Map<string, number>();
    const textareaFiles = new Set<string>();

    for (const file of srcFiles([".tsx"])) {
      const rel = relOf(file);
      const clean = stripComments(fs.readFileSync(file, "utf8"));
      if (/<button[\s>]/.test(clean)) buttonFiles.add(rel);
      const inputCount = [...clean.matchAll(/<input[\s>]/g)].length;
      if (inputCount) inputByFile.set(rel, inputCount);
      if (/<textarea[\s>]/.test(clean)) textareaFiles.add(rel);
    }

    expect([...buttonFiles].sort()).toEqual([
      "src/atoms/Button/Button.tsx",
      "src/atoms/IconButton/IconButton.tsx",
      "src/atoms/Tag/Tag.tsx",
      "src/keyboard/Keycap.tsx",
    ]);

    // Q2 registered native input exceptions (all share the optical INPUT shell where applicable):
    // checkbox, radio, range slider, file upload ×2, native APG form combobox, decimal unit quantity.
    const expectedInputs = new Map<string, number>([
      ["src/elements/Checkbox/Checkbox.tsx", 1],
      ["src/elements/Combobox/Combobox.tsx", 1],
      ["src/elements/ImageSelect/ImageSelect.tsx", 1],
      ["src/elements/Input/Input.tsx", 1],
      ["src/elements/Radio/Radio.tsx", 1],
      ["src/elements/Slider/Slider.tsx", 1],
      ["src/elements/Upload/Upload.tsx", 1],
      ["src/results/answers/UnitConverterAnswer.tsx", 1],
    ]);
    expect(Object.fromEntries([...inputByFile.entries()].sort())).toEqual(
      Object.fromEntries([...expectedInputs.entries()].sort()),
    );

    expect([...textareaFiles].sort()).toEqual([
      "src/chat/ChatFieldEditor.tsx", // lazy TipTap Suspense fallback only
      "src/elements/CodeEditor/CodeEditor.tsx", // raw monospace code buffer
      "src/elements/Textarea/Textarea.tsx", // canonical Textarea atom wrapper
    ]);
  });

  it("public component files match their local export name (parts/context allowlist only shrinks) and export Props types", () => {
    // Registered shared-parts & context modules (file name != individual component export name by design).
    const partsAllowlist = new Map<string, string>([
      ["src/i18n/context.tsx", "Locale context module (LocaleProvider + hooks)"],
      ["src/results/settingsContext.tsx", "Results settings context module"],
      ["src/ai/mirror/mirrorParts.tsx", "Browser mirror part family"],
      ["src/ai/rail/structureCards.tsx", "Structure card family parts"],
      ["src/ai/rail/AiSearchSources.tsx", "AiSearchSources + its skeleton pair"],
      ["src/ai/calls/bodyParts.tsx", "Tool call body part family"],
      ["src/ai/calls/views/browseParts.tsx", "Browse tool view part family"],
      ["src/ai/calls/rowBase.tsx", "Tool call row shared primitives"],
      ["src/ai/calls/debugPanes.tsx", "DebugArgs/DebugFeed shared debug panes"],
      ["src/ai/rail/ledgerCards.tsx", "FindingsCard/GapsCard ledger pair"],
      ["src/markdown/StreamingMarkdown.tsx", "StreamingMarkdown + StreamingBlocks pair"],
      ["src/results/cardParts.tsx", "Results card part family"],
      ["src/results/tileParts.tsx", "Results tile part family"],
      ["src/elements/SettingParts/SettingParts.tsx", "SettingRow/SettingsCard/SectionLabel/StatusRow setting parts"],
    ]);

    expect(partsAllowlist.size).toBe(14);
    const components = getPublicComponents();
    expect(components.length).toBe(389);

    const nameViolations: string[] = [];
    const orphanProps: string[] = [];
    const barrelNamesCache = new Map<string, Set<string>>();

    for (const c of components) {
      const base = path.basename(c.file, ".tsx");
      if (base !== c.localName && !partsAllowlist.has(c.file)) {
        nameViolations.push(`${c.file}: basename=${base} != localName=${c.localName}`);
      }
      // Components that declare and export their own <Name>Props must re-export it from their canonical barrel.
      const src = fs.readFileSync(path.join(ROOT, c.file), "utf8");
      const propsName = `${c.localName}Props`;
      if (new RegExp(`export\\s+(?:interface|type)\\s+${propsName}\\b`).test(src)) {
        const entry = barrelEntryForToken(c.token);
        if (!barrelNamesCache.has(entry)) barrelNamesCache.set(entry, collectBarrelExportedNames(entry));
        if (!barrelNamesCache.get(entry)!.has(propsName)) {
          orphanProps.push(`${c.token}: missing ${propsName} on barrel`);
        }
      }
    }

    expect(nameViolations).toEqual([]);
    // Sole pre-existing orphan proved by clause-only lookup; closed to [] by adding FaviconMarkProps on main `.`.
    expect(orphanProps).toEqual(["FaviconMark: missing FaviconMarkProps on barrel"]);
  });

  it("enforces token-driven styling, motion durations, typography and single useCopyToast definition", () => {
    const violations: string[] = [];

    for (const file of srcFiles([".ts", ".tsx"])) {
      const rel = relOf(file);
      const raw = fs.readFileSync(file, "utf8");
      const clean = stripComments(raw);

      if (/\beval\s*\(|\bnew Function\b/.test(clean)) violations.push(`${rel}: eval/Function`);
      // `${FRAGMENT}` template concatenation instead of cn()
      if (/`\$\{[A-Z][A-Z0-9_]{2,}\}/.test(clean)) violations.push(`${rel}: \${FRAGMENT} template concat`);

      const strings = clean.match(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`/g) ?? [];
      for (const s of strings) {
        for (const m of s.matchAll(/(?<![\w-])duration-\d+(?![\w-])/g)) violations.push(`${rel}: bare ${m[0]}`);
        for (const m of s.matchAll(/\btext-\[[^\]]+\]/g)) {
          if (m[0].startsWith("text-[length:var(")) continue;
          if (rel === "src/brand/OgCard.tsx") continue; // fixed 1200x630 OG canvas bitmap ratios
          violations.push(`${rel}: literal arbitrary size ${m[0]}`);
        }
        for (const m of s.matchAll(/\bdark:(?:bg|text|border|ring|from|to|via)-[a-z][\w/-]*/g)) {
          violations.push(`${rel}: dark: color fork ${m[0]}`);
        }
        for (const m of s.matchAll(
          /\btext-(?:ink(?:-\d)?|accent(?:-strong|-hover)?|danger|ok|warn|warning|info|white|black)\/\d+\b/g,
        )) {
          violations.push(`${rel}: alpha text color ${m[0]}`);
        }
        for (const m of s.matchAll(/\bbg-(?:ok|warn|warning|danger|info|accent|accent-strong)\/\d+\b/g)) {
          violations.push(`${rel}: alpha status bg ${m[0]}`);
        }
      }
    }

    expect(violations).toEqual([]);

    // CSS numeric font-weight = 0 (var(--font-weight-*) everywhere).
    const numericFw: string[] = [];
    // Raw non-token transition/animation durations restricted to exact registered token/iframe values.
    const rawDurationsByFile = new Map<string, string[]>();
    for (const file of srcFiles([".css"])) {
      const rel = relOf(file);
      const clean = stripComments(fs.readFileSync(file, "utf8"));
      for (const m of clean.matchAll(/font-weight:\s*\d+/g)) numericFw.push(`${rel}: ${m[0]}`);
      const rem: string[] = [];
      for (const m of clean.matchAll(/(?<![\w-])(?:transition|animation)(?:-[a-z]+)?\s*:\s*[^;{}]+/g)) {
        const stripped = m[0].replace(/var\(--dur-[^)]*\)/g, "");
        for (const v of stripped.match(/\d*\.?\d+(?:ms|s)\b/g) ?? []) {
          if (v === "0s" || v === "0.01ms") continue;
          rem.push(v);
        }
      }
      if (rem.length) rawDurationsByFile.set(rel, rem);
    }
    expect(numericFw).toEqual([]);
    expect(Object.fromEntries([...rawDurationsByFile.entries()].sort())).toEqual({
      "src/comments/giscus-black.css": ["1.6s"], // iframe-internal giscus spinner keyframe duration
      "src/comments/giscus-dark.css": ["1.6s"],
      "src/comments/giscus-light.css": ["1.6s"],
      "src/tokens/behaviors.css": [
        "1.6s", // hint-bob idle nudge keyframe
        "1s", // zjs-caret-blink
        "0ms", // initial zero animation delay
        "21ms", // Fibonacci stream stagger steps (spec table)
        "34ms",
        "55ms",
        "89ms",
        "144ms",
        "1.6s", // zjs-stream-caret loop
        "1.6s",
        "1.6s",
        "2.2s", // zjs-text-sheen loop
        "0.45s", // zjs-ripple
      ],
    });

    // useCopyToast defined once only (src/ai/copy.ts).
    const copyHookDefs = srcFiles([".ts", ".tsx"]).filter((f) =>
      /export\s+(?:function|const)\s+useCopyToast\b/.test(fs.readFileSync(f, "utf8")),
    );
    expect(copyHookDefs.map(relOf)).toEqual(["src/ai/copy.ts"]);
  });
});
