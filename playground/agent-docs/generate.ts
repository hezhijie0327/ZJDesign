// Pure Node-safe generator for ZJDesign machine-readable agent docs.
// Never imports demos.ts (which uses import.meta.glob); parses the registry statically
// using the proven getRegistryRoutes pattern and reads pure-data wordbooks/tokens.

import fs from "node:fs";
import path from "node:path";
import { DEMO_COMPONENTS } from "../src/lib/demoComponents.ts";
import { EN } from "../src/lib/i18n/en.ts";
import { AGENT_DOC_CATEGORIES, categoryForGroup } from "./categories.ts";
import { codeSpan, mdTableCell, serializeCuratedSections } from "./curated.ts";
import type { AgentDocCategory, CuratedRouteDocData, GenerateAgentDocsOptions, GeneratedAgentFile } from "./types.ts";

const EN_MAP: Readonly<Record<string, string>> = EN;
const PACKAGE_NAME = "@hezhijie0327/zjdesign";
const GITHUB_REPO = "https://github.com/hezhijie0327/ZJDesign";

const MARKDOWN_TYPE = "text/markdown; charset=utf-8";
const TEXT_TYPE = "text/plain; charset=utf-8";

export interface ParsedDemoRoute {
  groupId: string;
  groupNameKey: string;
  groupLabel: string;
  demoId: string;
  route: string;
  title: string;
  titleKey: string;
  localizedTitle: string;
  descKey: string;
  description: string;
  file: string;
  exportName: string;
  subpath: string;
}

export interface ParsedRegistry {
  routes: ParsedDemoRoute[];
  subpathsByGroup: Record<string, string>;
}

export function findRepoRoot(explicit?: string): string {
  if (explicit) {
    const abs = path.resolve(explicit);
    if (fs.existsSync(path.join(abs, "playground/src/lib/demos.ts"))) return abs;
    throw new Error(`agent-docs: not a ZJDesign repo root: ${abs}`);
  }
  let dir = path.resolve(process.cwd());
  for (let i = 0; i < 8; i++) {
    if (fs.existsSync(path.join(dir, "playground/src/lib/demos.ts")) && fs.existsSync(path.join(dir, "package.json"))) {
      return dir;
    }
    const parent = path.dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }
  throw new Error("agent-docs: could not locate ZJDesign repository root from cwd");
}

function lastMatch(source: string, re: RegExp): string | undefined {
  const matches = [...source.matchAll(re)];
  return matches.at(-1)?.[1];
}

/** Static parser over RAW_GROUPS and GROUP_SUBPATHS in demos.ts (never executes import.meta.glob). */
export function parseDemoRegistry(demosSource: string): ParsedRegistry {
  const rawStart = demosSource.indexOf("const RAW_GROUPS");
  if (rawStart === -1) throw new Error("agent-docs: const RAW_GROUPS not found in demos.ts");
  const subStart = demosSource.indexOf("const GROUP_SUBPATHS");
  const endMarker = subStart !== -1 ? subStart : demosSource.indexOf("export const GROUPS");
  const body = demosSource.slice(rawStart, endMarker !== -1 ? endMarker : undefined);

  const groupSubpaths: Record<string, string> = {};
  if (subStart !== -1) {
    const subEnd = demosSource.indexOf("};", subStart);
    const subBody = demosSource.slice(subStart, subEnd !== -1 ? subEnd : undefined);
    for (const m of subBody.matchAll(/["']?([a-zA-Z0-9_-]+)["']?\s*:\s*"([^"]+)"/g)) {
      if (m[1] && m[2]) groupSubpaths[m[1]] = m[2];
    }
  }

  const groupRe = /\{\s*id:\s*"([^"]+)",\s*nameKey:\s*"([^"]+)",\s*demos:\s*\[/g;
  const headers = [...body.matchAll(groupRe)];
  const routes: ParsedDemoRoute[] = [];

  for (let i = 0; i < headers.length; i++) {
    const header = headers[i];
    if (!header || header[1] === undefined || header[2] === undefined) continue;
    const groupId = header[1];
    const nameKey = header[2];
    const blockStart = header.index ?? 0;
    const nextHeader = headers[i + 1];
    const blockEnd = nextHeader?.index ?? body.length;
    const block = body.slice(blockStart, blockEnd);

    const demoCalls = [...block.matchAll(/component:\s*demo\(\s*"([^"]+)"\s*,\s*"([^"]+)"\s*\)/g)];
    const idMatches = [...block.matchAll(/(?:^|\n)\s*id:\s*"([^"]+)",/g)];

    for (let j = 0; j < demoCalls.length; j++) {
      const call = demoCalls[j];
      if (!call || call[1] === undefined || call[2] === undefined) continue;
      const idx = call.index ?? 0;
      const before = block.slice(0, idx);
      const idMatch = idMatches[j];
      const id =
        (idMatches.length === demoCalls.length && idMatch?.[1] ? idMatch[1] : undefined) ??
        lastMatch(before, /\bid:\s*"([^"]+)"/g);
      const nextIdMatch = idMatches.length === demoCalls.length ? idMatches[j + 1] : undefined;
      const sliceStart = idMatch?.index ?? 0;
      const sliceEnd = nextIdMatch?.index ?? idx;
      const entrySlice = block.slice(sliceStart, Math.max(sliceEnd, idx + 1));

      const title = lastMatch(before, /\btitle:\s*"([^"]+)"/g) ?? id ?? "";
      const titleKey = lastMatch(before, /\btitleKey:\s*[`"]([^`"]+)[`"]/g) ?? "";
      const descKey = lastMatch(before, /\bdescKey:\s*"([^"]+)"/g) ?? "";
      const subpathOverride = lastMatch(entrySlice, /\bsubpath:\s*"([^"]+)"/g);
      if (!id || !titleKey || !descKey) {
        throw new Error(`agent-docs: incomplete entry at ${groupId}/${id ?? "?"} in demos.ts`);
      }
      const localizedTitle = EN_MAP[titleKey] ?? title;
      const description = EN_MAP[descKey] ?? "";
      if (!description.trim()) throw new Error(`agent-docs: empty EN description for ${descKey}`);
      const subpath = subpathOverride ?? groupSubpaths[groupId] ?? ".";

      routes.push({
        groupId,
        groupNameKey: nameKey,
        groupLabel: EN_MAP[nameKey] ?? groupId,
        demoId: id,
        route: `${groupId}/${id}`,
        title,
        titleKey,
        localizedTitle,
        descKey,
        description,
        file: call[1],
        exportName: call[2],
        subpath,
      });
    }
  }

  if (routes.length === 0) throw new Error("agent-docs: parsed zero routes from demos.ts");
  return { routes, subpathsByGroup: groupSubpaths };
}

function importSpecifierForSubpath(subpath: string): string {
  const clean = subpath.replace(/^\.\//, "");
  return !clean || clean === "." ? PACKAGE_NAME : `${PACKAGE_NAME}/${clean}`;
}

function subpathFromToken(token: string): { name: string; subpath: string } {
  const at = token.indexOf(":");
  if (at === -1) return { name: token, subpath: PACKAGE_NAME };
  return { name: token.slice(at + 1), subpath: `${PACKAGE_NAME}/${token.slice(0, at)}` };
}

function jsImportLinesForTokens(tokens: readonly string[]): string[] {
  const bySpec = new Map<string, string[]>();
  for (const token of tokens) {
    const { name, subpath } = subpathFromToken(token);
    const list = bySpec.get(subpath) ?? [];
    if (!list.includes(name)) list.push(name);
    bySpec.set(subpath, list);
  }
  return [...bySpec.entries()]
    .sort(([a], [b]) => a.localeCompare(b, "en"))
    .map(([spec, names]) => `import { ${names.sort().join(", ")} } from "${spec}";`);
}

/** Extract runtime import identifiers from a named import clause, skipping inline
 *  `type` items. Under verbatimModuleSyntax a type re-emitted as a value import fails
 *  to compile (TS1484). Supports uppercase components and lowercase runtime helpers. */
export function valueNamesFromImportClause(clause: string): string[] {
  const out: string[] = [];
  for (const rawItem of clause.split(",")) {
    const trimmed = rawItem.trim();
    if (!trimmed || /^type\s+/.test(trimmed)) continue;
    const clean = trimmed.split(/\s+as\s+/)[0]?.trim() ?? "";
    if (/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(clean) && !out.includes(clean)) out.push(clean);
  }
  return out;
}

/** Extract runtime exported identifiers from a named export clause, skipping inline
 *  `type` items and `as type` aliases so barrel fallbacks never emit value imports of types. */
export function valueNamesFromExportClause(clause: string): string[] {
  const out: string[] = [];
  for (const item of clause.split(",")) {
    const trimmed = item.trim();
    if (!trimmed || /^type\s+/.test(trimmed) || /\s+as\s+type\s+/.test(trimmed)) continue;
    const name =
      trimmed
        .split(/\s+as\s+/)
        .at(-1)
        ?.trim() ?? "";
    if (/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(name) && name !== "default" && !out.includes(name)) out.push(name);
  }
  return out;
}

function stripComments(source: string): string {
  return source.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
}

/** Extract value imports from a demo module's own package imports (used for pages that
 *  demonstrate syntax/materials rather than owning a canonical token). */
export function demoModulePackageImports(repoRoot: string, file: string): Map<string, string[]> {
  const out = new Map<string, string[]>();
  const filePath = path.join(repoRoot, "playground/src/demos", `${file}.tsx`);
  if (!fs.existsSync(filePath)) return out;
  const src = stripComments(fs.readFileSync(filePath, "utf8"));
  const re = /import\s+(type\s+)?\{([^}]*)\}\s*from\s*["'](@hezhijie0327\/zjdesign(?:\/[^"']*)?)["']/g;
  for (const m of src.matchAll(re)) {
    if (m[1] || !m[2] || !m[3]) continue;
    const spec = m[3];
    const list = out.get(spec) ?? [];
    for (const clean of valueNamesFromImportClause(m[2])) {
      if (!list.includes(clean)) list.push(clean);
    }
    if (list.length > 0) out.set(spec, list);
  }
  return out;
}

/** Real exported component names from a package subpath barrel (fallback so every route
 *  documents an accurate, real import from its documented subpath). */
export function barrelExportsForSubpath(repoRoot: string, subpath: string): string[] {
  const rel = subpath === "." ? "src/index.ts" : `src/${subpath.replace(/^\.\//, "")}/index.ts`;
  const full = path.join(repoRoot, rel);
  if (!fs.existsSync(full)) return [];
  const src = stripComments(fs.readFileSync(full, "utf8"));
  const names: string[] = [];
  for (const m of src.matchAll(/export\s*\{([^}]*)\}/g)) {
    const body = m[1];
    if (!body) continue;
    for (const name of valueNamesFromExportClause(body)) {
      if (/^[A-Z]/.test(name) && !names.includes(name)) names.push(name);
    }
  }
  return names;
}

function routeImportBlock(
  route: ParsedDemoRoute,
  tokens: readonly string[],
  repoRoot: string,
): { language: string; code: string } {
  if (tokens.length > 0) {
    return { language: "tsx", code: jsImportLinesForTokens(tokens).join("\n") };
  }
  if (route.subpath === "./tokens" || route.subpath === "tokens") {
    return { language: "css", code: `@import "${PACKAGE_NAME}/tokens";` };
  }
  const fromDemo = demoModulePackageImports(repoRoot, route.file);
  const preferredSpec = importSpecifierForSubpath(route.subpath);
  let lines: string[] = [];
  const preferredNames = fromDemo.get(preferredSpec) ?? [];
  if (preferredNames.length > 0) {
    lines = [...fromDemo.entries()]
      .sort(([a], [b]) => a.localeCompare(b, "en"))
      .map(([spec, names]) => `import { ${[...names].sort().join(", ")} } from "${spec}";`);
  } else if (fromDemo.size > 0) {
    lines = [...fromDemo.entries()]
      .sort(([a], [b]) => a.localeCompare(b, "en"))
      .map(([spec, names]) => `import { ${[...names].sort().join(", ")} } from "${spec}";`);
  }
  if (lines.length === 0) {
    const fallbackNames = barrelExportsForSubpath(repoRoot, route.subpath).slice(0, 3);
    if (fallbackNames.length > 0) {
      lines = [`import { ${fallbackNames.join(", ")} } from "${preferredSpec}";`];
    }
  }
  if (
    route.subpath === "./styles" &&
    lines.length > 0 &&
    !lines.some((l) => l.includes("@hezhijie0327/zjdesign/styles"))
  ) {
    lines.unshift(`import { cn } from "${PACKAGE_NAME}/styles";`);
  }
  return { language: "tsx", code: lines.join("\n") };
}

function parseSkillFrontmatter(raw: string): { name: string; description: string } {
  const match = /^---\s*([\s\S]*?)\n---/.exec(raw);
  const frontmatter = match?.[1] ?? "";
  const nameMatch = /^name:\s*(.+)$/m.exec(frontmatter);
  const descMatch = /^description:\s*(.+)$/m.exec(frontmatter);
  const cleanScalar = (s: string) => s.trim().replace(/^["']|["']$/g, "");
  const name = nameMatch?.[1] ? cleanScalar(nameMatch[1]) : "unknown";
  const description = descMatch?.[1] ? cleanScalar(descMatch[1]) : "ZJ brand agent skill.";
  return { name, description };
}

interface GuideSpec {
  slug: string;
  fileName: string;
  title: string;
  summary: string;
  outline: readonly string[];
  docsRoute: string;
  content: string;
}

function buildDesignTokensGuide(repoRoot: string, linkPrefix: string): GuideSpec {
  const tokensCss = fs.readFileSync(path.join(repoRoot, "src/tokens/tokens.css"), "utf8");
  const opticsCssPath = path.join(repoRoot, "src/tokens/optics.css");
  const opticsCss = fs.existsSync(opticsCssPath) ? fs.readFileSync(opticsCssPath, "utf8") : "";

  const colorTokens: { name: string; value: string }[] = [];
  for (const m of tokensCss.matchAll(
    /@property\s+(--[a-z0-9-]+)\s*\{\s*syntax:\s*"<color>";\s*inherits:\s*true;\s*initial-value:\s*([^;]+);/g,
  )) {
    if (m[1] && m[2]) colorTokens.push({ name: m[1], value: m[2].trim() });
  }

  const readScale = (prefix: string) => {
    const out: { name: string; value: string }[] = [];
    for (const m of tokensCss.matchAll(/(--[a-z0-9-]+)\s*:\s*([^;]+);/g)) {
      if (m[1]?.startsWith(prefix) && m[2] && !out.some((e) => e.name === m[1])) {
        out.push({ name: m[1], value: m[2].trim() });
      }
    }
    return out;
  };

  const scaleTable = (rows: { name: string; value: string }[]) =>
    [
      "| CSS variable | Value |",
      "| --- | --- |",
      ...rows.map((r) => `| ${codeSpan(r.name)} | ${codeSpan(r.value)} |`),
    ].join("\n");

  const colorRows = [
    "| CSS variable | Light initial value |",
    "| --- | --- |",
    ...colorTokens.map((t) => `| ${codeSpan(t.name)} | ${codeSpan(t.value)} |`),
  ].join("\n");

  const opticalLayerVars = [
    ...new Set(
      [...opticsCss.matchAll(/(--(?:paper|glass|ink|field)-[a-z-]*layers|--sheen-alpha|--stamp-sheen)\s*:/g)]
        .map((m) => m[1])
        .filter((v): v is string => Boolean(v)),
    ),
  ];

  const content = `# Design Tokens, Materials and Fragments — ZJDesign

> The family token contract for \`${PACKAGE_NAME}\`: 39 \`<color>\` tokens across light / dark / black tiers, golden-ratio (\`φ\`) type, radius and duration scales, 4px spacing grid, paper / glass / ink optical materials and Tailwind fragments.

- Package: \`${PACKAGE_NAME}\`
- Stylesheet entry: \`${PACKAGE_NAME}/tokens\`
- Source spec: ${GITHUB_REPO}/blob/main/DESIGN.md

## Setup

Import tokens after Tailwind in the consumer's \`global.css\`:

\`\`\`css
@import "tailwindcss";
@import "${PACKAGE_NAME}/tokens";

@custom-variant dark (&:where(.dark, .dark *));

@source "../node_modules/${PACKAGE_NAME}/dist";
\`\`\`

\`${PACKAGE_NAME}/tokens\` composes tokens.css, base, paper, prose, map, skeleton, editor, print and behaviors stylesheets.

## Palette tiers

- Three palette tiers: \`light\` (default cotton paper), \`.dark\` (warm dark ink), \`.dark.black\` (OLED black). The \`useTheme\` hook also accepts \`auto\` to follow the OS.
- Switch tiers on \`<html>\` (\`class="dark"\` and \`class="dark black"\`), or scope a subtree locally with \`.theme-light\`, \`.dark\`, \`.dark black\` without touching the document root.
- All 39 color tokens are registered via CSS \`@property\` with \`syntax: "<color>"\`. Keep their values byte-identical to the family contract — never hardcode replacement hex values in components.
- Tailwind usage maps to token roles: \`bg-bg\`, \`bg-paper\`, \`bg-surface\`, \`bg-surface-2\`, \`text-ink\`, \`text-ink-2\`, \`text-ink-3\`, \`border-line\`, \`bg-accent-strong\`, \`text-accent-contrast\`, \`bg-accent-soft\`, \`text-accent\`.

### All 39 color tokens (light initial values)

${colorRows}

## Type, phi scale and weights

- Type classes ride \`text-micro\` through \`text-6xl\` plus named \`text-xs\` / \`text-control\` / \`text-chip\` tokens (never ad-hoc pixel font sizes).
- Font weights ride \`--font-weight-*\` (400 / 500 / 600 / 700 normative). Italic is Latin-only; CJK never faux-slants (\`font-synthesis: weight\`).

${scaleTable(readScale("--text-"))}

## Radii, spacing and 4px grid

- Radii ride \`rounded-*\` and semantic radii \`rounded-card\` / \`rounded-panel\` / \`rounded-menu\` / \`rounded-field\` / \`rounded-sheet\`.
- Spacing utilities and control heights stay on the 4px ergonomic grid. Never derive touch targets from φ.

## Motion and easings

Durations mirror \`src/motion.ts\` \`DUR\` and easings mirror \`EASE_OUT\` — use Tailwind \`dur-*\` and \`ease-*\` classes instead of raw \`duration-N\` or cubic-bezier literals:

${scaleTable(readScale("--dur-"))}

${scaleTable(readScale("--ease-"))}

## Materials and optical layers

ZJDesign separates materials by role. Use optical classes and fragments, never raw gradients on components:

- **Paper = content**: opaque cotton \`--paper\` or ivory \`--surface\` with static diffuse \`paper-optics\` (fragment \`PAPER_CARD\`, \`CARD\`). \`PaperSheet\` and \`Tape\` come from \`${PACKAGE_NAME}/paper\`.
- **Glass = floating chrome above content**: \`glass-optics\` with \`backdrop-blur-glass backdrop-saturate-125 shadow-glass\` (fragments \`GLASS\`, \`GLASS_STRONG\`, \`GLASS_SHEEN\`). Never place glass behind reading text or dialogs.
- **Ink = stamp controls**: solid amber stamp \`bg-accent-strong text-accent-contrast\` plus \`ink-stamp\` satin crest (\`Button variant="primary"\`, \`ICON_BTN_PRIMARY\`).
- **Recessed fields**: \`field-optics\` (\`INPUT\` fragment). Switch knob uses \`bg-switch-thumb\` + \`shadow-switch-thumb\`.
- Optical layer custom properties (non-color vars — never add them to the 39 \`<color>\` transition lists): ${opticalLayerVars.map(codeSpan).join(", ")}, \`--light-specular\`, \`--light-shadow\`, \`--specular-k\`.
- Pointer sheen (\`card-sheen\` / \`glass-sheen\` + \`usePointerSheen\`) paints behind content on interactive carriers only. Reduced motion or \`<html data-motion="off">\` disables chase springs and sheen alpha while keeping static \`paper-optics\` / \`glass-optics\` layers painted.
- Print stylesheets clear optical background images automatically; optical classes merge via \`cn()\` in the \`optical-paint\` group.

## Fragments

Compose recurring Tailwind combinations from \`${PACKAGE_NAME}/styles\` (\`cn()\` + fragments like \`CARD\`, \`BTN_PRIMARY\`, \`ICON_BTN\`, \`PRESS\`) rather than hand-writing long class strings. See ${linkPrefix}/skills/setup-and-styling.md and the live fragment lab at ${linkPrefix}/#/tokens/fragments.
`;

  return {
    slug: "design-tokens",
    fileName: "skills/design-tokens.md",
    title: "Design Tokens, Materials and Fragments",
    summary:
      "Every ZJDesign CSS token grouped by role: the 39 <color> family tokens across light/dark/black, phi type and motion scales, 4px spacing, paper/glass/ink optical materials.",
    outline: [
      "Setup",
      "Palette tiers",
      "All 39 color tokens (light initial values)",
      "Type, phi scale and weights",
      "Radii, spacing and 4px grid",
      "Motion and easings",
      "Materials and optical layers",
      "Fragments",
    ],
    docsRoute: "tokens/palette",
    content: `${content.trim()}\n`,
  };
}

function buildSetupGuide(
  repoRoot: string,
  pkg: {
    version: string;
    exports?: Record<string, unknown>;
    peerDependencies?: Record<string, string>;
    peerDependenciesMeta?: Record<string, { optional?: boolean }>;
  },
  linkPrefix: string,
): GuideSpec {
  const exportsMap = pkg.exports ?? {};
  const subpathRows = Object.entries(exportsMap)
    .filter(([key]) => !key.includes("*") && !key.endsWith(".css") && key !== "./package.json" && key !== "./favicons")
    .map(([key, value]) => {
      const specifier = key === "." ? PACKAGE_NAME : `${PACKAGE_NAME}/${key.replace(/^\.\//, "")}`;
      const target =
        typeof value === "string"
          ? value
          : value && typeof value === "object" && typeof (value as { import?: unknown }).import === "string"
            ? (value as { import: string }).import
            : "package entry";
      return `| ${codeSpan(specifier)} | ${codeSpan(target)} |`;
    });
  subpathRows.sort((a, b) => a.localeCompare(b, "en"));

  const peers = Object.keys(pkg.peerDependencies ?? {});
  const optionalPeers = Object.entries(pkg.peerDependenciesMeta ?? {})
    .filter(([, meta]) => meta?.optional)
    .map(([name]) => name);

  const fragmentsSrc = fs.readFileSync(path.join(repoRoot, "src/styles/fragments.ts"), "utf8");
  const fragmentNames = [...fragmentsSrc.matchAll(/^export const ([A-Z0-9_]+)\s*=/gm)]
    .map((m) => m[1])
    .filter((n): n is string => Boolean(n));

  const content = `# Consumer Setup, Subpaths and Styling — ZJDesign

> Install, Tailwind v4 wiring, package subpaths, peer dependencies and the fragment-first styling contract for \`${PACKAGE_NAME}\`.

- Repository: ${GITHUB_REPO}
- README (Chinese human docs): ${GITHUB_REPO}/blob/main/README.md
- DESIGN.md (English design spec): ${GITHUB_REPO}/blob/main/DESIGN.md
- License: Apache-2.0 WITH Commons-Clause-1.0

## Setup

Consumers pin an **exact version** (never \`"latest"\`) and commit their lockfile:

\`\`\`bash
pnpm add --save-exact ${PACKAGE_NAME}@${pkg.version}
\`\`\`

\`global.css\` (Tailwind v4) — \`@source\` is required because fragment classes ship inside the package's built JS:

\`\`\`css
@import "tailwindcss";
@import "${PACKAGE_NAME}/tokens"; /* tokens + base + paper + prose + map + skeleton + editor + print + behaviors */

@custom-variant dark (&:where(.dark, .dark *));

@source "../node_modules/${PACKAGE_NAME}/dist";
\`\`\`

Minimal React root:

\`\`\`tsx
import { Button, LocaleProvider } from "${PACKAGE_NAME}";

export function App() {
  return (
    <LocaleProvider initialLocale="en">
      <Button variant="primary">Get started</Button>
    </LocaleProvider>
  );
}
\`\`\`

## Package subpaths

One versioned package with isolated entry points; heavy features stay in their own subpaths so consumers pay zero bytes when unused:

| Specifier | Dist entry |
| --- | --- |
${subpathRows.join("\n")}

Additional asset exports: \`${PACKAGE_NAME}/tokens\` (CSS), \`${PACKAGE_NAME}/tokens/*.css\`, \`${PACKAGE_NAME}/favicons/*\`, \`${PACKAGE_NAME}/comments/*.css\` and \`${PACKAGE_NAME}/package.json\`. Note \`${PACKAGE_NAME}/crypto/node\` is Node-only and must never enter a browser bundle.

## Peer dependencies

Required peers (non-optional): ${peers.map(codeSpan).join(", ")}. \`react\` and \`react-dom\` use React 19 (\`^19.0.0\`).

Optional peers (install only when using the owning feature): ${optionalPeers.map(codeSpan).join(", ")} — OpenLayers \`ol\` is used by \`${PACKAGE_NAME}/results/map\` (kept external), \`three\` by 3D model/media stages, \`mermaid\` by diagram blocks, and \`@giscus/react\` by \`${PACKAGE_NAME}/comments\`.

## Theme, i18n and motion

- \`LocaleProvider\` from \`${PACKAGE_NAME}/i18n\` (also re-exported from main) provides built-in \`en\` and \`zh-CN\` component label catalogs. Every component's \`labels\` prop is optional.
- \`useTheme\` and \`ThemeToggle\` handle \`auto\` / \`light\` / \`dark\` / \`black\`; \`THEME_BOOTSTRAP\` from \`${PACKAGE_NAME}/hooks\` can be inlined in \`<head>\` to prevent theme flash on SSR/SPA boot. \`useTheme\` is SSR-hydration safe.
- \`MotionProvider\` and \`useReducedMotion\` control springs and sheen. Motion-off keeps static material layers painted.

## Styling with fragments and cn()

Styling is **Tailwind utilities only** inside components, following these rules:

1. **Fragments before classes**: recurring Tailwind combinations come from \`${PACKAGE_NAME}/styles\` constants and compose via \`cn(FRAGMENT, "override classes")\` — never \`export *\` deep paths, never raw template strings that bypass \`cn()\`.
2. **Scale values from tokens**: type rides \`text-*\` token sizes, radii \`rounded-*\`, durations \`dur-*\` and easings \`ease-*\`, control heights and spacing on the 4px grid.
3. **Material layers via fragments**: \`paper-optics\` / \`glass-optics\` / \`ink-stamp\` / \`field-optics\` come with the right fragments; \`cn()\` resolves them through the \`optical-paint\` group.
4. **Native controls**: text/search fields ride \`SearchBox\` / \`TipTapEditor\` (or \`Input\` / \`Textarea\` shells); buttons ride \`Button\` / \`IconButton\` (named with \`label\` for icon-only buttons).

All **${fragmentNames.length}** exported fragment constants in \`styles/fragments.ts\`:

${chunkFragmentNames(fragmentNames)}

Live fragment lab: ${linkPrefix}/#/tokens/fragments
`;

  return {
    slug: "setup-and-styling",
    fileName: "skills/setup-and-styling.md",
    title: "Consumer Setup, Subpaths and Styling",
    summary:
      "Exact-version install, Tailwind v4 @source setup, package subpath entry table, peer dependencies, theme/i18n/motion setup and cn() fragment rules.",
    outline: [
      "Setup",
      "Package subpaths",
      "Peer dependencies",
      "Theme, i18n and motion",
      "Styling with fragments and cn()",
    ],
    docsRoute: "tokens/fragments",
    content: `${content.trim()}\n`,
  };
}

function chunkFragmentNames(names: string[]): string {
  const rows: string[] = [];
  for (let i = 0; i < names.length; i += 4) {
    const slice = names.slice(i, i + 4).map(codeSpan);
    while (slice.length < 4) slice.push("");
    rows.push(`| ${slice.join(" | ")} |`);
  }
  return ["| Fragment | Fragment | Fragment | Fragment |", "| --- | --- | --- | --- |", ...rows].join("\n");
}

function routeMarkdown(
  route: ParsedDemoRoute,
  tokens: readonly string[],
  category: AgentDocCategory,
  linkPrefix: string,
  repoRoot: string,
  curated?: CuratedRouteDocData,
): string {
  const heading = route.localizedTitle !== route.title ? `${route.localizedTitle} (${route.title})` : route.title;
  const primarySpec = importSpecifierForSubpath(route.subpath);
  const lines: string[] = [
    `# ${heading}`,
    "",
    `> ${route.description}`,
    "",
    `- Package: \`${primarySpec}\` (subpath \`${route.subpath}\`)`,
    `- Category: ${mdTableCell(category.label)}`,
    `- Registry group: ${mdTableCell(route.groupLabel)} (\`${route.groupId}\`)`,
    `- Route: \`${route.route}\``,
    `- Live docs (browser hash route): ${linkPrefix}/#/${route.route}`,
    `- Index: ${linkPrefix}/llms.txt`,
    `- Agent skill guide: ${linkPrefix}/skills.md`,
    `- Demo source: \`playground/src/demos/${route.file}.tsx\` (\`${route.exportName}\`) — ${GITHUB_REPO}/tree/main/playground/src/demos/${route.file}.tsx`,
    "",
    "## Import and setup",
    "",
    "Load the shared token styles once in the app stylesheet:",
    "",
    "```css",
    `@import "${PACKAGE_NAME}/tokens";`,
    "```",
  ];

  const importBlock = routeImportBlock(route, tokens, repoRoot);
  if (importBlock.code.trim()) {
    lines.push(
      "",
      `Component / feature imports (\`${importBlock.language}\`):`,
      "",
      `\`\`\`${importBlock.language}`,
      importBlock.code,
      "```",
    );
  }

  if (tokens.length > 0) {
    lines.push("", "## Covered exports", "", "| Export | Import from |", "| --- | --- |");
    for (const token of tokens) {
      const { name, subpath } = subpathFromToken(token);
      lines.push(`| ${codeSpan(name)} | ${codeSpan(subpath)} |`);
    }
    lines.push("");
  } else {
    lines.push(
      "",
      "## Scope of this page",
      "",
      `This page documents a family feature, syntax or material recipe rather than owning a single canonical component export. The imports above come from the demo module's real package imports (or the documented \`${primarySpec}\` entry).`,
      "",
    );
  }

  if (curated) {
    if (curated.sourcePath) {
      lines.push(
        "",
        `Component source file: \`${curated.sourcePath}\` (${GITHUB_REPO}/tree/main/${curated.sourcePath})`,
      );
    }
    const serialized = serializeCuratedSections(curated);
    if (serialized.trim()) {
      lines.push("", serialized.trim(), "");
    }
  }

  lines.push(
    "## Related agent references",
    "",
    `- [Consumer setup, subpaths and styling](${linkPrefix}/skills/setup-and-styling.md)`,
    `- [Design tokens, materials and fragments](${linkPrefix}/skills/design-tokens.md)`,
    `- Live interactive bench: ${linkPrefix}/#/${route.route}`,
    "",
  );

  return lines.join("\n");
}

export function generateAgentDocs(options: GenerateAgentDocsOptions = {}): GeneratedAgentFile[] {
  const repoRoot = findRepoRoot(options.repoRoot);
  const origin = (options.origin ?? "").replace(/\/+$/, "");
  const linkPrefix = origin;

  const demosSource = fs.readFileSync(path.join(repoRoot, "playground/src/lib/demos.ts"), "utf8");
  const registry = parseDemoRegistry(demosSource);
  const pkg = JSON.parse(fs.readFileSync(path.join(repoRoot, "package.json"), "utf8")) as {
    version: string;
    exports?: Record<string, unknown>;
    peerDependencies?: Record<string, string>;
    peerDependenciesMeta?: Record<string, { optional?: boolean }>;
  };
  const categories = options.categories ?? AGENT_DOC_CATEGORIES;
  const curatedDocs = options.curatedDocs ?? {};

  const tokenSet = new Set<string>();
  for (const list of Object.values(DEMO_COMPONENTS)) {
    for (const t of list) tokenSet.add(t);
  }

  // Read the two real repo skills verbatim and extract their frontmatter metadata.
  const skillDefs = [
    {
      dir: "zj-brand-deck",
      fileName: "skills/zj-brand-deck/SKILL.md",
      liveRoute: "brand/deck-template",
      label: "ZJ brand deck template",
    },
    {
      dir: "zj-brand-favicon",
      fileName: "skills/zj-brand-favicon/SKILL.md",
      liveRoute: "brand/favicons",
      label: "ZJ brand favicon generator",
    },
  ] as const;
  const realSkills = skillDefs.map((def) => {
    const raw = fs.readFileSync(path.join(repoRoot, "skills", def.dir, "SKILL.md"), "utf8");
    if (!raw.trim()) throw new Error(`agent-docs: empty skill file skills/${def.dir}/SKILL.md`);
    const meta = parseSkillFrontmatter(raw);
    return { ...def, raw, meta };
  });

  const guides = [buildDesignTokensGuide(repoRoot, linkPrefix), buildSetupGuide(repoRoot, pkg, linkPrefix)];

  const files: GeneratedAgentFile[] = [];
  for (const guide of guides) {
    files.push({ fileName: guide.fileName, content: guide.content, contentType: MARKDOWN_TYPE });
  }
  for (const skill of realSkills) {
    files.push({ fileName: skill.fileName, content: skill.raw, contentType: MARKDOWN_TYPE });
  }

  // Route .md pages for all routes
  const routesByCategory = new Map<string, ParsedDemoRoute[]>();
  for (const route of registry.routes) {
    const cat = categoryForGroup(route.groupId, categories);
    const list = routesByCategory.get(cat.id) ?? [];
    list.push(route);
    routesByCategory.set(cat.id, list);
    files.push({
      fileName: `skills/${route.route}.md`,
      content: routeMarkdown(
        route,
        DEMO_COMPONENTS[route.route] ?? [],
        cat,
        linkPrefix,
        repoRoot,
        curatedDocs[route.route],
      ),
      contentType: MARKDOWN_TYPE,
    });
  }

  // skills.md — frontmatter skill entry point + workflow + category-grouped component index
  const skillsMd: string[] = [
    "---",
    "name: zjdesign",
    `description: "ZJDesign (${PACKAGE_NAME}) — warm paper, ink and amber-gold React design system: tokens, Tailwind fragments, phi scales, optical materials and ${tokenSet.size} public React component exports. Use when choosing a component, token or fragment, looking up package subpaths and props, or implementing ZJ-family UI."`,
    "---",
    "",
    "# ZJDesign",
    "",
    `> The shared design system of the ZJ product family (ZJBlog / ZJKVM / ZJSearch / ZJStudio): warm cotton paper, ink text and one amber-gold accent. Package \`${PACKAGE_NAME}\`, license Apache-2.0 WITH Commons-Clause-1.0.`,
    "",
    `Each component entry below links to a static Markdown reference (\`/skills/<group>/<demo>.md\`) that agents can fetch without JavaScript. The \`Docs\` URL is the live hash-routed bench page (\`/#/<group>/<demo>\`) for visual inspection in a browser.`,
    "",
    "The page and outline index is at `/llms.txt` (same directory as `/skills.md`).",
    "",
    "## Setup",
    "",
    `- Package: \`${PACKAGE_NAME}\` (pin an exact version, never \`latest\`)`,
    `- Repository: ${GITHUB_REPO}`,
    `- Install: \`pnpm add --save-exact ${PACKAGE_NAME}@${pkg.version}\` (or pin the stamped release version you target)`,
    `- Full setup, subpath table and peer dependencies: \`${linkPrefix}/skills/setup-and-styling.md\` and ${GITHUB_REPO}/blob/main/README.md`,
    `- Design language and material rules: \`${linkPrefix}/skills/design-tokens.md\` and ${GITHUB_REPO}/blob/main/DESIGN.md`,
    "",
    "```css",
    '@import "tailwindcss";',
    `@import "${PACKAGE_NAME}/tokens";`,
    "@custom-variant dark (&:where(.dark, .dark *));",
    `@source "../node_modules/${PACKAGE_NAME}/dist";`,
    "```",
    "",
    "## Workflow",
    "",
    "1. Pick candidate components from the category index below or from `/llms.txt`. Match the component's documented package subpath (main entry or isolated subpath such as `./chat`, `./ai`, `./results`, `./paper`, `./brand`).",
    "2. **Fetch the linked `/skills/<group>/<demo>.md` Markdown reference before writing code.** It holds the description, exact import specifiers, covered exports and (where published) curated props/defaults and behavior notes.",
    "3. Only use imports, props and variants that the reference documents. Compose from family atoms and `cn()` fragments (`@hezhijie0327/zjdesign/styles`) rather than hand-rolled `<button>` or ad-hoc long class strings.",
    "4. Respect the material and token laws: use `tokens.css` roles (`bg-bg`, `bg-paper`, `text-ink`, `text-ink-2`, `border-line`, `bg-accent-strong text-accent-contrast`); keep paper for content, glass for floating chrome only, and `ink-stamp` for primary stamps; never invent new hex colors or change the 39 `<color>` tokens.",
    "5. Text, search and chat inputs ride `SearchBox` / `TipTapEditor` (or `Input` / `Textarea` optical shells); icon-only `IconButton` always gets a non-empty `label`. Wrap trees in `LocaleProvider` (`@hezhijie0327/zjdesign/i18n`) for built-in EN / zh-CN labels.",
    "6. For ZJ-family brand deliverables (slides/PPTX or SVG favicons/logos), load the matching real skill below first.",
    "",
    "## Brand agent skills",
    "",
    ...realSkills.flatMap((skill) => [
      `- [${skill.meta.name}](${linkPrefix}/${skill.fileName}) — ${skill.meta.description}`,
      `  - Raw SKILL.md URL: ${linkPrefix}/${skill.fileName}`,
      `  - Live bench demo: ${linkPrefix}/#/${skill.liveRoute}`,
    ]),
    "",
    "## Guides and design tokens",
    "",
    ...guides.map(
      (g) => `- [${g.title}](${linkPrefix}/${g.fileName}) — ${g.summary} Live bench: ${linkPrefix}/#/${g.docsRoute}`,
    ),
    "",
    "## Design Tokens",
    "",
    "Design tokens live in CSS (`@hezhijie0327/zjdesign/tokens`), not React props. Key token pages and their static references:",
    "",
    ...registry.routes
      .filter((r) => r.groupId === "tokens")
      .map(
        (r) =>
          `- [${r.localizedTitle}](${linkPrefix}/skills/${r.route}.md): ${r.description} Docs: ${linkPrefix}/#/${r.route}`,
      ),
    ...(() => {
      const materialsRoute = registry.routes.find((r) => r.route === "paper/materials");
      return materialsRoute
        ? [
            `- [${materialsRoute.localizedTitle}](${linkPrefix}/skills/paper/materials.md): ${materialsRoute.description} Docs: ${linkPrefix}/#/paper/materials`,
          ]
        : [];
    })(),
    "",
    "## Components",
    "",
    `Component categories cover all ${registry.routes.length} demo routes (${tokenSet.size} canonical public React component exports across the package). Every link below is a static Markdown reference.`,
    "",
  ];

  for (const category of categories) {
    const list = (routesByCategory.get(category.id) ?? [])
      .slice()
      .sort((a, b) => a.localizedTitle.localeCompare(b.localizedTitle, "en"));
    if (list.length === 0) continue;
    skillsMd.push(`### ${category.label}`, "");
    for (const r of list) {
      const sub = importSpecifierForSubpath(r.subpath);
      skillsMd.push(
        `- [${r.localizedTitle}](${linkPrefix}/skills/${r.route}.md): Subpath: \`${sub}\` (\`${r.route}\`). ${r.description} Docs: ${linkPrefix}/#/${r.route}`,
      );
    }
    skillsMd.push("");
  }

  files.push({
    fileName: "skills.md",
    content: `${skillsMd.join("\n").trim()}\n`,
    contentType: MARKDOWN_TYPE,
  });

  // llms.txt — guides, Design Token sections, real skills, category-grouped 266 routes
  const llms: string[] = [
    "# ZJDesign",
    "",
    `> The shared React design system of the ZJ product family (\`${PACKAGE_NAME}\`): warm paper, ink text, amber gold, 39 \`<color>\` tokens, Tailwind fragments, φ geometry and ${tokenSet.size} public React component exports.`,
    "",
    "Each entry links to a static Markdown reference page (`.md`) generated from the playground registry and catalog, alongside the live hash-routed Docs URL for browsers. Static `.md` links can be fetched over plain HTTP without executing JavaScript.",
    "",
    `Agent skill entry point: [skills.md](${linkPrefix}/skills.md) (${linkPrefix}/skills.md).`,
    "",
    "## Guides",
    "",
  ];

  for (const g of guides) {
    llms.push(
      `- [${g.title}](${linkPrefix}/${g.fileName}): ${g.summary} Outline: ${g.outline.join(", ")}. Docs: ${linkPrefix}/#/${g.docsRoute}`,
    );
  }
  llms.push(
    `- [Package README (consumer docs)](${GITHUB_REPO}/blob/main/README.md): Install, usage and component list reference. Docs: ${linkPrefix}/#/?section=landing-start`,
    `- [Design language spec DESIGN.md](${GITHUB_REPO}/blob/main/DESIGN.md): Token contract, phi geometry, fragments and material physics.`,
    "",
    "## Design Tokens",
    "",
    `- [Design Tokens guide](${linkPrefix}/skills/design-tokens.md): All 39 <color> tokens, light/dark/black tiers, phi scales and optical materials. Outline: ${guides[0]?.outline.join(", ")}. Docs: ${linkPrefix}/#/tokens/palette`,
  );
  const tokenTopics = [
    { route: "tokens/palette", label: "Color palette and tiers" },
    { route: "tokens/phi", label: "Phi type, radius and duration scales" },
    { route: "tokens/spacing", label: "Spacing and 4px ergonomic grid" },
    { route: "tokens/motion", label: "Motion durations, easings and springs" },
    { route: "tokens/fragments", label: "Tailwind fragments and cn()" },
    { route: "paper/materials", label: "Paper, glass and ink materials" },
  ];
  for (const topic of tokenTopics) {
    const r = registry.routes.find((item) => item.route === topic.route);
    if (!r) continue;
    llms.push(
      `- [${topic.label}](${linkPrefix}/skills/${r.route}.md): ${r.description} Docs: ${linkPrefix}/#/${r.route}`,
    );
  }
  llms.push("", "## Agent Skills", "");
  for (const skill of realSkills) {
    llms.push(
      `- [${skill.meta.name}](${linkPrefix}/${skill.fileName}): ${skill.meta.description} Live demo: ${linkPrefix}/#/${skill.liveRoute} Repo: https://github.com/hezhijie0327/ZJDesign/tree/main/skills/${skill.dir}`,
    );
  }
  llms.push("", "## Components", "");
  for (const category of categories) {
    const list = (routesByCategory.get(category.id) ?? [])
      .slice()
      .sort((a, b) => a.localizedTitle.localeCompare(b.localizedTitle, "en"));
    if (list.length === 0) continue;
    llms.push(`### ${category.label}`, "");
    for (const r of list) {
      const sub = importSpecifierForSubpath(r.subpath);
      llms.push(
        `- [${r.localizedTitle}](${linkPrefix}/skills/${r.route}.md): Category: ${category.label}. Group: ${r.groupLabel}. Subpath: ${sub}. ${r.description} Docs: ${linkPrefix}/#/${r.route}`,
      );
    }
    llms.push("");
  }

  files.push({
    fileName: "llms.txt",
    content: `${llms.join("\n").trim()}\n`,
    contentType: TEXT_TYPE,
  });

  // Deterministic ordering by fileName; every content must be non-empty
  files.sort((a, b) => a.fileName.localeCompare(b.fileName, "en"));
  for (const f of files) {
    if (!f.content.trim()) throw new Error(`agent-docs: generated empty file ${f.fileName}`);
  }
  return files;
}
