import fs from "node:fs";
import { cleanup, fireEvent, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  anchorDocData,
  breadcrumbDocData,
  contextMenuDocData,
  hotkeyDocData,
  hotkeyInputDocData,
  paginationDocData,
  sideNavDocData,
  stepsDocData,
  treeDocData,
} from "../playground/src/demos/docs/navigationDocData.ts";
import {
  anchorExamples,
  breadcrumbExamples,
  contextMenuExamples,
  hotkeyExamples,
  hotkeyInputExamples,
  paginationExamples,
  sideNavExamples,
  stepsExamples,
  treeExamples,
} from "../playground/src/demos/docs/navigationExamples.tsx";
import {
  AnchorDemo,
  BreadcrumbDemo,
  ContextMenuDemo,
  HotkeyDemo,
  HotkeyInputDemo,
  PaginationDemo,
  SideNavDemo,
  StepsDemo,
  TreeDemo,
} from "../playground/src/demos/navigation.tsx";
import { DEMO_COMPONENTS } from "../playground/src/lib/demoComponents.ts";
import { GROUPS } from "../playground/src/lib/demos.ts";
import { EN } from "../playground/src/lib/i18n/en.ts";
import { ZH } from "../playground/src/lib/i18n/zh.ts";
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
import { getPublicComponents, getRegistryRoutes } from "./playgroundInventory.ts";

const ALL_DOCS = [
  breadcrumbDocData,
  paginationDocData,
  stepsDocData,
  anchorDocData,
  sideNavDocData,
  treeDocData,
  contextMenuDocData,
  hotkeyDocData,
  hotkeyInputDocData,
];

const ALL_EXAMPLE_GROUPS = [
  {
    examples: breadcrumbExamples,
    exportName: "breadcrumbExamples",
    sourceFile: "playground/src/demos/docs/navigationExamples.tsx",
    ownerDemoFile: "playground/src/demos/navigation.tsx",
  },
  {
    examples: paginationExamples,
    exportName: "paginationExamples",
    sourceFile: "playground/src/demos/docs/navigationExamples.tsx",
    ownerDemoFile: "playground/src/demos/navigation.tsx",
  },
  {
    examples: stepsExamples,
    exportName: "stepsExamples",
    sourceFile: "playground/src/demos/docs/navigationExamples.tsx",
    ownerDemoFile: "playground/src/demos/navigation.tsx",
  },
  {
    examples: anchorExamples,
    exportName: "anchorExamples",
    sourceFile: "playground/src/demos/docs/navigationExamples.tsx",
    ownerDemoFile: "playground/src/demos/navigation.tsx",
  },
  {
    examples: sideNavExamples,
    exportName: "sideNavExamples",
    sourceFile: "playground/src/demos/docs/navigationExamples.tsx",
    ownerDemoFile: "playground/src/demos/navigation.tsx",
  },
  {
    examples: treeExamples,
    exportName: "treeExamples",
    sourceFile: "playground/src/demos/docs/navigationExamples.tsx",
    ownerDemoFile: "playground/src/demos/navigation.tsx",
  },
  {
    examples: contextMenuExamples,
    exportName: "contextMenuExamples",
    sourceFile: "playground/src/demos/docs/navigationExamples.tsx",
    ownerDemoFile: "playground/src/demos/navigation.tsx",
  },
  {
    examples: hotkeyExamples,
    exportName: "hotkeyExamples",
    sourceFile: "playground/src/demos/docs/navigationExamples.tsx",
    ownerDemoFile: "playground/src/demos/navigation.tsx",
  },
  {
    examples: hotkeyInputExamples,
    exportName: "hotkeyInputExamples",
    sourceFile: "playground/src/demos/docs/navigationExamples.tsx",
    ownerDemoFile: "playground/src/demos/navigation.tsx",
  },
];

const FORBIDDEN_FILENAMES = [
  "Anchor.tsx",
  "Breadcrumb.tsx",
  "ContextMenu.tsx",
  "Hotkey.tsx",
  "HotkeyInput.tsx",
  "Pagination.tsx",
  "SideNav.tsx",
  "Steps.tsx",
  "Tree.tsx",
  "Badge.tsx",
  "Barcode.tsx",
  "Button.tsx",
  "IconButton.tsx",
  "QRCode.tsx",
  "Switch.tsx",
];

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

describe("Navigation DemoDoc data source truth, purity and related routes", () => {
  it("curates exact source-declared props and real defaults for all 9 navigation components", () => {
    assertPureDocDataSource("playground/src/demos/docs/navigationDocData.ts");
    assertDocsBDocDataBatch(ALL_DOCS, [
      "navigation/breadcrumb",
      "navigation/pagination",
      "navigation/steps",
      "navigation/anchor",
      "navigation/side-nav",
      "navigation/tree",
      "navigation/context-menu",
      "navigation/hotkey",
      "navigation/hotkey-input",
    ]);

    assertPropsMatchInterface(breadcrumbDocData, "src/elements/Breadcrumb/Breadcrumb.tsx", "BreadcrumbProps", [
      "items",
      "label",
      "linkComponent",
    ]);
    assertPropsMatchInterface(paginationDocData, "src/elements/Pagination/Pagination.tsx", "PaginationProps", [
      "page",
      "pageCount",
      "hasNext",
      "onPageChange",
      "hrefFor",
      "siblings",
      "variant",
      "labels",
      "label",
    ]);
    assertPropsMatchInterface(stepsDocData, "src/elements/Steps/Steps.tsx", "StepsProps", ["items", "current"]);
    assertPropsMatchInterface(anchorDocData, "src/elements/Anchor/Anchor.tsx", "AnchorProps", ["items", "label"]);
    assertPropsMatchInterface(sideNavDocData, "src/elements/SideNav/SideNav.tsx", "SideNavProps", [
      "items",
      "label",
      "activeId",
      "linkComponent",
    ]);
    assertPropsMatchInterface(treeDocData, "src/elements/Tree/Tree.tsx", "TreeProps", [
      "nodes",
      "label",
      "selectedId",
      "onSelect",
      "defaultExpanded",
    ]);
    assertPropsMatchInterface(contextMenuDocData, "src/elements/ContextMenu/ContextMenu.tsx", "ContextMenuProps", [
      "items",
      "children",
      "container",
    ]);
    assertPropsMatchInterface(hotkeyDocData, "src/elements/Hotkey/Hotkey.tsx", "HotkeyProps", ["keys"]);
    assertPropsMatchInterface(hotkeyInputDocData, "src/elements/HotkeyInput/HotkeyInput.tsx", "HotkeyInputProps", [
      "label",
      "value",
      "defaultValue",
      "onValueChange",
      "disabled",
    ]);

    const defaultsOf = (d: typeof paginationDocData) =>
      Object.fromEntries(d.api!.props.map((p) => [p.name, p.defaultValue]));
    expect(defaultsOf(paginationDocData)).toMatchObject({ siblings: "1", variant: '"compact"' });
    expect(defaultsOf(paginationDocData).page).toBe("—");

    // Source files confirm exact destructuring defaults and behaviors claimed in prose.
    const pgSrc = fs.readFileSync("src/elements/Pagination/Pagination.tsx", "utf8").replace(/\s+/g, " ");
    expect(pgSrc).toContain("siblings = 1,");
    expect(pgSrc).toContain('variant = "compact"');
    expect(pgSrc).toContain("if (known ? pageCount <= 1 : !hasPrev && !more) { return null; }");

    const hkSrc = fs.readFileSync("src/elements/HotkeyInput/HotkeyInput.tsx", "utf8").replace(/\s+/g, " ");
    expect(hkSrc).toContain('window.addEventListener("keydown", onKey, true)');
    expect(hkSrc).toContain('["control", "meta", "alt", "shift"].includes(key)');
    expect(hkSrc).not.toContain("onBlur");
    expect(EN["demo.docsB.hkiBehEscape"]).toContain('"Esc"');
    expect(ZH["demo.docsB.hkiBehEscape"]).toContain('"Esc"');

    const treeSrc = fs.readFileSync("src/elements/Tree/Tree.tsx", "utf8");
    expect(treeSrc).toContain("useState<Set<string>>(() => new Set(defaultExpanded ?? []))");
    expect(EN["demo.docsB.treeBehExpand"]).toContain("uncontrolled");

    // Registry integrity and canonical component mappings unchanged.
    expect(GROUPS.reduce((n, g) => n + g.demos.length, 0)).toBe(267);
    expect(getRegistryRoutes()).toHaveLength(267);
    expect(getPublicComponents()).toHaveLength(390);
    expect(DEMO_COMPONENTS["navigation/tabs"]).toEqual(["TabButton", "Tabs"]);
    expect(DEMO_COMPONENTS["navigation/hotkey"]).toEqual(["Hotkey", "ShortcutLayer"]);
  });

  it("imports every DocData module directly in Node with zero runtime imports", () => {
    assertNodeImportsDocData({
      "playground/src/demos/docs/navigationDocData.ts": {
        breadcrumbDocData: "navigation/breadcrumb",
        paginationDocData: "navigation/pagination",
        stepsDocData: "navigation/steps",
        anchorDocData: "navigation/anchor",
        sideNavDocData: "navigation/side-nav",
        treeDocData: "navigation/tree",
        contextMenuDocData: "navigation/context-menu",
        hotkeyDocData: "navigation/hotkey",
        hotkeyInputDocData: "navigation/hotkey-input",
      },
    });
  });
});

describe("Navigation examples tsc, render parity and probe isolation", () => {
  it("compiles all 15 runnable example modules with real tsc --noEmit and catches missing imports negatively", () => {
    assertDocsBExamplesBatch(ALL_EXAMPLE_GROUPS, FORBIDDEN_FILENAMES);
    const files: Record<string, string> = {};
    for (const g of ALL_EXAMPLE_GROUPS) {
      for (const ex of g.examples) files[ex.filename.replace(".tsx", "")] = ex.code;
    }
    expect(Object.keys(files).length).toBe(15);
    const ok = runTscExamples(files);
    expect(ok.output).toBe("");
    expect(ok.status).toBe(0);

    const bad = runTscExamples({
      "broken-import-case": treeExamples[0]!.code
        .split("\n")
        .filter((l) => !l.startsWith("import "))
        .join("\n"),
    });
    expect(bad.status).not.toBe(0);
    expect(bad.output).toContain("Cannot find name");
  }, 60_000);

  it("renders evaluated example modules identically to specimens", async () => {
    const all = ALL_EXAMPLE_GROUPS.flatMap((g) => g.examples);
    await assertExamplesRenderParity(all);
  }, 30_000);
});

describe("Navigation DemoDoc live mount, EN/ZH, TOC hash and probe hooks", () => {
  it("mounts canonical sections for all 9 routes with examples outside Workbench and preserves EN/ZH labels", async () => {
    const cases: Array<{
      Comp: () => React.JSX.Element;
      doc: (typeof ALL_DOCS)[number];
      examples: Parameters<typeof assertDocShellRendered>[1];
    }> = [
      { Comp: BreadcrumbDemo, doc: breadcrumbDocData, examples: breadcrumbExamples },
      { Comp: PaginationDemo, doc: paginationDocData, examples: paginationExamples },
      { Comp: StepsDemo, doc: stepsDocData, examples: stepsExamples },
      { Comp: AnchorDemo, doc: anchorDocData, examples: anchorExamples },
      { Comp: SideNavDemo, doc: sideNavDocData, examples: sideNavExamples },
      { Comp: TreeDemo, doc: treeDocData, examples: treeExamples },
      { Comp: ContextMenuDemo, doc: contextMenuDocData, examples: contextMenuExamples },
      { Comp: HotkeyDemo, doc: hotkeyDocData, examples: hotkeyExamples },
      { Comp: HotkeyInputDemo, doc: hotkeyInputDocData, examples: hotkeyInputExamples },
    ];
    for (const { Comp, doc, examples } of cases) {
      const view = renderInDocProviders(<Comp />);
      const nav = assertDocShellRendered(doc, examples);
      assertTocNavigationNoRemount(nav, doc.routeKey);
      view.unmount();

      localStorage.setItem("zj-design-lang", "zh");
      const zhView = renderInDocProviders(<Comp />);
      const zhH2 = [...document.querySelectorAll("[data-doc-section] > h2")].map((h) => h.textContent);
      expect(zhH2.length).toBeGreaterThan(0);
      expect(zhH2).toContain(ZH["workbench.docSectionApi"] ?? ZH["workbench.docSectionPlayground"]);
      expect(zhH2).toContain(ZH["workbench.docSectionRelated"]);
      await waitFor(() => expect(zhView.container.textContent).toContain(ZH[doc.overview!.whenToUseKey]));
      zhView.unmount();
      localStorage.setItem("zj-design-lang", "en");
    }
  }, 30_000);

  it("cold ?section=api aligns to api section and cancels passes on unmount", () => {
    assertColdSectionAlignment(<BreadcrumbDemo />, "navigation/breadcrumb", "api");
    assertColdSectionAlignment(<TreeDemo />, "navigation/tree", "api");
    assertColdSectionAlignment(<StepsDemo />, "navigation/steps", "related");
  });

  it("Anchor playground links stay on the current route hash instead of navigating Home", () => {
    window.location.hash = "#/navigation/anchor";
    renderInDocProviders(<AnchorDemo />);
    const playground = document.querySelector('[data-doc-section="playground"]') as HTMLElement;
    const link = playground.querySelector('a[href="#anchor-demo-2"]') as HTMLAnchorElement;
    expect(link).not.toBeNull();
    fireEvent.click(link, { button: 0 });
    expect(window.location.hash).toBe("#/navigation/anchor");
  });

  it("SideNav playground updates active row via item onClick", () => {
    renderInDocProviders(<SideNavDemo />);
    const playground = document.querySelector('[data-doc-section="playground"]') as HTMLElement;
    const buttons = [...playground.querySelectorAll("button")];
    fireEvent.click(buttons[1]!);
    expect(buttons[1]!.getAttribute("aria-current")).toBe("true");
    expect(buttons[0]!.getAttribute("aria-current")).toBeNull();
  });
});
