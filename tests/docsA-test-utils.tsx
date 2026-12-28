// Shared test helpers for Domain Agent A component documentation (docsA).
// Node + React test utilities only — never imported by playground runtime code.

import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { cleanup, render } from "@testing-library/react";
import * as React from "react";
import { transformWithOxc } from "vite";
import { expect } from "vitest";
import { resolveRoute } from "../playground/src/lib/demos.ts";
import { enDocsA } from "../playground/src/lib/i18n/en/docsA.ts";
import { EN, type StringKey } from "../playground/src/lib/i18n/en.ts";
import { zhDocsA } from "../playground/src/lib/i18n/zh/docsA.ts";
import { ZH } from "../playground/src/lib/i18n/zh.ts";
import { getRouteNavRole, TASK_CATEGORIES } from "../playground/src/lib/taxonomy.ts";
import type { DemoDocData, DemoDocExample } from "../playground/src/workbench/demoDocTypes.ts";
import * as aiBarrel from "../src/ai/index.ts";
import * as brandBarrel from "../src/brand/index.ts";
import * as chatBarrel from "../src/chat/index.ts";
import * as editorBarrel from "../src/editor/index.ts";
import * as mainBarrel from "../src/index.ts";
import * as layoutBarrel from "../src/layout/index.ts";
import * as markdownBarrel from "../src/markdown/index.ts";
import * as resultsBarrel from "../src/results/index.ts";
import * as resultsMapBarrel from "../src/results/map/index.ts";
import * as stylesBarrel from "../src/styles/index.ts";
import { spawnTsc } from "./spawnTsc.ts";

const ROOT = process.cwd();

export const MODULE_MAP: Record<string, Record<string, unknown>> = {
  "@hezhijie0327/zjdesign": mainBarrel as unknown as Record<string, unknown>,
  "@hezhijie0327/zjdesign/styles": stylesBarrel as unknown as Record<string, unknown>,
  "@hezhijie0327/zjdesign/brand": brandBarrel as unknown as Record<string, unknown>,
  "@hezhijie0327/zjdesign/chat": chatBarrel as unknown as Record<string, unknown>,
  "@hezhijie0327/zjdesign/layout": layoutBarrel as unknown as Record<string, unknown>,
  "@hezhijie0327/zjdesign/markdown": markdownBarrel as unknown as Record<string, unknown>,
  "@hezhijie0327/zjdesign/editor": editorBarrel as unknown as Record<string, unknown>,
  "@hezhijie0327/zjdesign/results": resultsBarrel as unknown as Record<string, unknown>,
  "@hezhijie0327/zjdesign/results/map": resultsMapBarrel as unknown as Record<string, unknown>,
  "@hezhijie0327/zjdesign/ai": aiBarrel as unknown as Record<string, unknown>,
};

const LUCIDE_CACHE: { mod: Record<string, unknown> | null } = { mod: null };
async function lucideModule(): Promise<Record<string, unknown>> {
  if (!LUCIDE_CACHE.mod) LUCIDE_CACHE.mod = (await import("lucide-react")) as unknown as Record<string, unknown>;
  return LUCIDE_CACHE.mod;
}

// Filenames already owned by the 0.12 pilot docs + Workbench codeFilename values.
export const RESERVED_EXAMPLE_FILENAMES = new Set([
  "Button.tsx",
  "IconButton.tsx",
  "Switch.tsx",
  "Segmented.tsx",
  "Slider.tsx",
  "Dropdown.tsx",
  "SearchBox.tsx",
  "Kbd.tsx",
  "CopyButton.tsx",
  "QRCode.tsx",
  "Barcode.tsx",
  "ButtonActionRoles.tsx",
  "ButtonIconLabelStates.tsx",
  "ButtonSizeTiers.tsx",
  "ButtonPressHoverFeedback.tsx",
  "IconButtonMaterials.tsx",
  "IconButtonToggleTrigger.tsx",
  "IconButtonStatusDot.tsx",
  "IconButtonToolbarSizes.tsx",
  "SwitchSettingRow.tsx",
  "SwitchOnOffDisabled.tsx",
  "SwitchApplyGuidance.tsx",
  "QRToneAndShapes.tsx",
  "QRMonochromePrint.tsx",
  "QRCenterBrandIcon.tsx",
  "QRCornerEyeIcons.tsx",
  "QRWifiJoinPayload.tsx",
]);

export function collectDocKeys(data: DemoDocData): string[] {
  const out: string[] = [];
  const push = (k: unknown) => {
    if (typeof k === "string") out.push(k);
  };
  if (data.overview) {
    push(data.overview.whenToUseKey);
    for (const v of data.overview.variantGuide) push(v.noteKey);
  }
  if (data.api) {
    for (const p of data.api.props) push(p.noteKey);
    for (const k of data.api.inheritanceKeys ?? []) push(k);
  }
  for (const k of data.behavior ?? []) push(k);
  if (data.materials) {
    push(data.materials.summaryKey);
    push(data.materials.fragmentsNoteKey);
    for (const m of data.materials.items) push(m.noteKey);
  }
  for (const r of data.related ?? []) push(r.noteKey);
  return out;
}

export function checkDocDataShape(data: DemoDocData, expectedRouteKey: string): void {
  expect(JSON.parse(JSON.stringify(data)), `${expectedRouteKey} JSON round-trip`).toStrictEqual(data);
  expect(data.routeKey).toBe(expectedRouteKey);
  expect(getRouteNavRole(data.routeKey)).toBe("component");
  const resolvedSelf = resolveRoute(data.routeKey);
  expect(resolvedSelf, `registry route ${data.routeKey}`).not.toBeNull();
  for (const cat of TASK_CATEGORIES) {
    expect(data.routeKey.startsWith(`${cat.id}/`), `${data.routeKey} must not use category prefix ${cat.id}`).toBe(
      false,
    );
  }
  expect(data.sourcePath, `${expectedRouteKey} sourcePath`).toBeTruthy();
  expect(data.sourcePath!.startsWith("src/")).toBe(true);
  expect(fs.existsSync(data.sourcePath!), `source file ${data.sourcePath}`).toBe(true);
  expect(data.importFrom).toBeTruthy();
  const barrel = MODULE_MAP[data.importFrom];
  expect(barrel, `importFrom module map ${data.importFrom}`).toBeTruthy();
  expect(barrel![data.componentName], `${data.componentName} exported from ${data.importFrom}`).toBeTruthy();

  const related = data.related ?? [];
  expect(related.length, `${expectedRouteKey} related links`).toBeGreaterThan(0);
  const relRoutes = related.map((r) => r.route);
  expect(new Set(relRoutes).size).toBe(relRoutes.length);
  for (const item of related) {
    expect(item.route).not.toBe(data.routeKey);
    for (const cat of TASK_CATEGORIES) {
      expect(item.route.startsWith(`${cat.id}/`), `related ${item.route} uses category prefix ${cat.id}`).toBe(false);
    }
    const r = resolveRoute(item.route);
    expect(r, `related route ${item.route}`).not.toBeNull();
    expect(item.label, `related label matches registry title for ${item.route}`).toBe(r!.entry.title);
    expect(getRouteNavRole(item.route), `related ${item.route} stays in component navRole`).toBe("component");
  }

  if (data.api) {
    expect(data.api.props.length).toBeGreaterThan(0);
    const names = data.api.props.map((p) => p.name);
    expect(new Set(names).size).toBe(names.length);
  }
  if (data.materials) {
    expect(data.materials.fragments.length).toBeGreaterThan(0);
    const fragSrc = fs.readFileSync("src/styles/fragments.ts", "utf8");
    for (const frag of data.materials.fragments) {
      expect(fragSrc, `fragment ${frag} exists in fragments.ts`).toContain(`export const ${frag} =`);
    }
  }
}

export function checkDocsI18nKeys(data: DemoDocData, examples: readonly DemoDocExample[] = []): void {
  const keys = [...collectDocKeys(data)];
  for (const ex of examples) keys.push(ex.titleKey, ex.rationaleKey);
  for (const key of keys) {
    expect(enDocsA[key as keyof typeof enDocsA], `owned key ${key} in enDocsA`).toBeTruthy();
    expect(zhDocsA[key as keyof typeof zhDocsA], `owned key ${key} in zhDocsA`).toBeTruthy();
    expect(EN[key as StringKey], `EN resolves ${key}`).toBeTruthy();
    expect(ZH[key as StringKey], `ZH resolves ${key}`).toBeTruthy();
  }
}

export function checkDocsACatalogParity(): void {
  expect(fs.readFileSync("playground/src/lib/i18n/en/docsA.ts", "utf8")).not.toContain(
    "@icons-pack/react-simple-icons",
  );
  expect(fs.readFileSync("playground/src/lib/i18n/zh/docsA.ts", "utf8")).not.toContain(
    "@icons-pack/react-simple-icons",
  );
  const enKeys = Object.keys(enDocsA);
  const zhKeys = Object.keys(zhDocsA);
  expect([...zhKeys].sort()).toEqual([...enKeys].sort());
  for (const k of enKeys) {
    expect(k.startsWith("demo.docsA.")).toBe(true);
    expect(enDocsA[k as keyof typeof enDocsA].trim().length).toBeGreaterThan(0);
    expect(zhDocsA[k as keyof typeof zhDocsA]!.trim().length).toBeGreaterThan(0);
  }
}

// ------------------------------- Lightweight source parser (brace-aware) ---

function stripComments(src: string): string {
  let out = "";
  let i = 0;
  let mode: "code" | "single" | "double" | "template" | "line" | "block" = "code";
  while (i < src.length) {
    const c = src[i]!;
    const n = src[i + 1];
    if (mode === "code") {
      if (c === "'") {
        mode = "single";
        out += c;
        i++;
        continue;
      }
      if (c === '"') {
        mode = "double";
        out += c;
        i++;
        continue;
      }
      if (c === "`") {
        mode = "template";
        out += c;
        i++;
        continue;
      }
      if (c === "/" && n === "/") {
        mode = "line";
        i += 2;
        continue;
      }
      if (c === "/" && n === "*") {
        mode = "block";
        i += 2;
        continue;
      }
      out += c;
      i++;
      continue;
    }
    if (mode === "single" || mode === "double" || mode === "template") {
      out += c;
      if (c === "\\") {
        out += n ?? "";
        i += 2;
        continue;
      }
      if ((mode === "single" && c === "'") || (mode === "double" && c === '"') || (mode === "template" && c === "`")) {
        mode = "code";
      }
      i++;
      continue;
    }
    if (mode === "line") {
      if (c === "\n") {
        out += "\n";
        mode = "code";
      }
      i++;
      continue;
    }
    // block comment
    if (c === "*" && n === "/") {
      mode = "code";
      i += 2;
      continue;
    }
    if (c === "\n") out += "\n";
    i++;
  }
  return out;
}

function findMatching(src: string, openIdx: number, open: string, close: string): number {
  let depth = 0;
  let quote: string | null = null;
  for (let i = openIdx; i < src.length; i++) {
    const c = src[i]!;
    if (quote) {
      if (c === "\\") {
        i++;
        continue;
      }
      if (c === quote) quote = null;
      continue;
    }
    if (c === "'" || c === '"' || c === "`") {
      quote = c;
      continue;
    }
    if (c === open) depth++;
    else if (c === close) {
      depth--;
      if (depth === 0) return i;
    }
  }
  throw new Error(`Unbalanced ${open}${close} in source at ${openIdx}`);
}

function splitTopLevel(src: string, separator: string): string[] {
  const parts: string[] = [];
  let start = 0;
  let brace = 0;
  let paren = 0;
  let bracket = 0;
  let angle = 0;
  let quote: string | null = null;
  for (let i = 0; i < src.length; i++) {
    const c = src[i]!;
    if (quote) {
      if (c === "\\") {
        i++;
        continue;
      }
      if (c === quote) quote = null;
      continue;
    }
    if (c === "'" || c === '"' || c === "`") {
      quote = c;
      continue;
    }
    if (c === "{") brace++;
    else if (c === "}") brace--;
    else if (c === "(") paren++;
    else if (c === ")") paren--;
    else if (c === "[") bracket++;
    else if (c === "]") bracket--;
    else if (c === "<") angle++;
    else if (c === ">" && src[i - 1] !== "=") angle = Math.max(0, angle - 1);
    if (brace === 0 && paren === 0 && bracket === 0 && angle === 0 && src.startsWith(separator, i)) {
      parts.push(src.slice(start, i));
      i += separator.length - 1;
      start = i + 1;
    }
  }
  parts.push(src.slice(start));
  return parts.map((p) => p.trim()).filter(Boolean);
}

interface TypeMembers {
  optional: Map<string, boolean>;
}

function parseObjectMembers(body: string): TypeMembers {
  const optional = new Map<string, boolean>();
  for (const rawMember of splitTopLevel(body, "\n")) {
    for (const stmt of rawMember.split(";")) {
      const s = stmt.trim().replace(/^readonly\s+/, "");
      const m = /^["']?(\w+)["']?\s*(\?)?:\s*([\s\S]+)$/.exec(s);
      if (!m) continue;
      optional.set(m[1]!, Boolean(m[2]));
    }
  }
  return { optional };
}

function mergeMembers(target: TypeMembers, source: TypeMembers, mode: "and" | "or"): TypeMembers {
  for (const [k, opt] of source.optional) {
    if (!target.optional.has(k)) target.optional.set(k, opt);
    else {
      const prev = target.optional.get(k)!;
      target.optional.set(k, mode === "and" ? prev && opt : prev || opt);
    }
  }
  return target;
}

function extractNamedTypeBlocks(src: string): Map<string, string> {
  const clean = stripComments(src);
  const out = new Map<string, string>();
  // interfaces (possibly generic) with extends clauses and body
  const ifaceRe = /(?:export\s+)?interface\s+(\w+)(?:<[^>{}]*>)?\s*([^{]*)\{/g;
  for (const m of clean.matchAll(ifaceRe)) {
    const name = m[1]!;
    const openIdx = m.index! + m[0].lastIndexOf("{");
    const closeIdx = findMatching(clean, openIdx, "{", "}");
    const heritage = m[2] ?? "";
    const extMatch = /\bextends\s+([\s\S]+)$/.exec(heritage);
    const heritageBody = extMatch ? extMatch[1]! : "";
    out.set(name, `${heritageBody ? `extends:${heritageBody}__ENDEXT__` : ""}{${clean.slice(openIdx + 1, closeIdx)}}`);
  }
  // type aliases
  const typeRe = /(?:export\s+)?type\s+(\w+)(?:<[^>{}]*>)?\s*=\s*/g;
  for (const m of clean.matchAll(typeRe)) {
    const name = m[1]!;
    const start = m.index! + m[0].length;
    // end at top-level newline followed by non-continuation
    let brace = 0;
    let paren = 0;
    let angle = 0;
    let quote: string | null = null;
    let end = clean.length;
    for (let i = start; i < clean.length; i++) {
      const c = clean[i]!;
      if (quote) {
        if (c === "\\") {
          i++;
          continue;
        }
        if (c === quote) quote = null;
        continue;
      }
      if (c === "'" || c === '"') {
        quote = c;
        continue;
      }
      if (c === "{") brace++;
      else if (c === "}") brace--;
      else if (c === "(") paren++;
      else if (c === ")") paren--;
      else if (c === "<") angle++;
      else if (c === ">" && clean[i - 1] !== "=") angle = Math.max(0, angle - 1);
      if (c === "\n" && brace === 0 && paren === 0 && angle === 0) {
        const rest = clean.slice(i + 1);
        if (/^\s*(?:export\b|interface\b|type\b|function\b|const\b|let\b|\/\*|\/\/)/.test(rest)) {
          end = i;
          break;
        }
      }
      if (c === ";" && brace === 0 && paren === 0 && angle === 0) {
        end = i;
        break;
      }
    }
    out.set(name, clean.slice(start, end).trim());
  }
  return out;
}

function resolveTypeExpr(expr: string, blocks: Map<string, string>, seen: Set<string>): TypeMembers {
  const s = expr.trim();
  const acc: TypeMembers = { optional: new Map() };
  if (!s) return acc;
  const andParts = splitTopLevel(s, "&");
  if (andParts.length > 1) {
    for (const p of andParts) mergeMembers(acc, resolveTypeExpr(p, blocks, seen), "and");
    return acc;
  }
  if (s.startsWith("(") && findMatching(s, 0, "(", ")") === s.length - 1) {
    return resolveTypeExpr(s.slice(1, -1), blocks, seen);
  }
  const orParts = splitTopLevel(s, "|");
  if (orParts.length > 1) {
    const merged: TypeMembers = { optional: new Map() };
    for (const p of orParts) mergeMembers(merged, resolveTypeExpr(p, blocks, seen), "or");
    return merged;
  }
  if (s.startsWith("{") && findMatching(s, 0, "{", "}") === s.length - 1) {
    const own = parseObjectMembers(s.slice(1, -1));
    mergeMembers(acc, own, "and");
    return acc;
  }
  if (s.startsWith("extends:")) {
    const [heritage, rest] = s.split("__ENDEXT__");
    for (const h of splitTopLevel(heritage!.replace(/^extends:/, ""), ",")) {
      mergeMembers(acc, resolveTypeExpr(h, blocks, seen), "and");
    }
    if (rest) mergeMembers(acc, resolveTypeExpr(rest, blocks, seen), "and");
    return acc;
  }
  if (s.startsWith("Omit<") || s.startsWith("Pick<")) {
    const open = s.indexOf("<");
    const close = findMatching(s, open, "<", ">");
    const inner = s.slice(open + 1, close);
    const args = splitTopLevel(inner, ",");
    const base = args[0] ? resolveTypeExpr(args[0], blocks, seen) : { optional: new Map<string, boolean>() };
    if (s.startsWith("Omit<") && args[1]) {
      const omitted = new Set([...args[1].matchAll(/["']([^"']+)["']/g)].map((m) => m[1]!));
      for (const k of omitted) base.optional.delete(k);
      return base;
    }
    if (s.startsWith("Pick<") && args[1]) {
      const keep = new Set([...args[1].matchAll(/["']([^"']+)["']/g)].map((m) => m[1]!));
      for (const k of [...base.optional.keys()]) if (!keep.has(k)) base.optional.delete(k);
      return base;
    }
    return base;
  }
  const idMatch = /^(\w+)/.exec(s);
  if (idMatch) {
    const name = idMatch[1]!;
    if (seen.has(name)) return acc;
    const block = blocks.get(name);
    if (block) {
      const nextSeen = new Set(seen);
      nextSeen.add(name);
      return resolveTypeExpr(block, blocks, nextSeen);
    }
  }
  return acc;
}

export function extractObjectBindingDefaults(src: string): Map<string, string> {
  const clean = stripComments(src);
  const defaults = new Map<string, string>();
  const recordPattern = (pattern: string) => {
    const inner = pattern.slice(1, -1);
    for (const item of splitTopLevel(inner, ",")) {
      const eq = item.indexOf("=");
      if (eq > 0) {
        const name = item
          .slice(0, eq)
          .trim()
          .replace(/^readonly\s+/, "");
        const init = item.slice(eq + 1).trim();
        if (/^\w+$/.test(name) && init) defaults.set(name, init);
      }
    }
  };
  for (let i = 0; i < clean.length; i++) {
    if (clean[i] !== "{") continue;
    // Check whether this is a binding pattern: preceded by "(" or "const " or "let " or after "= " or preceded by ", " inside params
    const before = clean.slice(Math.max(0, i - 40), i);
    const isParamOrDecl = /(?:\(|,|\bconst\s+|\blet\s+|=)\s*$/.test(before);
    if (!isParamOrDecl) continue;
    const end = findMatching(clean, i, "{", "}");
    // parameter: `}: Props` followed by `)` or `=`, or `}: Props = {` — inspect raw after
    const rawAfter = clean.slice(end + 1, end + 200);
    const paramPattern = /^\s*\??\s*(?:\)\s*(?:=>|\{)|:\s*[\w.<>[\], |'"&-]+\s*(?:\)|=)|,\s*[\w\s,]+\)\s*\{)/.test(
      rawAfter,
    );
    const varDeclPattern = /^\s*=\s*[A-Za-z_$]/.test(rawAfter) && /\b(?:const|let)\s*$/.test(before);
    if (paramPattern || varDeclPattern) recordPattern(clean.slice(i, end + 1));
    i = end;
  }
  return defaults;
}

function allowedHtmlDefaults(on: boolean): string[] {
  return on ? ["className", "children", "id", "title", "style"] : [];
}

export interface SourcePropCheckOptions {
  interfaceName?: string;
  interfaceSourcePath?: string;
  allowPropNames?: readonly string[];
  allowComputedDefaults?: readonly string[];
}

export function checkPropsAgainstSource(data: DemoDocData, opts: SourcePropCheckOptions = {}): void {
  const src = fs.readFileSync(data.sourcePath!, "utf8");
  const ifaceSrc = opts.interfaceSourcePath ? fs.readFileSync(opts.interfaceSourcePath, "utf8") : src;
  const blocks = extractNamedTypeBlocks(ifaceSrc);
  const ifaceName = opts.interfaceName ?? `${data.componentName}Props`;
  expect(blocks.has(ifaceName), `${data.componentName} has type/interface ${ifaceName} in ${data.sourcePath}`).toBe(
    true,
  );
  const resolved = resolveTypeExpr(blocks.get(ifaceName)!, blocks, new Set([ifaceName]));
  const defaults = extractObjectBindingDefaults(src);
  const htmlInherited = blocks.get(ifaceName)!.includes("HTMLAttributes");
  const extraNames = new Set([...allowedHtmlDefaults(htmlInherited), ...(opts.allowPropNames ?? [])]);

  for (const prop of data.api?.props ?? []) {
    if (extraNames.has(prop.name)) continue;
    expect(
      resolved.optional.has(prop.name),
      `${data.componentName}.${prop.name} declared in ${ifaceName} (${[...resolved.optional.keys()].join(", ")})`,
    ).toBe(true);
    const expectedRequired = !resolved.optional.get(prop.name);
    expect(Boolean(prop.required), `${data.componentName}.${prop.name} required flag`).toBe(expectedRequired);
    if (prop.required) {
      expect(prop.defaultValue, `${prop.name} required default literal`).toBe("—");
    } else if (defaults.has(prop.name)) {
      expect(prop.defaultValue, `${data.componentName}.${prop.name} default literal matches destructuring`).toBe(
        defaults.get(prop.name),
      );
    } else if (!(opts.allowComputedDefaults ?? []).includes(prop.name)) {
      expect(
        prop.defaultValue,
        `${data.componentName}.${prop.name} without source initializer defaults to undefined literal`,
      ).toBe("undefined");
    }
  }
}

// ------------------------------- Examples static & tsc checks --------------

const FORBIDDEN_CODE_SNIPPETS = [
  "data-workbench",
  "data-dropdown-variant",
  "data-dropdown-long-list",
  "data-kbd-standalone",
  "data-slider-gallery",
  "data-switch-state",
  "data-segment-gallery",
  "@icons-pack",
  'from "uqr"',
  "shiki",
  "useT(",
  "demo.docsA.",
];

export function checkExamplesStatic(examples: readonly DemoDocExample[], allSeen: Set<string>): void {
  for (const ex of examples) {
    expect(allSeen.has(ex.filename), `globally unique filename ${ex.filename}`).toBe(false);
    allSeen.add(ex.filename);
    expect(RESERVED_EXAMPLE_FILENAMES.has(ex.filename), `${ex.filename} is reserved`).toBe(false);
    expect(/^[A-Z][A-Za-z0-9]*\.tsx$/.test(ex.filename), `PascalCase filename ${ex.filename}`).toBe(true);
    const base = ex.filename.replace(/\.tsx$/, "");
    expect(ex.code, `${ex.filename} exports function named ${base}`).toMatch(new RegExp(`export function ${base}\\(`));
    expect(ex.code.match(/^export function /gm)?.length, `${ex.filename} has exactly one exported function`).toBe(1);
    for (const line of ex.code.split("\n")) {
      if (!line.startsWith("import ")) continue;
      const m = /^import \{([^}]+)\} from "([^"]+)";$/.exec(line.trim());
      expect(m, `${ex.filename} single-line named import: ${line}`).toBeTruthy();
      const spec = m![2]!;
      const allowedSpec = spec === "react" || spec === "lucide-react" || Object.hasOwn(MODULE_MAP, spec);
      expect(allowedSpec, `${ex.filename} supported import specifier ${spec}`).toBe(true);
    }
    for (const forbidden of FORBIDDEN_CODE_SNIPPETS) {
      expect(ex.code.includes(forbidden), `${ex.filename} must not contain ${forbidden}`).toBe(false);
    }
    // Every JSX tag root identifier must be imported as value or declared locally in code.
    const importedNames = new Set<string>();
    for (const m of ex.code.matchAll(/^import \{([^}]+)\} from "[^"]+";$/gm)) {
      for (const raw of m[1]!.split(",")) {
        const n = raw
          .trim()
          .split(/\s+as\s+/)
          .pop()!
          .trim();
        if (n && n !== "type") importedNames.add(n);
      }
    }
    const localFns = new Set([...ex.code.matchAll(/function\s+([A-Z]\w*)/g)].map((m) => m[1]!));
    const codeForTags = ex.code.replace(/use(?:Ref|State|Memo|Callback)<[^>]+>/g, "");
    for (const tagMatch of codeForTags.matchAll(/<([A-Z][A-Za-z0-9]*)\b/g)) {
      const tag = tagMatch[1]!;
      expect(
        importedNames.has(tag) || localFns.has(tag),
        `${ex.filename} JSX tag <${tag}> is imported or locally declared`,
      ).toBe(true);
    }
  }
}

export function runTscOnExampleFiles(files: Record<string, string>): { status: number | null; output: string } {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "zj-docsA-tsc-"));
  try {
    fs.symlinkSync(path.join(ROOT, "node_modules"), path.join(dir, "node_modules"), "junction");
    fs.mkdirSync(path.join(dir, "cases"), { recursive: true });
    for (const [name, code] of Object.entries(files)) {
      fs.writeFileSync(path.join(dir, "cases", `${name}.tsx`), code, "utf8");
    }
    const tsconfig = {
      compilerOptions: {
        target: "ES2022",
        lib: ["ES2022", "DOM", "DOM.Iterable"],
        module: "ESNext",
        moduleResolution: "bundler",
        jsx: "react-jsx",
        strict: true,
        noUncheckedIndexedAccess: true,
        verbatimModuleSyntax: true,
        isolatedModules: true,
        allowImportingTsExtensions: true,
        skipLibCheck: true,
        noEmit: true,
        paths: {
          "@hezhijie0327/zjdesign": [path.join(ROOT, "src/index.ts")],
          "@hezhijie0327/zjdesign/*": [path.join(ROOT, "src/*")],
          "mdast-util-mark": [path.join(ROOT, "src/types/mdast-util-mark.d.ts")],
        },
      },
      include: ["./cases/*.tsx", path.join(ROOT, "src/types")],
    };
    fs.writeFileSync(path.join(dir, "tsconfig.json"), JSON.stringify(tsconfig, null, 2), "utf8");
    const r = spawnTsc(["-p", path.join(dir, "tsconfig.json"), "--pretty", "false"], {
      encoding: "utf8",
      maxBuffer: 32 * 1024 * 1024,
    });
    return { status: r.status, output: `${r.stdout ?? ""}${r.stderr ?? ""}` };
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

export async function evaluateExampleComponent(code: string): Promise<React.ComponentType> {
  const lines = code.split("\n");
  const importLines = lines.filter((l) => l.startsWith("import "));
  const body = lines
    .filter((l) => !l.startsWith("import "))
    .join("\n")
    .replace(/\bexport\s+function\s+\w+/, "function __Example");
  const bindings: Record<string, unknown> = { useState: React.useState };
  for (const line of importLines) {
    const m = /^import \{([^}]+)\} from "([^"]+)";$/.exec(line.trim());
    expect(m, `import line ${line}`).toBeTruthy();
    const pkg =
      m![2] === "react"
        ? (React as unknown as Record<string, unknown>)
        : m![2] === "lucide-react"
          ? await lucideModule()
          : MODULE_MAP[m![2]!];
    expect(pkg, `module for ${m![2]}`).toBeTruthy();
    for (const rawName of m![1]!
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)) {
      if (m![2] === "react") {
        expect(
          ["useState", "useEffect", "useRef", "useMemo"].includes(rawName),
          `supported react hook ${rawName}`,
        ).toBe(true);
        bindings[rawName] = (React as unknown as Record<string, unknown>)[rawName];
      } else {
        expect(pkg![rawName], `export ${rawName} in ${m![2]}`).toBeTruthy();
        bindings[rawName] = pkg![rawName];
      }
    }
  }
  const transformed = await transformWithOxc(body, "example.tsx", {
    lang: "tsx",
    jsx: { runtime: "classic", pragma: "React.createElement", pragmaFrag: "React.Fragment" },
  });
  const names = Object.keys(bindings);
  const fn = new Function("React", ...names, `"use strict";\n${transformed.code}\nreturn __Example;`);
  return fn(React, ...names.map((n) => bindings[n])) as React.ComponentType;
}

export function canonicalHtml(node: Node | null): string {
  if (!node) return "";
  const ser = (n: Node): string => {
    if (n.nodeType === Node.TEXT_NODE) return n.nodeValue ?? "";
    if (n.nodeType !== Node.ELEMENT_NODE) return "";
    const el = n as Element;
    const attrs = [...el.attributes]
      .map((a) => ({
        name: a.name,
        value:
          a.name === "id"
            ? "__id__"
            : ["aria-controls", "aria-labelledby", "aria-describedby", "aria-activedescendant"].includes(a.name)
              ? "__idref__"
              : a.value.includes("url(#")
                ? a.value.replace(/url\(#[^)]+\)/g, "url(#__paint__)")
                : a.value,
      }))
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((a) => ` ${a.name}=${JSON.stringify(a.value)}`)
      .join("");
    return `<${el.tagName.toLowerCase()}${attrs}>${[...el.childNodes].map(ser).join("")}</${el.tagName.toLowerCase()}>`;
  };
  return ser(node);
}

export async function checkExamplesRenderParity(examples: readonly DemoDocExample[]): Promise<void> {
  for (const ex of examples) {
    const Comp = await evaluateExampleComponent(ex.code);
    const a = render(ex.specimen);
    const b = render(<Comp />);
    expect(canonicalHtml(b.container.firstElementChild), `render parity for ${ex.filename}`).toBe(
      canonicalHtml(a.container.firstElementChild),
    );
    a.unmount();
    b.unmount();
  }
  cleanup();
}

export function walkSourceFiles(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) return walkSourceFiles(p);
    // Normalize to forward slashes so literal-path comparisons work on Windows too.
    return /\.tsx?$/.test(entry.name) ? [p.replaceAll("\\", "/")] : [];
  });
}

export function checkExampleLazyOwnership(ownership: Record<string, string>): void {
  expect(fs.existsSync("playground/src/demos/docs/index.ts")).toBe(false);
  const allFiles = walkSourceFiles("playground/src");
  for (const [exampleFile, ownerDemo] of Object.entries(ownership)) {
    const base = path.basename(exampleFile);
    for (const f of allFiles) {
      if (f === exampleFile) continue;
      const text = fs.readFileSync(f, "utf8");
      if (text.includes(base)) {
        expect(f, `${base} imported only by owning demo ${ownerDemo}`).toBe(ownerDemo);
      }
    }
    for (const shell of [
      "playground/src/App.tsx",
      "playground/src/HomePage.tsx",
      "playground/src/lib/demos.ts",
      "playground/src/SidebarNav.tsx",
    ]) {
      expect(fs.readFileSync(shell, "utf8").includes(base), `${shell} never references ${base}`).toBe(false);
    }
  }
}

export function runNodeImportCheck(docFile: string, exportNames: readonly string[]): void {
  const abs = pathToFileURL(path.resolve(docFile)).href;
  const script = `import(${JSON.stringify(abs)}).then(m => { const out = ${JSON.stringify(exportNames)}.map(k => [k, m[k].routeKey]); process.stdout.write(JSON.stringify(out)); })`;
  const r = spawnSync(process.execPath, ["--input-type=module", "-e", script], { cwd: ROOT, encoding: "utf8" });
  expect(r.status, `Node import failed for ${docFile}: ${r.stderr}`).toBe(0);
  const parsed = JSON.parse(r.stdout) as Array<[string, string]>;
  expect(parsed.map((x) => x[0]).sort()).toEqual([...exportNames].sort());
  for (const [, routeKey] of parsed) expect(resolveRoute(routeKey)).not.toBeNull();
  const src = fs.readFileSync(docFile, "utf8");
  for (const m of src.matchAll(/^\s*import\s+(?!type\b)/gm)) {
    throw new Error(`Unexpected runtime import in ${docFile}: ${m[0]}`);
  }
  expect(/from\s+["'][^"']*\.tsx["']/.test(src)).toBe(false);
  expect(src.includes("Examples")).toBe(false);
}
