import fs from "node:fs";
import path from "node:path";
import { act, cleanup, fireEvent, render, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { loadOptionalCuratedDocs } from "../playground/agent-docs/curated.ts";
import {
  AreaChartDemo,
  BarListDemo,
  DonutChartDemo,
  PieChartDemo,
  RangeLineDemo,
  SegmentLineDemo,
  SparklineDemo,
  StatCardDemo,
} from "../playground/src/demos/charts.tsx";
import * as chartDocsNs from "../playground/src/demos/docs/chartsDocData.ts";
import {
  barListDocData,
  donutChartDocData,
  pieChartDocData,
  rangeLineDocData,
  segmentLineDocData,
  sparklineAreaDocData,
  sparklineDocData,
  statCardDocData,
} from "../playground/src/demos/docs/chartsDocData.ts";
import {
  barListDocExamples,
  donutChartDocExamples,
  pieChartDocExamples,
  rangeLineDocExamples,
  segmentLineDocExamples,
  sparklineAreaDocExamples,
  sparklineDocExamples,
  statCardDocExamples,
} from "../playground/src/demos/docs/chartsExamples.tsx";
import * as miscDocsNs from "../playground/src/demos/docs/misc2DocData.ts";
import {
  buttonGroupDocData,
  carouselDocData,
  chatHeaderDocData,
  codeEditorDocData,
  comboboxDocData,
  consoleShellDocData,
  imageSelectDocData,
  serviceIconDocData,
  tabBarDocData,
} from "../playground/src/demos/docs/misc2DocData.ts";
import {
  buttonGroupDocExamples,
  carouselDocExamples,
  chatBitsDocExamples,
  codeEditorDocExamples,
  comboboxDocExamples,
  consoleShellDocExamples,
  imageSelectDocExamples,
  mobileChromeDocExamples,
  serviceIconDocExamples,
} from "../playground/src/demos/docs/misc2Examples.tsx";
import {
  AutoCompleteDemo,
  CarouselDemo,
  ChatBitsDemo,
  CodeEditorDemo,
  ConsoleDemo,
  GroupsDemo,
  ImageSelectDemo,
  MobileChromeDemo,
  ServiceIconDemo,
  TokensDemo,
} from "../playground/src/demos/misc2.tsx";
import { PaletteDemo } from "../playground/src/demos/tokens.tsx";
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
}

const ENTRIES: Entry[] = [
  { route: "controls/auto-complete", data: comboboxDocData, examples: comboboxDocExamples, Comp: AutoCompleteDemo },
  { route: "controls/code-editor", data: codeEditorDocData, examples: codeEditorDocExamples, Comp: CodeEditorDemo },
  { route: "controls/image-select", data: imageSelectDocData, examples: imageSelectDocExamples, Comp: ImageSelectDemo },
  { route: "controls/groups", data: buttonGroupDocData, examples: buttonGroupDocExamples, Comp: GroupsDemo },
  { route: "controls/carousel", data: carouselDocData, examples: carouselDocExamples, Comp: CarouselDemo },
  { route: "data/service-icon", data: serviceIconDocData, examples: serviceIconDocExamples, Comp: ServiceIconDemo },
  { route: "ai/chat-bits", data: chatHeaderDocData, examples: chatBitsDocExamples, Comp: ChatBitsDemo },
  { route: "layout/mobile-chrome", data: tabBarDocData, examples: mobileChromeDocExamples, Comp: MobileChromeDemo },
  { route: "layout/console", data: consoleShellDocData, examples: consoleShellDocExamples, Comp: ConsoleDemo },
  { route: "charts/sparkline", data: sparklineDocData, examples: sparklineDocExamples, Comp: SparklineDemo },
  { route: "charts/area-chart", data: sparklineAreaDocData, examples: sparklineAreaDocExamples, Comp: AreaChartDemo },
  { route: "charts/stat-card", data: statCardDocData, examples: statCardDocExamples, Comp: StatCardDemo },
  { route: "charts/bar-list", data: barListDocData, examples: barListDocExamples, Comp: BarListDemo },
  { route: "charts/donut-chart", data: donutChartDocData, examples: donutChartDocExamples, Comp: DonutChartDemo },
  { route: "charts/pie-chart", data: pieChartDocData, examples: pieChartDocExamples, Comp: PieChartDemo },
  { route: "charts/segment-line", data: segmentLineDocData, examples: segmentLineDocExamples, Comp: SegmentLineDemo },
  { route: "charts/range-line", data: rangeLineDocData, examples: rangeLineDocExamples, Comp: RangeLineDemo },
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

function renderInProviders(ui: React.ReactNode) {
  return render(
    <I18nProvider>
      <MotionProvider enabled>{ui}</MotionProvider>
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

describe("misc2 + charts DemoDoc payloads (17 component routes) and non-DemoDoc role boundaries", () => {
  it("passes purity, source prop/default AST checks, related links and full docsA catalog closure", () => {
    expect(ENTRIES).toHaveLength(17);
    for (const entry of ENTRIES) {
      checkDocDataShape(entry.data, entry.route);
      checkDocsI18nKeys(entry.data, entry.examples);
      checkPropsAgainstSource(entry.data);
    }

    // Never document retired names on absorption/slug routes.
    const byRoute = new Map(ENTRIES.map((e) => [e.route, e.data]));
    expect(byRoute.get("controls/auto-complete")?.componentName).toBe("Combobox");
    expect(byRoute.get("controls/auto-complete")?.api?.props.some((p) => p.name === "suggestions")).toBe(true);
    expect(byRoute.get("charts/area-chart")?.componentName).toBe("Sparkline");
    expect(byRoute.get("charts/area-chart")?.componentName).not.toBe("AreaChart");
    expect(byRoute.get("controls/groups")?.componentName).toBe("ButtonGroup");

    // Catalog closure for all demo.docsA.* strings on disk vs enDocsA keys.
    const referenced = new Set<string>();
    for (const f of walkSourceFiles("playground/src/demos/docs")) {
      const text = fs.readFileSync(f, "utf8");
      for (const m of text.matchAll(/"demo\.docsA\.[A-Za-z0-9]+"/g)) referenced.add(m[0].slice(1, -1));
    }
    expect([...Object.keys(enDocsA)].sort()).toEqual([...referenced].sort());
    checkDocsACatalogParity();
  });

  it("keeps design-token and skill routes independent (no DemoDoc applied to non-component navRole routes)", () => {
    for (const route of ["data/token-scales", "tokens/palette", "tokens/phi", "tokens/spacing", "tokens/motion"]) {
      expect(getRouteNavRole(route)).toBe("design-token");
    }
    // theme-glyphs, favicons and i18n/lab are component-role specimen pages now.
    for (const route of ["brand/theme-glyphs", "brand/favicons", "i18n/lab"]) {
      expect(getRouteNavRole(route)).toBe("component");
    }

    const t1 = renderInProviders(<TokensDemo />);
    expect(t1.container.querySelector("[data-demo-doc]")).toBeNull();
    t1.unmount();
    const t2 = renderInProviders(<PaletteDemo />);
    expect(t2.container.querySelector("[data-demo-doc]")).toBeNull();
    t2.unmount();
    // Tokens.tsx and i18n-lab.tsx untouched: source files carry no DemoDoc imports.
    for (const f of [
      "playground/src/demos/tokens.tsx",
      "playground/src/demos/i18n-lab.tsx",
      "playground/src/demos/results-layouts.tsx",
      "playground/src/demos/aiTools.tsx",
      "playground/src/demos/chat.tsx",
    ]) {
      expect(fs.readFileSync(f, "utf8").includes("DemoDoc")).toBe(false);
    }
  });

  it("is Node-importable (9 misc2 + 8 chart exports) and maps all 17 routeKeys through agent-docs curated loader", async () => {
    const miscNames = Object.keys(miscDocsNs).filter((k) => k.endsWith("DocData"));
    const chartNames = Object.keys(chartDocsNs).filter((k) => k.endsWith("DocData"));
    expect(miscNames).toHaveLength(9);
    expect(chartNames).toHaveLength(8);
    runNodeImportCheck("playground/src/demos/docs/misc2DocData.ts", miscNames);
    runNodeImportCheck("playground/src/demos/docs/chartsDocData.ts", chartNames);

    const routes = new Set(ENTRIES.map((e) => e.route));
    const loaded = await loadOptionalCuratedDocs(ROOT, routes, {
      curatedPaths: [
        path.join(ROOT, "playground/src/demos/docs/misc2DocData.ts"),
        path.join(ROOT, "playground/src/demos/docs/chartsDocData.ts"),
      ],
    });
    for (const r of routes) expect(loaded[r]?.routeKey, `curated loader route ${r}`).toBe(r);
  }, 60_000);
});

describe("misc2 + charts examples (33 modules)", () => {
  it("checks static safety, lazy-only ownership and global filename uniqueness across docs", () => {
    const seen = new Set<string>();
    checkExamplesStatic(ALL_EXAMPLES, seen);
    expect(seen.size).toBe(33);
    const docDir = "playground/src/demos/docs";
    const corpus = fs
      .readdirSync(docDir)
      .filter((f) => f.endsWith("Examples.tsx"))
      .map((f) => fs.readFileSync(path.join(docDir, f), "utf8"))
      .join("\n");
    for (const ex of ALL_EXAMPLES) {
      expect(corpus.split(`filename: "${ex.filename}"`).length - 1, `filename ${ex.filename} unique globally`).toBe(1);
    }
    checkExampleLazyOwnership({
      "playground/src/demos/docs/misc2Examples.tsx": "playground/src/demos/misc2.tsx",
      "playground/src/demos/docs/chartsExamples.tsx": "playground/src/demos/charts.tsx",
    });
  });

  it("passes real tsc on all 33 modules and catches invalid component props", () => {
    const files: Record<string, string> = {};
    for (const ex of ALL_EXAMPLES) files[ex.filename.replace(/\.tsx$/, "")] = ex.code;
    const ok = runTscOnExampleFiles(files);
    expect(ok.output).toBe("");
    expect(ok.status).toBe(0);

    const negatives = {
      "neg-combo-label": `import { Combobox } from "@hezhijie0327/zjdesign";\nexport function Bad() { return <Combobox options={[]} />; }\n`,
      "neg-bg-variant": `import { ButtonGroup } from "@hezhijie0327/zjdesign";\nexport function Bad() { return <ButtonGroup variant="pill">x</ButtonGroup>; }\n`,
      "neg-carousel-slides": `import { Carousel } from "@hezhijie0327/zjdesign";\nexport function Bad() { return <Carousel label="x" />; }\n`,
      "neg-donut-label": `import { DonutChart } from "@hezhijie0327/zjdesign";\nexport function Bad() { return <DonutChart data={[]} />; }\n`,
      "neg-sl-ref": `import { SegmentLine } from "@hezhijie0327/zjdesign";\nexport function Bad() { return <SegmentLine series={[1, 2]} />; }\n`,
    };
    const bad = runTscOnExampleFiles(negatives);
    expect(bad.status).not.toBe(0);
    for (const k of Object.keys(negatives)) expect(bad.output).toContain(`${k}.tsx`);
  }, 60_000);

  it("renders all 33 snippets equal to specimens and verifies real source-specific behaviors", async () => {
    await checkExamplesRenderParity(ALL_EXAMPLES);

    // Combobox: typing does NOT call onValueChange; Enter with active=-1 picks filtered[0]; IME 229 guards commit.
    const combo = renderInProviders(comboboxDocExamples[0]!.specimen);
    const comboInput = combo.container.querySelector('input[role="combobox"]') as HTMLInputElement;
    fireEvent.focus(comboInput);
    fireEvent.change(comboInput, { target: { value: "Bu" } });
    expect(comboInput.value).toBe("Bu");
    expect(combo.container.textContent).toContain("Committed: —");
    fireEvent.keyDown(comboInput, { key: "Enter" });
    expect(comboInput.value).toBe("Button");
    expect(combo.container.textContent).toContain("Committed: Button · Picked: Button");
    fireEvent.change(comboInput, { target: { value: "Che" } });
    fireEvent.keyDown(comboInput, { key: "Enter", keyCode: 229 });
    expect(combo.container.textContent).toContain("Committed: Button"); // IME composition Enter did not commit
    combo.unmount();

    // Combobox allowFreeText trims on blur
    const free = renderInProviders(comboboxDocExamples[1]!.specimen);
    const freeInput = free.container.querySelector('input[role="combobox"]') as HTMLInputElement;
    fireEvent.change(freeInput, { target: { value: "  custom  " } });
    fireEvent.blur(freeInput);
    expect(freeInput.value).toBe("custom");
    expect(free.container.textContent).toContain("Value: custom");
    free.unmount();

    // CodeEditor controlled gutter + line count readout; SQL minHeight & wrap=off
    const ce1 = renderInProviders(codeEditorDocExamples[0]!.specimen);
    const ta1 = ce1.container.querySelector("textarea") as HTMLTextAreaElement;
    fireEvent.change(ta1, { target: { value: "a\nb\nc" } });
    expect(ta1.value).toBe("a\nb\nc");
    expect(ce1.container.textContent).toContain("3 lines");
    ce1.unmount();
    const ce2 = renderInProviders(codeEditorDocExamples[1]!.specimen);
    const ta2 = ce2.container.querySelector("textarea") as HTMLTextAreaElement;
    expect(ta2.style.minHeight).toBe("8rem");
    expect(ta2.getAttribute("wrap")).toBe("off");
    ce2.unmount();

    // ImageSelect: click radio selects new src; uncontrolled clear hides clear button and reports null
    const is1 = renderInProviders(imageSelectDocExamples[0]!.specimen);
    const radios = within(is1.container).getAllByRole("radio");
    fireEvent.click(radios[1]!);
    expect(radios[1]!.getAttribute("aria-checked")).toBe("true");
    expect(is1.container.textContent).toContain("/favicons/search.svg");
    is1.unmount();
    const is2 = renderInProviders(imageSelectDocExamples[1]!.specimen);
    const btnsBefore = is2.container.querySelectorAll("button").length;
    const allBtns = is2.container.querySelectorAll("button");
    fireEvent.click(allBtns[allBtns.length - 1]!); // clear IconButton is last
    expect(is2.container.querySelectorAll("button").length).toBe(btnsBefore - 1);
    expect(is2.container.textContent).toContain("Last callback: cleared");
    is2.unmount();

    // ButtonGroup joined default selector vs divided circles; pressed tab state updates
    const bg1 = renderInProviders(buttonGroupDocExamples[1]!.specimen);
    expect(bg1.container.firstElementChild!.className).toContain("[&>*]:rounded-none");
    fireEvent.click(within(bg1.container).getByRole("button", { name: "Week" }));
    expect(within(bg1.container).getByRole("button", { name: "Week" }).className).toContain("font-medium");
    bg1.unmount();
    const bg2 = renderInProviders(buttonGroupDocExamples[0]!.specimen);
    expect(bg2.container.firstElementChild!.className).toContain("divide-x");
    expect(bg2.container.querySelectorAll("button")).toHaveLength(3);
    bg2.unmount();

    // Carousel arrow clamps to disabled at last slide; noArrows renders zero buttons and 3 slide labels
    const car1 = renderInProviders(carouselDocExamples[0]!.specimen);
    const carBtns = car1.container.querySelectorAll("button");
    expect(carBtns).toHaveLength(2);
    expect((carBtns[0] as HTMLButtonElement).disabled).toBe(true); // prev at index 0
    fireEvent.click(carBtns[1]!);
    fireEvent.click(carBtns[1]!);
    expect((car1.container.querySelectorAll("button")[1] as HTMLButtonElement).disabled).toBe(true);
    expect((car1.container.querySelectorAll("button")[0] as HTMLButtonElement).disabled).toBe(false);
    car1.unmount();
    const car2 = renderInProviders(carouselDocExamples[1]!.specimen);
    expect(car2.container.querySelectorAll("button")).toHaveLength(0);
    const slides = car2.container.querySelectorAll('[aria-roledescription="slide"]');
    expect([...slides].map((s) => s.getAttribute("aria-label"))).toEqual(["1 / 3", "2 / 3", "3 / 3"]);
    car2.unmount();

    // ServiceIcon known vs unknown Box fallback
    const svc1 = renderInProviders(serviceIconDocExamples[0]!.specimen);
    expect(svc1.container.querySelectorAll('span[role="img"]')).toHaveLength(4);
    svc1.unmount();
    const svc2 = renderInProviders(serviceIconDocExamples[1]!.specimen);
    expect(svc2.container.querySelectorAll('span[role="img"]')).toHaveLength(0);
    expect(svc2.container.querySelector('svg[aria-label="custom.internal"]')).not.toBeNull();
    svc2.unmount();

    // ChatHeader header/h2 + LoadingDots staggered delays
    const chV = renderInProviders(chatBitsDocExamples[0]!.specimen);
    expect(chV.container.querySelector("header h2")?.textContent).toBe("Paper Studio Assistant");
    chV.unmount();
    const ldV = renderInProviders(chatBitsDocExamples[1]!.specimen);
    const statusEl = ldV.container.querySelector('[role="status"]') as HTMLElement;
    expect(statusEl.getAttribute("aria-label")).toBe("Searching sources");
    const dots = [...statusEl.children] as HTMLElement[];
    expect(dots.map((d) => d.style.animationDelay)).toEqual(["0ms", "150ms", "300ms"]);
    ldV.unmount();

    // TabBar aria-current page switching; SafeArea edges exact classes
    const tbV = renderInProviders(mobileChromeDocExamples[0]!.specimen);
    fireEvent.click(within(tbV.container).getByRole("button", { name: "Blog" }));
    const currentTabs = tbV.container.querySelectorAll('[aria-current="page"]');
    expect(currentTabs).toHaveLength(1);
    expect(currentTabs[0]!.textContent).toBe("Blog");
    tbV.unmount();
    const saV = renderInProviders(mobileChromeDocExamples[1]!.specimen);
    const saDivs = [
      within(saV.container).getByText("Top inset only").parentElement!,
      within(saV.container).getByText("Bottom inset only").parentElement!,
    ];
    expect(saDivs[0]!.classList.contains("pt-safe")).toBe(true);
    expect(saDivs[0]!.classList.contains("pb-safe")).toBe(false);
    expect(saDivs[1]!.classList.contains("pb-safe")).toBe(true);
    expect(saDivs[1]!.classList.contains("pt-safe")).toBe(false);
    saV.unmount();

    // ConsoleShell as="div" renders no <main>, side buttons update active section
    const csV = renderInProviders(consoleShellDocExamples[0]!.specimen);
    expect(csV.container.querySelector("main")).toBeNull();
    fireEvent.click(within(csV.container).getByRole("button", { name: "API keys" }));
    expect(csV.container.textContent).toContain("Active section: keys");
    csV.unmount();

    // Sparkline trio geometry: 1 polygon (area), 8 rects (bars), token stroke var
    const spV = renderInProviders(sparklineDocExamples[0]!.specimen);
    expect(spV.container.querySelectorAll("polygon")).toHaveLength(1);
    expect(spV.container.querySelectorAll("rect")).toHaveLength(8);
    expect(spV.container.querySelector("polyline")?.getAttribute("stroke")).toBe("var(--chart-gold)");
    spV.unmount();
    const spH = renderInProviders(sparklineDocExamples[1]!.specimen);
    const spSvg = spH.container.querySelector("svg")!;
    expect(spSvg.getAttribute("class")).toContain("h-24");
    expect(spSvg.getAttribute("class")!.split(/\s+/).includes("h-12")).toBe(false);
    spH.unmount();

    // area-chart alias uses Sparkline: 2.5 vs 3 strokeWidth, single polygon across area+line
    const avV = renderInProviders(sparklineAreaDocExamples[1]!.specimen);
    const polys = avV.container.querySelectorAll("polyline");
    expect(polys).toHaveLength(2);
    expect(polys[0]!.getAttribute("stroke-width")).toBe("2.5");
    expect(polys[1]!.getAttribute("stroke-width")).toBe("3");
    expect(avV.container.querySelectorAll("polygon")).toHaveLength(1);
    avV.unmount();

    // StatCard trends count and sign-only delta colors ("0.0%" is text-ok)
    const scV = renderInProviders(statCardDocExamples[0]!.specimen);
    expect(scV.container.querySelectorAll('svg[role="img"]')).toHaveLength(2);
    scV.unmount();
    const sdV = renderInProviders(statCardDocExamples[1]!.specimen);
    const findSpan = (txt: string) => [...sdV.container.querySelectorAll("span")].find((s) => s.textContent === txt)!;
    expect(findSpan("-2.5%").className).toContain("text-danger");
    expect(findSpan("+0.4%").className).toContain("text-ok");
    expect(findSpan("0.0%").className).toContain("text-ok");
    sdV.unmount();

    // BarList zero-weight row kept + custom readouts
    const blV = renderInProviders(barListDocExamples[1]!.specimen);
    expect(blV.container.querySelectorAll('[role="meter"]')).toHaveLength(3);
    expect(blV.container.textContent).toContain("zero-hits-source");
    expect(blV.container.textContent).toContain("0%");
    blV.unmount();

    // Donut center + filtering and centerLabel-only suppression
    const dc1 = renderInProviders(donutChartDocExamples[0]!.specimen);
    expect(dc1.container.querySelector('div[role="img"]')?.getAttribute("aria-label")).toBe("Traffic share by site");
    expect(dc1.container.querySelector('svg[role="presentation"]')?.querySelectorAll("path")).toHaveLength(4);
    expect(dc1.container.textContent).toContain("Requests");
    dc1.unmount();
    const dc2 = renderInProviders(donutChartDocExamples[1]!.specimen);
    expect(dc2.container.querySelectorAll("path")).toHaveLength(2);
    for (const absent of ["ZeroOnly", "NegativeOnly", "Should hide"]) {
      expect(dc2.container.textContent).not.toContain(absent);
    }
    dc2.unmount();

    // Pie direct svg label and no center overlay
    const pc1 = renderInProviders(pieChartDocExamples[0]!.specimen);
    expect(pc1.container.querySelector('svg[role="img"]')?.getAttribute("aria-label")).toBe(
      "Traffic by client surface",
    );
    expect(pc1.container.querySelectorAll('svg[role="img"] path')).toHaveLength(4);
    pc1.unmount();
    const pc2 = renderInProviders(pieChartDocExamples[1]!.specimen);
    expect(pc2.container.querySelectorAll("path")).toHaveLength(2);
    expect(pc2.container.textContent).not.toContain("ZeroSlice");
    pc2.unmount();

    // SegmentLine swapped bull/bear class equality on first above run
    const sl1 = renderInProviders(segmentLineDocExamples[0]!.specimen);
    expect(sl1.container.querySelector("svg")?.getAttribute("aria-hidden")).toBe("true");
    expect(sl1.container.querySelectorAll("polyline")[0]!.getAttribute("class")).toBe("stroke-ok");
    sl1.unmount();
    const sl2 = renderInProviders(segmentLineDocExamples[1]!.specimen);
    expect(sl2.container.querySelectorAll("polyline")[0]!.getAttribute("class")).toBe("stroke-danger");
    sl2.unmount();

    // RangeLine single point null vs multi-point custom classes and 1.5 non-scaling stroke
    const rl1 = renderInProviders(rangeLineDocExamples[0]!.specimen);
    expect(rl1.container.querySelector("polyline")?.getAttribute("stroke-width")).toBe("1.5");
    expect(rl1.container.querySelector("path")?.getAttribute("class")).toBe("fill-accent-soft");
    rl1.unmount();
    const rl2 = renderInProviders(rangeLineDocExamples[1]!.specimen);
    const boxes = rl2.container.querySelectorAll(".relative.h-24");
    expect(boxes[0]!.querySelectorAll("svg")).toHaveLength(0);
    expect(boxes[1]!.querySelector("polyline")?.getAttribute("class")).toBe("stroke-accent-strong");
    expect(boxes[1]!.querySelector("path")?.getAttribute("class")).toBe("fill-surface-2");
    rl2.unmount();
  }, 90_000);
});

describe("misc2 + charts route-level DemoDoc TOC, no-remount and EN/ZH", () => {
  it("renders expected sections and exact route-specific TOC links on all 17 routes (including slug aliases)", () => {
    for (const entry of ENTRIES) {
      window.location.hash = `#/${entry.route}`;
      const view = renderInProviders(<entry.Comp />);
      expect(view.container.querySelectorAll("[data-demo-doc]")).toHaveLength(1);
      expect(
        [...view.container.querySelectorAll("[data-doc-section]")].map((el) => el.getAttribute("data-doc-section")),
      ).toEqual(expectedSections(entry.data, entry.examples));
      const hrefs = [...view.container.querySelectorAll(`nav[aria-label="${EN["workbench.docTocLabel"]}"] a`)].map(
        (a) => a.getAttribute("href"),
      );
      for (const href of hrefs) expect(href?.startsWith(`#/${entry.route}?section=`)).toBe(true);
      view.unmount();
    }
    expect(sparklineAreaDocData.routeKey).toBe("charts/area-chart");
    expect(comboboxDocData.routeKey).toBe("controls/auto-complete");
  });

  it("TOC click preserves live TabBar selection in MobileChromeDemo playground (no remount)", () => {
    window.location.hash = "#/layout/mobile-chrome";
    const view = renderInProviders(<MobileChromeDemo />);
    const playground = view.container.querySelector('[data-doc-section="playground"]') as HTMLElement;
    fireEvent.click(within(playground).getByRole("button", { name: "Blog" }));
    expect(within(playground).getByRole("button", { name: "Blog" }).getAttribute("aria-current")).toBe("page");
    const navNode = playground.querySelector("nav");

    fireEvent.click(view.container.querySelector('a[href="#/layout/mobile-chrome?section=api"]') as HTMLAnchorElement, {
      button: 0,
    });
    expect(window.location.hash).toBe("#/layout/mobile-chrome?section=api");
    expect(playground.querySelector("nav")).toBe(navNode);
    expect(within(playground).getByRole("button", { name: "Blog" }).getAttribute("aria-current")).toBe("page");
  });

  it("cold-loads ?section=api on representative routes and renders ZH on area-chart alias", () => {
    for (const { route, Comp } of [
      { route: "controls/auto-complete", Comp: AutoCompleteDemo },
      { route: "layout/mobile-chrome", Comp: MobileChromeDemo },
      { route: "charts/area-chart", Comp: AreaChartDemo },
      { route: "charts/sparkline", Comp: SparklineDemo },
    ]) {
      vi.useFakeTimers();
      window.location.hash = `#/${route}?section=api`;
      const ids: string[] = [];
      vi.spyOn(Element.prototype, "scrollIntoView").mockImplementation(function (this: Element) {
        ids.push(this.id);
      });
      const view = renderInProviders(<Comp />);
      act(() => {
        vi.advanceTimersByTime(500);
      });
      expect(ids.length).toBeGreaterThan(0);
      expect(ids.every((id) => id === "api")).toBe(true);
      view.unmount();
      vi.restoreAllMocks();
      vi.useRealTimers();
    }

    localStorage.setItem("zj-design-lang", "zh");
    window.location.hash = "#/charts/area-chart";
    const zhView = renderInProviders(<AreaChartDemo />);
    const expectedH2 = expectedSections(sparklineAreaDocData, sparklineAreaDocExamples).map(
      (id) => ZH[DEMO_DOC_SECTION_TITLE_KEYS[id]],
    );
    expect([...zhView.container.querySelectorAll("[data-doc-section] > h2")].map((h) => h.textContent)).toEqual(
      expectedH2,
    );
  });
});
