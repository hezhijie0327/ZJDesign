import fs from "node:fs";
import path from "node:path";
import { MapResult } from "@hezhijie0327/zjdesign/results/map";
import { act, cleanup, fireEvent, render, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { loadOptionalCuratedDocs } from "../playground/agent-docs/curated.ts";
import { generateAgentDocs } from "../playground/agent-docs/generate.ts";
import {
  FamilyMarkDemo,
  FaviconsDemo,
  OgCardDemo,
  ScrollToDemo,
  ThemeGlyphsDemo,
  WordmarkDemo,
} from "../playground/src/demos/brand.tsx";
import { DashboardPrimitivesDemo } from "../playground/src/demos/dashboard-extra.tsx";
import {
  backToTopDocData,
  familyMarkDocData,
  ogCardDocData,
  wordmarkDocData,
} from "../playground/src/demos/docs/brandDocData.ts";
import {
  backToTopDocExamples,
  familyMarkDocExamples,
  ogCardDocExamples,
  wordmarkDocExamples,
} from "../playground/src/demos/docs/brandExamples.tsx";
import { dashboardPartsDocData } from "../playground/src/demos/docs/dashboardExtraDocData.ts";
import { editorChromeDocData } from "../playground/src/demos/docs/editorChromeDocData.ts";
import { mapCardDocData } from "../playground/src/demos/docs/resultsMapDocData.ts";
import { mapResultDocExamples } from "../playground/src/demos/docs/resultsMapExamples.tsx";
import { EditorChromeShowcaseDemo } from "../playground/src/demos/editor-chrome.tsx";
import { ResultsMapShowcaseDemo } from "../playground/src/demos/results-map.tsx";
import { enDocsA } from "../playground/src/lib/i18n/en/docsA.ts";
import { EN } from "../playground/src/lib/i18n/en.ts";
import { ZH } from "../playground/src/lib/i18n/zh.ts";
import { I18nProvider } from "../playground/src/lib/i18n.tsx";
import { getRouteNavRole } from "../playground/src/lib/taxonomy.ts";
import {
  DEMO_DOC_SECTION_ORDER,
  DEMO_DOC_SECTION_TITLE_KEYS,
  type DemoDocData,
  type DemoDocExample,
  type DemoDocSectionId,
} from "../playground/src/workbench/demoDocTypes.ts";
import { MotionProvider } from "../src/elements/MotionProvider/MotionProvider.tsx";
import {
  checkDocDataShape,
  checkDocsACatalogParity,
  checkDocsI18nKeys,
  checkExampleLazyOwnership,
  checkExamplesRenderParity,
  checkExamplesStatic,
  checkPropsAgainstSource,
  runNodeImportCheck,
  runTscOnExampleFiles,
  walkSourceFiles,
} from "./docsA-test-utils.tsx";

const ROOT = process.cwd();

interface Entry {
  route: string;
  data: DemoDocData;
  examples: readonly DemoDocExample[];
  Comp: React.ComponentType;
  iface?: string;
  ifaceSource?: string;
}

const ENTRIES: Entry[] = [
  { route: "brand/wordmark", data: wordmarkDocData, examples: wordmarkDocExamples, Comp: WordmarkDemo },
  { route: "brand/og-card", data: ogCardDocData, examples: ogCardDocExamples, Comp: OgCardDemo },
  { route: "brand/family-mark", data: familyMarkDocData, examples: familyMarkDocExamples, Comp: FamilyMarkDemo },
  { route: "brand/scroll-to", data: backToTopDocData, examples: backToTopDocExamples, Comp: ScrollToDemo },
  {
    route: "data/dashboard-parts",
    data: dashboardPartsDocData,
    examples: [],
    Comp: DashboardPrimitivesDemo,
  },
  {
    route: "markdown/editor-chrome",
    data: editorChromeDocData,
    examples: [],
    Comp: EditorChromeShowcaseDemo,
  },
  {
    route: "results/map-cards",
    data: mapCardDocData,
    examples: mapResultDocExamples,
    Comp: ResultsMapShowcaseDemo,
    iface: "CardProps",
    ifaceSource: "src/results/cardParts.tsx",
  },
];

const ALL_EXAMPLES: readonly DemoDocExample[] = ENTRIES.flatMap((e) => e.examples);

function expectedSections(data: DemoDocData, examples: readonly DemoDocExample[]): DemoDocSectionId[] {
  const has: Record<DemoDocSectionId, boolean> = {
    overview: Boolean(data.overview),
    playground: true,
    examples: examples.length > 0,
    api: Boolean(data.api),
    behavior: Boolean(data.behavior && data.behavior.length > 0),
    materials: Boolean(data.materials),
    related: Boolean((data.related && data.related.length > 0) || data.sourcePath),
  };
  return DEMO_DOC_SECTION_ORDER.filter((id) => has[id]);
}

function renderInProviders(ui: React.ReactNode, motionEnabled = true) {
  return render(
    <I18nProvider>
      <MotionProvider enabled={motionEnabled}>{ui}</MotionProvider>
    </I18nProvider>,
  );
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

describe("Batch 4 DemoDoc payloads (brand, dashboard primitives, editor chrome, map cards)", () => {
  it("passes purity, source props/defaults, related links and full cross-batch docsA catalog closure", () => {
    for (const e of ENTRIES) {
      checkDocDataShape(e.data, e.route);
      checkDocsI18nKeys(e.data, e.examples);
      checkPropsAgainstSource(e.data, {
        interfaceName: e.iface ?? `${e.data.componentName}Props`,
        interfaceSourcePath: e.ifaceSource,
      });
    }

    // Lightweight template boundaries: dashboard-parts has NO api/examples; editor-chrome has api but NO examples.
    expect(dashboardPartsDocData.api).toBeUndefined();
    expect(expectedSections(dashboardPartsDocData, [])).toEqual(["overview", "playground", "behavior", "related"]);
    expect(editorChromeDocData.api).toBeDefined();
    expect(expectedSections(editorChromeDocData, [])).toEqual([
      "overview",
      "playground",
      "api",
      "behavior",
      "materials",
      "related",
    ]);

    // Alias brand/scroll-to documents BackToTop with exact routeKey.
    expect(backToTopDocData.componentName).toBe("BackToTop");
    expect(backToTopDocData.routeKey).toBe("brand/scroll-to");

    // Final full docsA catalog closure across all 4 batches (zero orphan keys, zero unresolved keys).
    const referenced = new Set<string>();
    for (const f of walkSourceFiles("playground/src/demos/docs")) {
      const text = fs.readFileSync(f, "utf8");
      for (const m of text.matchAll(/"demo\.docsA\.[A-Za-z0-9]+"/g)) referenced.add(m[0].slice(1, -1));
    }
    expect([...Object.keys(enDocsA)].sort()).toEqual([...referenced].sort());
    checkDocsACatalogParity();
  });

  it("leaves brand design-token and skill routes on independent non-DemoDoc layouts", () => {
    expect(getRouteNavRole("brand/theme-glyphs")).toBe("design-token");
    expect(getRouteNavRole("brand/favicons")).toBe("skill");
    const t = renderInProviders(<ThemeGlyphsDemo />);
    expect(t.container.querySelector("[data-demo-doc]")).toBeNull();
    t.unmount();
    const f = renderInProviders(<FaviconsDemo />);
    expect(f.container.querySelector("[data-demo-doc]")).toBeNull();
  });

  it("loads all 8 docsA DocData modules (52 routes) in Node and through agent-docs generator with no leaked keys", async () => {
    const docFiles: Array<readonly [string, readonly string[] | null]> = [
      [
        "playground/src/demos/docs/actionsExtraDocData.ts",
        ["segmentedDocData", "sliderDocData", "dropdownDocData", "searchBoxDocData", "kbdDocData", "copyButtonDocData"],
      ],
      ["playground/src/demos/docs/dataDocData.ts", null],
      ["playground/src/demos/docs/misc2DocData.ts", null],
      ["playground/src/demos/docs/chartsDocData.ts", null],
      [
        "playground/src/demos/docs/brandDocData.ts",
        ["wordmarkDocData", "ogCardDocData", "familyMarkDocData", "backToTopDocData"],
      ],
      ["playground/src/demos/docs/dashboardExtraDocData.ts", ["dashboardPartsDocData"]],
      ["playground/src/demos/docs/editorChromeDocData.ts", ["editorChromeDocData"]],
      ["playground/src/demos/docs/resultsMapDocData.ts", ["mapCardDocData"]],
    ];

    const paths: string[] = [];
    for (const [file, explicitNames] of docFiles) {
      let names = explicitNames ? [...explicitNames] : [];
      if (!explicitNames) {
        // Read export names via regex on pure-data TS file (stable `export const <name>DocData:` declarations).
        const text = fs.readFileSync(file, "utf8");
        names = [...text.matchAll(/export const (\w+DocData):/g)].map((m) => m[1]!);
      }
      runNodeImportCheck(file, names);
      paths.push(path.join(ROOT, file));
    }

    expect(paths).toHaveLength(8);
    // Build real registry route set from parseDemoRegistry via generate's parseDemoRegistry export.
    const { parseDemoRegistry } = await import("../playground/agent-docs/generate.ts");
    const demosSource = fs.readFileSync("playground/src/lib/demos.ts", "utf8");
    const allRoutes = parseDemoRegistry(demosSource).routes.map((r) => r.route);
    const validRoutes = new Set(allRoutes);
    const curated = await loadOptionalCuratedDocs(ROOT, validRoutes, { curatedPaths: paths });

    const docsAFiles = paths
      .map((p) => path.basename(p))
      .filter(
        (n) =>
          n.startsWith("actionsExtra") ||
          n.startsWith("dataDoc") ||
          n.startsWith("misc2Doc") ||
          n.startsWith("chartsDoc") ||
          n.startsWith("brandDoc") ||
          n.startsWith("dashboardExtraDoc") ||
          n.startsWith("editorChromeDoc") ||
          n.startsWith("resultsMapDoc"),
      );
    expect(docsAFiles).toHaveLength(8);

    const expectedRoutes = [
      "controls/segmented",
      "controls/slider",
      "controls/dropdown",
      "controls/search-box",
      "controls/kbd",
      "controls/copy-button",
      "data/accordion",
      "data/animated-number",
      "data/statistic",
      "data/list",
      "data/meta",
      "data/descriptions",
      "data/comparison-table",
      "data/pro-table",
      "data/tag",
      "data/group-avatar",
      "data/favicon",
      "data/elapsed-time",
      "data/emoji-picker",
      "data/highlighter",
      "data/code-diff",
      "data/html-preview",
      "data/math-formula",
      "data/sortable-list",
      "data/citation",
      "data/follow-up",
      "data/result",
      "data/download-button",
      "controls/auto-complete",
      "controls/code-editor",
      "controls/image-select",
      "controls/groups",
      "controls/carousel",
      "data/service-icon",
      "ai/chat-bits",
      "layout/mobile-chrome",
      "layout/console",
      "charts/segment-line",
      "charts/range-line",
      "charts/stat-card",
      "charts/sparkline",
      "charts/area-chart",
      "charts/bar-list",
      "charts/donut-chart",
      "charts/pie-chart",
      "brand/wordmark",
      "brand/og-card",
      "brand/family-mark",
      "brand/scroll-to",
      "data/dashboard-parts",
      "markdown/editor-chrome",
      "results/map-cards",
    ];
    expect(expectedRoutes).toHaveLength(52);
    expect(new Set(expectedRoutes).size).toBe(52);
    for (const r of expectedRoutes) {
      expect(getRouteNavRole(r), `${r} component navRole`).toBe("component");
      expect(curated[r], `curated data present for ${r}`).toBeDefined();
      expect(curated[r]!.routeKey).toBe(r);
    }

    const generated = generateAgentDocs({ repoRoot: ROOT, curatedDocs: curated });
    for (const r of expectedRoutes) {
      const md = generated.find((f) => f.fileName === `skills/${r}.md`)?.content ?? "";
      expect(md.length, `agent doc generated for ${r}`).toBeGreaterThan(500);
      expect(md).not.toContain("demo.docsA.");
      const curatedSource = (curated[r]!.sourcePath ?? "") as string;
      expect(md).toContain(curatedSource);
      for (const row of md.split("\n").filter((l) => l.startsWith("| "))) {
        const segs = row.split(/(?<!\\)\|/).length;
        expect(segs === 4 || segs === 6).toBe(true);
      }
    }
  }, 120_000);
});

describe("Batch 4 examples (10 runnable modules) and real component contracts", () => {
  it("checks static safety, lazy ownership and global filename uniqueness, then real tsc + negatives", () => {
    const seen = new Set<string>();
    checkExamplesStatic(ALL_EXAMPLES, seen);
    expect(ALL_EXAMPLES).toHaveLength(10);
    const docDir = "playground/src/demos/docs";
    const corpus = fs
      .readdirSync(docDir)
      .filter((f) => f.endsWith("Examples.tsx"))
      .map((f) => fs.readFileSync(path.join(docDir, f), "utf8"))
      .join("\n");
    for (const ex of ALL_EXAMPLES) {
      expect(corpus.split(`filename: "${ex.filename}"`).length - 1).toBe(1);
    }
    checkExampleLazyOwnership({
      "playground/src/demos/docs/brandExamples.tsx": "playground/src/demos/brand.tsx",
      "playground/src/demos/docs/resultsMapExamples.tsx": "playground/src/demos/results-map.tsx",
    });

    const files: Record<string, string> = {};
    for (const ex of ALL_EXAMPLES) files[ex.filename.replace(/\.tsx$/, "")] = ex.code;
    const ok = runTscOnExampleFiles(files);
    expect(ok.output).toBe("");
    expect(ok.status).toBe(0);

    const negatives = {
      "neg-og-required": `import { OgCard } from "@hezhijie0327/zjdesign/brand";\nexport function Bad() { return <OgCard title="only" />; }\n`,
      "neg-fm-product": `import { FamilyMark } from "@hezhijie0327/zjdesign/brand";\nexport function Bad() { return <FamilyMark product="unknown" />; }\n`,
      "neg-wm-onclick": `import { Wordmark } from "@hezhijie0327/zjdesign/brand";\nexport function Bad() { return <Wordmark onClick={() => {}}>X</Wordmark>; }\n`,
      "neg-map-lat-num": `import { MapResult } from "@hezhijie0327/zjdesign/results/map";\nexport function Bad() { return <MapResult label="m" latitude={30} />; }\n`,
    };
    const bad = runTscOnExampleFiles(negatives);
    expect(bad.status).not.toBe(0);
    for (const k of Object.keys(negatives)) expect(bad.output).toContain(`${k}.tsx`);
  }, 60_000);

  it("render-compares all 10 snippets and verifies geometry, a11y and controlled behaviors", async () => {
    await checkExamplesRenderParity(ALL_EXAMPLES);

    // Wordmark: dot is aria-hidden span (no literal period text), bg-ink-3 overrides bg-brand-period.
    const wmV = renderInProviders(wordmarkDocExamples[0]!.specimen);
    expect(wmV.container.textContent).not.toContain(".");
    const dots = wmV.container.querySelectorAll("span[aria-hidden='true']");
    expect(dots).toHaveLength(3);
    wmV.unmount();

    const wmDot = renderInProviders(wordmarkDocExamples[1]!.specimen);
    const dotSpans = wmDot.container.querySelectorAll("span[aria-hidden='true']");
    expect(dotSpans[0]!.className).toContain("bg-brand-period");
    expect(dotSpans[1]!.className).toContain("bg-ink-3");
    expect(dotSpans[1]!.className).not.toContain("bg-brand-period");
    wmDot.unmount();

    // OgCard: data-og-card selector, default forceLight adds theme-light vs explicit false omits, lang default zh-CN vs en.
    const og1 = renderInProviders(ogCardDocExamples[0]!.specimen);
    const card1 = og1.container.querySelector("[data-og-card]")!;
    expect(card1.classList.contains("theme-light")).toBe(true);
    expect(card1.getAttribute("lang")).toBe("zh-CN");
    og1.unmount();
    const og2 = renderInProviders(ogCardDocExamples[1]!.specimen);
    const card2 = og2.container.querySelector("[data-og-card]")!;
    expect(card2.classList.contains("theme-light")).toBe(false);
    expect(card2.getAttribute("lang")).toBe("en");
    og2.unmount();

    // FamilyMark: 5 unique gradient ids and aria labels; hideDot removes anchor circle #E2A318; custom path strokeWidth=6.
    const fm1 = renderInProviders(familyMarkDocExamples[0]!.specimen);
    const svgs = [...fm1.container.querySelectorAll("svg")];
    expect(svgs).toHaveLength(5);
    expect(new Set(svgs.map((s) => s.querySelector("linearGradient")?.getAttribute("id"))).size).toBe(5);
    expect(svgs.every((s) => s.getAttribute("role") === "img")).toBe(true);
    fm1.unmount();

    const fm2 = renderInProviders(familyMarkDocExamples[1]!.specimen);
    const svgs2 = [...fm2.container.querySelectorAll("svg")];
    expect(svgs2[0]!.querySelectorAll('circle[fill="#E2A318"]')).toHaveLength(0);
    expect(svgs2[1]!.querySelector("path")?.getAttribute("stroke-width")).toBe("6");
    expect(svgs2[1]!.querySelector("path")?.getAttribute("d")).toBe("M24 50 L76 50 M50 24 L50 76");
    expect([...svgs2[2]!.querySelectorAll("path")].every((p) => p.getAttribute("d") !== "M24 50 L76 50")).toBe(true);
    fm2.unmount();

    // BackToTop onJump override increments local counters without window scroll; position absolute + bottom-4.
    const btt1 = renderInProviders(backToTopDocExamples[0]!.specimen);
    const discs = btt1.container.querySelectorAll("button");
    expect(discs).toHaveLength(2);
    expect(discs[0]!.className).toContain("absolute");
    expect(discs[0]!.className).not.toContain("fixed");
    fireEvent.click(discs[0]!);
    fireEvent.click(discs[1]!);
    expect(btt1.container.textContent).toContain("top: 1 · bottom: 1");
    btt1.unmount();

    // Controlled visible=false removes disc immediately when motion disabled (useExitPresence skips exit timer).
    const btt2 = renderInProviders(backToTopDocExamples[1]!.specimen, false);
    expect(btt2.container.querySelectorAll("button")).toHaveLength(2);
    fireEvent.click(within(btt2.container).getByRole("button", { name: "Toggle jump disc" }));
    expect(btt2.container.querySelectorAll("button")).toHaveLength(1);
    fireEvent.click(within(btt2.container).getByRole("button", { name: "Toggle jump disc" }));
    expect(btt2.container.querySelectorAll("button")).toHaveLength(2);
    btt2.unmount();

    // MapResult examples closed initially: no .zjs-map mounted, toggle aria-expanded false, actions inline link present.
    const m1 = renderInProviders(mapResultDocExamples[0]!.specimen);
    expect(m1.container.querySelector(".zjs-map")).toBeNull();
    expect(m1.container.querySelector('button[aria-expanded="false"]')?.textContent).toContain("West Lake map");
    m1.unmount();

    const m2 = renderInProviders(mapResultDocExamples[1]!.specimen);
    expect(m2.container.querySelector(".zjs-map")).toBeNull();
    const ext = m2.container.querySelector('a[href="https://www.openstreetmap.org/"]');
    expect(ext).not.toBeNull();
    expect(ext?.getAttribute("rel")).toBe("noreferrer");
    m2.unmount();

    // hasMap=false early return renders null without actions and only actions wrapper when actions given.
    const emptyMap = renderInProviders(<MapResult label="No geo" />);
    expect(emptyMap.container.firstElementChild).toBeNull();
    emptyMap.unmount();
  }, 60_000);
});

describe("Batch 4 route integration, TOC/hash deep links and EN/ZH", () => {
  it("renders expected conditional sections and exact TOC hrefs on all 7 routes", () => {
    for (const entry of ENTRIES) {
      window.location.hash = `#/${entry.route}`;
      const view = renderInProviders(<entry.Comp />);
      expect(view.container.querySelectorAll("[data-demo-doc]")).toHaveLength(1);
      const actual = [...view.container.querySelectorAll("[data-doc-section]")].map((el) =>
        el.getAttribute("data-doc-section"),
      );
      const expected = expectedSections(entry.data, entry.examples);
      expect(actual).toEqual(expected);

      const nav = view.container.querySelector(`nav[aria-label="${EN["workbench.docTocLabel"]}"]`) as HTMLElement;
      const hrefs = [...nav.querySelectorAll("a")].map((a) => a.getAttribute("href"));
      expect(hrefs).toEqual(expected.map((id) => `#/${entry.route}?section=${id}`));
      view.unmount();
    }
    // Preserve rich live editors in editor-chrome playground (no extra editors from examples).
    const ed = renderInProviders(<EditorChromeShowcaseDemo />);
    const pg = ed.container.querySelector('[data-doc-section="playground"]') as HTMLElement;
    expect(pg.querySelectorAll(".zjs-editor").length).toBe(2);
  });

  it("TOC click on editor-chrome does not remount input draft state", () => {
    window.location.hash = "#/markdown/editor-chrome";
    const view = renderInProviders(<EditorChromeShowcaseDemo />);
    const playground = view.container.querySelector('[data-doc-section="playground"]') as HTMLElement;
    const input = playground.querySelector("input") as HTMLInputElement;
    fireEvent.change(input, { target: { value: "Margaret" } });
    expect(input.value).toBe("Margaret");

    fireEvent.click(
      view.container.querySelector('a[href="#/markdown/editor-chrome?section=api"]') as HTMLAnchorElement,
      {
        button: 0,
      },
    );
    expect(window.location.hash).toBe("#/markdown/editor-chrome?section=api");
    const inputAfter = playground.querySelector("input") as HTMLInputElement;
    expect(inputAfter).toBe(input);
    expect(inputAfter.value).toBe("Margaret");
  });

  it("cold-loads ?section=api on API routes and ?section=behavior on lightweight dashboard route", () => {
    for (const { route, Comp, section } of [
      { route: "brand/wordmark", Comp: WordmarkDemo, section: "api" },
      { route: "brand/scroll-to", Comp: ScrollToDemo, section: "api" },
      { route: "markdown/editor-chrome", Comp: EditorChromeShowcaseDemo, section: "api" },
      { route: "results/map-cards", Comp: ResultsMapShowcaseDemo, section: "api" },
      { route: "data/dashboard-parts", Comp: DashboardPrimitivesDemo, section: "behavior" },
    ]) {
      vi.useFakeTimers();
      window.location.hash = `#/${route}?section=${section}`;
      const ids: string[] = [];
      vi.spyOn(Element.prototype, "scrollIntoView").mockImplementation(function (this: Element) {
        ids.push(this.id);
      });
      const view = renderInProviders(<Comp />);
      act(() => {
        vi.advanceTimersByTime(500);
      });
      expect(ids.length, `${route} cold scroll`).toBeGreaterThan(0);
      expect(ids.every((id) => id === section)).toBe(true);
      expect(window.location.hash).toBe(`#/${route}?section=${section}`);
      view.unmount();
      vi.restoreAllMocks();
      vi.useRealTimers();
    }
  });

  it("renders ZH headings and notes for lightweight dashboard doc with exact conditional section set", async () => {
    localStorage.setItem("zj-design-lang", "zh");
    window.location.hash = "#/data/dashboard-parts";
    const view = renderInProviders(<DashboardPrimitivesDemo />);
    const h2s = [...view.container.querySelectorAll("[data-doc-section] > h2")].map((h) => h.textContent);
    expect(h2s).toEqual([
      ZH[DEMO_DOC_SECTION_TITLE_KEYS.overview],
      ZH[DEMO_DOC_SECTION_TITLE_KEYS.playground],
      ZH[DEMO_DOC_SECTION_TITLE_KEYS.behavior],
      ZH[DEMO_DOC_SECTION_TITLE_KEYS.related],
    ]);
    for (const h of h2s) expect(/[\u3400-\u9fff]/.test(h!)).toBe(true);
    await waitFor(() => expect(view.container.textContent).toContain(ZH[dashboardPartsDocData.overview!.whenToUseKey]));
  });
});
