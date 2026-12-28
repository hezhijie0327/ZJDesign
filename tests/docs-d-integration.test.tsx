import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { NoResults } from "@hezhijie0327/zjdesign/results";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { serializeCuratedSections } from "../playground/agent-docs/curated.ts";
import { CliBannerDemo } from "../playground/src/demos/cli-banner.tsx";
import { dossierSheetViewDocData } from "../playground/src/demos/docs/docsDDossierDocData.ts";
import * as dossierExMod from "../playground/src/demos/docs/docsDDossierExamples.tsx";
import { dossierSheetDocExamples } from "../playground/src/demos/docs/docsDDossierExamples.tsx";
import * as fData from "../playground/src/demos/docs/docsDFormsDocData.ts";
import * as fEx from "../playground/src/demos/docs/docsDFormsExamples.tsx";
import {
  blockDocData,
  postmarkDocData,
  scrollShadowDocData,
  shareSheetDocData,
  tooltipDocData,
} from "../playground/src/demos/docs/docsDGapsDocData.ts";
import * as gapsExMod from "../playground/src/demos/docs/docsDGapsExamples.tsx";
import {
  blockDocExamples,
  postmarkDocExamples,
  scrollShadowDocExamples,
  shareSheetDocExamples,
  tooltipDocExamples,
} from "../playground/src/demos/docs/docsDGapsExamples.tsx";
import * as mData from "../playground/src/demos/docs/docsDMarkdownDocData.ts";
import * as mEx from "../playground/src/demos/docs/docsDMarkdownExamples.tsx";
import * as meData from "../playground/src/demos/docs/docsDMarkdownExtraDocData.ts";
import * as meEx from "../playground/src/demos/docs/docsDMarkdownExtraExamples.tsx";
import * as mdData from "../playground/src/demos/docs/docsDMediaDocData.ts";
import * as mdEx from "../playground/src/demos/docs/docsDMediaExamples.tsx";
import * as psData from "../playground/src/demos/docs/docsDPaperShowcaseDocData.ts";
import * as psEx from "../playground/src/demos/docs/docsDPaperShowcaseExamples.tsx";
import { exportActionsDocData, printButtonDocData } from "../playground/src/demos/docs/docsDPrintDocData.ts";
import * as printExMod from "../playground/src/demos/docs/docsDPrintExamples.tsx";
import { exportActionsDocExamples, printButtonDocExamples } from "../playground/src/demos/docs/docsDPrintExamples.tsx";
import { resultsEmptyMetaDocData } from "../playground/src/demos/docs/docsDResultsEmptyDocData.ts";
import * as emptyExMod from "../playground/src/demos/docs/docsDResultsEmptyExamples.tsx";
import { resultsEmptyMetaDocExamples } from "../playground/src/demos/docs/docsDResultsEmptyExamples.tsx";
import * as sData from "../playground/src/demos/docs/docsDScenesDocData.ts";
import * as sEx from "../playground/src/demos/docs/docsDScenesExamples.tsx";
import { DossierSheetDemo } from "../playground/src/demos/dossier.tsx";
import {
  BlockFamilyDemo,
  PostmarkComponentDemo,
  ScrollSurfacesDemo,
  ShareSheetDemo,
  TooltipDemo,
} from "../playground/src/demos/gaps.tsx";
import { LocaleFormatDemo } from "../playground/src/demos/i18n-format.tsx";
import { ExportActionsDemo, PrintButtonDemo, PrintDemo } from "../playground/src/demos/print.tsx";
import { ResultsEmptyAndMetaDemo } from "../playground/src/demos/results-empty.tsx";
import { resolveRoute } from "../playground/src/lib/demos.ts";
import { enDocsD } from "../playground/src/lib/i18n/en/docsD.ts";
import { EN, type StringKey } from "../playground/src/lib/i18n/en.ts";
import { zhDocsD } from "../playground/src/lib/i18n/zh/docsD.ts";
import { ZH } from "../playground/src/lib/i18n/zh.ts";
import { DESIGN_TOKEN_ROUTES, getRouteNavRole, SKILL_ROUTES } from "../playground/src/lib/taxonomy.ts";
import { demoDocSectionHref, sectionParamFromHash } from "../playground/src/workbench/demoDocSection.ts";
import {
  DEMO_DOC_SECTION_ORDER,
  type DemoDocData,
  type DemoDocExample,
} from "../playground/src/workbench/demoDocTypes.ts";
import * as mainBarrel from "../src/index.ts";
import * as paperBarrel from "../src/paper/index.ts";
import * as printBarrel from "../src/print/index.ts";
import * as resultsBarrel from "../src/results/index.ts";
import {
  assertDocI18nResolved,
  canonicalHtml,
  collectDocI18nKeys,
  evaluateExampleModule,
  extractInlineParamPropMap,
  extractInterfacePropMap,
  ROOT,
  renderWithDocProviders,
  runExamplesTsc,
  withDocProviders,
} from "./docsDTestUtils.tsx";

const INT_DOCS = [
  tooltipDocData,
  scrollShadowDocData,
  shareSheetDocData,
  blockDocData,
  postmarkDocData,
  printButtonDocData,
  exportActionsDocData,
  dossierSheetViewDocData,
  resultsEmptyMetaDocData,
] as const;

const EXAMPLES_BY_ROUTE: Record<string, readonly DemoDocExample[]> = {
  "controls/tooltip": tooltipDocExamples,
  "feedback/scroll-surfaces": scrollShadowDocExamples,
  "feedback/share-sheet": shareSheetDocExamples,
  "feedback/block-family": blockDocExamples,
  "paper/postmark-component": postmarkDocExamples,
  "print/print-button": printButtonDocExamples,
  "print/export-actions": exportActionsDocExamples,
  "feedback/dossier": dossierSheetDocExamples,
  "results/empty-meta": resultsEmptyMetaDocExamples,
};

const ALL_INT_EXAMPLES = Object.values(EXAMPLES_BY_ROUTE).flat();

const IFACE_NAMES: Record<string, string> = {
  "controls/tooltip": "TooltipProps",
  "feedback/scroll-surfaces": "ScrollShadowProps",
  "feedback/share-sheet": "ShareSheetProps",
  "feedback/block-family": "BlockProps",
  "paper/postmark-component": "PostmarkProps",
  "print/print-button": "PrintButtonProps",
  "print/export-actions": "ExportActionsProps",
  "feedback/dossier": "DossierSheetViewProps",
};

const BARREL_FOR: Record<string, Record<string, unknown>> = {
  "@hezhijie0327/zjdesign": mainBarrel as unknown as Record<string, unknown>,
  "@hezhijie0327/zjdesign/paper": paperBarrel as unknown as Record<string, unknown>,
  "@hezhijie0327/zjdesign/print": printBarrel as unknown as Record<string, unknown>,
  "@hezhijie0327/zjdesign/results": resultsBarrel as unknown as Record<string, unknown>,
};

const INT_PREFIXES = [
  "demo.docsD.tooltip.",
  "demo.docsD.scroll.",
  "demo.docsD.share.",
  "demo.docsD.block.",
  "demo.docsD.postmark.",
  "demo.docsD.printButton.",
  "demo.docsD.export.",
  "demo.docsD.dossier.",
  "demo.docsD.emptyMeta.",
];

function isDocData(v: unknown): v is DemoDocData {
  return Boolean(
    v &&
      typeof v === "object" &&
      "routeKey" in (v as Record<string, unknown>) &&
      "componentName" in (v as Record<string, unknown>),
  );
}

function allMyDocData(): DemoDocData[] {
  const mods = [fData, mData, meData, sData, psData, mdData];
  return mods.flatMap((m) => Object.values(m).filter(isDocData)).concat(INT_DOCS as unknown as DemoDocData[]);
}

function allMyExamplesArrays(): readonly (readonly DemoDocExample[])[] {
  return [fEx, mEx, meEx, sEx, psEx, mdEx, gapsExMod, printExMod, dossierExMod, emptyExMod].flatMap(
    (m) => Object.values(m).filter(Array.isArray) as (readonly DemoDocExample[])[],
  );
}

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem("zj-design-lang", "en");
  localStorage.setItem("zj-theme", "light");
  window.location.hash = "";
  document.documentElement.removeAttribute("data-motion");
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
  document.documentElement.removeAttribute("data-motion");
  window.location.hash = "";
});

describe("Integration DocData source-truth props, editorial skill guards and pure data", () => {
  it("documents the 9 integration component routes and leaves all skill routes editorial (cli-banner, i18n-format, print/print untouched)", () => {
    expect(INT_DOCS.map((d) => d.routeKey).sort()).toEqual(
      [
        "controls/tooltip",
        "feedback/block-family",
        "feedback/dossier",
        "feedback/scroll-surfaces",
        "feedback/share-sheet",
        "paper/postmark-component",
        "print/export-actions",
        "print/print-button",
        "results/empty-meta",
      ].sort(),
    );
    for (const doc of INT_DOCS) {
      expect(getRouteNavRole(doc.routeKey)).toBe("component");
      expect(SKILL_ROUTES).not.toContain(doc.routeKey);
      expect(DESIGN_TOKEN_ROUTES).not.toContain(doc.routeKey);
    }

    for (const rel of ["playground/src/demos/cli-banner.tsx", "playground/src/demos/i18n-format.tsx"]) {
      const s = fs.readFileSync(rel, "utf8");
      expect(s).not.toContain("DemoDoc");
      expect(s).not.toContain("docsD");
    }

    const printSrc = fs.readFileSync("playground/src/demos/print.tsx", "utf8");
    const pStart = printSrc.indexOf("export function PrintDemo() {");
    expect(printSrc.slice(pStart, printSrc.indexOf("\n}\n", pStart))).not.toContain("DemoDoc");

    const c1 = renderWithDocProviders(<CliBannerDemo />);
    expect(c1.container.querySelector("[data-demo-doc]")).toBeNull();
    cleanup();
    const c2 = renderWithDocProviders(<LocaleFormatDemo />);
    expect(c2.container.querySelector("[data-demo-doc]")).toBeNull();
    cleanup();
    const c3 = renderWithDocProviders(<PrintDemo />);
    expect(c3.container.querySelector("[data-demo-doc]")).toBeNull();
  });

  it("verifies curated props exist in source with exact required flags and EVERY omitted declared prop is covered in inheritanceKeys", () => {
    for (const doc of INT_DOCS) {
      expect(fs.existsSync(path.join(ROOT, doc.sourcePath!))).toBe(true);
      let declared: Map<string, { optional: boolean; typeText: string }>;
      if (doc.routeKey === "results/empty-meta") {
        declared = extractInlineParamPropMap(doc.sourcePath!, "NoResults");
      } else {
        declared = extractInterfacePropMap(doc.sourcePath!, IFACE_NAMES[doc.routeKey]!);
      }
      const curatedNames = doc.api!.props.map((p) => p.name);
      expect(new Set(curatedNames).size).toBe(curatedNames.length);
      for (const prop of doc.api!.props) {
        const decl = declared.get(prop.name);
        expect(decl, `${doc.routeKey}.${prop.name} declared in source`).toBeTruthy();
        expect(prop.required ?? false, `${doc.routeKey}.${prop.name} required`).toBe(!decl!.optional);
        if (prop.required) expect(prop.defaultValue).toBe("—");
        expect(prop.defaultValue.trim().length).toBeGreaterThan(0);
      }
      // Complete coverage: every declared prop not given its own row is explained in inheritanceKeys
      const omitted = [...declared.keys()].filter((n) => !curatedNames.includes(n));
      const inhText = (doc.api!.inheritanceKeys ?? [])
        .map((k) => EN[k])
        .join(" ")
        .toLowerCase();
      for (const name of omitted) {
        expect(inhText, `${doc.routeKey} inheritance explains omitted prop ${name}`).toContain(name.toLowerCase());
      }
      // Non-results routes omit ONLY className (and documented grouped props covered above); assert default split count sanity
      expect(curatedNames.length).toBeGreaterThan(0);

      const barrel = BARREL_FOR[doc.importFrom]!;
      expect(barrel[doc.componentName], `${doc.componentName} exported from ${doc.importFrom}`).toBeTruthy();
    }

    // Postmark subpath-only contract: NEVER in main barrel, ALWAYS in ./paper
    expect("Postmark" in mainBarrel).toBe(false);
    expect(postmarkDocData.importFrom).toBe("@hezhijie0327/zjdesign/paper");
    expect(postmarkDocData.sourcePath).toBe("src/matter/Postmark/Postmark.tsx");

    expect(tooltipDocData.api!.props.find((p) => p.name === "side")?.defaultValue).toBe('"top"');
    expect(scrollShadowDocData.api!.props.find((p) => p.name === "fade")?.defaultValue).toBe("14");
    expect(postmarkDocData.api!.props.find((p) => p.name === "decorative")?.defaultValue).toBe("true");
    expect(printButtonDocData.api!.props.find((p) => p.name === "wordmark")?.defaultValue).toBe("true");
    expect(dossierSheetViewDocData.api!.props.find((p) => p.name === "postmarkLabel")?.defaultValue).toBe('"RESUME"');
  });

  it("validates fragments, related component routes, non-exported-name honesty in types and pure Node data loading", () => {
    const fragmentsSrc = fs.readFileSync("src/styles/fragments.ts", "utf8");
    const barrelFilesText = [
      "src/index.ts",
      "src/components/index.ts",
      "src/matter/index.ts",
      "src/elements/index.ts",
      "src/atoms/index.ts",
      "src/results/index.ts",
      "src/print/index.ts",
      "src/paper/index.ts",
    ]
      .map((f) => fs.readFileSync(f, "utf8"))
      .join("\n");

    for (const doc of INT_DOCS) {
      for (const f of doc.materials?.fragments ?? []) expect(fragmentsSrc).toContain(`export const ${f} =`);
      for (const t of doc.api!.types ?? []) {
        if (!t.name.includes(" ")) {
          expect(barrelFilesText, `exported type ${t.name} in package barrels`).toContain(t.name);
        } else {
          // Descriptive non-identifier labels are reserved for inline param shapes (never fake a *Props export name)
          expect(t.name.endsWith("(props)")).toBe(true);
          expect(t.definition).toContain("{");
        }
      }
      const rels = doc.related!.map((r) => r.route);
      expect(new Set(rels).size).toBe(rels.length);
      expect(rels).not.toContain(doc.routeKey);
      for (const rel of doc.related!) {
        const resolved = resolveRoute(rel.route);
        expect(resolved, rel.route).not.toBeNull();
        expect(getRouteNavRole(rel.route)).toBe("component");
        expect(resolved!.entry.title).toBe(rel.label);
      }
      expect(JSON.parse(JSON.stringify(doc))).toEqual(doc);
    }

    const dataFiles = [
      "playground/src/demos/docs/docsDGapsDocData.ts",
      "playground/src/demos/docs/docsDPrintDocData.ts",
      "playground/src/demos/docs/docsDDossierDocData.ts",
      "playground/src/demos/docs/docsDResultsEmptyDocData.ts",
    ];
    for (const rel of dataFiles) {
      const s = fs.readFileSync(rel, "utf8");
      for (const m of s.matchAll(/^\s*import\s+(?!type\b)/gm)) throw new Error(`runtime import in ${rel}: ${m[0]}`);
      expect(s).not.toContain("Examples");
    }

    const r = spawnSync(
      process.execPath,
      [
        "--input-type=module",
        "-e",
        `Promise.all(${JSON.stringify(dataFiles.map((f) => `./${f}`))}.map(p => import(p))).then(ms => { const docs = ms.flatMap(m => Object.values(m)).filter(v => v && typeof v === "object" && "routeKey" in v); process.stdout.write(String(docs.length)); })`,
      ],
      { cwd: ROOT, encoding: "utf8" },
    );
    expect(r.status, r.stderr).toBe(0);
    expect(r.stdout).toBe("9");

    expect(fs.existsSync("playground/src/demos/docs/index.ts")).toBe(false);

    // Lazy ownership by module specifier token
    const walk = (dir: string): string[] =>
      fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
        const p = path.join(dir, entry.name);
        return entry.isDirectory() ? walk(p) : /\.tsx?$/.test(entry.name) ? [p.replaceAll("\\", "/")] : [];
      });
    const allSrc = walk("playground/src");
    for (const [token, ownFile, ownerFile] of [
      ["docsDGapsExamples", "playground/src/demos/docs/docsDGapsExamples.tsx", "playground/src/demos/gaps.tsx"],
      ["docsDPrintExamples", "playground/src/demos/docs/docsDPrintExamples.tsx", "playground/src/demos/print.tsx"],
      [
        "docsDDossierExamples",
        "playground/src/demos/docs/docsDDossierExamples.tsx",
        "playground/src/demos/dossier.tsx",
      ],
      [
        "docsDResultsEmptyExamples",
        "playground/src/demos/docs/docsDResultsEmptyExamples.tsx",
        "playground/src/demos/results-empty.tsx",
      ],
    ] as const) {
      const importers = allSrc.filter((f) => f !== ownFile && fs.readFileSync(f, "utf8").includes(token));
      expect(importers, `importers of ${token}`).toEqual([ownerFile]);
    }

    const intUsed = new Set<string>();
    for (const doc of INT_DOCS)
      for (const k of assertDocI18nResolved(doc, EXAMPLES_BY_ROUTE[doc.routeKey]!)) intUsed.add(k);
    for (const k of Object.keys(enDocsD)) {
      if (INT_PREFIXES.some((p) => k.startsWith(p))) expect(intUsed.has(k), `orphan integration key ${k}`).toBe(true);
    }

    // Cross-category filename uniqueness across ALL Examples.tsx files in docs/
    const docsDir = "playground/src/demos/docs";
    const allExampleFiles = fs.readdirSync(docsDir).filter((f) => f.endsWith("Examples.tsx"));
    const filenames: string[] = [];
    for (const f of allExampleFiles) {
      const s = fs.readFileSync(path.join(docsDir, f), "utf8");
      for (const m of s.matchAll(/filename:\s*"([^"]+)"/g)) filenames.push(m[1]!);
      for (const m of s.matchAll(/\bdocExample\(\s*\n?\s*"[^"]+",\s*\n?\s*"([^"]+\.tsx)"/g)) filenames.push(m[1]!);
    }
    expect(new Set(filenames).size, "all filenames unique across docs/*Examples.tsx").toBe(filenames.length);
  }, 60_000);

  it("GLOBAL docsD bijection: all 49 DocData routeKeys are unique component routes and every docsD i18n key is used exactly in wave data/examples", () => {
    const docs = allMyDocData();
    expect(docs).toHaveLength(49); // 50 component-role routes in D's 12 files minus markdown/reader geometry scene
    const routeKeys = docs.map((d) => d.routeKey);
    expect(new Set(routeKeys).size).toBe(49);
    for (const rk of routeKeys) {
      expect(getRouteNavRole(rk)).toBe("component");
      expect(resolveRoute(rk)).not.toBeNull();
      expect(SKILL_ROUTES).not.toContain(rk);
    }

    const used = new Set<string>();
    for (const doc of docs) for (const k of collectDocI18nKeys(doc)) used.add(k);
    for (const arr of allMyExamplesArrays()) {
      for (const ex of arr) {
        for (const k of collectDocI18nKeys(ex)) used.add(k);
      }
    }

    expect(Object.keys(zhDocsD).sort()).toEqual(Object.keys(enDocsD).sort());
    for (const k of Object.keys(enDocsD)) {
      expect(k.startsWith("demo.docsD.")).toBe(true);
      expect(used.has(k), `unused/orphan enDocsD key: ${k}`).toBe(true);
      expect(EN[k as StringKey].trim().length).toBeGreaterThan(0);
      expect(ZH[k as StringKey].trim().length).toBeGreaterThan(0);
    }
    for (const k of used) {
      expect(k in enDocsD, `used key missing from enDocsD: ${k}`).toBe(true);
      expect(ZH[k as StringKey]).toBeTruthy();
    }
  });

  it("serializes all 49 curated docs through agent-docs curated serializer with GFM-safe tables and zero leaked i18n keys", () => {
    for (const doc of allMyDocData()) {
      const md = serializeCuratedSections(doc);
      expect(md, `serialized non-empty for ${doc.routeKey}`).toBeTruthy();
      expect(md, `no raw i18n key leak for ${doc.routeKey}`).not.toContain("demo.docsD.");
      for (const row of md.split("\n").filter((l) => l.startsWith("| "))) {
        const segs = row.split(/(?<!\\)\|/).length;
        expect(segs === 4 || segs === 6, `GFM row pipe count in ${doc.routeKey}: ${row.slice(0, 60)}`).toBe(true);
      }
      for (const rel of doc.related ?? []) {
        expect(md).toContain(`](/skills/${rel.route}.md)`);
      }
    }
  });
});

describe("Integration examples real tsc, DOM parity and deep source behaviors", () => {
  it("compiles all 17 integration examples with real strict tsc and catches missing import negatively", () => {
    const files: Record<string, string> = {};
    for (const ex of ALL_INT_EXAMPLES) files[ex.filename] = ex.code;
    const ok = runExamplesTsc(files);
    expect(ok.status, ok.output).toBe(0);
    expect(ok.output).toBe("");

    const broken = postmarkDocExamples[0]!.code
      .split("\n")
      .filter((l) => !l.includes('from "@hezhijie0327/zjdesign/paper"'))
      .join("\n");
    const bad = runExamplesTsc({ "missing-postmark-import": broken });
    expect(bad.status).not.toBe(0);
    expect(bad.output).toContain("TS2304");
  }, 180_000);

  it("renders all 17 specimens and evaluated code modules to identical canonical DOM", async () => {
    for (const ex of ALL_INT_EXAMPLES) {
      const Comp = await evaluateExampleModule(ex.code);
      const a = renderWithDocProviders(ex.specimen);
      const b = renderWithDocProviders(<Comp />);
      expect(canonicalHtml(b.container.firstElementChild), `DOM parity for ${ex.id}`).toBe(
        canonicalHtml(a.container.firstElementChild),
      );
      a.unmount();
      b.unmount();
    }
  }, 60_000);

  it("proves Tooltip 180ms intent, aria-describedby merge/restore and Escape exit lifecycle", () => {
    vi.useFakeTimers();
    return (async () => {
      const Comp = await evaluateExampleModule(tooltipDocExamples[1]!.code);
      const { container } = renderWithDocProviders(<Comp />);
      const btn = screen.getByRole("button", { name: "Save draft" });
      expect(btn.getAttribute("aria-describedby")).toBe("doc-tip-existing");
      expect(document.querySelector('[role="tooltip"]')).toBeNull();

      fireEvent.focus(btn);
      act(() => {
        vi.advanceTimersByTime(100);
      });
      // Before 180ms intent window elapsed tooltip still closed
      expect(document.querySelector('[role="tooltip"]')).toBeNull();
      act(() => {
        vi.advanceTimersByTime(100);
      });
      const tip = document.querySelector('[role="tooltip"]') as HTMLElement;
      expect(tip).toBeTruthy();
      expect(tip.className).toContain("bg-glass-strong");
      expect(tip.id).toBeTruthy();
      expect(btn.getAttribute("aria-describedby")).toBe(`doc-tip-existing ${tip.id}`);

      fireEvent.keyDown(btn, { key: "Escape" });
      act(() => {
        vi.advanceTimersByTime(200);
      });
      expect(document.querySelector('[role="tooltip"]')).toBeNull();
      expect(btn.getAttribute("aria-describedby")).toBe("doc-tip-existing");
      void container;
    })();
  });

  it("proves ScrollShadow onReachBottom threshold callback on scroller geometry", async () => {
    const Comp = await evaluateExampleModule(scrollShadowDocExamples[1]!.code);
    const { container } = renderWithDocProviders(<Comp />);
    expect(container.textContent).toContain("reached: false");
    const scroller = container.querySelector("div.overflow-y-auto") as HTMLElement;
    expect(scroller).toBeTruthy();
    Object.defineProperty(scroller, "clientHeight", { configurable: true, value: 160 });
    Object.defineProperty(scroller, "scrollHeight", { configurable: true, value: 600 });
    Object.defineProperty(scroller, "scrollTop", { configurable: true, value: 200, writable: true });
    fireEvent.scroll(scroller);
    // 200 + 160 = 360 < 600 - 24 = 576 -> not reached yet
    expect(container.textContent).toContain("reached: false");

    scroller.scrollTop = 430;
    fireEvent.scroll(scroller);
    // 430 + 160 = 590 >= 576 -> within 24px of bottom -> fires
    expect(container.textContent).toContain("reached: true");
  });

  it("proves MotionProvider reference-counted data-motion lifecycle on html root", async () => {
    const Comp = await evaluateExampleModule(blockDocExamples[1]!.code);
    const { unmount } = renderWithDocProviders(<Comp />);
    expect(document.documentElement.getAttribute("data-motion")).toBeNull();

    const btn = screen.getByRole("button", { name: /Toggle motion enabled/ });
    fireEvent.click(btn);
    expect(document.documentElement.getAttribute("data-motion")).toBe("off");
    fireEvent.click(btn);
    expect(document.documentElement.getAttribute("data-motion")).toBeNull();

    fireEvent.click(btn);
    expect(document.documentElement.getAttribute("data-motion")).toBe("off");
    unmount();
    expect(document.documentElement.getAttribute("data-motion")).toBeNull();
  });

  it("proves Postmark tone/className merge and decorative aria behavior", async () => {
    const Tones = await evaluateExampleModule(postmarkDocExamples[0]!.code);
    const a = renderWithDocProviders(<Tones />);
    const stamps = [...a.container.querySelectorAll(".paper-postmark")] as HTMLElement[];
    expect(stamps).toHaveLength(2);
    expect(stamps[0]!.className).toContain("-rotate-12");
    expect(stamps[0]!.className).toContain("size-28");
    expect(stamps[1]!.className).toContain("rotate-3");
    expect(stamps[1]!.className).not.toContain("-rotate-12");
    expect(stamps[1]!.className).toContain("size-24");
    expect(stamps[1]!.className).toContain("border-warning");
    cleanup();

    const Info = await evaluateExampleModule(postmarkDocExamples[1]!.code);
    const b = renderWithDocProviders(<Info />);
    const spans = [...b.container.querySelectorAll(".paper-postmark")] as HTMLElement[];
    expect(spans[0]!.hasAttribute("aria-hidden")).toBe(false); // decorative={false}
    expect(spans[1]!.getAttribute("aria-hidden")).toBe("true"); // default decorative=true
    expect(spans[1]!.className).toContain("animate-stamp");
  });

  it("runs the real printDocument clone/prepare/preview/once-print/teardown pipeline from a rendered PrintButton example", async () => {
    vi.useFakeTimers();
    const prevTitle = document.title;
    const printSpy = vi.spyOn(window, "print").mockImplementation(() => {});
    const Comp = await evaluateExampleModule(printButtonDocExamples[0]!.code);
    const view = renderWithDocProviders(<Comp />);

    const printBtn = view.container.querySelector("button") as HTMLButtonElement;
    expect(printBtn.className).toContain("print-hide");
    fireEvent.click(printBtn);

    // Sheet built synchronously when no mermaid diagrams present
    const root = document.getElementById("zjs-print-view-root") as HTMLElement;
    expect(root).toBeTruthy();
    expect(document.body.classList.contains("zjs-print-view")).toBe(true);
    expect(document.title.startsWith("zjblog_")).toBe(true);
    expect(document.title).toContain("Quarterly design report");

    // Closed details opened in clone, screen buttons stripped from clone, reference row appended
    const cloneDetails = root.querySelector("details") as HTMLDetailsElement | null;
    expect(cloneDetails?.hasAttribute("open")).toBe(true);
    expect(root.textContent).toContain("Printable body paragraph");
    expect(root.textContent).not.toContain("Interactive filter (stripped on paper)");
    expect(root.querySelector("#ref-1")?.textContent).toContain("Token contract");

    act(() => {
      vi.advanceTimersByTime(600);
    });
    expect(printSpy).toHaveBeenCalledTimes(1);
    act(() => {
      vi.advanceTimersByTime(1500);
    });
    expect(printSpy).toHaveBeenCalledTimes(1); // printed once-guard holds after timers pass

    const closeChip = document.querySelector("[data-zjs-print-close]") as HTMLButtonElement;
    expect(closeChip).toBeTruthy();
    fireEvent.click(closeChip);
    expect(document.getElementById("zjs-print-view-root")).toBeNull();
    expect(document.body.classList.contains("zjs-print-view")).toBe(false);
    expect(document.title).toBe(prevTitle);

    view.unmount();
  }, 60_000);

  it("proves ExportActions mounts with zero fetch, Dossier fallbackName/postmark rules and NoResults/EnginesLine branches", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    for (const ex of exportActionsDocExamples) {
      const Comp = await evaluateExampleModule(ex.code);
      const v = renderWithDocProviders(<Comp />);
      expect(fetchSpy).not.toHaveBeenCalled();
      expect(v.container.querySelector(".print-hide")).not.toBeNull();
      v.unmount();
    }

    const FullD = await evaluateExampleModule(dossierSheetDocExamples[0]!.code);
    const d1 = renderWithDocProviders(<FullD />);
    expect(d1.container.querySelector("[data-dossier-sheet]")).toBeTruthy();
    expect(d1.container.querySelector("[data-print-source]")).toBeNull(); // selector caveat verified!
    expect(d1.container.querySelector("h1")?.textContent).toBe("Ada Lovelace");
    const footer = d1.container.querySelector("footer");
    expect(footer).not.toBeNull();
    const stamp = footer!.querySelector(".paper-postmark") as HTMLElement;
    expect(stamp.getAttribute("aria-hidden")).toBeNull(); // decorative={false}
    expect(stamp.className).toContain("zjs-print-hide");
    const dlBtn = d1.getByRole("button", { name: "Download PDF" });
    expect(dlBtn.parentElement?.className).toContain("zjs-print-hide"); // component wraps actions in zjs-print-hide
    d1.unmount();

    const FallD = await evaluateExampleModule(dossierSheetDocExamples[1]!.code);
    const d2 = renderWithDocProviders(<FallD />);
    expect(d2.container.querySelector("h1")?.textContent).toBe("Fallback Author Name");
    expect(d2.container.querySelector("footer")).toBeNull();
    d2.unmount();

    // NoResults page state machine
    const NrComp = await evaluateExampleModule(resultsEmptyMetaDocExamples[0]!.code);
    const nr = renderWithDocProviders(<NrComp />);
    expect(nr.container.textContent).toContain("pageno: 3");
    let buttons = nr.container.querySelectorAll("button");
    expect(buttons).toHaveLength(2); // prev + back to first
    fireEvent.click(buttons[0]!); // prev -> page 2
    expect(nr.container.textContent).toContain("pageno: 2");
    buttons = nr.container.querySelectorAll("button");
    expect(buttons).toHaveLength(1); // only prev on page 2
    fireEvent.click(buttons[0]!); // prev -> page 1 (refresh branch — never click it)
    expect(nr.container.textContent).toContain("pageno: 1");
    expect(nr.container.querySelectorAll("button")).toHaveLength(1);
    nr.unmount();

    // Infobox first-page calm note has zero buttons
    const infoOnly = render(withDocProviders(<NoResults pageno={1} hasInfobox={true} />));
    expect(infoOnly.container.querySelectorAll("button")).toHaveLength(0);
    infoOnly.unmount();

    // EnginesLine cap + cache links
    const EngComp = await evaluateExampleModule(resultsEmptyMetaDocExamples[1]!.code);
    const eng = renderWithDocProviders(<EngComp />);
    expect(eng.getAllByText("+4")).toHaveLength(2);
    expect(eng.container.querySelectorAll('a[href^="https://cache.example.org/web?u="]')).toHaveLength(3);
    fireEvent.click(eng.getAllByText("+4")[0]!.closest("button")!);
    expect(eng.getAllByText("+4")).toHaveLength(1);
    expect(eng.container.textContent).toContain("qwant");
    expect(eng.container.textContent).toContain("mojeek");
    eng.unmount();
  }, 60_000);

  it("opens ShareSheet modal on trigger click and keeps initial mount free of canvas composition", async () => {
    const Comp = await evaluateExampleModule(shareSheetDocExamples[0]!.code);
    const s = renderWithDocProviders(<Comp />);
    expect(s.queryByRole("dialog")).toBeNull();
    fireEvent.click(s.getByRole("button", { name: "Share article card" }));
    expect(s.getByRole("dialog")).toBeTruthy();
  }, 30_000);
});

describe("Integration DemoDoc rendering across all 9 routes and ZH/TOC contracts", () => {
  function expectedSections(doc: (typeof INT_DOCS)[number]) {
    const has: Record<string, boolean> = {
      overview: Boolean(doc.overview),
      playground: true,
      examples: Boolean(EXAMPLES_BY_ROUTE[doc.routeKey]?.length),
      api: Boolean(doc.api),
      behavior: Boolean(doc.behavior?.length),
      materials: Boolean(doc.materials),
      related: Boolean(doc.related?.length || doc.sourcePath),
    };
    return DEMO_DOC_SECTION_ORDER.filter((id) => has[id]);
  }

  it("mounts all 9 integration demos with 1 DemoDoc each and matching sections", () => {
    const cases: Array<[React.ComponentType, (typeof INT_DOCS)[number]]> = [
      [TooltipDemo, tooltipDocData],
      [ScrollSurfacesDemo, scrollShadowDocData],
      [ShareSheetDemo, shareSheetDocData],
      [BlockFamilyDemo, blockDocData],
      [PostmarkComponentDemo, postmarkDocData],
      [PrintButtonDemo, printButtonDocData],
      [ExportActionsDemo, exportActionsDocData],
      [DossierSheetDemo, dossierSheetViewDocData],
      [ResultsEmptyAndMetaDemo, resultsEmptyMetaDocData],
    ];
    for (const [Comp, doc] of cases) {
      const v = renderWithDocProviders(<Comp />);
      expect(v.container.querySelectorAll("[data-demo-doc]"), doc.routeKey).toHaveLength(1);
      expect(
        [...v.container.querySelectorAll("[data-doc-section]")].map((e) => e.getAttribute("data-doc-section")),
      ).toEqual(expectedSections(doc));
      const exSec = v.container.querySelector('[data-doc-section="examples"]') as HTMLElement;
      expect(exSec.closest("[data-workbench]")).toBeNull();
      v.unmount();
    }
  }, 90_000);

  it("renders ZH ExportActions/Dossier catalogs with language-neutral prop names/defaults and validates hash-safe TOC links", async () => {
    localStorage.setItem("zj-design-lang", "zh");
    const { container } = renderWithDocProviders(<DossierSheetDemo />);
    const sections = expectedSections(dossierSheetViewDocData);
    expect([...container.querySelectorAll("[data-doc-section] > h2")].map((h) => h.textContent)).toEqual(
      sections.map((id) => ZH[`workbench.docSection${id[0]!.toUpperCase()}${id.slice(1)}` as StringKey]),
    );
    await waitFor(() => {
      for (const prop of dossierSheetViewDocData.api!.props) {
        const row = container.querySelector(`[data-doc-prop="${prop.name}"]`) as HTMLElement;
        expect(row.textContent).toContain(prop.defaultValue);
        expect(row.textContent).toContain(ZH[prop.noteKey]);
      }
    });
    cleanup();

    localStorage.setItem("zj-design-lang", "en");
    vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    vi.spyOn(Element.prototype, "scrollIntoView").mockImplementation(() => {});
    const replaceSpy = vi.spyOn(window.history, "replaceState");
    renderWithDocProviders(<ResultsEmptyAndMetaDemo />);
    const nav = screen.getByRole("navigation", { name: EN["workbench.docTocLabel"] });
    const apiLink = nav.querySelector('a[href="#/results/empty-meta?section=api"]') as HTMLAnchorElement;
    expect(apiLink).toBeTruthy();
    fireEvent.click(apiLink, { button: 0 });
    expect(replaceSpy).toHaveBeenCalledWith(null, "", "#/results/empty-meta?section=api");
    expect(window.location.hash).toBe("#/results/empty-meta?section=api");
    expect(demoDocSectionHref("results/empty-meta", "api")).toBe("#/results/empty-meta?section=api");
    expect(sectionParamFromHash("#/results/empty-meta?section=api")).toBe("api");
  }, 60_000);

  it("cold-loads #/paper/postmark-component?section=api with alignment passes and clean unmount", () => {
    vi.useFakeTimers();
    window.location.hash = "#/paper/postmark-component?section=api";
    const calls: string[] = [];
    vi.spyOn(Element.prototype, "scrollIntoView").mockImplementation(function (this: Element) {
      calls.push(this.id);
    });
    const view = renderWithDocProviders(<PostmarkComponentDemo />);
    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(calls.length).toBeGreaterThanOrEqual(3);
    expect(calls.every((id) => id === "api")).toBe(true);
    expect(window.location.hash).toBe("#/paper/postmark-component?section=api");
    view.unmount();
    calls.length = 0;
    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(calls).toHaveLength(0);
  });
});
