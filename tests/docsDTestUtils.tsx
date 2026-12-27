// Shared test utilities for Domain Agent D's curated DemoDoc suites.
// Not a test file itself (no `.test.` in name).

import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { type RenderResult, render } from "@testing-library/react";
import * as lucide from "lucide-react";
import type { ComponentType, ReactNode } from "react";
import * as React from "react";
import { transformWithOxc } from "vite";
import { EN, type StringKey } from "../playground/src/lib/i18n/en.ts";
import { ZH } from "../playground/src/lib/i18n/zh.ts";
import { I18nProvider } from "../playground/src/lib/i18n.tsx";
import type { DemoDocData, DemoDocExample } from "../playground/src/workbench/demoDocTypes.ts";
import { MotionProvider } from "../src/elements/MotionProvider/MotionProvider.tsx";
import * as mainBarrel from "../src/index.ts";
import * as layoutBarrel from "../src/layout/index.ts";
import * as markdownBarrel from "../src/markdown/index.ts";
import * as mediaBarrel from "../src/media/index.ts";
import * as paperBarrel from "../src/paper/index.ts";
import * as printBarrel from "../src/print/index.ts";
import * as resultsBarrel from "../src/results/index.ts";

export const ROOT = process.cwd();

const MODULE_MAP: Record<string, Record<string, unknown>> = {
  "@hezhijie0327/zjdesign": mainBarrel as unknown as Record<string, unknown>,
  "@hezhijie0327/zjdesign/markdown": markdownBarrel as unknown as Record<string, unknown>,
  "@hezhijie0327/zjdesign/media": mediaBarrel as unknown as Record<string, unknown>,
  "@hezhijie0327/zjdesign/paper": paperBarrel as unknown as Record<string, unknown>,
  "@hezhijie0327/zjdesign/print": printBarrel as unknown as Record<string, unknown>,
  "@hezhijie0327/zjdesign/results": resultsBarrel as unknown as Record<string, unknown>,
  "@hezhijie0327/zjdesign/layout": layoutBarrel as unknown as Record<string, unknown>,
  "lucide-react": lucide as unknown as Record<string, unknown>,
  react: React as unknown as Record<string, unknown>,
};

export function withDocProviders(node: ReactNode) {
  return (
    <I18nProvider>
      <MotionProvider enabled>{node}</MotionProvider>
    </I18nProvider>
  );
}

export function renderWithDocProviders(node: ReactNode): RenderResult {
  return render(withDocProviders(node));
}

/** Deterministic HTML serialization: sorts attributes and normalizes React useId tokens so mount order never matters. */
export function canonicalHtml(root: Element | null): string {
  if (!root) return "<null />";
  const normId = (s: string) => s.replace(/«[^»]*»|_r_[a-zA-Z0-9]+_/g, "<useId>");
  const ser = (node: Node): string => {
    if (node.nodeType === Node.TEXT_NODE) return normId(node.nodeValue ?? "");
    if (node.nodeType !== Node.ELEMENT_NODE) return "";
    const el = node as Element;
    const attrs = [...el.attributes]
      .map((a) => ({ name: a.name, value: normId(a.value) }))
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((a) => ` ${a.name}=${JSON.stringify(a.value)}`)
      .join("");
    return `<${el.tagName.toLowerCase()}${attrs}>${[...el.childNodes].map(ser).join("")}</${el.tagName.toLowerCase()}>`;
  };
  return ser(root);
}

export function evaluateExampleModule(code: string): Promise<ComponentType> {
  const lines = code.split("\n");
  const importLines = lines.filter((l) => l.startsWith("import "));
  const body = lines
    .filter((l) => !l.startsWith("import "))
    .join("\n")
    .replace(/\bexport\s+function\s+\w+/, "function Example");

  const bindings: Record<string, unknown> = {};
  for (const line of importLines) {
    const m = /^import\s+\{([^}]+)\}\s+from\s+"([^"]+)";$/.exec(line.trim());
    if (!m) throw new Error(`Unsupported import line in example code: ${line}`);
    const pkg = MODULE_MAP[m[2]!];
    if (!pkg) throw new Error(`Unknown package specifier in example code: ${m[2]}`);
    for (const raw of m[1]!.split(",")) {
      const trimmed = raw.trim().replace(/^type\s+/, "");
      if (!trimmed) continue;
      if (pkg[trimmed] === undefined) throw new Error(`Package ${m[2]} does not export value ${trimmed}`);
      bindings[trimmed] = pkg[trimmed];
    }
  }

  return transformWithOxc(body, "example.tsx", {
    lang: "tsx",
    jsx: { runtime: "classic", pragma: "React.createElement", pragmaFrag: "React.Fragment" },
  }).then((transformed) => {
    const names = Object.keys(bindings);
    const fn = new Function("React", ...names, `"use strict";\n${transformed.code}\nreturn Example;`);
    return fn(React, ...names.map((n) => bindings[n])) as ComponentType;
  });
}

export function runExamplesTsc(files: Record<string, string>): { status: number | null; output: string } {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "zj-docs-d-tsc-"));
  try {
    fs.symlinkSync(path.join(ROOT, "node_modules"), path.join(dir, "node_modules"), "junction");
    const casesDir = path.join(dir, "cases");
    fs.mkdirSync(casesDir, { recursive: true });
    for (const [name, code] of Object.entries(files)) {
      const safeName = name.replace(/\.tsx$/, "").replace(/[^a-zA-Z0-9_-]/g, "_");
      fs.writeFileSync(path.join(casesDir, `${safeName}.tsx`), code, "utf8");
    }
    const tsconfigPath = path.join(dir, "tsconfig.json");
    fs.writeFileSync(
      tsconfigPath,
      JSON.stringify(
        {
          compilerOptions: {
            target: "ES2022",
            lib: ["ES2022", "DOM", "DOM.Iterable"],
            module: "ESNext",
            moduleResolution: "bundler",
            allowImportingTsExtensions: true,
            resolveJsonModule: true,
            jsx: "react-jsx",
            strict: true,
            noUncheckedIndexedAccess: true,
            verbatimModuleSyntax: true,
            isolatedModules: true,
            skipLibCheck: true,
            noEmit: true,
            paths: {
              "@hezhijie0327/zjdesign": [path.join(ROOT, "src/index.ts")],
              "@hezhijie0327/zjdesign/*": [path.join(ROOT, "src/*")],
              "mdast-util-mark": [path.join(ROOT, "src/types/mdast-util-mark.d.ts")],
            },
          },
          include: ["./cases/*.tsx", path.join(ROOT, "src/types")],
        },
        null,
        2,
      ),
      "utf8",
    );
    const bin = path.join(ROOT, "node_modules/.bin/tsc");
    const r = spawnSync(bin, ["-p", tsconfigPath, "--pretty", "false"], {
      cwd: ROOT,
      encoding: "utf8",
      timeout: 120_000,
      maxBuffer: 32 * 1024 * 1024,
    });
    return { status: r.status, output: `${r.stdout ?? ""}${r.stderr ?? ""}` };
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

export function collectDocI18nKeys(value: unknown, out: Set<string> = new Set()): Set<string> {
  if (typeof value === "string") {
    if (value.startsWith("demo.docsD.")) out.add(value);
    return out;
  }
  if (Array.isArray(value)) {
    for (const item of value) collectDocI18nKeys(item, out);
    return out;
  }
  if (value && typeof value === "object") {
    for (const v of Object.values(value)) collectDocI18nKeys(v, out);
  }
  return out;
}

/** Top-level property names and optionality of an `export interface Name ... { ... }` block in a source file. */
export function extractInterfacePropMap(
  sourceRelPath: string,
  interfaceName: string,
): Map<string, { optional: boolean; typeText: string }> {
  const src = fs.readFileSync(path.join(ROOT, sourceRelPath), "utf8");
  const declRe = new RegExp(`export interface ${interfaceName}\\b[^{]*\\{`);
  const m = declRe.exec(src);
  if (!m) throw new Error(`Interface ${interfaceName} not found in ${sourceRelPath}`);
  const start = m.index + m[0].length - 1;
  let depth = 0;
  let end = start;
  for (; end < src.length; end++) {
    if (src[end] === "{") depth++;
    else if (src[end] === "}") {
      depth--;
      if (depth === 0) break;
    }
  }
  const body = src
    .slice(start + 1, end)
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\/\/.*$/gm, "");
  const map = new Map<string, { optional: boolean; typeText: string }>();
  // Split on newlines that start a new member at top-level (object literals in prop types contain nested newlines)
  const lines = body.split("\n");
  let current = "";
  let braceDepth = 0;
  const chunks: string[] = [];
  const flush = () => {
    const c = current.trim().replace(/;$/, "");
    if (c) chunks.push(c);
    current = "";
  };
  for (const line of lines) {
    if (!line.trim()) continue;
    if (braceDepth === 0 && /^[a-zA-Z_"]/.test(line.trim()) && current.trim()) flush();
    current += ` ${line.trim()}`;
    for (const ch of line) {
      if (ch === "{" || ch === "(" || ch === "[") braceDepth++;
      else if (ch === "}" || ch === ")" || ch === "]") braceDepth--;
    }
  }
  flush();
  for (const c of chunks) {
    const pm = /^("?[a-zA-Z0-9_-]+"?)(\?)?:\s*([\s\S]+)$/.exec(c);
    if (pm) map.set(pm[1]!.replace(/"/g, ""), { optional: Boolean(pm[2]), typeText: pm[3]!.trim() });
  }
  return map;
}

/** Extract inline parameter object type `{ ... }` of `export function Name({ ... }: { ... })` for inline-props components like NoResults/GroupHeader. */
export function extractInlineParamPropMap(
  sourceRelPath: string,
  fnName: string,
): Map<string, { optional: boolean; typeText: string }> {
  const src = fs.readFileSync(path.join(ROOT, sourceRelPath), "utf8");
  const sigIdx = src.indexOf(`export function ${fnName}({`);
  if (sigIdx < 0) throw new Error(`Function ${fnName} with inline object props not found in ${sourceRelPath}`);
  const typeMarker = "}: {";
  const markerIdx = src.indexOf(typeMarker, sigIdx);
  if (markerIdx < 0) throw new Error(`Inline type annotation not found for ${fnName}`);
  const start = markerIdx + typeMarker.length - 1;
  let depth = 0;
  let end = start;
  for (; end < src.length; end++) {
    if (src[end] === "{") depth++;
    else if (src[end] === "}") {
      depth--;
      if (depth === 0) break;
    }
  }
  const body = src
    .slice(start + 1, end)
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\/\/.*$/gm, "");
  const map = new Map<string, { optional: boolean; typeText: string }>();
  for (const rawLine of body.split("\n")) {
    const line = rawLine.trim().replace(/;$/, "");
    const pm = /^(\w+)(\?)?:\s*([\s\S]+)$/.exec(line);
    if (pm) map.set(pm[1]!, { optional: Boolean(pm[2]), typeText: pm[3]!.trim() });
  }
  return map;
}

export function assertDocI18nResolved(data: DemoDocData, examples: readonly DemoDocExample[]) {
  const keys = new Set<string>([
    ...collectDocI18nKeys(data),
    ...collectDocI18nKeys(examples.map(({ code: _c, specimen: _s, ...rest }) => rest)),
  ]);
  for (const k of keys) {
    const en = EN[k as StringKey];
    const zh = ZH[k as StringKey];
    if (!en?.trim()) throw new Error(`Missing EN copy for key ${k}`);
    if (!zh?.trim()) throw new Error(`Missing ZH copy for key ${k}`);
  }
  return keys;
}
