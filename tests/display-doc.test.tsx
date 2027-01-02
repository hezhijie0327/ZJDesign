import fs from "node:fs";
import { act, cleanup, fireEvent, render, waitFor } from "@testing-library/react";
import { BookOpen } from "lucide-react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { generateAgentDocs } from "../playground/agent-docs/generate.ts";
import {
  AutoGrowDemo,
  BareLinkDemo,
  CapListDemo,
  CardListDemo,
  ChipsDemo,
  DetailHeaderDemo,
  FloatPanelDemo,
  GripDotsDemo,
  IconDemo,
  InlineEditDemo,
  MeterDemo,
  PostNavDemo,
  ProgressBarDemo,
  ProjectCardDemo,
  SectionHeadingDemo,
  SettingsDemo,
  SkeletonDemo,
  SortHeaderDemo,
  TableDemo,
  TabsDemo,
  TypographyDemo,
  UsageFooterDemo,
} from "../playground/src/demos/display.tsx";
import {
  meterDocData,
  progressBarDocData,
  settingsDocData,
  skeletonDocData,
  sortHeaderDocData,
  tableDocData,
  usageFooterDocData,
} from "../playground/src/demos/docs/dataDisplayDocData.ts";
import {
  meterExamples,
  settingsExamples,
  sortHeaderExamples,
  tableExamples,
  usageFooterExamples,
} from "../playground/src/demos/docs/dataDisplayExamples.tsx";
import {
  autoGrowDocData,
  bareLinkDocData,
  capListDocData,
  detailHeaderDocData,
  floatPanelDocData,
  gripDotsDocData,
  iconDocData,
  inlineEditDocData,
  postNavDocData,
  projectCardDocData,
  sectionHeadingDocData,
  tabsDocData,
  typographyDocData,
} from "../playground/src/demos/docs/displayDocData.ts";
import {
  autoGrowExamples,
  bareLinkExamples,
  capListControlledExamples,
  capListExamples,
  iconExamples,
  postNavExamples,
  projectCardExamples,
  sectionHeadingExamples,
  tabsExamples,
  textExamples,
} from "../playground/src/demos/docs/displayExamples.tsx";
import { EN } from "../playground/src/lib/i18n/en.ts";
import { ZH } from "../playground/src/lib/i18n/zh.ts";

import { Icon } from "../src/atoms/Icon/Icon.tsx";
import { Meter } from "../src/atoms/Meter/Meter.tsx";
import { ProgressBar } from "../src/atoms/ProgressBar/ProgressBar.tsx";
import { RingProgress } from "../src/atoms/RingProgress/RingProgress.tsx";
import { Skeleton } from "../src/atoms/Skeleton/Skeleton.tsx";
import { Text } from "../src/atoms/Text/Text.tsx";
import { SectionHeading } from "../src/elements/SectionHeading/SectionHeading.tsx";

import { TabButton } from "../src/elements/TabButton/TabButton.tsx";
import { Table } from "../src/elements/Table/Table.tsx";
import { Tabs } from "../src/elements/Tabs/Tabs.tsx";
import {
  assertColdSectionAlignment,
  assertDocShellRendered,
  assertDocsBDocDataBatch,
  assertDocsBExamplesBatch,
  assertExamplesRenderParity,
  assertNodeImportsDocData,
  assertPropsMatchInterface,
  assertPureDocDataSource,
  assertTocNavigationNoRemount,
  renderInDocProviders,
  runTscExamples,
} from "./docsBDocTestUtils.tsx";

const SRC_TABLE = "src/elements/Table/Table.tsx";
const SRC_SORT = "src/elements/SortHeader/SortHeader.tsx";
const SRC_METER = "src/atoms/Meter/Meter.tsx";
const SRC_SETTING = "src/elements/SettingParts/SettingParts.tsx";
const SRC_PB = "src/atoms/ProgressBar/ProgressBar.tsx";
const SRC_UF = "src/matter/UsageFooter/UsageFooter.tsx";
const SRC_TEXT = "src/atoms/Text/Text.tsx";
const SRC_ICON = "src/atoms/Icon/Icon.tsx";
const SRC_SEC = "src/elements/SectionHeading/SectionHeading.tsx";
const SRC_PC = "src/matter/ProjectCard/ProjectCard.tsx";
const SRC_TABS = "src/elements/Tabs/Tabs.tsx";
const SRC_PN = "src/matter/PostNav/PostNav.tsx";
const SRC_SEARCH = "src/elements/SearchBox/SearchBox.tsx";
const SRC_CAP = "src/elements/CapList/CapList.tsx";
const SRC_DH = "src/matter/DetailHeader/DetailHeader.tsx";
const SRC_IE = "src/elements/InlineEdit/InlineEdit.tsx";
const SRC_FP = "src/elements/FloatPanel/FloatPanel.tsx";

const ALL_DOCS = [
  tableDocData,
  sortHeaderDocData,
  meterDocData,
  settingsDocData,
  progressBarDocData,
  skeletonDocData,
  usageFooterDocData,
  typographyDocData,
  iconDocData,
  sectionHeadingDocData,
  projectCardDocData,
  tabsDocData,
  postNavDocData,
  autoGrowDocData,
  capListDocData,
  detailHeaderDocData,
  inlineEditDocData,
  gripDotsDocData,
  floatPanelDocData,
  bareLinkDocData,
];

const EX_FILE_A = "playground/src/demos/docs/dataDisplayExamples.tsx";
const EX_FILE_B = "playground/src/demos/docs/displayExamples.tsx";
const OWNER = "playground/src/demos/display.tsx";

const EXAMPLE_GROUPS = [
  { examples: tableExamples, exportName: "tableExamples", sourceFile: EX_FILE_A, ownerDemoFile: OWNER },
  { examples: sortHeaderExamples, exportName: "sortHeaderExamples", sourceFile: EX_FILE_A, ownerDemoFile: OWNER },
  { examples: meterExamples, exportName: "meterExamples", sourceFile: EX_FILE_A, ownerDemoFile: OWNER },
  { examples: settingsExamples, exportName: "settingsExamples", sourceFile: EX_FILE_A, ownerDemoFile: OWNER },
  { examples: usageFooterExamples, exportName: "usageFooterExamples", sourceFile: EX_FILE_A, ownerDemoFile: OWNER },
  { examples: textExamples, exportName: "textExamples", sourceFile: EX_FILE_B, ownerDemoFile: OWNER },
  { examples: iconExamples, exportName: "iconExamples", sourceFile: EX_FILE_B, ownerDemoFile: OWNER },
  {
    examples: sectionHeadingExamples,
    exportName: "sectionHeadingExamples",
    sourceFile: EX_FILE_B,
    ownerDemoFile: OWNER,
  },
  { examples: projectCardExamples, exportName: "projectCardExamples", sourceFile: EX_FILE_B, ownerDemoFile: OWNER },
  { examples: tabsExamples, exportName: "tabsExamples", sourceFile: EX_FILE_B, ownerDemoFile: OWNER },
  { examples: postNavExamples, exportName: "postNavExamples", sourceFile: EX_FILE_B, ownerDemoFile: OWNER },
  { examples: autoGrowExamples, exportName: "autoGrowExamples", sourceFile: EX_FILE_B, ownerDemoFile: OWNER },
  { examples: capListExamples, exportName: "capListExamples", sourceFile: EX_FILE_B, ownerDemoFile: OWNER },
  {
    examples: capListControlledExamples,
    exportName: "capListControlledExamples",
    sourceFile: EX_FILE_B,
    ownerDemoFile: OWNER,
  },
  { examples: bareLinkExamples, exportName: "bareLinkExamples", sourceFile: EX_FILE_B, ownerDemoFile: OWNER },
];

const ALL_EXAMPLES = EXAMPLE_GROUPS.flatMap((g) => g.examples);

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

describe("Display/data DemoDoc metadata matches source interfaces and defaults", () => {
  it("passes purity, route/component-role, related links and interface subset checks across 20 docs", () => {
    assertPureDocDataSource("playground/src/demos/docs/dataDisplayDocData.ts");
    assertPureDocDataSource("playground/src/demos/docs/displayDocData.ts");
    assertDocsBDocDataBatch(ALL_DOCS, [
      "data/table",
      "data/sort-header",
      "data/meter",
      "data/settings",
      "feedback/progress-bar",
      "feedback/skeleton",
      "feedback/usage-footer",
      "feedback/typography",
      "feedback/icon",
      "feedback/section-heading",
      "feedback/project-card",
      "navigation/tabs",
      "navigation/post-nav",
      "feedback/auto-grow",
      "feedback/cap-list",
      "feedback/detail-header",
      "feedback/inline-edit",
      "feedback/grip-dots",
      "feedback/float-panel",
      "feedback/bare-link",
    ]);

    assertPropsMatchInterface(tableDocData, SRC_TABLE, "TableProps", [
      "columns",
      "rows",
      "rowKey",
      "caption",
      "onRowClick",
      "stickyHeader",
    ]);
    assertPropsMatchInterface(sortHeaderDocData, SRC_SORT, "SortHeaderProps", [
      "label",
      "columnKey",
      "sort",
      "onCycle",
    ]);
    assertPropsMatchInterface(meterDocData, SRC_METER, "MeterProps", [
      "value",
      "max",
      "trackClassName",
      "fillClassName",
      "ariaLabel",
      "minFill",
      "role",
    ]);
    assertPropsMatchInterface(settingsDocData, SRC_SETTING, "SettingRowProps", [
      "icon",
      "title",
      "description",
      "children",
      "stacked",
    ]);
    assertPropsMatchInterface(progressBarDocData, SRC_PB, "ProgressBarProps", ["value"]);
    assertPropsMatchInterface(usageFooterDocData, SRC_UF, "UsageFooterProps", ["model", "segments", "halt", "outcome"]);
    assertPropsMatchInterface(typographyDocData, SRC_TEXT, "TextProps", [
      "children",
      "size",
      "tone",
      "weight",
      "font",
      "italic",
      "as",
    ]);
    assertPropsMatchInterface(iconDocData, SRC_ICON, "IconProps", ["children", "size", "label"]);
    assertPropsMatchInterface(sectionHeadingDocData, SRC_SEC, "SectionHeadingProps", [
      "title",
      "level",
      "as",
      "variant",
      "eyebrow",
      "en",
      "hint",
      "description",
      "actions",
      "id",
    ]);
    assertPropsMatchInterface(projectCardDocData, SRC_PC, "ProjectCardProps", [
      "title",
      "link",
      "index",
      "mediaAspect",
      "heading",
      "compact",
      "showDate",
      "description",
      "image",
      "domain",
      "date",
      "linkComponent",
    ]);
    assertPropsMatchInterface(tabsDocData, SRC_TABS, "TabsProps", [
      "tabs",
      "selected",
      "onSelect",
      "variant",
      "idPrefix",
      "ariaLabel",
    ]);
    assertPropsMatchInterface(postNavDocData, SRC_PN, "PostNavProps", [
      "prev",
      "next",
      "hrefBase",
      "hrefFor",
      "linkComponent",
      "labels",
    ]);
    assertPropsMatchInterface(autoGrowDocData, SRC_SEARCH, "SearchBoxProps", [
      "value",
      "onChange",
      "variant",
      "format",
      "singleLine",
      "maxHeight",
      "placeholder",
      "label",
      "invalid",
      "disabled",
      "prefix",
      "suffix",
      "hideSubmit",
    ]);
    assertPropsMatchInterface(capListDocData, SRC_CAP, "CapListProps", [
      "items",
      "renderItem",
      "cap",
      "expanded",
      "onToggle",
      "reverse",
      "variant",
      "listRole",
    ]);
    assertPropsMatchInterface(detailHeaderDocData, SRC_DH, "DetailHeaderProps", [
      "title",
      "cover",
      "actions",
      "description",
      "meta",
      "tags",
      "children",
    ]);
    assertPropsMatchInterface(inlineEditDocData, SRC_IE, "InlineEditProps", [
      "value",
      "onSave",
      "onCancel",
      "label",
      "placeholder",
      "autoGrow",
      "maxLength",
      "footer",
      "surface",
      "open",
      "defaultOpen",
      "onOpenChange",
      "triggerLabel",
    ]);
    assertPropsMatchInterface(floatPanelDocData, SRC_FP, "FloatPanelProps", [
      "panel",
      "keep",
      "closeSoon",
      "children",
      "onEscape",
      "onClick",
      "ariaLabel",
      "role",
      "tabIndex",
      "container",
    ]);

    // BareLinkProps is a type intersection, not interface — verify fields in source text directly.
    const blSrc = fsRead("src/atoms/BareLink/BareLink.tsx");
    expect(blSrc).toContain("export type BareLinkProps =");
    expect(blSrc).toContain("ariaCurrent");
    expect(blSrc).toContain("ariaLabel");
    // GripDots truly has zero parameters and no Props interface.
    expect(fsRead("src/atoms/GripDots/GripDots.tsx")).toContain("export function GripDots()");
  });

  it("imports both pure DocData modules in plain Node", () => {
    assertNodeImportsDocData({
      "playground/src/demos/docs/dataDisplayDocData.ts": {
        tableDocData: "data/table",
        sortHeaderDocData: "data/sort-header",
        meterDocData: "data/meter",
        settingsDocData: "data/settings",
        progressBarDocData: "feedback/progress-bar",
        skeletonDocData: "feedback/skeleton",
        usageFooterDocData: "feedback/usage-footer",
      },
      "playground/src/demos/docs/displayDocData.ts": {
        typographyDocData: "feedback/typography",
        iconDocData: "feedback/icon",
        sectionHeadingDocData: "feedback/section-heading",
        projectCardDocData: "feedback/project-card",
        tabsDocData: "navigation/tabs",
        postNavDocData: "navigation/post-nav",
        autoGrowDocData: "feedback/auto-grow",
        capListDocData: "feedback/cap-list",
        detailHeaderDocData: "feedback/detail-header",
        inlineEditDocData: "feedback/inline-edit",
        gripDotsDocData: "feedback/grip-dots",
        floatPanelDocData: "feedback/float-panel",
        bareLinkDocData: "feedback/bare-link",
      },
    });
  });
});

function fsRead(rel: string): string {
  return fs.readFileSync(rel, "utf8");
}

describe("Display physical component behavior matches curated prose", () => {
  it("Table: sr-only caption, label over title, shared th/td className, wrapper shell class and empty tbody", () => {
    const v = render(
      <Table
        className="max-h-40"
        columns={[
          { key: "a", label: "LabelWins", title: "TitleIgnored" },
          { key: "missing", label: "Missing", className: "text-end" },
        ]}
        rows={[{ id: "r1", a: "hello" }]}
        rowKey={(r) => r.id}
        caption="Screen reader caption"
        stickyHeader
      />,
    );
    const shell = v.container.firstElementChild as HTMLElement;
    expect(shell.tagName).toBe("DIV");
    expect(shell.className).toContain("max-h-40");
    expect(shell.className).toContain("overflow-x-auto");
    const caption = shell.querySelector("caption")!;
    expect(caption.className).toBe("sr-only");
    expect(caption.textContent).toBe("Screen reader caption");
    const ths = [...shell.querySelectorAll("thead th")];
    expect(ths[0]!.textContent).toBe("LabelWins");
    expect(ths[0]!.className).toContain("sticky");
    expect(ths[0]!.getAttribute("scope")).toBe("col");
    expect(ths[1]!.className).toContain("text-end");
    expect(ths[1]!.className).not.toContain("text-start");
    const tds = [...shell.querySelectorAll("tbody td")];
    expect(tds[1]!.textContent).toBe("");
    expect(tds[1]!.className).toContain("text-end");
    v.unmount();

    const empty = render(
      <Table columns={[{ key: "a", label: "A" }]} rows={[]} rowKey={(r: { a: string }) => r.a} caption="E" />,
    );
    expect(empty.container.querySelectorAll("tbody tr")).toHaveLength(0);
    expect(empty.container.querySelector("tbody")).not.toBeNull();
  });

  it("SortHeader: 3-state cycle to null sort via useSortState and button has no aria-sort", () => {
    const pg = renderInDocProviders(<SortHeaderDemo />);
    const table = pg.container.querySelector('[data-doc-section="playground"] table')!;
    const firstBtn = table.querySelector("button") as HTMLButtonElement;
    expect(firstBtn.getAttribute("aria-sort")).toBeNull();
    const th = firstBtn.closest("th")!;
    expect(th.getAttribute("aria-sort")).toBe("ascending");
    fireEvent.click(firstBtn);
    expect(th.getAttribute("aria-sort")).toBe("descending");
    fireEvent.click(firstBtn);
    expect(th.getAttribute("aria-sort")).toBe("none");
    expect(th.textContent).not.toBeNull();
    // Inactive column has no svg arrow on its button
    const secondBtn = table.querySelectorAll("button")[1]!;
    expect(secondBtn.querySelector("svg")).toBeNull();
    pg.unmount();
  });

  it("Meter and RingProgress: max<=0 null, value clamp, minFill paint-only floor, ring linecap and ARIA", () => {
    const zeroMax = render(<Meter max={0} value={5} ariaLabel="Z" />);
    expect(zeroMax.container.firstChild).toBeNull();
    zeroMax.unmount();

    const m = render(<Meter max={100} value={2} minFill={10} ariaLabel="Floor meter" />);
    const track = m.container.querySelector('[role="progressbar"]')!;
    expect(track.getAttribute("aria-valuenow")).toBe("2"); // ARIA stays true value
    const fill = track.firstElementChild as HTMLElement;
    expect(fill.style.transform).toBe("scaleX(0.1)"); // paint floor lifted to 10%
    m.unmount();

    const r0 = render(<RingProgress value={0} ariaLabel="Ring zero" />);
    expect(r0.container.querySelector("circle[stroke-dashoffset='100']")!.getAttribute("stroke-linecap")).toBe("butt");
    expect(r0.container.querySelector('[role="progressbar"]')).not.toBeNull();
    r0.unmount();
    const r50 = render(<RingProgress value={50} />);
    expect(r50.container.querySelector("circle[stroke-dashoffset='50']")!.getAttribute("stroke-linecap")).toBe("round");
    expect(r50.container.querySelector('[role="progressbar"]')).toBeNull(); // no ariaLabel -> decorative
    expect(r50.container.querySelector("svg")!.getAttribute("aria-hidden")).toBe("true");
  });

  it("ProgressBar fixed indeterminate/determinate and Skeleton aria-hidden + 1800ms zero leftover on SkeletonDemo", () => {
    const indet = render(<ProgressBar />);
    const indetRoot = indet.container.querySelector("div")!;
    expect(indetRoot.className).toContain("fixed");
    expect(indetRoot.className).toContain("z-70");
    expect(indetRoot.getAttribute("role")).toBe("presentation");
    expect(indetRoot.getAttribute("aria-hidden")).toBe("true");
    indet.unmount();

    const det = render(<ProgressBar value={140} />);
    const detRoot = det.container.querySelector('[role="progressbar"]')!;
    expect(detRoot.getAttribute("aria-valuenow")).toBe("140");
    expect(detRoot.firstElementChild!.getAttribute("style")).toContain("width: 100%");
    det.unmount();

    const standalone = render(<Skeleton className="h-3 w-10" />);
    expect(standalone.container.querySelector(".zjs-skeleton")!.getAttribute("aria-hidden")).toBe("true");
    standalone.unmount();

    vi.useFakeTimers();
    const skView = renderInDocProviders(<SkeletonDemo />);
    expect(document.querySelectorAll(".zjs-skeleton").length).toBeGreaterThan(0);
    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(document.querySelectorAll("main .zjs-skeleton, .zjs-skeleton")).toHaveLength(0);
    skView.unmount();
    vi.useRealTimers();
  });

  it("Tabs vs standalone TabButton ARIA and SectionHeading rule vs plain slots and EmptyState heading", () => {
    const t = render(
      <Tabs
        ariaLabel="Demo"
        selected="a"
        tabs={[
          { id: "a", label: "A" },
          { id: "b", label: "B" },
        ]}
        onSelect={() => {}}
      />,
    );
    const tabs = t.container.querySelectorAll('[role="tab"]');
    expect(tabs).toHaveLength(2);
    expect(tabs[0]!.getAttribute("aria-selected")).toBe("true");
    expect(tabs[0]!.getAttribute("aria-pressed")).toBeNull();
    expect(tabs[1]!.getAttribute("tabindex")).toBe("-1");
    t.unmount();

    const sb = render(<TabButton label="Filter chip" selected onClick={() => {}} />);
    expect(sb.container.querySelector("button")!.getAttribute("aria-pressed")).toBe("true");
    expect(sb.container.querySelector("button")!.getAttribute("aria-selected")).toBeNull();
    sb.unmount();

    const rule = render(
      <SectionHeading title="Title" description="Ignored desc" actions={<span>Ignored action</span>} />,
    );
    expect(rule.container.textContent).toBe("Title");
    expect(rule.container.querySelector("h2")).not.toBeNull();
    rule.unmount();

    const plain = render(<SectionHeading title="Title" description="Shown desc" variant="plain" />);
    expect(plain.container.textContent).toContain("Shown desc");
    plain.unmount();
  });

  it("SearchBox field defaults, InlineEdit trim/IME guards and design-token pages stay free of DemoDoc", () => {
    const sbSrc = fsRead("src/elements/SearchBox/SearchBox.tsx").replace(/\s+/g, " ");
    expect(sbSrc).toContain("const singleLineFinal = singleLine ?? !isBareVariant;");
    expect(sbSrc).toContain('format={format ?? (isField ? "text" : undefined)}');
    expect(sbSrc).toContain('...(isField ? {} : { role: "searchbox" })');

    const ieSrc = fsRead("src/elements/InlineEdit/InlineEdit.tsx");
    expect(ieSrc).toContain("const next = draft.trim();");
    expect(ieSrc).toContain("if (!next) {");
    expect(ieSrc).toContain("event.nativeEvent.isComposing || event.keyCode === 229");
    expect(ieSrc).toContain("event.stopPropagation();");

    const chips = renderInDocProviders(<ChipsDemo />);
    expect(chips.container.querySelector("[data-demo-doc]")).toBeNull();
    chips.unmount();
    const cardList = renderInDocProviders(<CardListDemo />);
    expect(cardList.container.querySelector("[data-demo-doc]")).toBeNull();
    cardList.unmount();
  });
});

describe("Display examples tsc, render parity, Node data import and live routes", () => {
  it("TypeScript-checks all 24 examples and has negative missing-import detection", () => {
    assertDocsBExamplesBatch(EXAMPLE_GROUPS, [
      "Table.tsx",
      "SortHeader.tsx",
      "Meter.tsx",
      "ProgressBar.tsx",
      "Skeleton.tsx",
      "Text.tsx",
      "Icon.tsx",
      "SectionHeading.tsx",
      "ProjectCard.tsx",
      "Tabs.tsx",
      "PostNav.tsx",
      "SearchBox.tsx",
      "CapList.tsx",
      "DetailHeader.tsx",
      "InlineEdit.tsx",
      "GripDots.tsx",
      "FloatPanel.tsx",
      "BareLink.tsx",
      "UsageFooter.tsx",
    ]);
    expect(ALL_EXAMPLES).toHaveLength(24);
    const files = Object.fromEntries(ALL_EXAMPLES.map((e) => [e.filename.replace(".tsx", ""), e.code]));
    const ok = runTscExamples(files);
    expect(ok.output).toBe("");
    expect(ok.status).toBe(0);

    const badCode = tabsExamples[0]!.code.replace('import { Tabs } from "@hezhijie0327/zjdesign";', "");
    const bad = runTscExamples({ "display-missing-tabs": badCode });
    expect(bad.status).not.toBe(0);
    expect(bad.output).toContain("Cannot find name 'Tabs'");
  }, 60_000);

  it("render-compares all 24 evaluated example modules with specimens", async () => {
    await assertExamplesRenderParity(ALL_EXAMPLES);
  }, 60_000);

  it("renders all 20 DemoDoc routes in EN and ZH with canonical sections and TOC hash contracts", async () => {
    const cases: Array<[() => React.JSX.Element, (typeof ALL_DOCS)[number], unknown]> = [
      [TableDemo, tableDocData, tableExamples],
      [SortHeaderDemo, sortHeaderDocData, sortHeaderExamples],
      [MeterDemo, meterDocData, meterExamples],
      [SettingsDemo, settingsDocData, settingsExamples],
      [ProgressBarDemo, progressBarDocData, undefined],
      [SkeletonDemo, skeletonDocData, undefined],
      [UsageFooterDemo, usageFooterDocData, usageFooterExamples],
      [TypographyDemo, typographyDocData, textExamples],
      [IconDemo, iconDocData, iconExamples],
      [SectionHeadingDemo, sectionHeadingDocData, sectionHeadingExamples],
      [ProjectCardDemo, projectCardDocData, projectCardExamples],
      [TabsDemo, tabsDocData, tabsExamples],
      [PostNavDemo, postNavDocData, postNavExamples],
      [AutoGrowDemo, autoGrowDocData, autoGrowExamples],
      [CapListDemo, capListDocData, [...capListExamples, ...capListControlledExamples]],
      [DetailHeaderDemo, detailHeaderDocData, undefined],
      [InlineEditDemo, inlineEditDocData, undefined],
      [GripDotsDemo, gripDotsDocData, undefined],
      [FloatPanelDemo, floatPanelDocData, undefined],
      [BareLinkDemo, bareLinkDocData, bareLinkExamples],
    ];
    for (const [Comp, doc, examples] of cases) {
      const v = renderInDocProviders(<Comp />);
      assertDocShellRendered(doc, examples as never);
      await waitFor(() => expect(v.container.textContent).toContain(EN[doc.overview!.whenToUseKey]));
      v.unmount();

      localStorage.setItem("zj-design-lang", "zh");
      const zh = renderInDocProviders(<Comp />);
      await waitFor(() => expect(zh.container.textContent).toContain(ZH[doc.overview!.whenToUseKey]));
      zh.unmount();
      localStorage.setItem("zj-design-lang", "en");
    }
  }, 90_000);

  it("preserves playground state on TOC clicks and cold ?section=api alignment", () => {
    const v = renderInDocProviders(<TabsDemo />);
    const playground = v.container.querySelector('[data-doc-section="playground"]') as HTMLElement;
    const pillTabs = [...playground.querySelectorAll('[role="tab"]')];
    fireEvent.click(pillTabs[1]!);
    expect(pillTabs[1]!.getAttribute("aria-selected")).toBe("true");
    const nav = v.container.querySelector("[data-demo-doc] > nav") as HTMLElement;
    assertTocNavigationNoRemount(nav, "navigation/tabs");
    const afterTabs = document.querySelectorAll('[data-doc-section="playground"] [role="tab"]');
    expect(afterTabs[1]!.getAttribute("aria-selected")).toBe("true");
    expect(document.querySelector('[data-doc-section="playground"]')).toBe(playground);
    v.unmount();

    assertColdSectionAlignment(<TableDemo />, "data/table", "api");
    assertColdSectionAlignment(<TabsDemo />, "navigation/tabs", "api");
  });
});

void Text;
void Icon;

describe("Tabs icon size source-truth regression", () => {
  it("renders pill size-4, touch size-3.5 and underline mt-[3px] size-3.5 icon classes matching Tabs source", () => {
    for (const variant of ["pill", "touch", "underline"] as const) {
      const v = renderInDocProviders(
        <Tabs
          ariaLabel={`${variant} icon tabs`}
          selected="one"
          onSelect={() => {}}
          tabs={[
            { id: "one", label: "One", icon: BookOpen },
            { id: "two", label: "Two", icon: BookOpen },
          ]}
          variant={variant}
        />,
      );
      const tab = v.container.querySelector('button[role="tab"]') as HTMLButtonElement;
      const svg = tab.querySelector("svg") as SVGElement;
      const cls = svg.getAttribute("class") ?? "";
      expect(cls).toContain("shrink-0");
      if (variant === "pill") {
        expect(cls).toContain("size-4");
        expect(cls).not.toContain("size-3.5");
        expect(cls).not.toContain("mt-[3px]");
      } else if (variant === "touch") {
        expect(cls).toContain("size-3.5");
        expect(cls).not.toContain("size-4");
        expect(cls).not.toContain("mt-[3px]");
      } else {
        expect(cls).toContain("size-3.5");
        expect(cls).toContain("mt-[3px]");
        expect(cls).not.toContain("size-4");
      }
      v.unmount();
    }
  });

  it("wraps ReactNode icons in sized span without overwriting inner glyph size", () => {
    for (const variant of ["pill", "touch", "underline"] as const) {
      const v = renderInDocProviders(
        <Tabs
          selected="one"
          onSelect={() => {}}
          tabs={[{ id: "one", label: "One", icon: <BookOpen className="size-6" /> }]}
          variant={variant}
        />,
      );
      const span = v.container.querySelector('button[role="tab"] span[aria-hidden="true"]') as HTMLElement;
      expect(span).not.toBeNull();
      expect(span.className).toContain("inline-flex");
      expect(span.querySelector("svg")?.getAttribute("class")).toContain("size-6");
      expect(span.className).toContain(variant === "pill" ? "size-4" : "size-3.5");
      if (variant === "underline") expect(span.className).toContain("mt-[3px]");
      else expect(span.className).not.toContain("mt-[3px]");
      v.unmount();
    }
  });

  it("keeps tabsBehIcon EN/ZH prose, rendered behavior section and generated Markdown accurate", () => {
    expect(EN["demo.docsB.tabsBehIcon"]).toContain(
      'pill icons get "size-4 shrink-0", touch icons get "size-3.5 shrink-0"',
    );
    expect(EN["demo.docsB.tabsBehIcon"]).toContain("underline passes undefined");
    expect(EN["demo.docsB.tabsBehIcon"]).toContain('"mt-[3px] size-3.5 shrink-0"');
    expect(EN["demo.docsB.tabsBehIcon"]).not.toContain("pill/touch");
    expect(ZH["demo.docsB.tabsBehIcon"]).toContain('pill 图标拿到 "size-4 shrink-0"');
    expect(ZH["demo.docsB.tabsBehIcon"]).toContain('touch 图标拿到 "size-3.5 shrink-0"');
    expect(ZH["demo.docsB.tabsBehIcon"]).toContain('"mt-[3px] size-3.5 shrink-0"');

    const v = renderInDocProviders(<TabsDemo />);
    assertDocShellRendered(tabsDocData, tabsExamples);
    expect(document.getElementById("behavior")?.textContent).toContain(EN["demo.docsB.tabsBehIcon"]);
    v.unmount();

    const files = generateAgentDocs({
      repoRoot: process.cwd(),
      curatedDocs: { "navigation/tabs": tabsDocData },
    });
    const md = files.find((f) => f.fileName === "skills/navigation/tabs.md")?.content ?? "";
    expect(md).not.toBe("");
    expect(md).toContain("size-4 shrink-0");
    expect(md).toContain("size-3.5 shrink-0");
    expect(md).toContain("mt-[3px] size-3.5 shrink-0");
    expect(md).not.toContain("pill/touch");
  });
});
