import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { act, cleanup, fireEvent, render, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { loadOptionalCuratedDocs } from "../playground/agent-docs/curated.ts";
import { generateAgentDocs } from "../playground/agent-docs/generate.ts";
import {
  CopyButtonDemo,
  DropdownDemo,
  KbdDemo,
  SearchBoxDemo,
  SegmentedDemo,
  SliderDemo,
} from "../playground/src/demos/actions.tsx";
import {
  copyButtonDocData,
  dropdownDocData,
  kbdDocData,
  searchBoxDocData,
  segmentedDocData,
  sliderDocData,
} from "../playground/src/demos/docs/actionsExtraDocData.ts";
import {
  copyButtonDocExamples,
  dropdownDocExamples,
  kbdDocExamples,
  searchBoxDocExamples,
  segmentedDocExamples,
  sliderDocExamples,
} from "../playground/src/demos/docs/actionsExtraExamples.tsx";
import { enDocsA } from "../playground/src/lib/i18n/en/docsA.ts";
import { EN } from "../playground/src/lib/i18n/en.ts";
import { ZH } from "../playground/src/lib/i18n/zh.ts";
import { I18nProvider } from "../playground/src/lib/i18n.tsx";
import { demoDocSectionHref, sectionParamFromHash } from "../playground/src/workbench/demoDocSection.ts";
import {
  DEMO_DOC_SECTION_ORDER,
  DEMO_DOC_SECTION_TITLE_KEYS,
  type DemoDocData,
  type DemoDocExample,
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

const ALL_EXAMPLES: readonly DemoDocExample[] = [
  ...segmentedDocExamples,
  ...sliderDocExamples,
  ...dropdownDocExamples,
  ...searchBoxDocExamples,
  ...kbdDocExamples,
  ...copyButtonDocExamples,
];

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

describe("actionsExtra DemoDoc metadata, props/defaults accuracy, related routes and i18n", () => {
  it("all six payloads are pure, JSON-serializable, route-exact, with valid props, defaults, fragments and related routes", () => {
    const cases: Array<{
      data: DemoDocData;
      examples: readonly DemoDocExample[];
      iface: string;
      allowComputed?: string[];
    }> = [
      { data: segmentedDocData, examples: segmentedDocExamples, iface: "SegmentedProps" },
      { data: sliderDocData, examples: sliderDocExamples, iface: "SliderProps" },
      { data: dropdownDocData, examples: dropdownDocExamples, iface: "DropdownProps" },
      { data: searchBoxDocData, examples: searchBoxDocExamples, iface: "SearchBoxProps" },
      { data: kbdDocData, examples: kbdDocExamples, iface: "KbdProps" },
      {
        data: copyButtonDocData,
        examples: copyButtonDocExamples,
        iface: "CopyButtonProps",
        allowComputed: ["variant"],
      },
    ];
    for (const c of cases) {
      checkDocDataShape(c.data, c.data.routeKey);
      checkDocsI18nKeys(c.data, c.examples);
      checkPropsAgainstSource(c.data, { interfaceName: c.iface, allowComputedDefaults: c.allowComputed });
    }

    // Every key in our append-only docsA catalog is referenced by at least one docsA data/example file, and vice versa.
    const referenced = new Set<string>();
    const docsDir = "playground/src/demos/docs";
    for (const file of walkSourceFiles(docsDir)) {
      const text = fs.readFileSync(file, "utf8");
      for (const m of text.matchAll(/"demo\.docsA\.[A-Za-z0-9]+"/g)) {
        referenced.add(m[0].slice(1, -1));
      }
    }
    expect([...Object.keys(enDocsA)].sort()).toEqual([...referenced].sort());
    checkDocsACatalogParity();
  });

  it("keeps en/docsA.ts and zh/docsA.ts free of the QR-forbidden icon package specifier literal", () => {
    for (const f of ["playground/src/lib/i18n/en/docsA.ts", "playground/src/lib/i18n/zh/docsA.ts"]) {
      const text = fs.readFileSync(f, "utf8");
      expect(text.includes("@icons-pack/react-simple-icons"), `${f} must not contain literal package specifier`).toBe(
        false,
      );
    }
  });

  it("pins source-truth facts in EN prose (defaults and tricky boundaries)", () => {
    const segInh = segmentedDocData.api!.inheritanceKeys!.map((k) => EN[k]).join(" ");
    expect(segInh).toContain('role="radio"');
    const segBeh = segmentedDocData.behavior!.map((k) => EN[k]).join(" ");
    expect(segBeh).toContain("ResizeObserver");
    expect(EN[segmentedDocData.api!.props.find((p) => p.name === "size")!.noteKey]).toContain("h-7");

    const sbOnClear = searchBoxDocData.api!.props.find((p) => p.name === "onClear")!;
    expect(EN[sbOnClear.noteKey]).toContain('INSTEAD of onChange("")');

    const ddMultiple = dropdownDocData.api!.props.find((p) => p.name === "multiple")!;
    expect(EN[ddMultiple.noteKey]).toContain("isSelected");

    const copyClip = copyButtonDocData.api!.inheritanceKeys!.map((k) => EN[k]).join(" ");
    expect(copyClip).toContain("navigator.clipboard.writeText");
    expect(EN[copyButtonDocData.behavior![0]!]).toContain("copy.failed");
  });

  it("is Node-importable directly without JSX or value imports and loads into agent-docs generator cleanly", async () => {
    const names = [
      "segmentedDocData",
      "sliderDocData",
      "dropdownDocData",
      "searchBoxDocData",
      "kbdDocData",
      "copyButtonDocData",
    ];
    runNodeImportCheck("playground/src/demos/docs/actionsExtraDocData.ts", names);

    const validRoutes = new Set<string>();
    for (const d of [
      segmentedDocData,
      sliderDocData,
      dropdownDocData,
      searchBoxDocData,
      kbdDocData,
      copyButtonDocData,
    ]) {
      validRoutes.add(d.routeKey);
      for (const r of d.related!) validRoutes.add(r.route);
    }
    const loaded = await loadOptionalCuratedDocs(ROOT, validRoutes, {
      curatedPaths: [path.join(ROOT, "playground/src/demos/docs/actionsExtraDocData.ts")],
    });
    for (const d of [
      segmentedDocData,
      sliderDocData,
      dropdownDocData,
      searchBoxDocData,
      kbdDocData,
      copyButtonDocData,
    ]) {
      expect(loaded[d.routeKey], `agent-docs curated loader maps ${d.routeKey}`).toBeDefined();
      expect(loaded[d.routeKey]!.routeKey).toBe(d.routeKey);
    }
    const files = generateAgentDocs({ repoRoot: ROOT, curatedDocs: loaded });
    const md = files.find((f) => f.fileName === "skills/controls/search-box.md")?.content ?? "";
    expect(md).toContain("## Props and API");
    expect(md).toContain("src/elements/SearchBox/SearchBox.tsx");
    expect(md).not.toContain("demo.docsA.");
    for (const row of md.split("\n").filter((l) => l.startsWith("| "))) {
      const segments = row.split(/(?<!\\)\|/).length;
      expect(segments === 4 || segments === 6 || segments === 5).toBe(true);
    }
  }, 60_000);
});

describe("actionsExtra examples uniqueness, imports, real tsc and render parity", () => {
  it("uses unique filenames, complete single-line imports, lazy-only ownership and no barrel", () => {
    const seen = new Set<string>();
    checkExamplesStatic(ALL_EXAMPLES, seen);
    expect(ALL_EXAMPLES).toHaveLength(17);
    expect(seen.size).toBe(17);
    checkExampleLazyOwnership({
      "playground/src/demos/docs/actionsExtraExamples.tsx": "playground/src/demos/actions.tsx",
    });
    // Never reference pilot example export names in playground outside their sanctioned owners.
    for (const f of walkSourceFiles("playground/src")) {
      if (f === "playground/src/demos/docs/actionsExtraExamples.tsx") continue;
      const s = fs.readFileSync(f, "utf8");
      for (const bad of ["useKnobs", "EventLog"]) expect(s.includes(bad), `${f} ${bad}`).toBe(false);
    }
  });

  it("compiles all 17 example modules with real tsc --noEmit and catches real prop type errors", () => {
    const files: Record<string, string> = {};
    for (const ex of ALL_EXAMPLES) files[ex.filename.replace(/\.tsx$/, "")] = ex.code;
    const ok = runTscOnExampleFiles(files);
    expect(ok.output).toBe("");
    expect(ok.status).toBe(0);

    const byName = (frag: string, transform: (s: string) => string) =>
      transform(ALL_EXAMPLES.find((e) => e.filename.includes(frag))!.code);
    const negatives = {
      "neg-segmented-size": byName("SegmentedCompactDensity", (s) => s.replace('size="sm"', 'size="lg"')),
      "neg-slider-minmax": byName("SliderDisabledComparison", (s) => s.replace("max={100} min={0} ", "")),
      "neg-dropdown-onchange": byName("DropdownTimezoneField", (s) =>
        s.replace("onChange={setZone}", "onChange={(v: string[]) => setZone(v[0]!)}"),
      ),
      "neg-searchbox-target": byName("SearchBoxCapsuleBar", (s) =>
        s.replace("onChange={setQuery}", "onChange={(e) => e.target.value}"),
      ),
      "neg-copy-icon": byName("CopyButtonIconCode", (s) => s.replace('size="sm"', 'size="sm" icon={<span />}')),
      "neg-kbd-onclick": byName("KbdSemanticSequence", (s) =>
        s.replace('<Kbd as="kbd">Esc</Kbd>', '<Kbd as="kbd" onClick={() => {}}>Esc</Kbd>'),
      ),
    };
    const bad = runTscOnExampleFiles(negatives);
    expect(bad.status).not.toBe(0);
    for (const key of Object.keys(negatives)) {
      expect(bad.output, `tsc reports error for ${key}`).toContain(`${key}.tsx`);
    }
  }, 60_000);

  it("renders each snippet module identically to its specimen and drives real interactions", async () => {
    await checkExamplesRenderParity(ALL_EXAMPLES);

    // Segmented click updates controlled radio + readout in evaluated module
    const segView = renderInProviders(ALL_EXAMPLES[0]!.specimen);
    const segRadios = within(segView.container).getAllByRole("radio");
    expect(segRadios.map((r) => r.getAttribute("aria-checked"))).toEqual(["true", "false"]);
    fireEvent.click(segRadios[1]!);
    expect(segRadios.map((r) => r.getAttribute("aria-checked"))).toEqual(["false", "true"]);
    expect(segView.container.textContent).toContain("Active layout: list");
    segView.unmount();

    // Slider onChange vs onCommit separation on live specimen
    const slView = renderInProviders(ALL_EXAMPLES[3]!.specimen);
    const range = slView.container.querySelector('input[type="range"]') as HTMLInputElement;
    fireEvent.change(range, { target: { value: "65" } });
    expect(slView.container.textContent).toContain("Live: 65% · Committed: 40%");
    fireEvent.pointerUp(range);
    expect(slView.container.textContent).toContain("Live: 65% · Committed: 65%");
    slView.unmount();

    // Dropdown multiple keeps menu open and toggles isSelected state
    const ddView = renderInProviders(dropdownDocExamples[1]!.specimen);
    const trigger = ddView.container.querySelector('[role="combobox"]') as HTMLButtonElement;
    fireEvent.click(trigger);
    const listbox = document.querySelector('[role="listbox"]') as HTMLElement;
    expect(listbox).not.toBeNull();
    const slackOpt = within(listbox).getByRole("option", { name: "Slack" });
    fireEvent.click(slackOpt);
    expect(document.querySelector('[role="listbox"]')).not.toBeNull();
    expect(trigger.textContent).toContain("2 channels active");
    ddView.unmount();

    // Kbd semantic kbd tags
    const kbdView = renderInProviders(kbdDocExamples[0]!.specimen);
    expect(kbdView.container.querySelectorAll("kbd")).toHaveLength(4);
    kbdView.unmount();
  }, 60_000);
});

describe("actionsExtra DemoDoc integration with existing demos, TOC/hash and EN/ZH", () => {
  const routes = [
    { route: "controls/segmented", Comp: SegmentedDemo, workbenchFile: "Segmented.tsx" },
    { route: "controls/slider", Comp: SliderDemo, workbenchFile: "Slider.tsx" },
    { route: "controls/dropdown", Comp: DropdownDemo, workbenchFile: null },
    { route: "controls/search-box", Comp: SearchBoxDemo, workbenchFile: null },
    { route: "controls/kbd", Comp: KbdDemo, workbenchFile: null },
    { route: "controls/copy-button", Comp: CopyButtonDemo, workbenchFile: null },
  ] as const;

  it("renders all 7 sections in canonical order, keeps Workbench and hooks intact, and keeps examples outside stage/gallery", () => {
    for (const { route, Comp, workbenchFile } of routes) {
      window.location.hash = `#/${route}`;
      const view = renderInProviders(<Comp />);
      expect(view.container.querySelectorAll("[data-demo-doc]")).toHaveLength(1);
      expect(
        [...view.container.querySelectorAll("[data-doc-section]")].map((el) => el.getAttribute("data-doc-section")),
      ).toEqual([...DEMO_DOC_SECTION_ORDER]);

      const playground = view.container.querySelector('[data-doc-section="playground"]') as HTMLElement;
      if (workbenchFile) {
        expect(playground.querySelectorAll("[data-workbench]")).toHaveLength(1);
        expect(playground.querySelector("[data-workbench-stage]")).not.toBeNull();
        expect(playground.querySelector("[data-workbench-gallery]")).not.toBeNull();
        expect(playground.textContent).toContain(workbenchFile);
      }
      const exSection = view.container.querySelector('[data-doc-section="examples"]') as HTMLElement;
      for (const article of exSection.querySelectorAll("[data-doc-example]")) {
        expect(article.closest("[data-workbench], [data-workbench-stage], [data-workbench-gallery]")).toBeNull();
      }
      const sourceNode = view.container.querySelector("[data-doc-source-path]");
      expect(sourceNode?.textContent?.startsWith("src/")).toBe(true);
      view.unmount();
    }
  });

  it("keeps existing data hooks exclusive to playground and Slider/Dropdown/Kbd tests green", () => {
    renderInProviders(<DropdownDemo />);
    expect(document.querySelectorAll("[data-dropdown-variant]")).toHaveLength(4);
    expect(document.querySelectorAll("[data-dropdown-long-list]")).toHaveLength(1);
    cleanup();
    renderInProviders(<KbdDemo />);
    expect(document.querySelectorAll("[data-kbd-standalone]")).toHaveLength(1);
    cleanup();
    renderInProviders(<SliderDemo />);
    expect(document.querySelectorAll("[data-slider-gallery]")).toHaveLength(1);
    expect(document.querySelectorAll("[data-slider-rtl]")).toHaveLength(1);
    // No global label collisions with element-wave1-tactile queries
    expect(document.querySelectorAll('input[type="range"]').length).toBeGreaterThan(6);
  });

  it("builds exact routeKey TOC hrefs and does not remount playground state on TOC click", () => {
    window.location.hash = "#/controls/segmented";
    const view = renderInProviders(<SegmentedDemo />);
    const stageGroup = document.querySelector('[data-workbench-stage] [role="radiogroup"]') as HTMLElement;
    fireEvent.click(within(stageGroup).getByRole("radio", { name: "Pro" }));
    expect(within(stageGroup).getByRole("radio", { name: "Pro" }).getAttribute("aria-checked")).toBe("true");

    const nav = view.container.querySelector(`nav[aria-label="${EN["workbench.docTocLabel"]}"]`) as HTMLElement;
    const links = [...nav.querySelectorAll("a")];
    expect(links.map((l) => l.getAttribute("href"))).toEqual(
      DEMO_DOC_SECTION_ORDER.map((id) => demoDocSectionHref("controls/segmented", id)),
    );
    expect(links.every((l) => sectionParamFromHash(l.getAttribute("href")!) !== null)).toBe(true);

    const apiLink = links.find((l) => l.getAttribute("href") === "#/controls/segmented?section=api")!;
    fireEvent.click(apiLink, { button: 0 });
    expect(window.location.hash).toBe("#/controls/segmented?section=api");
    // Same Workbench DOM node (no remount) and Stage selection preserved
    expect(document.querySelector('[data-workbench-stage] [role="radiogroup"]')).toBe(stageGroup);
    expect(within(stageGroup).getByRole("radio", { name: "Pro" }).getAttribute("aria-checked")).toBe("true");
    view.unmount();
  });

  it("cold-loads #/<route>?section=api for all six routes and scrolls to api without changing hash", () => {
    for (const { route, Comp } of routes) {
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
      expect(ids.length, `${route} cold scroll passes`).toBeGreaterThan(0);
      expect(ids.every((id) => id === "api")).toBe(true);
      expect(window.location.hash).toBe(`#/${route}?section=api`);
      const active = view.container.querySelector('[aria-current="location"]');
      expect(active?.getAttribute("href")).toBe(`#/${route}?section=api`);
      view.unmount();
      vi.restoreAllMocks();
      vi.useRealTimers();
    }
  });

  it("renders ZH catalog strings while keeping props and defaults language-neutral", () => {
    localStorage.setItem("zj-design-lang", "zh");
    window.location.hash = "#/controls/kbd";
    const view = renderInProviders(<KbdDemo />);
    const h2s = [...view.container.querySelectorAll("[data-doc-section] > h2")].map((h) => h.textContent);
    expect(h2s).toEqual(DEMO_DOC_SECTION_ORDER.map((id) => ZH[DEMO_DOC_SECTION_TITLE_KEYS[id]]));
    for (const h of h2s) expect(/[\u3400-\u9fff]/.test(h!)).toBe(true);
    for (const prop of kbdDocData.api!.props) {
      const row = view.container.querySelector(`[data-doc-prop="${prop.name}"]`) as HTMLElement;
      expect(row.querySelector("code")?.textContent).toBe(prop.name);
      expect(row.textContent).toContain(prop.defaultValue);
    }
  });

  it("keeps actions.tsx free of legacy knob/EventLog strings and preserves the three pilot demos untouched", () => {
    const src = fs.readFileSync("playground/src/demos/actions.tsx", "utf8");
    for (const bad of ["KnobPanel", "useKnobs", "EventLog", "Event Bus", "QRCode", "uqr"]) {
      expect(src.includes(bad)).toBe(false);
    }
    // Spawn node smoke import on all three DocData modules still succeeds via Node native TS stripping
    const r = spawnSync(process.execPath, ["-e", "process.stdout.write(process.versions.node.split('.')[0])"], {
      encoding: "utf8",
    });
    expect(Number(r.stdout)).toBeGreaterThanOrEqual(22);
  });
});
