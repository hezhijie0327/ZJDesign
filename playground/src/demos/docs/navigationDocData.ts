// Pure serializable navigation documentation data — Node-importable by the
// agent-docs generator and Node tests (type-only imports; zero JSX/React imports).

import type { DemoDocData } from "../../workbench/demoDocTypes.ts";

export const breadcrumbDocData: DemoDocData = {
  componentName: "Breadcrumb",
  routeKey: "navigation/breadcrumb",
  sourcePath: "src/elements/Breadcrumb/Breadcrumb.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsB.bcWhen",
    variantGuide: [
      { label: "last item", noteKey: "demo.docsB.bcVarLast" },
      { label: "item.href?", noteKey: "demo.docsB.bcVarNonLast" },
      { label: "label?", noteKey: "demo.docsB.bcVarLabel" },
    ],
  },
  api: {
    props: [
      {
        name: "items",
        type: "readonly BreadcrumbItem[]",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsB.bcPropItems",
      },
      {
        name: "label",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsB.bcPropLabel",
      },
      {
        name: "linkComponent",
        type: "LinkComponent",
        defaultValue: "undefined",
        noteKey: "demo.docsB.bcPropLink",
      },
    ],
    types: [
      { name: "BreadcrumbItem", definition: "{ label: ReactNode; href?: string }" },
      { name: "LinkComponent", definition: "(props: LinkProps) => ReactNode" },
    ],
    inheritanceKeys: ["demo.docsB.bcInheritClass"],
  },
  behavior: ["demo.docsB.bcBehLast", "demo.docsB.bcBehWrap", "demo.docsB.bcBehRtl", "demo.docsB.bcBehLink"],
  materials: {
    summaryKey: "demo.docsB.bcMatSummary",
    items: [
      { label: "META", noteKey: "demo.docsB.bcMatTrail" },
      { label: "hover:text-accent / text-ink", noteKey: "demo.docsB.bcMatLink" },
    ],
    fragments: ["META"],
    fragmentsNoteKey: "demo.docsB.bcMatFrag",
  },
  related: [
    { route: "navigation/post-nav", label: "PostNav", noteKey: "demo.docsB.bcRelPostNav" },
    { route: "navigation/side-nav", label: "SideNav", noteKey: "demo.docsB.bcRelSideNav" },
    { route: "navigation/anchor", label: "Anchor", noteKey: "demo.docsB.bcRelAnchor" },
    { route: "navigation/site-nav", label: "SiteNav", noteKey: "demo.docsB.bcRelSiteNav" },
  ],
};

export const paginationDocData: DemoDocData = {
  componentName: "Pagination",
  routeKey: "navigation/pagination",
  sourcePath: "src/elements/Pagination/Pagination.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsB.pgWhen",
    variantGuide: [
      { label: "compact", noteKey: "demo.docsB.pgVarCompact" },
      { label: "labeled", noteKey: "demo.docsB.pgVarLabeled" },
      { label: "arrows", noteKey: "demo.docsB.pgVarArrows" },
      { label: "pageCount omitted", noteKey: "demo.docsB.pgVarServer" },
    ],
  },
  api: {
    props: [
      {
        name: "page",
        type: "number",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsB.pgPropPage",
      },
      {
        name: "pageCount",
        type: "number",
        defaultValue: "undefined",
        noteKey: "demo.docsB.pgPropPageCount",
      },
      {
        name: "hasNext",
        type: "boolean",
        defaultValue: "undefined",
        noteKey: "demo.docsB.pgPropHasNext",
      },
      {
        name: "onPageChange",
        type: "(page: number) => void",
        defaultValue: "undefined",
        noteKey: "demo.docsB.pgPropOnChange",
      },
      {
        name: "hrefFor",
        type: "(page: number) => string",
        defaultValue: "undefined",
        noteKey: "demo.docsB.pgPropHrefFor",
      },
      {
        name: "siblings",
        type: "number",
        defaultValue: "1",
        noteKey: "demo.docsB.pgPropSiblings",
      },
      {
        name: "variant",
        type: '"compact" | "labeled" | "arrows"',
        defaultValue: '"compact"',
        noteKey: "demo.docsB.pgPropVariant",
      },
      {
        name: "labels",
        type: "PaginationLabels",
        defaultValue: "undefined",
        noteKey: "demo.docsB.pgPropLabels",
      },
      {
        name: "label",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsB.pgPropLabel",
      },
    ],
    types: [{ name: "PaginationLabels", definition: "{ prev?: string; next?: string }" }],
    inheritanceKeys: ["demo.docsB.pgInheritClass"],
  },
  behavior: [
    "demo.docsB.pgBehNull",
    "demo.docsB.pgBehUnknown",
    "demo.docsB.pgBehKnown",
    "demo.docsB.pgBehLinks",
    "demo.docsB.pgBehButtons",
    "demo.docsB.pgBehLabeled",
  ],
  materials: {
    summaryKey: "demo.docsB.pgMatSummary",
    items: [
      { label: "PAGER_BTN", noteKey: "demo.docsB.pgMatBtn" },
      { label: "PAGER_BTN_ON", noteKey: "demo.docsB.pgMatOn" },
      { label: "OUTLINE_PILL", noteKey: "demo.docsB.pgMatOutline" },
      { label: "META", noteKey: "demo.docsB.pgMatMeta" },
    ],
    fragments: ["PAGER_BTN", "PAGER_BTN_ON", "OUTLINE_PILL", "META"],
    fragmentsNoteKey: "demo.docsB.pgMatFrag",
  },
  related: [
    { route: "data/sort-header", label: "SortHeader", noteKey: "demo.docsB.pgRelSortHeader" },
    { route: "feedback/bare-link", label: "BareLink", noteKey: "demo.docsB.pgRelBareLink" },
    { route: "controls/button", label: "Button", noteKey: "demo.docsB.pgRelButton" },
    { route: "data/table", label: "Table", noteKey: "demo.docsB.pgRelTable" },
  ],
};

export const stepsDocData: DemoDocData = {
  componentName: "Steps",
  routeKey: "navigation/steps",
  sourcePath: "src/elements/Steps/Steps.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsB.stepsWhen",
    variantGuide: [
      { label: "done (i < current)", noteKey: "demo.docsB.stepsVarDone" },
      { label: "active (i === current)", noteKey: "demo.docsB.stepsVarCurrent" },
      { label: "pending (i > current)", noteKey: "demo.docsB.stepsVarPending" },
    ],
  },
  api: {
    props: [
      {
        name: "items",
        type: "readonly StepItem[]",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsB.stepsPropItems",
      },
      {
        name: "current",
        type: "number",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsB.stepsPropCurrent",
      },
    ],
    types: [{ name: "StepItem", definition: "{ title: ReactNode; description?: ReactNode }" }],
    inheritanceKeys: ["demo.docsB.stepsInheritClass"],
  },
  behavior: [
    "demo.docsB.stepsBehVertical",
    "demo.docsB.stepsBehConnector",
    "demo.docsB.stepsBehPassive",
    "demo.docsB.stepsBehDesc",
  ],
  related: [
    { route: "navigation/breadcrumb", label: "Breadcrumb", noteKey: "demo.docsB.stepsRelBreadcrumb" },
    { route: "ai/run-header", label: "RunHeader", noteKey: "demo.docsB.stepsRelRunHeader" },
    { route: "navigation/pagination", label: "Pagination", noteKey: "demo.docsB.stepsRelPagination" },
  ],
};

export const anchorDocData: DemoDocData = {
  componentName: "Anchor",
  routeKey: "navigation/anchor",
  sourcePath: "src/elements/Anchor/Anchor.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsB.anchorWhen",
    variantGuide: [
      { label: "level 1 / omitted", noteKey: "demo.docsB.anchorVarL1" },
      { label: "level 2", noteKey: "demo.docsB.anchorVarL2" },
      { label: "level 3", noteKey: "demo.docsB.anchorVarL3" },
    ],
  },
  api: {
    props: [
      {
        name: "items",
        type: "readonly AnchorItem[]",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsB.anchorPropItems",
      },
      {
        name: "label",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsB.anchorPropLabel",
      },
    ],
    types: [{ name: "AnchorItem", definition: "{ id: string; label: string; level?: 1 | 2 | 3 }" }],
    inheritanceKeys: ["demo.docsB.anchorInheritClass"],
  },
  behavior: [
    "demo.docsB.anchorBehSpy",
    "demo.docsB.anchorBehFallback",
    "demo.docsB.anchorBehHash",
    "demo.docsB.anchorBehHashFix",
    "demo.docsB.anchorBehLevels",
  ],
  related: [
    { route: "navigation/side-nav", label: "SideNav", noteKey: "demo.docsB.anchorRelSideNav" },
    { route: "markdown/toc", label: "TableOfContents", noteKey: "demo.docsB.anchorRelToc" },
    { route: "layout/story-bar", label: "StoryBar", noteKey: "demo.docsB.anchorRelStoryBar" },
    { route: "navigation/breadcrumb", label: "Breadcrumb", noteKey: "demo.docsB.anchorRelBreadcrumb" },
  ],
};

export const sideNavDocData: DemoDocData = {
  componentName: "SideNav",
  routeKey: "navigation/side-nav",
  sourcePath: "src/elements/SideNav/SideNav.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsB.snWhen",
    variantGuide: [
      { label: "item without href", noteKey: "demo.docsB.snVarBtn" },
      { label: "item.href", noteKey: "demo.docsB.snVarLink" },
      { label: "activeId", noteKey: "demo.docsB.snVarActive" },
    ],
  },
  api: {
    props: [
      {
        name: "items",
        type: "readonly SideNavItem[]",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsB.snPropItems",
      },
      {
        name: "label",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsB.snPropLabel",
      },
      {
        name: "activeId",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsB.snPropActiveId",
      },
      {
        name: "linkComponent",
        type: "LinkComponent",
        defaultValue: "undefined",
        noteKey: "demo.docsB.snPropLink",
      },
    ],
    types: [
      {
        name: "SideNavItem",
        definition:
          "{ id: string; label: ReactNode; icon?: ReactNode; trailing?: ReactNode; href?: string; disabled?: boolean; onClick?: () => void }",
      },
    ],
    inheritanceKeys: ["demo.docsB.snInheritClass", "demo.docsB.commonLinkProps"],
  },
  behavior: ["demo.docsB.snBehAria", "demo.docsB.snBehDisabled", "demo.docsB.snBehTrailing", "demo.docsB.snBehRows"],
  materials: {
    summaryKey: "demo.docsB.snMatSummary",
    items: [
      { label: 'Button variant="bare"', noteKey: "demo.docsB.snMatBare" },
      { label: "META", noteKey: "demo.docsB.snMatMeta" },
    ],
    fragments: ["META"],
    fragmentsNoteKey: "demo.docsB.snMatFrag",
  },
  related: [
    { route: "navigation/tree", label: "Tree", noteKey: "demo.docsB.snRelTree" },
    { route: "navigation/anchor", label: "Anchor", noteKey: "demo.docsB.snRelAnchor" },
    { route: "navigation/site-nav", label: "SiteNav", noteKey: "demo.docsB.snRelSiteNav" },
    { route: "navigation/breadcrumb", label: "Breadcrumb", noteKey: "demo.docsB.snRelBreadcrumb" },
  ],
};

export const treeDocData: DemoDocData = {
  componentName: "Tree",
  routeKey: "navigation/tree",
  sourcePath: "src/elements/Tree/Tree.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsB.treeWhen",
    variantGuide: [
      { label: "branch node", noteKey: "demo.docsB.treeVarBranch" },
      { label: "leaf node", noteKey: "demo.docsB.treeVarLeaf" },
      { label: "selectedId match", noteKey: "demo.docsB.treeVarSelected" },
      { label: "disabled", noteKey: "demo.docsB.treeVarDisabled" },
    ],
  },
  api: {
    props: [
      {
        name: "nodes",
        type: "readonly TreeNode[]",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsB.treePropNodes",
      },
      {
        name: "label",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsB.treePropLabel",
      },
      {
        name: "selectedId",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsB.treePropSelected",
      },
      {
        name: "onSelect",
        type: "(id: string) => void",
        defaultValue: "undefined",
        noteKey: "demo.docsB.treePropOnSelect",
      },
      {
        name: "defaultExpanded",
        type: "readonly string[]",
        defaultValue: "undefined",
        noteKey: "demo.docsB.treePropDefaultExpanded",
      },
    ],
    types: [
      {
        name: "TreeNode",
        definition:
          "{ id: string; label: ReactNode; icon?: ReactNode; children?: readonly TreeNode[]; onSelect?: () => void; disabled?: boolean }",
      },
    ],
    inheritanceKeys: ["demo.docsB.treeInheritClass"],
  },
  behavior: [
    "demo.docsB.treeBehExpand",
    "demo.docsB.treeBehCallbacks",
    "demo.docsB.treeBehDom",
    "demo.docsB.treeBehKeys",
    "demo.docsB.treeBehIndent",
  ],
  related: [
    { route: "navigation/side-nav", label: "SideNav", noteKey: "demo.docsB.treeRelSideNav" },
    { route: "feedback/collapse", label: "Collapse", noteKey: "demo.docsB.treeRelCollapse" },
    { route: "data/accordion", label: "Accordion", noteKey: "demo.docsB.treeRelAccordion" },
    { route: "data/list", label: "List", noteKey: "demo.docsB.treeRelDataList" },
  ],
};

export const contextMenuDocData: DemoDocData = {
  componentName: "ContextMenu",
  routeKey: "navigation/context-menu",
  sourcePath: "src/elements/ContextMenu/ContextMenu.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsB.ctxWhen",
    variantGuide: [
      { label: "children surface", noteKey: "demo.docsB.ctxVarSurface" },
      { label: "item", noteKey: "demo.docsB.ctxVarItem" },
      { label: "item.danger", noteKey: "demo.docsB.ctxVarDanger" },
      { label: "item.disabled", noteKey: "demo.docsB.ctxVarDisabled" },
    ],
  },
  api: {
    props: [
      {
        name: "items",
        type: "readonly ContextMenuItem[]",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsB.ctxPropItems",
      },
      {
        name: "children",
        type: "ReactNode",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsB.ctxPropChildren",
      },
      {
        name: "container",
        type: "HTMLElement | null",
        defaultValue: "undefined",
        noteKey: "demo.docsB.ctxPropContainer",
      },
    ],
    types: [
      {
        name: "ContextMenuItem",
        definition:
          "{ id: string; label: ReactNode; icon?: ReactNode; danger?: boolean; disabled?: boolean; onSelect?: () => void }",
      },
    ],
    inheritanceKeys: ["demo.docsB.ctxInheritClass"],
  },
  behavior: [
    "demo.docsB.ctxBehCoords",
    "demo.docsB.ctxBehFocus",
    "demo.docsB.ctxBehEscape",
    "demo.docsB.ctxBehDismiss",
    "demo.docsB.ctxBehExit",
  ],
  materials: {
    summaryKey: "demo.docsB.ctxMatSummary",
    items: [
      { label: "MENU", noteKey: "demo.docsB.ctxMatMenu" },
      { label: "MENU_ROW", noteKey: "demo.docsB.ctxMatRow" },
    ],
    fragments: ["MENU", "MENU_ROW"],
    fragmentsNoteKey: "demo.docsB.ctxMatFrag",
  },
  related: [
    { route: "controls/dropdown", label: "Dropdown", noteKey: "demo.docsB.ctxRelDropdown" },
    { route: "feedback/popover", label: "Popover", noteKey: "demo.docsB.ctxRelPopover" },
    { route: "controls/button", label: "Button", noteKey: "demo.docsB.ctxRelButton" },
  ],
};

export const hotkeyDocData: DemoDocData = {
  componentName: "Hotkey",
  routeKey: "navigation/hotkey",
  sourcePath: "src/elements/Hotkey/Hotkey.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsB.hkWhen",
    variantGuide: [
      { label: "keys order", noteKey: "demo.docsB.hkVarSeq" },
      { label: "platform legends", noteKey: "demo.docsB.hkVarPlatform" },
    ],
  },
  api: {
    props: [
      {
        name: "keys",
        type: "readonly string[]",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsB.hkPropKeys",
      },
    ],
    inheritanceKeys: ["demo.docsB.hkInheritClass"],
  },
  behavior: ["demo.docsB.hkBehPassive", "demo.docsB.hkBehKbd", "demo.docsB.hkBehLayer"],
  related: [
    { route: "controls/kbd", label: "Kbd", noteKey: "demo.docsB.hkRelKbd" },
    { route: "navigation/hotkey-input", label: "HotkeyInput", noteKey: "demo.docsB.hkRelHotkeyInput" },
    { route: "navigation/command-palette", label: "CommandPalette", noteKey: "demo.docsB.hkRelCommandPalette" },
  ],
};

export const hotkeyInputDocData: DemoDocData = {
  componentName: "HotkeyInput",
  routeKey: "navigation/hotkey-input",
  sourcePath: "src/elements/HotkeyInput/HotkeyInput.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsB.hkiWhen",
    variantGuide: [
      { label: "idle", noteKey: "demo.docsB.hkiVarIdle" },
      { label: "recording (aria-pressed)", noteKey: "demo.docsB.hkiVarRecording" },
      { label: "disabled", noteKey: "demo.docsB.hkiVarDisabled" },
    ],
  },
  api: {
    props: [
      {
        name: "label",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsB.hkiPropLabel",
      },
      {
        name: "value",
        type: "readonly string[]",
        defaultValue: "undefined",
        noteKey: "demo.docsB.hkiPropValue",
      },
      {
        name: "defaultValue",
        type: "readonly string[]",
        defaultValue: "undefined",
        noteKey: "demo.docsB.hkiPropDefaultValue",
      },
      {
        name: "onValueChange",
        type: "(keys: readonly string[]) => void",
        defaultValue: "undefined",
        noteKey: "demo.docsB.hkiPropOnChange",
      },
      {
        name: "disabled",
        type: "boolean",
        defaultValue: "undefined",
        noteKey: "demo.docsB.hkiPropDisabled",
      },
    ],
    inheritanceKeys: ["demo.docsB.hkiInheritClass"],
  },
  behavior: [
    "demo.docsB.hkiBehCapture",
    "demo.docsB.hkiBehModifiers",
    "demo.docsB.hkiBehPretty",
    "demo.docsB.hkiBehEscape",
    "demo.docsB.hkiBehStop",
    "demo.docsB.hkiBehControlled",
  ],
  materials: {
    summaryKey: "demo.docsB.hkiMatSummary",
    items: [
      { label: "idle shell", noteKey: "demo.docsB.hkiMatIdle" },
      { label: "recording wash", noteKey: "demo.docsB.hkiMatRec" },
    ],
    fragments: ["INPUT"],
    fragmentsNoteKey: "demo.docsB.hkiMatFrag",
  },
  related: [
    { route: "navigation/hotkey", label: "Hotkey", noteKey: "demo.docsB.hkiRelHotkey" },
    { route: "controls/input", label: "Input", noteKey: "demo.docsB.hkiRelInput" },
    { route: "controls/kbd", label: "Kbd", noteKey: "demo.docsB.hkiRelKbd" },
    { route: "controls/search-box", label: "SearchBox", noteKey: "demo.docsB.hkiRelSearchBox" },
  ],
};
