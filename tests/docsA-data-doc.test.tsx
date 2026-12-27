import fs from "node:fs";
import path from "node:path";
import { act, cleanup, fireEvent, render, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { loadOptionalCuratedDocs } from "../playground/agent-docs/curated.ts";
import {
  AccordionDemo,
  AnimatedNumberDemo,
  CitationDemo,
  CodeDiffDemo,
  ComparisonTableDemo,
  DescriptionsDemo,
  DownloadButtonDemo,
  ElapsedTimeDemo,
  EmojiPickerDemo,
  FaviconDemo,
  FollowUpDemo,
  GroupAvatarDemo,
  HighlighterDemo,
  HtmlPreviewDemo,
  ListDemo,
  MathFormulaDemo,
  MetaDemo,
  ProTableDemo,
  ResultDemo,
  SortableListDemo,
  StatisticDemo,
  TagDemo,
} from "../playground/src/demos/data.tsx";
import * as dataDocModule from "../playground/src/demos/docs/dataDocData.ts";
import {
  accordionDocData,
  animatedNumberDocData,
  citationDocData,
  codeCardDocData,
  codeDiffDocData,
  comparisonTableDocData,
  descriptionsDocData,
  downloadButtonDocData,
  elapsedTimeDocData,
  emojiPickerDocData,
  emptyStateDocData,
  faviconDocData,
  followUpDocData,
  groupAvatarDocData,
  htmlPreviewDocData,
  listDocData,
  mathFormulaDocData,
  metaDocData,
  proTableDocData,
  sortableListDocData,
  statisticDocData,
  tagDocData,
} from "../playground/src/demos/docs/dataDocData.ts";
import {
  accordionDocExamples,
  animatedNumberDocExamples,
  citationDocExamples,
  codeCardDocExamples,
  codeDiffDocExamples,
  comparisonTableDocExamples,
  descriptionsDocExamples,
  downloadButtonDocExamples,
  elapsedTimeDocExamples,
  emojiPickerDocExamples,
  emptyStateDocExamples,
  faviconDocExamples,
  followUpDocExamples,
  groupAvatarDocExamples,
  htmlPreviewDocExamples,
  listDocExamples,
  mathFormulaDocExamples,
  metaDocExamples,
  proTableDocExamples,
  sortableListDocExamples,
  statisticDocExamples,
  tagDocExamples,
} from "../playground/src/demos/docs/dataExamples.tsx";
import { enDocsA } from "../playground/src/lib/i18n/en/docsA.ts";
import { EN } from "../playground/src/lib/i18n/en.ts";
import { ZH } from "../playground/src/lib/i18n/zh.ts";
import { I18nProvider } from "../playground/src/lib/i18n.tsx";
import {
  DEMO_DOC_SECTION_ORDER,
  DEMO_DOC_SECTION_TITLE_KEYS,
  type DemoDocData,
  type DemoDocExample,
  type DemoDocSectionId,
} from "../playground/src/workbench/demoDocTypes.ts";
import { MotionProvider } from "../src/elements/MotionProvider/MotionProvider.tsx";
import { cn } from "../src/styles/cn.ts";
import { BTN_OUTLINE } from "../src/styles/fragments.ts";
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
  exportName: string;
  docVar: string;
  data: DemoDocData;
  examples: readonly DemoDocExample[];
  iface: string;
  Comp: React.ComponentType;
}

const ENTRIES: Entry[] = [
  {
    route: "data/accordion",
    exportName: "AccordionDemo",
    docVar: "accordionDocData",
    data: accordionDocData,
    examples: accordionDocExamples,
    iface: "AccordionProps",
    Comp: AccordionDemo,
  },
  {
    route: "data/statistic",
    exportName: "StatisticDemo",
    docVar: "statisticDocData",
    data: statisticDocData,
    examples: statisticDocExamples,
    iface: "StatisticProps",
    Comp: StatisticDemo,
  },
  {
    route: "data/list",
    exportName: "ListDemo",
    docVar: "listDocData",
    data: listDocData,
    examples: listDocExamples,
    iface: "ListProps",
    Comp: ListDemo,
  },
  {
    route: "data/meta",
    exportName: "MetaDemo",
    docVar: "metaDocData",
    data: metaDocData,
    examples: metaDocExamples,
    iface: "MetaProps",
    Comp: MetaDemo,
  },
  {
    route: "data/descriptions",
    exportName: "DescriptionsDemo",
    docVar: "descriptionsDocData",
    data: descriptionsDocData,
    examples: descriptionsDocExamples,
    iface: "DescriptionsProps",
    Comp: DescriptionsDemo,
  },
  {
    route: "data/comparison-table",
    exportName: "ComparisonTableDemo",
    docVar: "comparisonTableDocData",
    data: comparisonTableDocData,
    examples: comparisonTableDocExamples,
    iface: "ComparisonTableProps",
    Comp: ComparisonTableDemo,
  },
  {
    route: "data/pro-table",
    exportName: "ProTableDemo",
    docVar: "proTableDocData",
    data: proTableDocData,
    examples: proTableDocExamples,
    iface: "ProTableProps",
    Comp: ProTableDemo,
  },
  {
    route: "data/tag",
    exportName: "TagDemo",
    docVar: "tagDocData",
    data: tagDocData,
    examples: tagDocExamples,
    iface: "TagProps",
    Comp: TagDemo,
  },
  {
    route: "data/group-avatar",
    exportName: "GroupAvatarDemo",
    docVar: "groupAvatarDocData",
    data: groupAvatarDocData,
    examples: groupAvatarDocExamples,
    iface: "GroupAvatarProps",
    Comp: GroupAvatarDemo,
  },
  {
    route: "data/favicon",
    exportName: "FaviconDemo",
    docVar: "faviconDocData",
    data: faviconDocData,
    examples: faviconDocExamples,
    iface: "FaviconProps",
    Comp: FaviconDemo,
  },
  {
    route: "data/animated-number",
    exportName: "AnimatedNumberDemo",
    docVar: "animatedNumberDocData",
    data: animatedNumberDocData,
    examples: animatedNumberDocExamples,
    iface: "AnimatedNumberProps",
    Comp: AnimatedNumberDemo,
  },
  {
    route: "data/elapsed-time",
    exportName: "ElapsedTimeDemo",
    docVar: "elapsedTimeDocData",
    data: elapsedTimeDocData,
    examples: elapsedTimeDocExamples,
    iface: "ElapsedTimeProps",
    Comp: ElapsedTimeDemo,
  },
  {
    route: "data/emoji-picker",
    exportName: "EmojiPickerDemo",
    docVar: "emojiPickerDocData",
    data: emojiPickerDocData,
    examples: emojiPickerDocExamples,
    iface: "EmojiPickerProps",
    Comp: EmojiPickerDemo,
  },
  {
    route: "data/code-diff",
    exportName: "CodeDiffDemo",
    docVar: "codeDiffDocData",
    data: codeDiffDocData,
    examples: codeDiffDocExamples,
    iface: "CodeDiffProps",
    Comp: CodeDiffDemo,
  },
  {
    route: "data/html-preview",
    exportName: "HtmlPreviewDemo",
    docVar: "htmlPreviewDocData",
    data: htmlPreviewDocData,
    examples: htmlPreviewDocExamples,
    iface: "HtmlPreviewProps",
    Comp: HtmlPreviewDemo,
  },
  {
    route: "data/math-formula",
    exportName: "MathFormulaDemo",
    docVar: "mathFormulaDocData",
    data: mathFormulaDocData,
    examples: mathFormulaDocExamples,
    iface: "MathFormulaProps",
    Comp: MathFormulaDemo,
  },
  {
    route: "data/sortable-list",
    exportName: "SortableListDemo",
    docVar: "sortableListDocData",
    data: sortableListDocData,
    examples: sortableListDocExamples,
    iface: "SortableListProps",
    Comp: SortableListDemo,
  },
  {
    route: "data/citation",
    exportName: "CitationDemo",
    docVar: "citationDocData",
    data: citationDocData,
    examples: citationDocExamples,
    iface: "CitationProps",
    Comp: CitationDemo,
  },
  {
    route: "data/follow-up",
    exportName: "FollowUpDemo",
    docVar: "followUpDocData",
    data: followUpDocData,
    examples: followUpDocExamples,
    iface: "FollowUpProps",
    Comp: FollowUpDemo,
  },
  {
    route: "data/highlighter",
    exportName: "HighlighterDemo",
    docVar: "codeCardDocData",
    data: codeCardDocData,
    examples: codeCardDocExamples,
    iface: "CodeCardProps",
    Comp: HighlighterDemo,
  },
  {
    route: "data/result",
    exportName: "ResultDemo",
    docVar: "emptyStateDocData",
    data: emptyStateDocData,
    examples: emptyStateDocExamples,
    iface: "EmptyStateProps",
    Comp: ResultDemo,
  },
  {
    route: "data/download-button",
    exportName: "DownloadButtonDemo",
    docVar: "downloadButtonDocData",
    data: downloadButtonDocData,
    examples: downloadButtonDocExamples,
    iface: "DownloadButtonProps",
    Comp: DownloadButtonDemo,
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

describe("data.tsx DemoDoc payloads (all 22 component routes)", () => {
  it("covers every data.tsx component route with exact routeKey, real exports, props/defaults and valid related links", () => {
    expect(ENTRIES).toHaveLength(22);
    for (const entry of ENTRIES) {
      checkDocDataShape(entry.data, entry.route);
      checkDocsI18nKeys(entry.data, entry.examples);
      checkPropsAgainstSource(entry.data, { interfaceName: entry.iface });
      expect(entry.data.sourcePath, `${entry.route} sourcePath matches component`).toContain(entry.data.componentName);
    }

    // Alias/absorption routes document canonical components, never retired names.
    const byRoute = new Map(ENTRIES.map((e) => [e.route, e.data]));
    expect(byRoute.get("data/highlighter")?.componentName).toBe("CodeCard");
    expect(byRoute.get("data/highlighter")?.importFrom).toBe("@hezhijie0327/zjdesign/markdown");
    expect(byRoute.get("data/result")?.componentName).toBe("EmptyState");
    for (const d of byRoute.values()) {
      for (const retired of ["Highlighter", "Result", "AutoComplete", "AreaChart", "ActionIconGroup"]) {
        expect(d.componentName).not.toBe(retired);
      }
    }

    // Full catalog closure: every demo.docsA.* key in enDocsA is referenced in docs/ files and vice versa.
    const referenced = new Set<string>();
    for (const f of walkSourceFiles("playground/src/demos/docs")) {
      const text = fs.readFileSync(f, "utf8");
      for (const m of text.matchAll(/"demo\.docsA\.[A-Za-z0-9]+"/g)) referenced.add(m[0].slice(1, -1));
    }
    expect([...Object.keys(enDocsA)].sort()).toEqual([...referenced].sort());
    checkDocsACatalogParity();

    // data.tsx source hygiene pinned by barcode/qrcode isolation tests.
    const dataSrc = fs.readFileSync("playground/src/demos/data.tsx", "utf8");
    for (const bad of ["BarcodeDemo", "QRCodeDemo", "QRCode", "encode", "uqr", "wifiQrValue"]) {
      expect(dataSrc.includes(bad), `data.tsx must not contain ${bad}`).toBe(false);
    }
    expect(dataSrc).toContain('import "katex/dist/katex.min.css";');
    expect(dataSrc).toContain("export function MathFormulaDemo()");
  });

  it("is Node-importable natively (all 22 named exports) and auto-maps every route in agent-docs curated loader", async () => {
    const names = Object.keys(dataDocModule).filter((k) => k.endsWith("DocData"));
    expect(names).toHaveLength(22);
    runNodeImportCheck("playground/src/demos/docs/dataDocData.ts", names);

    const allRoutes = ENTRIES.map((e) => e.route);
    const loaded = await loadOptionalCuratedDocs(ROOT, new Set(allRoutes), {
      curatedPaths: [path.join(ROOT, "playground/src/demos/docs/dataDocData.ts")],
    });
    for (const r of allRoutes) {
      expect(loaded[r], `curated loader maps ${r}`).toBeDefined();
      expect(loaded[r]!.routeKey).toBe(r);
    }
  }, 60_000);
});

describe("data.tsx examples (43 unique runnable modules)", () => {
  it("passes static import/filename/hook safety checks with global filename uniqueness across all examples on disk", () => {
    const seen = new Set<string>();
    checkExamplesStatic(ALL_EXAMPLES, seen);
    expect(seen.size).toBe(43);

    // Count filename occurrences across every *Examples.tsx in docs/ — each of ours must appear exactly once globally.
    const docDir = "playground/src/demos/docs";
    const allExampleFiles = fs.readdirSync(docDir).filter((f) => f.endsWith("Examples.tsx"));
    const corpus = allExampleFiles.map((f) => fs.readFileSync(path.join(docDir, f), "utf8")).join("\n");
    for (const ex of ALL_EXAMPLES) {
      const count = corpus.split(`filename: "${ex.filename}"`).length - 1;
      expect(count, `global filename uniqueness for ${ex.filename}`).toBe(1);
    }
    checkExampleLazyOwnership({
      "playground/src/demos/docs/dataExamples.tsx": "playground/src/demos/data.tsx",
    });
  });

  it("type-checks all 43 example modules with real tsc and rejects invalid prop shapes", () => {
    const files: Record<string, string> = {};
    for (const ex of ALL_EXAMPLES) files[ex.filename.replace(/\.tsx$/, "")] = ex.code;
    const ok = runTscOnExampleFiles(files);
    expect(ok.output).toBe("");
    expect(ok.status).toBe(0);

    const negatives = {
      "neg-acc-item": `import { Accordion } from "@hezhijie0327/zjdesign";\nexport function BadAcc() { return <Accordion items={[{ id: "a" }]} />; }\n`,
      "neg-tag-close-type": `import { Tag } from "@hezhijie0327/zjdesign";\nexport function BadTag() { return <Tag onClose="bad">x</Tag>; }\n`,
      "neg-eta-from-string": `import { ElapsedTime } from "@hezhijie0327/zjdesign";\nexport function BadEta() { return <ElapsedTime from="now" />; }\n`,
      "neg-dl-href-num": `import { DownloadButton } from "@hezhijie0327/zjdesign";\nexport function BadDl() { return <DownloadButton href={123}>x</DownloadButton>; }\n`,
      "neg-fu-missing-pick": `import { FollowUp } from "@hezhijie0327/zjdesign";\nexport function BadFu() { return <FollowUp questions={["q"]} />; }\n`,
    };
    const bad = runTscOnExampleFiles(negatives);
    expect(bad.status).not.toBe(0);
    for (const key of Object.keys(negatives)) expect(bad.output).toContain(`${key}.tsx`);
  }, 60_000);

  it("renders all 43 evaluated snippets byte-equivalent to their specimens and runs targeted behaviors", async () => {
    await checkExamplesRenderParity(ALL_EXAMPLES);

    // Accordion FAQ: second item (defaultValue is billing, not first) open; disabled API item won't toggle.
    const accView = renderInProviders(accordionDocExamples[0]!.specimen);
    const accButtons = within(accView.container).getAllByRole("button");
    expect(accButtons.map((b) => b.getAttribute("aria-expanded"))).toEqual(["true", "false", "false"]);
    fireEvent.click(accButtons[2]!); // disabled row
    expect(accButtons.map((b) => b.getAttribute("aria-expanded"))).toEqual(["true", "false", "false"]);
    fireEvent.click(accButtons[1]!); // "data" opens, billing closes (single mode)
    expect(accButtons.map((b) => b.getAttribute("aria-expanded"))).toEqual(["false", "true", "false"]);
    accView.unmount();

    // Accordion controlled multi: opens two independently and keeps array state
    const multiView = renderInProviders(accordionDocExamples[1]!.specimen);
    const multiBtns = within(multiView.container).getAllByRole("button");
    fireEvent.click(multiBtns[2]!); // limits opens alongside intro
    expect(multiView.container.textContent).toContain("Open ids: [intro, limits]");
    fireEvent.click(multiBtns[0]!); // intro closes -> remaining array ["limits"]
    expect(multiView.container.textContent).toContain("Open ids: [limits]");
    multiView.unmount();

    // List interactive + disabled row guard
    const listView = renderInProviders(listDocExamples[0]!.specimen);
    const listBtns = within(listView.container).getAllByRole("button");
    expect(listBtns).toHaveLength(3);
    fireEvent.click(listBtns[0]!);
    expect(listView.container.textContent).toContain("Selected row: research");
    fireEvent.click(listBtns[2]!); // disabled row
    expect(listView.container.textContent).toContain("Selected row: research");
    listView.unmount();

    // Static tags render no buttons; removable tags shrink list safely
    const tagStatic = renderInProviders(tagDocExamples[1]!.specimen);
    expect(tagStatic.container.querySelectorAll("button")).toHaveLength(0);
    tagStatic.unmount();
    const tagRem = renderInProviders(tagDocExamples[0]!.specimen);
    const closeBtns = within(tagRem.container).getAllByRole("button");
    fireEvent.click(closeBtns[0]!);
    expect(tagRem.container.textContent).toContain("2 active filters");
    expect(tagRem.container.textContent).not.toContain("react");
    tagRem.unmount();

    // ProTable pageSize=3 renders 3 body rows; clickable pageSize-less renders all 5
    const ptPaged = renderInProviders(proTableDocExamples[0]!.specimen);
    expect(ptPaged.container.querySelectorAll("tbody tr")).toHaveLength(3);
    ptPaged.unmount();
    const ptAll = renderInProviders(proTableDocExamples[1]!.specimen);
    expect(ptAll.container.querySelectorAll("tbody tr")).toHaveLength(5);
    fireEvent.click(
      within(ptAll.container)
        .getAllByRole("row")
        .find((r) => r.textContent?.startsWith("brave"))!,
    );
    expect(ptAll.container.textContent).toContain("Picked: brave");
    ptAll.unmount();

    // ComparisonTable highlight column class on second data column
    const ctView = renderInProviders(comparisonTableDocExamples[0]!.specimen);
    const headerCells = ctView.container.querySelectorAll("thead th");
    // feature empty header + 3 columns; highlightColumn=1 hits Team (index 2)
    expect(headerCells[2]!.className).toContain("bg-accent-soft");
    ctView.unmount();

    // GroupAvatar overflow +2 and compact no-overflow
    expect(renderInProviders(groupAvatarDocExamples[0]!.specimen).container.textContent).toContain("+2");
    expect(renderInProviders(groupAvatarDocExamples[1]!.specimen).container.textContent).not.toContain("+");
    cleanup();

    // ElapsedTime exact format strings (1h2m, 50s, 6m, 0s)
    const et1 = renderInProviders(elapsedTimeDocExamples[0]!.specimen);
    expect(et1.container.textContent).toContain("1h2m");
    expect(et1.container.textContent).toContain("50s");
    et1.unmount();
    const et2 = renderInProviders(elapsedTimeDocExamples[1]!.specimen);
    expect(et2.container.textContent).toContain("6m");
    expect(et2.container.textContent).toContain("0s");
    et2.unmount();

    // CodeDiff collapse row vs headerless figcaption absence
    const cd1 = renderInProviders(codeDiffDocExamples[0]!.specimen);
    expect(cd1.container.querySelector("figcaption")).not.toBeNull();
    expect([...cd1.container.querySelectorAll("tr")].some((tr) => tr.textContent?.includes("⋯"))).toBe(true);
    cd1.unmount();
    const cd2 = renderInProviders(codeDiffDocExamples[1]!.specimen);
    expect(cd2.container.querySelector("figcaption")).toBeNull();
    cd2.unmount();

    // HtmlPreview sandbox attribute & inline style height
    const htmlV = renderInProviders(htmlPreviewDocExamples[1]!.specimen);
    const iframe = htmlV.container.querySelector("iframe") as HTMLIFrameElement;
    expect(iframe.getAttribute("sandbox")).toBe("");
    expect(iframe.style.height).toBe("120px");
    htmlV.unmount();

    // SortableList move down button reorders mirrored ids
    const sortV = renderInProviders(sortableListDocExamples[0]!.specimen);
    const sortBtns = within(sortV.container).getAllByRole("button");
    fireEvent.click(sortBtns[1]!); // first row move down (index 1; index 0 is disabled up)
    expect(sortV.container.textContent).toContain("Order: review → draft → publish");
    sortV.unmount();

    // Citation asLink inside Button: anchor inside button (no nested button), stopPropagation isolates clicks
    const citeV = renderInProviders(citationDocExamples[1]!.specimen);
    const outerBtn = citeV.container.querySelector("button") as HTMLButtonElement;
    const innerAnchor = outerBtn.querySelector("a");
    expect(innerAnchor).not.toBeNull();
    expect(outerBtn.querySelectorAll("button")).toHaveLength(0);
    fireEvent.click(innerAnchor!);
    expect(citeV.container.textContent).toContain("opened 0x");
    expect(citeV.container.textContent).toContain("Citation clicks: 1");
    citeV.unmount();

    // Citation external href target/rel and phantom span
    const cmV = renderInProviders(citationDocExamples[0]!.specimen);
    const extLink = cmV.container.querySelector('a[href="https://example.com/paper"]') as HTMLAnchorElement;
    expect(extLink.getAttribute("target")).toBe("_blank");
    expect(extLink.getAttribute("rel")).toContain("noopener");
    cmV.unmount();

    // CodeCard highlight=false and noCopy header button differences
    const cc1 = renderInProviders(codeCardDocExamples[0]!.specimen);
    expect(cc1.container.querySelector(".code-card-head button")).not.toBeNull();
    cc1.unmount();
    const cc2 = renderInProviders(codeCardDocExamples[1]!.specimen);
    expect(cc2.container.querySelector(".code-card-head button")).toBeNull();
    cc2.unmount();

    // EmptyState progress cancel works and heading/bare toggles hold
    const esV = renderInProviders(emptyStateDocExamples[1]!.specimen);
    fireEvent.click(within(esV.container).getByRole("button", { name: "Cancel import" }));
    const valNow = esV.container.querySelector("[aria-valuenow]");
    expect(valNow?.getAttribute("aria-valuenow")).toBe("0");
    esV.unmount();

    // DownloadButton download override and BTN_OUTLINE face precedence
    const dl1 = renderInProviders(downloadButtonDocExamples[0]!.specimen);
    for (const a of dl1.container.querySelectorAll("a")) expect(a.getAttribute("download")).toBe("report.csv");
    dl1.unmount();
    const dl2 = renderInProviders(downloadButtonDocExamples[1]!.specimen);
    const a2 = dl2.container.querySelector("a") as HTMLAnchorElement;
    expect(a2.className).toBe(cn(BTN_OUTLINE, undefined));
    dl2.unmount();
  }, 90_000);
});

describe("data.tsx route-level DemoDoc integration, TOC hash and EN/ZH", () => {
  it("wraps all 22 demos with route-specific TOC links and playground preserving original DemoCard content", () => {
    for (const entry of ENTRIES) {
      window.location.hash = `#/${entry.route}`;
      const view = renderInProviders(<entry.Comp />);
      expect(view.container.querySelectorAll("[data-demo-doc]")).toHaveLength(1);
      expect(
        [...view.container.querySelectorAll("[data-doc-section]")].map((el) => el.getAttribute("data-doc-section")),
      ).toEqual(expectedSections(entry.data, entry.examples));

      const nav = view.container.querySelector(`nav[aria-label="${EN["workbench.docTocLabel"]}"]`) as HTMLElement;
      expect(nav).not.toBeNull();
      const hrefs = [...nav.querySelectorAll("a")].map((a) => a.getAttribute("href"));
      for (const href of hrefs) {
        expect(href?.startsWith(`#/${entry.route}?section=`)).toBe(true);
      }
      expect(view.container.querySelector('[data-doc-section="playground"] [data-demo-doc]')).toBeNull();
      view.unmount();
    }
    // Explicit anti-cross-route check on alias pages: never link TOC to canonical home route
    expect(codeCardDocData.routeKey).toBe("data/highlighter");
    expect(emptyStateDocData.routeKey).toBe("data/result");
  });

  it("TOC clicks use replaceState without remounting playground state (TagDemo remove persists)", () => {
    window.location.hash = "#/data/tag";
    const view = renderInProviders(<TagDemo />);
    const playground = view.container.querySelector('[data-doc-section="playground"]') as HTMLElement;
    const beforeBtns = within(playground).getAllByRole("button");
    expect(beforeBtns).toHaveLength(3);
    fireEvent.click(beforeBtns[0]!); // remove "react" in playground
    expect(within(playground).getAllByRole("button")).toHaveLength(2);

    const apiLink = view.container.querySelector('a[href="#/data/tag?section=api"]') as HTMLAnchorElement;
    expect(fireEvent.click(apiLink, { button: 0 })).toBe(false);
    expect(window.location.hash).toBe("#/data/tag?section=api");
    expect(view.container.querySelector('[data-doc-section="playground"]')).toBe(playground);
    expect(within(playground).getAllByRole("button")).toHaveLength(2);
  });

  it("cold-loads representative ?section=api hashes (including alias routes) and aligns to api", () => {
    for (const { route, Comp } of [
      { route: "data/accordion", Comp: AccordionDemo },
      { route: "data/pro-table", Comp: ProTableDemo },
      { route: "data/highlighter", Comp: HighlighterDemo },
      { route: "data/result", Comp: ResultDemo },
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
      expect(window.location.hash).toBe(`#/${route}?section=api`);
      view.unmount();
      vi.restoreAllMocks();
      vi.useRealTimers();
    }
  });

  it("renders ZH headings and notes for data routes while prop names/defaults stay language-neutral", async () => {
    localStorage.setItem("zj-design-lang", "zh");
    window.location.hash = "#/data/descriptions";
    const view = renderInProviders(<DescriptionsDemo />);
    const h2s = [...view.container.querySelectorAll("[data-doc-section] > h2")].map((h) => h.textContent);
    const expected = expectedSections(descriptionsDocData, descriptionsDocExamples).map(
      (id) => ZH[DEMO_DOC_SECTION_TITLE_KEYS[id]],
    );
    expect(h2s).toEqual(expected);
    for (const prop of descriptionsDocData.api!.props) {
      const row = view.container.querySelector(`[data-doc-prop="${prop.name}"]`) as HTMLElement;
      expect(row.textContent).toContain(prop.defaultValue);
    }
    await waitFor(() => expect(view.container.textContent).toContain(ZH[descriptionsDocData.overview!.whenToUseKey]));
  });
});
