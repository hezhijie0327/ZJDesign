import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import * as lucide from "lucide-react";
import * as React from "react";
import { transformWithOxc } from "vite";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { serializeCuratedSections } from "../playground/agent-docs/curated.ts";
import * as aiExtraDemos from "../playground/src/demos/ai-extra.tsx";
import * as charts2Demos from "../playground/src/demos/charts2.tsx";
import * as chatPartsDemos from "../playground/src/demos/chat-parts.tsx";
import * as controlsExtraDemos from "../playground/src/demos/controls-extra.tsx";
import * as aiExtraDocs from "../playground/src/demos/docs/aiExtraDocData.ts";
import * as aiExtraExamplesModule from "../playground/src/demos/docs/aiExtraExamples.tsx";
import * as charts2Docs from "../playground/src/demos/docs/charts2DocData.ts";
import * as charts2ExamplesModule from "../playground/src/demos/docs/charts2Examples.tsx";
import * as chatPartsDocs from "../playground/src/demos/docs/chatPartsDocData.ts";
import * as chatPartsExamplesModule from "../playground/src/demos/docs/chatPartsExamples.tsx";
import * as controlsExtraDocs from "../playground/src/demos/docs/controlsExtraDocData.ts";
import * as controlsExtraExamplesModule from "../playground/src/demos/docs/controlsExtraExamples.tsx";
import * as layoutDocs from "../playground/src/demos/docs/layoutDocData.ts";
import * as layoutExamplesModule from "../playground/src/demos/docs/layoutExamples.tsx";
import * as mediaLightboxDocs from "../playground/src/demos/docs/mediaLightboxDocData.ts";
import * as mediaLightboxExamplesModule from "../playground/src/demos/docs/mediaLightboxExamples.tsx";
import * as overlayDocs from "../playground/src/demos/docs/overlayDocData.ts";
import * as overlayExamplesModule from "../playground/src/demos/docs/overlayExamples.tsx";
import * as paperDocs from "../playground/src/demos/docs/paperDocData.ts";
import * as paperExamplesModule from "../playground/src/demos/docs/paperExamples.tsx";
import * as resultsDocs from "../playground/src/demos/docs/resultsDocData.ts";
import * as resultsExamplesModule from "../playground/src/demos/docs/resultsExamples.tsx";
import * as layoutDemos from "../playground/src/demos/layout.tsx";
import * as mediaLightboxDemos from "../playground/src/demos/media-lightbox.tsx";
import * as overlayDemos from "../playground/src/demos/overlay.tsx";
import * as paperDemos from "../playground/src/demos/paper.tsx";
import * as resultsDemos from "../playground/src/demos/results.tsx";
import { DEMO_COMPONENTS } from "../playground/src/lib/demoComponents.ts";
import { GROUPS, resolveRoute } from "../playground/src/lib/demos.ts";
import * as enDocsCModule from "../playground/src/lib/i18n/en/docsC.ts";
import { EN, type StringKey } from "../playground/src/lib/i18n/en.ts";
import * as zhDocsCModule from "../playground/src/lib/i18n/zh/docsC.ts";
import { ZH } from "../playground/src/lib/i18n/zh.ts";
import { I18nProvider } from "../playground/src/lib/i18n.tsx";
import { getRouteNavRole } from "../playground/src/lib/taxonomy.ts";
import { DemoDoc } from "../playground/src/workbench/DemoDoc.tsx";
import { demoDocSectionHref, sectionParamFromHash } from "../playground/src/workbench/demoDocSection.ts";
import {
  DEMO_DOC_SECTION_ORDER,
  type DemoDocData,
  type DemoDocExample,
} from "../playground/src/workbench/demoDocTypes.ts";
import * as zjAi from "../src/ai/index.ts";
import { seedHash, Tape, tapePhysics } from "../src/atoms/Tape/Tape.tsx";
import { ComposerShell } from "../src/chat/ComposerShell.tsx";
import * as zjChat from "../src/chat/index.ts";
import { MotionProvider } from "../src/elements/MotionProvider/MotionProvider.tsx";
import { Popover } from "../src/elements/Popover/Popover.tsx";
import * as zjMain from "../src/index.ts";
import * as zjLayout from "../src/layout/index.ts";
import { AccuracyBarChart } from "../src/matter/Charts/AccuracyBarChart.tsx";
import { BarRow } from "../src/matter/Charts/BarRow.tsx";
import * as zjMedia from "../src/media/index.ts";
import * as zjPaper from "../src/paper/index.ts";
import { ImageResultsGrid } from "../src/results/image/ImageResultsGrid.tsx";
import * as zjResults from "../src/results/index.ts";
import { STRIP_SCROLLER, STRIP_TRACK } from "../src/results/stripLayout.ts";
import { GLASS, GLASS_STRONG, MENU } from "../src/styles/fragments.ts";
import * as zjStyles from "../src/styles/index.ts";
import { getRegistryRoutes } from "./playgroundInventory.ts";
import { spawnTsc } from "./spawnTsc.ts";

const ROOT = process.cwd();

const DOC_MODULES = [
  ["overlayDocData.ts", overlayDocs, overlayDemos],
  ["paperDocData.ts", paperDocs, paperDemos],
  ["resultsDocData.ts", resultsDocs, resultsDemos],
  ["controlsExtraDocData.ts", controlsExtraDocs, controlsExtraDemos],
  ["layoutDocData.ts", layoutDocs, layoutDemos],
  ["charts2DocData.ts", charts2Docs, charts2Demos],
  ["aiExtraDocData.ts", aiExtraDocs, aiExtraDemos],
  ["chatPartsDocData.ts", chatPartsDocs, chatPartsDemos],
  ["mediaLightboxDocData.ts", mediaLightboxDocs, mediaLightboxDemos],
] as const;

const ALL_DOC_DATA: DemoDocData[] = [];
for (const [, mod] of DOC_MODULES) {
  for (const val of Object.values(mod)) {
    if (val && typeof val === "object" && "routeKey" in val && "componentName" in val) {
      ALL_DOC_DATA.push(val as DemoDocData);
    }
  }
}

const EXAMPLE_EXPORTS: ReadonlyArray<readonly [string, unknown]> = [
  ...Object.entries(charts2ExamplesModule),
  ...Object.entries(overlayExamplesModule),
  ...Object.entries(paperExamplesModule),
  ...Object.entries(resultsExamplesModule),
  ...Object.entries(controlsExtraExamplesModule),
  ...Object.entries(layoutExamplesModule),
  ...Object.entries(aiExtraExamplesModule),
  ...Object.entries(chatPartsExamplesModule),
  ...Object.entries(mediaLightboxExamplesModule),
];

const ALL_EXAMPLES: readonly DemoDocExample[] = EXAMPLE_EXPORTS.flatMap(([, v]) =>
  Array.isArray(v) ? (v as DemoDocExample[]) : [],
);

// Route key -> example array passed on that route (chat-parts composes two exports; others match per-route export)
const CHAT_PARTS_EXAMPLES: readonly DemoDocExample[] = [
  ...chatPartsExamplesModule.composerShellExamples,
  ...chatPartsExamplesModule.bubbleExamples,
];

const ROUTE_EXAMPLES: Record<string, readonly DemoDocExample[]> = {
  "feedback/modal": overlayExamplesModule.modalExamples,
  "feedback/drawer": overlayExamplesModule.drawerExamples,
  "feedback/popover": overlayExamplesModule.popoverExamples,
  "feedback/confirm": overlayExamplesModule.confirmExamples,
  "feedback/signIn": overlayExamplesModule.signInExamples,
  "feedback/alert": overlayExamplesModule.alertExamples,
  "feedback/toast": overlayExamplesModule.toastExamples,
  "feedback/collapse": overlayExamplesModule.collapseExamples,
  "feedback/clamp-reveal": overlayExamplesModule.clampRevealExamples,
  "navigation/mobile-menu": overlayExamplesModule.mobileMenuExamples,
  "feedback/lightbox": overlayExamplesModule.lightboxRootExamples,
  "feedback/status-row": overlayExamplesModule.statusRowExamples,
  "paper/tape": paperExamplesModule.paperTapeExamples,
  "paper/paper-note": paperExamplesModule.paperSheetExamples,
  "paper/note-sheet": paperExamplesModule.noteRowExamples,
  "controls/time-picker": controlsExtraExamplesModule.timePickerExamples,
  "controls/action-dock": controlsExtraExamplesModule.actionDockExamples,
  "feedback/form-dialog": controlsExtraExamplesModule.formDialogExamples,
  "layout/panel-header": controlsExtraExamplesModule.panelHeaderExamples,
  "data/chip-actions": controlsExtraExamplesModule.chipActionsExamples,
  "layout/footer": layoutExamplesModule.footerExamples,
  "layout/page-frame": layoutExamplesModule.pageFrameExamples,
  "media/lightbox-direct": mediaLightboxExamplesModule.lightboxDirectExamples,
  "results/flow": resultsExamplesModule.infiniteSentinelExamples,
  "results/answers": resultsExamplesModule.calculatorAnswerExamples,
  "results/image-grid": resultsExamplesModule.imageResultsGridExamples,
  "charts/line-chart": charts2ExamplesModule.lineChartExamples,
  "charts/gauge": charts2ExamplesModule.gaugeChartExamples,
  "charts/data-bars": charts2ExamplesModule.sparklineExamples,
  "ai/clarify-parts": aiExtraExamplesModule.clarifyPartsExamples,
  "ai/browse-parts": aiExtraExamplesModule.browserPartsExamples,
  "ai/documents": aiExtraExamplesModule.aiDocumentsExamples,
  "ai/chat-parts": CHAT_PARTS_EXAMPLES,
};

const PACKAGE_MODULES: Record<string, Record<string, unknown>> = {
  "@hezhijie0327/zjdesign": zjMain as unknown as Record<string, unknown>,
  "@hezhijie0327/zjdesign/ai": zjAi as unknown as Record<string, unknown>,
  "@hezhijie0327/zjdesign/chat": zjChat as unknown as Record<string, unknown>,
  "@hezhijie0327/zjdesign/layout": zjLayout as unknown as Record<string, unknown>,
  "@hezhijie0327/zjdesign/media": zjMedia as unknown as Record<string, unknown>,
  "@hezhijie0327/zjdesign/paper": zjPaper as unknown as Record<string, unknown>,
  "@hezhijie0327/zjdesign/results": zjResults as unknown as Record<string, unknown>,
  "@hezhijie0327/zjdesign/styles": zjStyles as unknown as Record<string, unknown>,
  "lucide-react": lucide as unknown as Record<string, unknown>,
  react: React as unknown as Record<string, unknown>,
};

function collectI18nKeys(value: unknown, out: string[] = []): string[] {
  if (typeof value === "string") {
    if (value.startsWith("demo.docsC.")) out.push(value);
    return out;
  }
  if (Array.isArray(value)) {
    for (const v of value) collectI18nKeys(v, out);
    return out;
  }
  if (value && typeof value === "object") {
    for (const v of Object.values(value)) collectI18nKeys(v, out);
  }
  return out;
}

function withProviders(node: React.ReactElement) {
  return (
    <I18nProvider>
      <MotionProvider enabled>{node}</MotionProvider>
    </I18nProvider>
  );
}

const mountProbeState = { count: 0 };

function PlaygroundProbe() {
  React.useEffect(() => {
    mountProbeState.count += 1;
  }, []);
  return <div data-playground-node="">workbench specimen</div>;
}

// --- Source truth helpers (interface / inline parameter types) ---

const stripComments = (s: string) => s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");
const normType = (s: string) =>
  s
    .replace(/\s+/g, " ")
    .replace(/\s*([|,:<>[\]()])\s*/g, "$1")
    .trim();

function splitTopLevel(s: string, sep = ";"): string[] {
  const parts: string[] = [];
  let depth = 0;
  let start = 0;
  let quote: string | null = null;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i]!;
    if (quote) {
      if (ch === quote && s[i - 1] !== "\\") quote = null;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === "`") {
      quote = ch;
      continue;
    }
    if ("{[(<".includes(ch)) depth++;
    else if ("}])>".includes(ch)) depth = Math.max(0, depth - 1);
    else if (ch === sep && depth === 0) {
      parts.push(s.slice(start, i));
      start = i + 1;
    }
  }
  parts.push(s.slice(start));
  return parts.map((p) => p.trim()).filter(Boolean);
}

interface SourceMember {
  required: boolean;
  type: string;
  inherited?: boolean;
}

function parseMembers(body: string): Map<string, SourceMember> {
  const out = new Map<string, SourceMember>();
  for (const part of splitTopLevel(stripComments(body))) {
    const m = /^(\w+)\s*(\?)?\s*:\s*([\s\S]+)$/.exec(part);
    if (m) out.set(m[1]!, { required: !m[2], type: m[3]!.trim() });
  }
  return out;
}

function braceBlock(text: string, openIdx: number): { body: string; end: number } {
  let depth = 0;
  for (let i = openIdx; i < text.length; i++) {
    if (text[i] === "{") depth++;
    else if (text[i] === "}") {
      depth--;
      if (depth === 0) return { body: text.slice(openIdx + 1, i), end: i };
    }
  }
  throw new Error("unbalanced brace");
}

function sourcePropsFor(doc: DemoDocData): { members: Map<string, SourceMember>; paramText: string; src: string } {
  const src = fs.readFileSync(doc.sourcePath!, "utf8");
  let members = new Map<string, SourceMember>();
  let paramText = "";
  if (doc.routeKey === "results/row" || doc.routeKey === "results/flow" || doc.routeKey === "results/infobox") {
    const typeMarker = src.indexOf("}: {", src.indexOf("export function "));
    const idx = doc.routeKey === "results/row" ? src.indexOf("function ResultRow(") : typeMarker;
    void idx;
    const fnName =
      doc.routeKey === "results/row"
        ? "ResultRow"
        : doc.routeKey === "results/flow"
          ? "InfiniteScrollSentinel"
          : "Infobox";
    const fIdx = src.indexOf(`function ${fnName}(`);
    const tIdx = src.indexOf("}: {", fIdx);
    const bOpen = src.indexOf("{", tIdx + 2);
    members = parseMembers(braceBlock(src, bOpen).body);
    const dOpen = src.indexOf("{", fIdx);
    paramText = braceBlock(src, dOpen).body;
  } else {
    const iname = doc.routeKey === "results/cards" ? "CardProps" : `${doc.componentName}Props`;
    const m = new RegExp(`export interface ${iname}\\b([^\\{]*)\\{`).exec(src);
    expect(m, `${doc.routeKey} interface ${iname}`).not.toBeNull();
    const openIdx = m!.index + m![0].length - 1;
    members = parseMembers(braceBlock(src, openIdx).body);
    if (/extends\s+HTMLAttributes/.test(m![1]!)) {
      if (!members.has("className")) members.set("className", { required: false, type: "string", inherited: true });
      if (!members.has("children")) members.set("children", { required: false, type: "ReactNode", inherited: true });
    }
    const fnIdx = src.indexOf(`export function ${doc.componentName}(`);
    if (fnIdx >= 0) paramText = braceBlock(src, src.indexOf("{", fnIdx)).body;
  }
  return { members, paramText, src };
}

// --- Example module evaluation & tsc ---

async function evaluateExample(code: string): Promise<React.ComponentType> {
  const lines = code.split("\n");
  const importLines = lines.filter((l) => l.startsWith("import "));
  const body = lines
    .filter((l) => !l.startsWith("import "))
    .join("\n")
    .replace(/export\s+function\s+\w+/, "function Example");
  const bindings: Record<string, unknown> = {};
  const extraNames: string[] = [];
  for (const line of importLines) {
    const m = /^import \{([^}]+)\} from "([^"]+)";$/.exec(line.trim());
    expect(m, `single-line named import format: ${line}`).toBeTruthy();
    const pkg = PACKAGE_MODULES[m![2]!];
    expect(pkg, `package module map has ${m![2]}`).toBeTruthy();
    for (const raw of m![1]!.split(",")) {
      const item = raw.trim();
      if (!item || item.startsWith("type ")) continue;
      const seg = item.split(/\s+as\s+/);
      const importedName = seg[0]!.trim();
      const localName = (seg[1] ?? seg[0])!.trim();
      expect(pkg![importedName], `runtime export ${importedName} from ${m![2]}`).toBeTruthy();
      bindings[localName] = pkg![importedName];
      extraNames.push(localName);
    }
  }
  const transformed = await transformWithOxc(body, "example.tsx", {
    lang: "tsx",
    jsx: { runtime: "classic", pragma: "React.createElement", pragmaFrag: "React.Fragment" },
  });
  const names = [...new Set(extraNames)];
  const fn = new Function("React", ...names, `"use strict";\n${transformed.code}\nreturn Example;`);
  return fn(React, ...names.map((n) => bindings[n])) as React.ComponentType;
}

function runTsc(files: Record<string, string>): { status: number | null; output: string } {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "zj-docs-c-ex-"));
  try {
    fs.symlinkSync(path.join(ROOT, "node_modules"), path.join(dir, "node_modules"), "junction");
    fs.mkdirSync(path.join(dir, "cases"), { recursive: true });
    for (const [name, code] of Object.entries(files)) {
      fs.writeFileSync(path.join(dir, "cases", `${name}.tsx`), code);
    }
    fs.writeFileSync(
      path.join(dir, "tsconfig.json"),
      JSON.stringify(
        {
          extends: path.join(ROOT, "tsconfig.json"),
          compilerOptions: { noEmit: true },
          include: ["./cases/*.tsx", path.join(ROOT, "src/types")],
        },
        null,
        2,
      ),
    );
    const r = spawnTsc(["-p", path.join(dir, "tsconfig.json"), "--pretty", "false"], {
      encoding: "utf8",
      maxBuffer: 20 * 1024 * 1024,
    });
    return { status: r.status, output: `${r.stdout ?? ""}${r.stderr ?? ""}` };
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

function normalizeVolatileId(value: string): string {
  return /^(«[^»]+»|:r[a-z0-9]+:|_r_[a-z0-9]+_)$/i.test(value) ? "__USE_ID__" : value;
}

function canonicalHtml(root: Element): string {
  const ser = (node: Node): string => {
    if (node.nodeType === Node.TEXT_NODE) return node.nodeValue ?? "";
    if (node.nodeType !== Node.ELEMENT_NODE) return "";
    const el = node as Element;
    const attrs = [...el.attributes]
      .map((a) => ({ name: a.name, value: normalizeVolatileId(a.value) }))
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((a) => ` ${a.name}=${JSON.stringify(a.value)}`)
      .join("");
    return `<${el.tagName.toLowerCase()}${attrs}>${[...el.childNodes].map(ser).join("")}</${el.tagName.toLowerCase()}>`;
  };
  return ser(root);
}

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem("zj-design-lang", "en");
  localStorage.setItem("zj-theme", "light");
  window.location.hash = "";
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
  window.location.hash = "";
});

describe("Domain C DemoDoc route coverage & non-component boundary", () => {
  it("covers every component-role route in C files exactly once and skips the last fragments-lab token route", () => {
    expect(ALL_DOC_DATA).toHaveLength(54);
    expect(new Set(ALL_DOC_DATA.map((d) => d.routeKey)).size).toBe(54);
    const registryRoutes = getRegistryRoutes();
    const ownedFiles = new Set([
      "charts2",
      "overlay",
      "paper",
      "results",
      "controls-extra",
      "layout",
      "ai-extra",
      "crypto-page",
      "chat-parts",
      "fragments-lab",
      "media-lightbox",
    ]);
    // Former token/skill specimen pages now component-role but still plain DemoCard
    // benches without DemoDoc catalogs — listed explicitly, never DocData-covered.
    const SPECIMEN_ONLY = new Set([
      "paper/materials",
      "paper/photo-frame",
      "paper/ghost-text",
      "paper/marker-strip",
      "paper/film-number",
      "paper/postmark",
      "paper/tape-physics",
      "crypto/sealed-demo",
      "crypto/unlock-submit",
      "tokens/fragments",
    ]);
    const owned = registryRoutes.filter((r) => ownedFiles.has(r.file));
    expect(owned).toHaveLength(64);
    const covered = new Set(ALL_DOC_DATA.map((d) => d.routeKey));
    for (const r of owned) {
      if (SPECIMEN_ONLY.has(r.routeKey)) {
        expect(covered.has(r.routeKey), `${r.routeKey} specimen page must not own DemoDoc data`).toBe(false);
      } else {
        expect(covered.has(r.routeKey), `${r.routeKey} component page must own DemoDoc data`).toBe(true);
        expect(getRouteNavRole(r.routeKey)).toBe("component");
      }
    }
    expect(GROUPS.reduce((n, g) => n + g.demos.length, 0)).toBe(268);
    expect(registryRoutes).toHaveLength(268);

    // Demo modules never mention non-component route DocData or mount DemoDoc on token/skill components.
    expect(fs.readFileSync("playground/src/demos/fragments-lab.tsx", "utf8")).not.toContain("DemoDoc");
    expect(fs.readFileSync("playground/src/demos/crypto-page.tsx", "utf8")).not.toContain("DemoDoc");

    for (const doc of ALL_DOC_DATA) {
      const resolved = resolveRoute(doc.routeKey);
      expect(resolved, doc.routeKey).not.toBeNull();
      expect(getRouteNavRole(doc.routeKey)).toBe("component");
      // demo export named for this route renders one [data-demo-doc] root — verified via registry export mapping
      const meta = registryRoutes.find((r) => r.routeKey === doc.routeKey)!;
      const demoModuleMap: Record<string, Record<string, unknown>> = {
        charts2: charts2Demos as unknown as Record<string, unknown>,
        overlay: overlayDemos as unknown as Record<string, unknown>,
        paper: paperDemos as unknown as Record<string, unknown>,
        results: resultsDemos as unknown as Record<string, unknown>,
        "controls-extra": controlsExtraDemos as unknown as Record<string, unknown>,
        layout: layoutDemos as unknown as Record<string, unknown>,
        "ai-extra": aiExtraDemos as unknown as Record<string, unknown>,
        "chat-parts": chatPartsDemos as unknown as Record<string, unknown>,
        "media-lightbox": mediaLightboxDemos as unknown as Record<string, unknown>,
      };
      expect(demoModuleMap[meta.file]![meta.exportName], `${doc.routeKey} export`).toBeTypeOf("function");
    }

    // Explicit render checks on design-token / skill routes in C files -> zero DemoDoc
    for (const Comp of [paperDemos.MaterialsDemo, paperDemos.PhotoFrameDemo, paperDemos.TapePhysicsDemo]) {
      const r = render(withProviders(<Comp />));
      expect(r.container.querySelector("[data-demo-doc]")).toBeNull();
      r.unmount();
    }
  });

  it("preserves Modal and PaperNote Workbench models, snippets, codeFilename and stage hooks inside Playground section", () => {
    const m = render(withProviders(<overlayDemos.ModalDemo />));
    expect(m.container.querySelectorAll("[data-demo-doc]")).toHaveLength(1);
    expect(m.container.querySelectorAll("[data-workbench]")).toHaveLength(1);
    expect(m.container.querySelector('[data-doc-section="playground"] [data-workbench]')).not.toBeNull();
    expect(overlayDemos.MODAL_DEFAULTS.open).toBe(true);
    expect(screen.getByText("Modal.tsx").closest("[data-workbench-chrome]")).not.toBeNull();
    cleanup();

    const p = render(withProviders(<paperDemos.PaperNoteDemo />));
    expect(p.container.querySelectorAll("[data-workbench]")).toHaveLength(1);
    expect(p.container.querySelector('[data-doc-section="playground"] [data-workbench]')).not.toBeNull();
    expect(paperDemos.PAPER_NOTE_DEFAULTS.tilt).toBe("none");
    expect(paperDemos.toPaperNoteProps(paperDemos.PAPER_NOTE_DEFAULTS).ruled).toBe(false);
    expect(screen.getByText("PaperSheet.tsx").closest("[data-workbench-chrome]")).not.toBeNull();
  });
});

describe("Domain C pure DocData, Node import and EN/ZH i18n", () => {
  it("all 9 DocData modules are pure JSON-serializable and import cleanly in real Node", () => {
    expect(ALL_DOC_DATA).toHaveLength(54);
    expect(fs.existsSync("playground/src/demos/docs/index.ts")).toBe(false);
    for (const [file] of DOC_MODULES) {
      const src = fs.readFileSync(path.join("playground/src/demos/docs", file), "utf8");
      for (const m of src.matchAll(/^\s*import\s+(?!type\b)/gm)) {
        throw new Error(`${file} has runtime import: ${m[0]}`);
      }
      for (const line of src.split("\n").filter((l) => l.trim().startsWith("import ") || l.includes("import("))) {
        expect(line, `${file} import statement`).not.toContain(".tsx");
      }
      const codeOutsideStrings = src.replace(/"(?:[^"\\]|\\.)*"/g, '""').replace(/'(?:[^'\\]|\\.)*'/g, "''");
      expect(codeOutsideStrings).not.toContain("<");
    }
    for (const doc of ALL_DOC_DATA) {
      expect(JSON.parse(JSON.stringify(doc))).toEqual(doc);
      expect(doc.sourcePath ? fs.existsSync(doc.sourcePath) : true).toBe(true);
      expect(doc.importFrom).toBeTruthy();
    }

    const relPaths = DOC_MODULES.map(([file]) => `./playground/src/demos/docs/${file}`);
    const script = `Promise.all(${JSON.stringify(relPaths)}.map(p => import(p))).then(mods => {
      const docs = mods.flatMap(m => Object.values(m)).filter(v => v && typeof v === 'object' && 'routeKey' in v);
      process.stdout.write(String(docs.length) + ':' + String(new Set(docs.map(d => d.routeKey)).size) + ':' + String(docs.every(d => JSON.parse(JSON.stringify(d)).routeKey === d.routeKey)));
    })`;
    const r = spawnSync(process.execPath, ["--input-type=module", "-e", script], { cwd: ROOT, encoding: "utf8" });
    expect(r.status, r.stderr).toBe(0);
    expect(r.stdout).toBe("54:54:true");
  });

  it("uses demo.docsC.* keys exclusively with exact EN/ZH parity, CJK translations and zero unused keys", () => {
    const enBook = enDocsCModule.enDocsC as Record<string, string>;
    const zhBook = zhDocsCModule.zhDocsC as Record<string, string>;
    const bookKeys = Object.keys(enBook);
    expect(bookKeys.length).toBe(Object.keys(zhBook).length);
    expect(Object.keys(zhBook).sort()).toEqual(bookKeys.slice().sort());

    const usedKeys = new Set<string>();
    for (const doc of ALL_DOC_DATA) for (const k of collectI18nKeys(doc)) usedKeys.add(k);
    for (const ex of ALL_EXAMPLES) for (const k of collectI18nKeys(ex)) usedKeys.add(k);

    expect(usedKeys.size).toBe(bookKeys.length); // no unused or missing wordbook keys
    for (const k of bookKeys) {
      expect(k.startsWith("demo.docsC.")).toBe(true);
      expect(usedKeys.has(k)).toBe(true);
      const en = EN[k as StringKey];
      const zh = ZH[k as StringKey];
      expect(en).toBeTruthy();
      expect(zh).toBeTruthy();
      expect(en).toBe(enBook[k]);
      expect(zh).toBe(zhBook[k]);
      expect(zh).not.toBe(en);
      expect(/[\u3400-\u9fff]/.test(zh)).toBe(true);
      expect(en).not.toContain("`");
      expect(zh).not.toContain("`");
      expect(en).not.toContain("${");
      expect(zh).not.toContain("${");
      expect(EN[k as StringKey]).toBeTruthy();
    }
  });
});

describe("Domain C API source truth, fragments and related routes", () => {
  it("every documented API prop name, required flag and type matches source; defaults and type aliases verified", () => {
    let apiCount = 0;
    for (const doc of ALL_DOC_DATA) {
      if (!doc.api) continue;
      apiCount++;
      const { members, paramText, src } = sourcePropsFor(doc);
      const docNames = doc.api.props.map((p) => p.name);
      expect(new Set(docNames).size).toBe(docNames.length);

      for (const prop of doc.api.props) {
        const sm = members.get(prop.name);
        expect(sm, `${doc.routeKey}.${prop.name} in source`).toBeTruthy();
        expect(Boolean(prop.required), `${doc.routeKey}.${prop.name} required`).toBe(sm!.required);
        if (!sm!.inherited) {
          expect(normType(prop.type), `${doc.routeKey}.${prop.name} type (${prop.type} vs ${sm!.type})`).toBe(
            normType(sm!.type),
          );
        }
        if (prop.defaultValue !== "—" && paramText) {
          const dm = new RegExp(`(?:^|[,\\s])${prop.name}\\s*=\\s*([^,\\n]+)`).exec(paramText);
          if (dm) expect(prop.defaultValue).toBe(dm[1]!.trim());
        }
      }

      // Every own declared prop (except className/children allowed via inheritance) is documented
      for (const name of members.keys()) {
        if (name !== "className" && name !== "children") {
          expect(docNames, `${doc.routeKey} documents ${name}`).toContain(name);
        }
      }

      // Non-destructured defaults pinned against source expressions
      for (const prop of doc.api.props) {
        if (prop.defaultValue === "—" || paramText.includes(`${prop.name} =`)) continue;
        if (prop.name === "minuteStep") {
          expect(prop.defaultValue).toBe("1");
          expect(src.replace(/\s+/g, " ")).toContain("normalizeStep(minuteStep)");
        } else if (prop.name === "linkComponent") {
          expect(prop.defaultValue).toBe("BareLink");
          expect(src).toContain("?? BareLink");
        } else if (prop.name === "defaultValue" && doc.routeKey === "controls/time-picker") {
          expect(prop.defaultValue).toBe('""');
          expect(src).toContain("defaultValue ?? ");
        } else if (prop.name === "label" && doc.routeKey === "feedback/drawer") {
          expect(prop.defaultValue).toBe("title");
          expect(src).toContain("label ?? title");
        }
      }

      for (const t of doc.api.types ?? []) {
        const flat = t.definition.replace(/\s+/g, " ").trim();
        const normSrc = src.replace(/\s+/g, " ");
        expect(normSrc.includes(`export type ${t.name} = ${flat};`), `${t.name} exact alias`).toBe(true);
      }
    }
    expect(apiCount).toBe(35);

    // Fragment lists only real exported fragments.ts constants
    const fragSrc = fs.readFileSync("src/styles/fragments.ts", "utf8");
    for (const doc of ALL_DOC_DATA) {
      if (!doc.materials) continue;
      expect(doc.materials.fragments.length).toBeGreaterThan(0);
      for (const f of doc.materials.fragments) {
        expect(fragSrc).toContain(`export const ${f} =`);
      }
    }

    // importFrom actually exports componentName for single-component docs
    for (const doc of ALL_DOC_DATA) {
      if (!/^\w+$/.test(doc.componentName)) continue;
      const pkg = PACKAGE_MODULES[doc.importFrom];
      expect(pkg, `${doc.routeKey} importFrom ${doc.importFrom}`).toBeTruthy();
      expect(pkg![doc.componentName], `${doc.routeKey} ${doc.componentName} in ${doc.importFrom}`).toBeTruthy();
    }
  });

  it("related routes are valid component-role routes, never self, with labels matching registry titles", () => {
    for (const doc of ALL_DOC_DATA) {
      const related = doc.related ?? [];
      expect(related.length, `${doc.routeKey} related`).toBeGreaterThanOrEqual(2);
      expect(new Set(related.map((r) => r.route)).size).toBe(related.length);
      for (const item of related) {
        expect(item.route).not.toBe(doc.routeKey);
        const resolved = resolveRoute(item.route);
        expect(resolved, `${doc.routeKey} -> ${item.route}`).not.toBeNull();
        expect(getRouteNavRole(item.route)).toBe("component");
        expect(item.label).toBe(resolved!.entry.title);
      }
    }
  });

  it("does not hijack canonical DEMO_COMPONENTS tokens on other agents' routes", () => {
    // DirectAnswerCard stays canonical on ai/tool-views, AiSearchSources on ai/sources, BarList on charts/bar-list,
    // ChatHeader on ai/chat-bits — our edits never touch demoComponents.ts.
    expect(DEMO_COMPONENTS["ai/tool-views"]).toContain("results:DirectAnswerCard");
    expect(DEMO_COMPONENTS["results/answers"]).not.toContain("results:DirectAnswerCard");
    expect(DEMO_COMPONENTS["ai/sources"]).toEqual(["ai:AiSearchSources"]);
    expect(DEMO_COMPONENTS["charts/bar-list"]).toEqual(["BarList"]);
    expect(DEMO_COMPONENTS["ai/chat-bits"]).toContain("chat:ChatHeader");
  });
});

describe("Domain C examples: uniqueness, tsc, parity and import isolation", () => {
  it("has unique non-Workbench filenames, complete package imports and only owning lazy demo imports each module", () => {
    expect(ALL_EXAMPLES.length).toBeGreaterThanOrEqual(40);
    const filenames = ALL_EXAMPLES.map((e) => e.filename);
    expect(new Set(filenames).size).toBe(filenames.length);
    expect(new Set(ALL_EXAMPLES.map((e) => e.id)).size).toBe(ALL_EXAMPLES.length);

    const bannedFilenames = new Set([
      "Modal.tsx",
      "PaperSheet.tsx",
      "IconButton.tsx",
      "Button.tsx",
      "Switch.tsx",
      "QRCode.tsx",
    ]);
    for (const ex of ALL_EXAMPLES) {
      expect(ex.filename.endsWith(".tsx")).toBe(true);
      expect(bannedFilenames.has(ex.filename), ex.filename).toBe(false);
      expect(ex.code).toContain('from "@hezhijie0327/zjdesign');
      expect(ex.code).toContain("export function ");
      expect(ex.code).not.toContain("--shiki-");
      expect(ex.code).not.toMatch(/from\s+["']\.\.?\//); // no relative helper/fixture imports

      const imported = new Set<string>();
      for (const m of ex.code.matchAll(/^import \{([^}]+)\} from "([^"]+)";$/gm)) {
        const pkg = m[2]!;
        expect(PACKAGE_MODULES[pkg], `${ex.filename} package ${pkg}`).toBeTruthy();
        for (const raw of m[1]!.split(",")) {
          const n = raw.trim();
          if (n && !n.startsWith("type ")) imported.add(n.split(/\s+as\s+/)[1]?.trim() ?? n);
        }
      }
      const jsxSource = ex.code.replace(/^\s*\/\/.*$/gm, "").replace(/\b(?:useRef|useState)<[^>]+>/g, "");
      const jsxTags = new Set([...jsxSource.matchAll(/<([A-Z][A-Za-z0-9]*)(?=[\s/>])/g)].map((m) => m[1]!));
      for (const tag of jsxTags) expect(imported.has(tag), `${ex.filename} imports JSX tag ${tag}`).toBe(true);
    }

    // Each Examples file is imported ONLY by its owning lazy demo module inside playground/src
    const EXAMPLE_TO_OWNER: Record<string, string> = {
      charts2Examples: "playground/src/demos/charts2.tsx",
      overlayExamples: "playground/src/demos/overlay.tsx",
      paperExamples: "playground/src/demos/paper.tsx",
      resultsExamples: "playground/src/demos/results.tsx",
      controlsExtraExamples: "playground/src/demos/controls-extra.tsx",
      layoutExamples: "playground/src/demos/layout.tsx",
      aiExtraExamples: "playground/src/demos/ai-extra.tsx",
      chatPartsExamples: "playground/src/demos/chat-parts.tsx",
      mediaLightboxExamples: "playground/src/demos/media-lightbox.tsx",
    };
    const walk = (dir: string): string[] =>
      fs
        .readdirSync(dir, { withFileTypes: true })
        .flatMap((e) =>
          e.isDirectory()
            ? walk(path.join(dir, e.name))
            : /\.tsx?$/.test(e.name)
              ? [path.join(dir, e.name).replaceAll("\\", "/")]
              : [],
        );
    const files = walk("playground/src");
    for (const [stem, owner] of Object.entries(EXAMPLE_TO_OWNER)) {
      const needle = `./docs/${stem}`;
      for (const file of files) {
        const text = fs.readFileSync(file, "utf8");
        if (text.includes(needle)) expect(file, `${stem} importer`).toBe(owner);
      }
      expect(fs.readFileSync(owner, "utf8")).toContain(needle);
    }
  }, 30_000);

  it("compiles all example modules cleanly with real tsc and fails negatively when an import is removed", () => {
    const files: Record<string, string> = {};
    for (const ex of ALL_EXAMPLES) files[ex.filename.replace(/\.tsx$/, "")] = ex.code;
    const ok = runTsc(files);
    expect(ok.output).toBe("");
    expect(ok.status).toBe(0);

    const sample = ALL_EXAMPLES.find((e) =>
      e.code.includes('import { Button, Modal } from "@hezhijie0327/zjdesign";'),
    )!;
    const broken = sample.code.replace(
      'import { Button, Modal } from "@hezhijie0327/zjdesign";',
      'import { Modal } from "@hezhijie0327/zjdesign";',
    );
    const bad = runTsc({ "docs-c-missing-button": broken });
    expect(bad.status).not.toBe(0);
    expect(bad.output).toMatch(/TS2304/);
  }, 90_000);

  it("evaluates every example module and render-matches its specimen with no console.error", async () => {
    const errors: string[] = [];
    const orig = console.error;
    for (const ex of ALL_EXAMPLES) {
      console.error = (...args: unknown[]) => {
        const first = String(args[0] ?? "");
        if (!first.includes("not wrapped in act")) errors.push(`${ex.filename}: ${first}`);
      };
      try {
        const Comp = await evaluateExample(ex.code);
        const a = render(withProviders(ex.specimen as React.ReactElement));
        const htmlA = canonicalHtml(a.container);
        a.unmount();
        await act(async () => {
          await Promise.resolve();
        });
        const b = render(withProviders(<Comp />));
        const htmlB = canonicalHtml(b.container);
        b.unmount();
        expect(htmlB, `${ex.filename} specimen vs code`).toBe(htmlA);
      } finally {
        console.error = orig;
      }
    }
    await act(async () => {
      await Promise.resolve();
    });
    expect(errors).toEqual([]);
  }, 90_000);
});

describe("Domain C DemoDoc integration, TOC hash safety and no-remount", () => {
  it("renders canonical ordered sections with examples outside Workbench across representative routes", () => {
    const cases: Array<[React.ComponentType, DemoDocData, readonly DemoDocExample[]]> = [
      [
        overlayDemos.PopoverDemo,
        ALL_DOC_DATA.find((d) => d.routeKey === "feedback/popover")!,
        ROUTE_EXAMPLES["feedback/popover"]!,
      ],
      [
        overlayDemos.DrawerDemo,
        ALL_DOC_DATA.find((d) => d.routeKey === "feedback/drawer")!,
        ROUTE_EXAMPLES["feedback/drawer"]!,
      ],
      [paperDemos.TapeDemo, ALL_DOC_DATA.find((d) => d.routeKey === "paper/tape")!, ROUTE_EXAMPLES["paper/tape"]!],
      [
        controlsExtraDemos.TimePickerShowcaseDemo,
        ALL_DOC_DATA.find((d) => d.routeKey === "controls/time-picker")!,
        ROUTE_EXAMPLES["controls/time-picker"]!,
      ],
      [layoutDemos.BackToTopDemo, ALL_DOC_DATA.find((d) => d.routeKey === "layout/back-to-top")!, []],
      [
        charts2Demos.LineChartDemo,
        ALL_DOC_DATA.find((d) => d.routeKey === "charts/line-chart")!,
        ROUTE_EXAMPLES["charts/line-chart"]!,
      ],
      [charts2Demos.ComposedChartDemo, ALL_DOC_DATA.find((d) => d.routeKey === "charts/composed-chart")!, []],
      [
        resultsDemos.ResultsFlowDemo,
        ALL_DOC_DATA.find((d) => d.routeKey === "results/flow")!,
        ROUTE_EXAMPLES["results/flow"]!,
      ],
      [
        mediaLightboxDemos.DirectLightboxShowcaseDemo,
        ALL_DOC_DATA.find((d) => d.routeKey === "media/lightbox-direct")!,
        ROUTE_EXAMPLES["media/lightbox-direct"]!,
      ],
    ];

    for (const [Comp, doc, examples] of cases) {
      const r = render(withProviders(<Comp />));
      const root = r.container.querySelector("[data-demo-doc]")!;
      expect(root, doc.routeKey).not.toBeNull();
      const ids = [...root.querySelectorAll("[data-doc-section]")].map((el) => el.getAttribute("data-doc-section"));
      const expectedIds = DEMO_DOC_SECTION_ORDER.filter((id) => {
        if (id === "playground") return true;
        if (id === "overview") return Boolean(doc.overview);
        if (id === "examples") return examples.length > 0;
        if (id === "api") return Boolean(doc.api);
        if (id === "behavior") return Boolean(doc.behavior?.length);
        if (id === "materials") return Boolean(doc.materials);
        return Boolean(doc.related?.length || doc.sourcePath);
      });
      expect(ids, doc.routeKey).toEqual(expectedIds);

      // Every example card lives outside any [data-workbench] and outside stage/gallery markers
      for (const ex of examples) {
        const card = root.querySelector(`[data-doc-example="${ex.id}"]`) as HTMLElement;
        expect(card, `${doc.routeKey} ${ex.id}`).not.toBeNull();
        expect(card.closest("[data-workbench]")).toBeNull();
        expect(card.closest("[data-workbench-stage], [data-workbench-gallery]")).toBeNull();
        expect(card.querySelector("pre")?.textContent).toBe(ex.code);
      }
      r.unmount();
    }
  });

  it("renders AI document/chat DocData cleanly via DemoDoc shell and keeps related links hash-safe", () => {
    for (const routeKey of ["ai/documents", "ai/chat-parts", "ai/browse-parts", "data/chip-actions"]) {
      const doc = ALL_DOC_DATA.find((d) => d.routeKey === routeKey)!;
      const examples = ROUTE_EXAMPLES[routeKey] ?? [];
      const r = render(
        withProviders(
          <DemoDoc data={doc} examples={examples} playground={<div data-test-playground={routeKey}>live scene</div>} />,
        ),
      );
      const nav = screen.getByRole("navigation", { name: EN["workbench.docTocLabel"] });
      const links = [...nav.querySelectorAll("a")];
      for (const a of links) {
        const href = a.getAttribute("href")!;
        expect(href.startsWith(`#/${doc.routeKey}?section=`)).toBe(true);
        expect(sectionParamFromHash(href)).toBeTruthy();
      }
      if (examples.length > 0) expect(r.container.querySelectorAll("[data-doc-example]").length).toBe(examples.length);
      r.unmount();
    }
  });

  it("preserves EN/ZH language switch and keeps language-neutral prop types/defaults stable", async () => {
    const doc = ALL_DOC_DATA.find((d) => d.routeKey === "feedback/drawer")!;
    const examples = ROUTE_EXAMPLES["feedback/drawer"]!;
    const { unmount } = render(
      withProviders(<DemoDoc data={doc} examples={examples} playground={<div>stage</div>} initialSection={null} />),
    );
    expect(screen.getByRole("heading", { name: EN["workbench.docSectionApi"] })).toBeTruthy();
    expect(await screen.findByText(EN[doc.overview!.whenToUseKey])).toBeTruthy();
    unmount();

    localStorage.setItem("zj-design-lang", "zh");
    render(
      withProviders(<DemoDoc data={doc} examples={examples} playground={<div>stage</div>} initialSection={null} />),
    );
    const zhApiHeading = screen.getByRole("heading", { name: ZH["workbench.docSectionApi"] });
    expect(/[\u3400-\u9fff]/.test(zhApiHeading.textContent ?? "")).toBe(true);
    expect(await screen.findByText(ZH[doc.overview!.whenToUseKey])).toBeTruthy();
    for (const prop of doc.api!.props) {
      const row = document.querySelector(`[data-doc-prop="${prop.name}"]`)!;
      expect(row.textContent).toContain(prop.defaultValue);
    }
  });

  it("TOC click updates hash via replaceState without remounting Playground and ignores modified clicks", () => {
    vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    vi.spyOn(Element.prototype, "scrollIntoView").mockImplementation(() => {});
    const replaceSpy = vi.spyOn(window.history, "replaceState");
    mountProbeState.count = 0;

    const doc = ALL_DOC_DATA.find((d) => d.routeKey === "feedback/popover")!;
    render(
      withProviders(
        <DemoDoc
          data={doc}
          examples={ROUTE_EXAMPLES["feedback/popover"]}
          playground={<PlaygroundProbe />}
          initialSection={null}
        />,
      ),
    );
    expect(mountProbeState.count).toBe(1);
    const nodeBefore = document.querySelector("[data-playground-node]");
    const apiHref = demoDocSectionHref(doc.routeKey, "api");
    const apiLink = screen.getByRole("link", { name: EN["workbench.docSectionApi"] });
    expect(apiLink.getAttribute("href")).toBe(apiHref);

    expect(fireEvent.click(apiLink, { button: 0 })).toBe(false);
    expect(window.location.hash).toBe(apiHref);
    expect(replaceSpy).toHaveBeenCalledWith(null, "", apiHref);
    expect(document.querySelector("[data-playground-node]")).toBe(nodeBefore);
    expect(mountProbeState.count).toBe(1);
    expect(apiLink.getAttribute("aria-current")).toBe("location");

    replaceSpy.mockClear();
    window.location.hash = `#/${doc.routeKey}`;
    for (const init of [{ ctrlKey: true }, { metaKey: true }, { shiftKey: true }, { altKey: true }, { button: 1 }]) {
      expect(fireEvent.click(apiLink, init)).toBe(true);
      expect(window.location.hash).toBe(`#/${doc.routeKey}`);
    }
    expect(replaceSpy).not.toHaveBeenCalled();
  });

  it("cold ?section=api runs bounded alignment passes and cancels timers on unmount", () => {
    vi.useFakeTimers();
    window.location.hash = "#/paper/paper-note?section=api";
    const ids: string[] = [];
    vi.spyOn(Element.prototype, "scrollIntoView").mockImplementation(function (this: Element) {
      ids.push(this.id);
    });
    const doc = ALL_DOC_DATA.find((d) => d.routeKey === "paper/paper-note")!;
    const view = render(withProviders(<paperDemos.PaperNoteDemo />));
    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(ids.length).toBeGreaterThan(0);
    expect(ids.every((id) => id === "api")).toBe(true);
    expect(document.getElementById("api")).not.toBeNull();
    expect(window.location.hash).toBe("#/paper/paper-note?section=api");
    expect(doc.routeKey).toBe("paper/paper-note");
    view.unmount();
    ids.length = 0;
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(ids).toHaveLength(0);
  });
});

describe("Domain C review source-truth regressions (four blocker claims)", () => {
  function inlineInset(el: HTMLElement): string {
    return el.style.getPropertyValue("inset-inline-start") || el.style.insetInlineStart || "";
  }
  function inlineInsetEnd(el: HTMLElement): string {
    return el.style.getPropertyValue("inset-inline-end") || el.style.insetInlineEnd || "";
  }
  function angleOf(transform: string | undefined): number {
    const m = /rotate\((-?[\d.]+)deg\)/.exec(transform ?? "");
    expect(m, `rotation present in ${transform}`).toBeTruthy();
    return Number(m![1]);
  }

  it("1. tapePhysics explicit corner fixes edge only while rotation sign follows h % 2 (Tape.tsx + rendered Tape)", () => {
    const src = fs.readFileSync("src/atoms/Tape/Tape.tsx", "utf8");
    const compact = src.replace(/\s+/g, " ");
    expect(compact).toContain("const rotate = (h % 2 === 0 ? 1 : -1) * (4 + ((h >>> 4) % 4));");
    expect(compact).toContain('const side = corner ?? (h % 2 === 0 ? "start" : "end");');
    expect(src.indexOf("const rotate =")).toBeLessThan(src.indexOf("const side ="));
    // rotate expression itself never reads corner
    const rotateLine = src.split("\n").find((l) => l.includes("const rotate ="))!;
    expect(rotateLine).not.toContain("corner");

    const oddSeed = Array.from({ length: 100 }, (_, i) => `odd-candidate-${i}`).find((s) => seedHash(s) % 2 === 1)!;
    const evenSeed = Array.from({ length: 100 }, (_, i) => `even-candidate-${i}`).find((s) => seedHash(s) % 2 === 0)!;
    expect(oddSeed).toBeTruthy();
    expect(evenSeed).toBeTruthy();

    // Explicit start with odd hash -> negative rotation on insetInlineStart; explicit end with even hash -> positive on insetInlineEnd
    const explicitStartNeg = tapePhysics(oddSeed, "start");
    expect(explicitStartNeg.insetInlineStart).toBeTruthy();
    expect(explicitStartNeg.insetInlineEnd).toBeUndefined();
    expect(angleOf(explicitStartNeg.transform as string)).toBeLessThan(0);

    const explicitEndPos = tapePhysics(evenSeed, "end");
    expect(explicitEndPos.insetInlineEnd).toBeTruthy();
    expect(explicitEndPos.insetInlineStart).toBeUndefined();
    expect(angleOf(explicitEndPos.transform as string)).toBeGreaterThan(0);

    // Only omitted corner couples side and sign to hash parity
    expect(tapePhysics(oddSeed, undefined).insetInlineEnd).toBeTruthy();
    expect(angleOf(tapePhysics(oddSeed, undefined).transform as string)).toBeLessThan(0);
    expect(tapePhysics(evenSeed, undefined).insetInlineStart).toBeTruthy();
    expect(angleOf(tapePhysics(evenSeed, undefined).transform as string)).toBeGreaterThan(0);

    // Rendered DOM output matches physical styles
    const rStart = render(<Tape corner="start" seed={oddSeed} />);
    const spanStart = rStart.container.querySelector("span") as HTMLElement;
    expect(inlineInset(spanStart)).not.toBe("");
    expect(inlineInsetEnd(spanStart)).toBe("");
    expect(angleOf(spanStart.style.transform)).toBeLessThan(0);
    rStart.unmount();

    const rEnd = render(<Tape corner="end" seed={evenSeed} />);
    const spanEnd = rEnd.container.querySelector("span") as HTMLElement;
    expect(inlineInsetEnd(spanEnd)).not.toBe("");
    expect(angleOf(spanEnd.style.transform)).toBeGreaterThan(0);
    rEnd.unmount();

    const en = EN["demo.docsC.tapeVarSide"];
    const zh = ZH["demo.docsC.tapeVarSide"];
    expect(en).toContain("insetInlineStart");
    expect(en).toContain("insetInlineEnd");
    expect(en).toContain("h % 2");
    expect(en).toContain("corner is omitted");
    expect(en).not.toContain("+ for start");
    expect(en).not.toContain("− for end");
    expect(zh).toContain("insetInlineStart");
    expect(zh).toContain("insetInlineEnd");
    expect(zh).toContain("h % 2");
    expect(zh).toContain("省略 corner");
    expect(zh).not.toContain("start 正角，end 负角");
    expect(zh).not.toContain("旋转方向固定");
  });

  it("2. GLASS bg-glass is 70/68/76% --glass-bg vs 92% --glass-strong (tokens.css + fragments + rendered Popover)", () => {
    const css = fs.readFileSync("src/tokens/tokens.css", "utf8");
    const bodies = (pattern: string) => {
      const re = new RegExp(`(?:^|\\n)\\s*${pattern}\\s*\\{([^{}]*)\\}`, "g");
      return [...css.matchAll(re)]
        .map((m) => m[1]!)
        .join("\n")
        .replace(/\s+/g, " ");
    };
    const rootBody = bodies(":root");
    const darkBody = bodies("\\.dark");
    const blackBody = bodies("\\.black");
    expect(rootBody).toContain("--glass-bg: color-mix(in oklab, var(--surface) 70%, transparent)");
    expect(darkBody).toContain("--glass-bg: color-mix(in oklab, var(--surface) 68%, transparent)");
    expect(blackBody).toContain("--glass-bg: color-mix(in oklab, var(--surface-2) 76%, transparent)");
    expect(rootBody).toContain("--glass-strong: color-mix(in oklab, var(--surface) 92%, transparent)");
    expect(darkBody).toContain("--glass-strong: color-mix(in oklab, var(--surface) 92%, transparent)");
    expect(blackBody).toContain("--glass-strong: color-mix(in oklab, var(--surface-2) 92%, transparent)");
    const compactCss = css.replace(/\s+/g, " ");
    expect(compactCss).toContain("--color-glass: var(--glass-bg)");
    expect(compactCss).toContain("--color-glass-strong: var(--glass-strong)");

    // GLASS/GLASS_STRONG/MENU fragment wiring
    expect(GLASS).toContain("bg-glass");
    expect(GLASS.split(/\s+/)).not.toContain("bg-glass-strong");
    expect(GLASS_STRONG).toContain("bg-glass-strong");
    expect(MENU).toContain("bg-glass-strong");
    expect(MENU).toContain("rounded-menu");
    const popSrc = fs.readFileSync("src/elements/Popover/Popover.tsx", "utf8").replace(/\s+/g, " ");
    expect(popSrc).toContain('cn("rounded-menu", GLASS)');
    expect(popSrc).toContain("MENU");

    // Rendered Popover classes match glass vs strong recipes
    const anchor = document.createElement("button");
    document.body.appendChild(anchor);
    const anchorRef = { current: anchor as HTMLElement | null };
    try {
      render(
        <>
          <Popover anchorRef={anchorRef} id="c-reg-glass" onClose={() => {}} open variant="glass">
            <span>glass panel</span>
          </Popover>
          <Popover anchorRef={anchorRef} id="c-reg-strong" onClose={() => {}} open variant="strong">
            <span>strong panel</span>
          </Popover>
        </>,
      );
      const glassPanel = document.getElementById("c-reg-glass")!;
      const strongPanel = document.getElementById("c-reg-strong")!;
      expect(glassPanel).not.toBeNull();
      expect(strongPanel).not.toBeNull();
      expect(glassPanel.classList.contains("bg-glass")).toBe(true);
      expect(glassPanel.classList.contains("bg-glass-strong")).toBe(false);
      expect(glassPanel.classList.contains("p-1")).toBe(false);
      expect(strongPanel.classList.contains("bg-glass-strong")).toBe(true);
      expect(strongPanel.classList.contains("p-1")).toBe(true);
      cleanup();
    } finally {
      anchor.remove();
    }

    for (const key of ["demo.docsC.popVarGlass", "demo.docsC.popMatGlass"] as const) {
      const en = EN[key];
      const zh = ZH[key];
      for (const pct of ["70%", "68%", "76%", "92%"]) {
        expect(en, `${key} EN ${pct}`).toContain(pct);
        expect(zh, `${key} ZH ${pct}`).toContain(pct);
      }
      expect(en).toContain("bg-glass-strong");
      expect(zh).toContain("bg-glass-strong");
      for (const stale of ["78% bg-glass", "at 78% bg-glass", "GLASS = 78%"]) {
        expect(en).not.toContain(stale);
        expect(zh).not.toContain(stale);
      }
      expect(zh).not.toContain("，78% bg-glass");
      expect(zh).not.toContain("，78%");
    }
  });

  it("3. BarRow target={0} renders a 0% marker and only undefined omits it (BarRow.tsx + rendered BarRow & AccuracyBarChart)", () => {
    const src = fs.readFileSync("src/matter/Charts/BarRow.tsx", "utf8");
    const compact = src.replace(/\s+/g, " ");
    expect(compact).toContain(
      "const targetPct = target !== undefined ? Math.min(100, Math.max(0, (target / safeMax) * 100)) : undefined;",
    );
    expect(compact).toContain("{targetPct !== undefined ? (");
    expect(compact).toContain("insetInlineStart: `calc($" + "{targetPct}%" + " - 1px)`");
    expect(fs.readFileSync("src/matter/Charts/AccuracyBarChart.tsx", "utf8")).toContain("target={item.target}");

    const markers = (c: HTMLElement) =>
      [...c.querySelectorAll("span")].filter(
        (el) => el.style.getPropertyValue("inset-inline-start") || el.style.insetInlineStart,
      );

    const rZero = render(<BarRow label="m" max={1} target={0} value={0.5} />);
    const mZero = markers(rZero.container);
    expect(mZero).toHaveLength(1);
    expect(mZero[0]!.getAttribute("aria-hidden")).toBe("true");
    const zeroInset = mZero[0]!.style.getPropertyValue("inset-inline-start") || mZero[0]!.style.insetInlineStart;
    expect(zeroInset.replace(/\s+/g, "")).toBe("calc(0%-1px)");
    rZero.unmount();

    const rUndef = render(<BarRow label="m" max={1} target={undefined} value={0.5} />);
    expect(markers(rUndef.container)).toHaveLength(0);
    rUndef.unmount();

    // Real AccuracyBarChart item with target: 0 renders marker while omitted target item does not
    const rAcc = render(
      <AccuracyBarChart
        items={[
          { name: "zero-target", score: 0.5, target: 0 },
          { name: "no-target", score: 0.4 },
        ]}
        label="Accuracy targets"
      />,
    );
    const accMarkers = markers(rAcc.container);
    expect(accMarkers).toHaveLength(1);
    expect(accMarkers[0]!.className).toContain("bg-ink-2");
    expect(accMarkers[0]!.className).toContain("w-0.5");
    rAcc.unmount();

    const en = EN["demo.docsC.cAccBehTargetLine"];
    const zh = ZH["demo.docsC.cAccBehTargetLine"];
    expect(en).toContain("target !== undefined");
    expect(en).toContain("target={0} DOES render");
    expect(en).not.toContain("renders nothing");
    expect(en).not.toContain("and truthy");
    expect(zh).toContain("target !== undefined");
    expect(zh).toContain("target={0} 确实会渲染");
    expect(zh).not.toContain("不渲染！");
    expect(zh).not.toContain("非空且真值");
  });

  it("4. ImageResultsGrid outer className is exact conditional literal without cn/className (source + rendered DOM)", () => {
    const src = fs.readFileSync("src/results/image/ImageResultsGrid.tsx", "utf8");
    const compact = src.replace(/\s+/g, " ");
    expect(compact).toContain('<div className={layout === "strip" ? STRIP_SCROLLER : "@container"}>');
    expect(compact).not.toContain('cn("@container"');
    const ifaceMatch = /export interface ImageResultsGridProps\s*\{([\s\S]*?)\n\}/.exec(src)!;
    expect(ifaceMatch).toBeTruthy();
    expect(ifaceMatch[1]).not.toContain("className");

    const stripLayoutSrc = fs.readFileSync("src/results/stripLayout.ts", "utf8").replace(/\s+/g, " ");
    expect(stripLayoutSrc).toContain('export const STRIP_SCROLLER = cn("overflow-x-auto pb-2", SCROLLBAR_NONE);');

    const items = [
      {
        template: "images",
        url: "https://commons.example.org/a",
        title_html: "A",
        title_text: "A",
        content_html: "",
        content_text: "",
        engines: ["openverse"],
        category: "images",
        priority: "0",
        thumbnail_src: "/media/paper-photo.webp",
      },
    ];

    const g = render(<ImageResultsGrid layout="grid" results={items} />);
    const innerGrid = g.container.querySelector(".grid.grid-cols-2") as HTMLElement;
    expect(innerGrid).not.toBeNull();
    const outerGridWrap = innerGrid.parentElement as HTMLElement;
    expect(outerGridWrap.className).toBe("@container");
    expect(innerGrid.className).toBe(
      "grid grid-cols-2 gap-2 @[27rem]:grid-cols-3 @[40rem]:grid-cols-4 @[48rem]:grid-cols-5 @5xl:grid-cols-6",
    );
    g.unmount();

    const s = render(<ImageResultsGrid layout="strip" results={items} />);
    const innerTrack = s.container.querySelector(".flex.w-max") as HTMLElement;
    expect(innerTrack).not.toBeNull();
    expect(innerTrack.className).toBe(STRIP_TRACK);
    const outerStripWrap = innerTrack.parentElement as HTMLElement;
    expect(outerStripWrap.className).toBe(STRIP_SCROLLER);
    expect(outerStripWrap.classList.contains("@container")).toBe(false);
    s.unmount();

    for (const key of ["EN", "ZH"] as const) {
      const text = key === "EN" ? EN["demo.docsC.imgGridBehContainerGrid"] : ZH["demo.docsC.imgGridBehContainerGrid"];
      expect(text).toContain('layout === "strip" ? STRIP_SCROLLER : "@container"');
      expect(text).not.toContain('cn("@container"');
      expect(text).toContain("className");
    }
    expect(EN["demo.docsC.imgGridBehContainerGrid"]).toContain("no className prop");
    expect(ZH["demo.docsC.imgGridBehContainerGrid"]).toContain("没有 className 属性");
  });

  it("serializes corrected claims into agent-docs Markdown with resolved notes and zero stale phrases", () => {
    const mdFor = (routeKey: string) => {
      const doc = ALL_DOC_DATA.find((d) => d.routeKey === routeKey)!;
      return serializeCuratedSections(doc as unknown as Parameters<typeof serializeCuratedSections>[0]);
    };
    const tapeMd = mdFor("paper/tape");
    const popMd = mdFor("feedback/popover");
    const accMd = mdFor("charts/accuracy");
    const gridMd = mdFor("results/image-grid");

    for (const md of [tapeMd, popMd, accMd, gridMd]) {
      expect(md).not.toContain("demo.docsC.");
      expect(md).not.toContain("78% bg-glass");
      expect(md).not.toContain("renders nothing");
      expect(md).not.toContain("+ for start");
      expect(md).not.toContain('cn("@container"');
    }
    expect(tapeMd).toContain("Rotation sign still comes solely from seed hash parity h % 2");
    expect(popMd).toContain("70% light / 68% dark / 76% black");
    expect(popMd).toContain("92%");
    expect(accMd).toContain("target={0} DOES render a 0% target marker");
    expect(gridMd).toContain('layout === "strip" ? STRIP_SCROLLER : "@container"');
  });
});

describe("Domain C chat-parts metadata review regressions", () => {
  it("csPropChildren describes real editor slots and toolbar/status/actions/footer composition, never TipTapComposer", () => {
    // Catalog-wide guard: no invented TipTapComposer symbol in any Domain C EN or ZH copy
    const offenders: string[] = [];
    for (const [k, v] of Object.entries(EN)) {
      if (k.startsWith("demo.docsC.") && v.includes("TipTapComposer")) offenders.push(`EN:${k}`);
    }
    for (const [k, v] of Object.entries(ZH)) {
      if (k.startsWith("demo.docsC.") && v.includes("TipTapComposer")) offenders.push(`ZH:${k}`);
    }
    expect(offenders).toEqual([]);
    expect((zjChat as unknown as Record<string, unknown>).TipTapComposer).toBeUndefined();

    // Source-truth structure from ComposerShell.tsx
    const src = fs.readFileSync("src/chat/ComposerShell.tsx", "utf8");
    const compact = src.replace(/\s+/g, " ");
    expect(compact).toContain('<div className="flex min-w-0 items-end gap-2">{children}</div>');
    expect(compact).toContain("{footer !== undefined ? (");
    expect(compact).toContain("toolbar || actions || status");
    expect(compact).toContain("flex min-w-0 flex-1 basis-56");
    expect(compact).toContain("ms-auto flex shrink-0 items-center gap-2");
    expect(compact).toContain("{status ? <div");
    expect(compact).toContain("TipTapEditor surface");
    expect(src).not.toContain("TipTapComposer");

    const en = EN["demo.docsC.csPropChildren"];
    const zh = ZH["demo.docsC.csPropChildren"];
    for (const text of [en, zh]) {
      expect(text).toContain("flex min-w-0 items-end gap-2");
      expect(text).toContain("Textarea");
      expect(text).toContain("SearchBox");
      expect(text).toContain("TipTapEditor");
      expect(text).toContain("basis-56");
      expect(text).toContain("toolbar");
      expect(text).toContain("status");
      expect(text).toContain("actions");
      expect(text).toContain("footer");
      expect(text).not.toContain("TipTapComposer");
    }

    // Real rendered composition: default bottom row has exactly two groups (left toolbar, right status+actions cluster)
    const d = render(
      <ComposerShell actions={<span>A</span>} onSubmit={() => {}} status={<span>S</span>} toolbar={<span>T</span>}>
        <div>E</div>
      </ComposerShell>,
    );
    const form = d.container.querySelector("form")!;
    expect(form).not.toBeNull();
    const bottomRow = form.querySelector(".justify-between") as HTMLElement;
    expect(bottomRow).not.toBeNull();
    expect(bottomRow.children).toHaveLength(2);
    expect((bottomRow.children[0] as HTMLElement).className).toContain("basis-56");
    expect(bottomRow.children[0]!.textContent).toBe("T");
    expect((bottomRow.children[1] as HTMLElement).className).toContain("ms-auto");
    expect(bottomRow.children[1]!.textContent).toBe("SA");
    d.unmount();

    // footer !== undefined replaces that entire bottom row (skips toolbar, status and actions)
    const f = render(
      <ComposerShell
        actions={<span>A</span>}
        footer={<div data-review-footer="">F</div>}
        onSubmit={() => {}}
        status={<span>S</span>}
        toolbar={<span>T</span>}
      >
        <div>E</div>
      </ComposerShell>,
    );
    expect(f.container.querySelector("[data-review-footer]")?.textContent).toBe("F");
    expect(f.container.querySelector("form .basis-56")).toBeNull();
    expect(f.container.querySelector("form")?.textContent).toBe("EF");
    f.unmount();

    // Markdown output resolves updated composition and never leaks TipTapComposer
    const md = serializeCuratedSections(
      chatPartsDocs.chatPartsDocData as unknown as Parameters<typeof serializeCuratedSections>[0],
    );
    expect(md).not.toContain("TipTapComposer");
    expect(md).toContain("toolbar group");
  });

  it("chatPartsDocData optional className uses undefined default matching optional source prop and Markdown", () => {
    const prop = chatPartsDocs.chatPartsDocData.api!.props.find((p) => p.name === "className");
    expect(prop).toBeTruthy();
    expect(prop!.defaultValue).toBe("undefined");
    expect(Boolean(prop!.required)).toBe(false);
    expect(prop!.type).toBe("string");

    const src = fs.readFileSync("src/chat/ComposerShell.tsx", "utf8");
    expect(src).toContain("className?: string;");
    const fnIdx = src.indexOf("export function ComposerShell({");
    const destructure = src.slice(fnIdx, src.indexOf("}: ComposerShellProps)", fnIdx));
    expect(destructure).toMatch(/(?:^|\n)\s*className\s*,/);
    expect(destructure).not.toContain("className =");

    // Omitting className and passing className={undefined} render byte-identical outer markup
    const a = render(<ComposerShell>editor</ComposerShell>);
    const htmlA = a.container.innerHTML;
    a.unmount();
    const b = render(<ComposerShell className={undefined}>editor</ComposerShell>);
    expect(b.container.innerHTML).toBe(htmlA);
    b.unmount();

    const md = serializeCuratedSections(
      chatPartsDocs.chatPartsDocData as unknown as Parameters<typeof serializeCuratedSections>[0],
    );
    const line = md.split("\n").find((l) => l.startsWith("| `className` |"))!;
    expect(line).toBeTruthy();
    const cells = line.split(/(?<!\\)\|/).map((c) => c.trim());
    // Leading and trailing empty cells around 4 table columns -> cells[3] is Default
    expect(cells[3]).toBe("`undefined`");
  });
});
