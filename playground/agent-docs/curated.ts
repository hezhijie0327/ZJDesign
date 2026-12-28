// Optional curated DemoDoc data loading and normalization for Markdown output.
// Node-only: bundles pure-data .ts entries in memory via Vite (write:false, CJS) and
// evaluates the module top-level in a small CommonJS vm sandbox. Never calls `render`
// or executes JSX element trees during Markdown serialization.

import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import vm from "node:vm";
import { build as viteBuild } from "vite";
import { EN } from "../src/lib/i18n/en.ts";
import type { CuratedNoteInput, CuratedPropInput, CuratedRouteDocData } from "./types.ts";

const EN_MAP: Readonly<Record<string, string>> = EN;

/** Resolve an i18n key through EN or pass through a literal human string.
 *  Returns undefined for strings that look like unresolved i18n keys so raw key
 *  paths never leak into published Markdown. */
export function resolveDocText(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  if (!trimmed) return undefined;
  const fromCatalog = EN_MAP[trimmed];
  if (fromCatalog?.trim()) return fromCatalog.trim();
  if (!trimmed.includes(" ") && /^[a-z0-9]+(?:\.[a-zA-Z0-9_-]+)+$/.test(trimmed)) return undefined;
  return trimmed;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isCuratedSpecShape(value: unknown): value is Record<string, unknown> {
  if (!isRecord(value)) return false;
  return (
    Array.isArray(value.props) ||
    isRecord(value.api) ||
    Array.isArray(value.behavior) ||
    isRecord(value.overview) ||
    isRecord(value.materials) ||
    Array.isArray(value.related) ||
    Array.isArray(value.overviewKeys) ||
    Array.isArray(value.behaviorKeys) ||
    Array.isArray(value.materialKeys) ||
    Array.isArray(value.notes) ||
    Array.isArray(value.examples)
  );
}

function looksLikeRouteKey(key: string): boolean {
  return /^[a-z0-9-]+\/[a-zA-Z0-9-]+$/.test(key);
}

function kebabCase(input: string): string {
  return input
    .replace(/(?:DocData|Doc)$/, "")
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/[_\s]+/g, "-")
    .toLowerCase();
}

/** Map an imported module namespace onto route-keyed curated data.
 *  Supports: (a) route->spec map on default/DEMO_DOC_DATA/named exports,
 *  (b) named spec with `route`/`routeKey` field (e.g. `iconButtonDocData`),
 *  (c) spec export name or file basename matched against real route demo ids. */
export function extractCuratedDocsFromModule(
  mod: Record<string, unknown>,
  fileHint: string,
  validRoutes: ReadonlySet<string>,
): Record<string, CuratedRouteDocData> {
  const out: Record<string, CuratedRouteDocData> = {};

  const tryRouteMap = (candidate: unknown) => {
    if (!isRecord(candidate)) return;
    for (const [key, value] of Object.entries(candidate)) {
      if (looksLikeRouteKey(key) && isCuratedSpecShape(value) && validRoutes.has(key)) {
        out[key] = value as CuratedRouteDocData;
      }
    }
  };

  for (const [name, value] of Object.entries(mod)) {
    if (name === "default" || name === "DEMO_DOC_DATA" || name === "AGENT_DOC_DATA" || name.endsWith("Map")) {
      tryRouteMap(value);
    }
  }

  const baseName = path.basename(fileHint).replace(/\.[cm]?[jt]sx?$/, "");
  for (const [exportName, value] of Object.entries(mod)) {
    if (exportName === "default" && isRecord(value) && !isCuratedSpecShape(value)) continue;
    if (!isCuratedSpecShape(value)) continue;
    const spec = value as Record<string, unknown>;
    const explicitRoute =
      (typeof spec.route === "string" && spec.route) ||
      (typeof spec.routeKey === "string" && spec.routeKey) ||
      undefined;
    if (explicitRoute && validRoutes.has(explicitRoute)) {
      out[explicitRoute] = spec as CuratedRouteDocData;
      continue;
    }
    if (exportName === "default") {
      const fromFile = kebabCase(baseName);
      const matches = [...validRoutes].filter((r) => r.split("/")[1] === fromFile);
      if (matches.length === 1 && matches[0]) out[matches[0]] = spec as CuratedRouteDocData;
      continue;
    }
    if (/iconbutton/i.test(exportName) || /iconbutton/i.test(baseName)) {
      if (validRoutes.has("controls/icon-button")) {
        out["controls/icon-button"] = spec as CuratedRouteDocData;
      }
      continue;
    }
    const kebab = kebabCase(exportName);
    const matches = [...validRoutes].filter((r) => r.split("/")[1] === kebab);
    if (matches.length === 1 && matches[0]) out[matches[0]] = spec as CuratedRouteDocData;
  }

  return out;
}

/** Candidate pure-data .ts files that may carry curated DemoDoc specs.
 *  Files that do not exist yet are silently skipped. */
export function defaultCuratedCandidates(repoRoot: string): string[] {
  const candidates = [
    "playground/src/demos/docs/iconButtonDocData.ts",
    "playground/src/demos/iconButtonDocData.ts",
    "playground/src/workbench/iconButtonDocData.ts",
  ].map((rel) => path.join(repoRoot, rel).replaceAll("\\", "/"));

  const docsDir = path.join(repoRoot, "playground/src/demos/docs");
  if (fs.existsSync(docsDir) && fs.statSync(docsDir).isDirectory()) {
    for (const name of fs.readdirSync(docsDir).sort()) {
      if (name.endsWith("DocData.ts") || name.endsWith("DocMeta.ts")) {
        candidates.push(path.join(docsDir, name).replaceAll("\\", "/"));
      }
    }
  }
  return [...new Set(candidates)];
}

const moduleCache = new Map<string, { mtimeMs: number; mod: Record<string, unknown> }>();
const noopStub = () => ({});

/** Bundle one pure-data TS entry in memory and evaluate its exports in CJS vm. */
async function loadPureDataTsModule(filePath: string, repoRoot: string): Promise<Record<string, unknown>> {
  const mtimeMs = fs.statSync(filePath).mtimeMs;
  const hit = moduleCache.get(filePath);
  if (hit && hit.mtimeMs === mtimeMs) return hit.mod;

  const result = await viteBuild({
    configFile: false,
    envFile: false,
    logLevel: "silent",
    root: repoRoot,
    build: {
      write: false,
      target: "node20",
      lib: { entry: filePath, formats: ["cjs"], fileName: "bundle" },
      rollupOptions: {
        external: (id: string) => !id.startsWith(".") && !path.isAbsolute(id),
      },
    },
  });
  const outputs = Array.isArray(result) ? result : [result];
  let code = "";
  for (const out of outputs) {
    if (!("output" in out)) continue;
    for (const item of out.output) {
      if (item.type === "chunk" && item.code) {
        code = item.code;
        break;
      }
    }
    if (code) break;
  }

  const moduleBox: { exports: Record<string, unknown> } = { exports: {} };
  const nodeRequire = createRequire(path.join(repoRoot, "package.json"));
  const localRequire = (id: string): unknown => {
    try {
      return nodeRequire(id);
    } catch {
      return noopStub;
    }
  };
  try {
    if (code) {
      const script = new vm.Script(code, { filename: `${filePath}.bundled.cjs` });
      script.runInContext(
        vm.createContext({ module: moduleBox, exports: moduleBox.exports, require: localRequire, console }),
        { timeout: 3000 },
      );
    }
  } catch {
    // Partial exports collected before an error are still safe to inspect for data fields.
  }
  moduleCache.set(filePath, { mtimeMs, mod: moduleBox.exports });
  return moduleBox.exports;
}

export interface CuratedLoaderHooks {
  /** Optional Vite dev-server SSR loader (handles TS imports in dev). */
  ssrLoadModule?: (url: string) => Promise<Record<string, unknown>>;
  /** Optional explicit list of absolute or repo-relative module paths. */
  curatedPaths?: readonly string[];
}

/** Load whatever optional curated DemoDoc data modules exist on disk.
 *  Missing files or modules that fail to load in Node never throw: they are
 *  skipped so base agent docs always emit. */
export async function loadOptionalCuratedDocs(
  repoRoot: string,
  validRoutes: ReadonlySet<string>,
  hooks: CuratedLoaderHooks = {},
): Promise<Record<string, CuratedRouteDocData>> {
  const envPaths = process.env.ZJ_AGENT_DOC_CURATED?.split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const requested = hooks.curatedPaths ?? (envPaths && envPaths.length > 0 ? envPaths : undefined);
  const candidates = requested
    ? requested.map((p) => (path.isAbsolute(p) ? p : path.join(repoRoot, p)))
    : defaultCuratedCandidates(repoRoot);

  const merged: Record<string, CuratedRouteDocData> = {};
  for (const filePath of candidates) {
    if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) continue;
    let mod: Record<string, unknown> | undefined;
    if (hooks.ssrLoadModule) {
      try {
        mod = (await hooks.ssrLoadModule(filePath)) as Record<string, unknown>;
      } catch {
        mod = undefined;
      }
    }
    if (!mod) {
      try {
        mod = await loadPureDataTsModule(filePath, repoRoot);
      } catch {
        mod = undefined;
      }
    }
    if (!mod) continue;
    Object.assign(merged, extractCuratedDocsFromModule(mod, filePath, validRoutes));
  }
  return merged;
}

export interface NormalizedProp {
  name: string;
  type?: string;
  typeDetail?: string;
  defaultValue?: string;
  required: boolean;
  description?: string;
}

export function normalizePropRows(raw: unknown): NormalizedProp[] {
  if (!Array.isArray(raw)) return [];
  const rows: NormalizedProp[] = [];
  for (const item of raw as CuratedPropInput[]) {
    if (!isRecord(item)) continue;
    const name = typeof item.name === "string" ? item.name.trim() : "";
    if (!name) continue;
    const type = typeof item.type === "string" && item.type.trim() ? item.type.trim() : undefined;
    const typeDetail =
      typeof item.typeDetail === "string" && item.typeDetail.trim() ? item.typeDetail.trim() : undefined;
    const rawDefault = item.defaultValue !== undefined ? item.defaultValue : item.default;
    const defaultValue =
      typeof rawDefault === "string"
        ? rawDefault.trim() || undefined
        : typeof rawDefault === "number" || typeof rawDefault === "boolean"
          ? String(rawDefault)
          : undefined;
    const description =
      resolveDocText(item.noteKey) ??
      resolveDocText(item.descKey) ??
      resolveDocText(item.description) ??
      resolveDocText(item.desc);
    rows.push({ name, type, typeDetail, defaultValue, required: item.required === true, description });
  }
  return rows;
}

export function normalizeNoteItems(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  const out: string[] = [];
  for (const item of raw as (string | CuratedNoteInput)[]) {
    if (typeof item === "string") {
      const text = resolveDocText(item);
      if (text) out.push(text);
      continue;
    }
    if (!isRecord(item)) continue;
    const title =
      resolveDocText(item.titleKey) ?? resolveDocText(item.title) ?? resolveDocText(item.label) ?? undefined;
    const body =
      resolveDocText(item.noteKey) ??
      resolveDocText(item.bodyKey) ??
      resolveDocText(item.body) ??
      resolveDocText(item.description) ??
      resolveDocText(item.descKey);
    if (title && body) out.push(`**${title}:** ${body}`);
    else if (body) out.push(body);
    else if (title) out.push(title);
  }
  return out;
}

/** Markdown table cell sanitizer: GFM requires escaping pipes even inside code spans. */
export function mdTableCell(text: string): string {
  return text
    .replace(/\|/g, "\\|")
    .replace(/\r?\n+/g, " ")
    .trim();
}

export function codeSpan(text: string): string {
  return `\`${text.replace(/`/g, "'").trim()}\``;
}

/** Serialize curated route doc data into Markdown sections. Pure data only. */
export function serializeCuratedSections(spec: CuratedRouteDocData): string {
  const parts: string[] = [];

  const overviewBullets: string[] = [];
  const overviewLines: string[] = [];
  if (spec.overview && !Array.isArray(spec.overview) && isRecord(spec.overview)) {
    const when = resolveDocText(spec.overview.whenToUseKey);
    if (when) overviewLines.push(when);
    for (const item of spec.overview.variantGuide ?? []) {
      const label = item.label ? codeSpan(item.label) : "";
      const note = resolveDocText(item.noteKey);
      if (label && note) overviewBullets.push(`${label} — ${note}`);
      else if (note) overviewBullets.push(note);
    }
  }
  overviewLines.push(...(spec.overviewKeys ?? []).map((k) => resolveDocText(k)).filter((s): s is string => Boolean(s)));
  const overviewList = Array.isArray(spec.overview) ? normalizeNoteItems(spec.overview) : [];
  const overviewOut = [
    ...overviewLines.map((line) => `- ${line}`),
    ...overviewBullets.map((line) => `- ${line}`),
    ...overviewList.map((line) => `- ${line}`),
  ];
  if (overviewOut.length > 0) {
    parts.push(`## Overview\n\n${overviewOut.join("\n")}\n`);
  }

  const props = normalizePropRows(spec.props ?? spec.api?.props);
  const typeDocs = Array.isArray(spec.api?.types) ? spec.api.types : [];
  const inheritance = [
    ...normalizeNoteItems(spec.api?.inheritanceKeys),
    ...(resolveDocText(spec.inheritsKey) ? [resolveDocText(spec.inheritsKey) as string] : []),
  ];
  if (props.length > 0 || typeDocs.length > 0 || inheritance.length > 0) {
    let section = "## Props and API\n";
    if (props.length > 0) {
      const header = "| Prop | Type | Default | Description |\n| --- | --- | --- | --- |";
      const rows = props.map((p) => {
        const propLabel = p.required ? `${codeSpan(p.name)} (required)` : codeSpan(p.name);
        const typeCell = p.type
          ? p.typeDetail
            ? `${codeSpan(p.type)} ${codeSpan(p.typeDetail)}`
            : codeSpan(p.type)
          : p.typeDetail
            ? codeSpan(p.typeDetail)
            : "—";
        const defCell = !p.defaultValue || p.defaultValue === "—" ? "—" : codeSpan(p.defaultValue);
        const descCell = mdTableCell(p.description ?? "");
        return `| ${mdTableCell(propLabel)} | ${mdTableCell(typeCell)} | ${mdTableCell(defCell)} | ${descCell} |`;
      });
      section += `\n${header}\n${rows.join("\n")}\n`;
    }
    if (typeDocs.length > 0) {
      section += "\nType aliases:\n\n| Type | Definition |\n| --- | --- |\n";
      for (const td of typeDocs) {
        section += `| ${codeSpan(td.name)} | ${codeSpan(mdTableCell(td.definition))} |\n`;
      }
    }
    if (inheritance.length > 0) {
      section += `\n${inheritance.map((line) => `- ${line}`).join("\n")}\n`;
    }
    parts.push(section);
  }

  const behavior = [...normalizeNoteItems(spec.behavior), ...normalizeNoteItems(spec.behaviorKeys)];
  if (behavior.length > 0) {
    parts.push(`## Accessibility and behavior\n\n${behavior.map((line) => `- ${line}`).join("\n")}\n`);
  }

  const materialsBullets = normalizeNoteItems(spec.materialKeys);
  const materialLines: string[] = [];
  if (spec.materials && isRecord(spec.materials)) {
    const summary = resolveDocText(spec.materials.summaryKey);
    if (summary) materialLines.push(summary);
    for (const item of spec.materials.items ?? []) {
      const label = item.label ? codeSpan(item.label) : "";
      const note = resolveDocText(item.noteKey) ?? resolveDocText(item.description);
      if (label && note) materialsBullets.push(`${label} — ${note}`);
      else if (note) materialsBullets.push(note);
    }
    if (spec.materials.fragments && spec.materials.fragments.length > 0) {
      materialLines.push(`Fragments: ${spec.materials.fragments.map(codeSpan).join(", ")}.`);
    }
    const fragNote = resolveDocText(spec.materials.fragmentsNoteKey);
    if (fragNote) materialLines.push(fragNote);
  }
  if (materialLines.length > 0 || materialsBullets.length > 0) {
    let text = "## Materials and styling notes\n\n";
    text += materialLines.join("\n\n");
    if (materialLines.length > 0 && materialsBullets.length > 0) text += "\n\n";
    text += materialsBullets.map((line) => `- ${line}`).join("\n");
    parts.push(`${text.trim()}\n`);
  }

  const extraNotes = normalizeNoteItems(spec.notes);
  if (extraNotes.length > 0) {
    parts.push(`## Notes\n\n${extraNotes.map((line) => `- ${line}`).join("\n")}\n`);
  }

  if (Array.isArray(spec.examples)) {
    const blocks: string[] = [];
    for (const ex of spec.examples) {
      if (!isRecord(ex)) continue;
      const title = resolveDocText(ex.titleKey) ?? resolveDocText(ex.title);
      const body = resolveDocText(ex.bodyKey) ?? resolveDocText(ex.rationaleKey) ?? resolveDocText(ex.description);
      const code = typeof ex.code === "string" && ex.code.trim() ? ex.code.trim() : undefined;
      if (!title && !body && !code) continue;
      let block = title ? `### ${title}\n` : "";
      if (body) block += `\n${body}\n`;
      if (code) block += `\n\`\`\`tsx\n${code}\n\`\`\`\n`;
      blocks.push(block);
    }
    if (blocks.length > 0) {
      parts.push(`## Usage examples\n\n${blocks.join("\n")}`);
    }
  }

  if (Array.isArray(spec.related) && spec.related.length > 0) {
    const items: string[] = [];
    for (const rel of spec.related) {
      if (!isRecord(rel)) continue;
      const note = resolveDocText(rel.noteKey) ?? resolveDocText(rel.description);
      const label = typeof rel.label === "string" && rel.label.trim() ? rel.label.trim() : undefined;
      if (typeof rel.route === "string" && rel.route.includes("/")) {
        const name = label ?? rel.route.split("/")[1] ?? rel.route;
        const link = `[${name}](/skills/${rel.route}.md)`;
        items.push(note ? `- ${link} — ${note}` : `- ${link}`);
      } else if (label) {
        items.push(note ? `- ${label} — ${note}` : `- ${label}`);
      }
    }
    if (items.length > 0) {
      parts.push(`## Related components\n\n${items.join("\n")}\n`);
    }
  }

  return parts.join("\n");
}
