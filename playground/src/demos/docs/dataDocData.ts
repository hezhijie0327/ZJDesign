// Pure serializable DemoDoc payloads — type-only imports only; Node-importable
// with zero JSX or React runtime imports. Generated copy keys live in demo.docsA.*.

import type { DemoDocData } from "../../workbench/demoDocTypes.ts";

export const accordionDocData: DemoDocData = {
  componentName: "Accordion",
  routeKey: "data/accordion",
  sourcePath: "src/elements/Accordion/Accordion.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsA.accWhen",
    variantGuide: [
      {
        label: "default single",
        noteKey: "demo.docsA.accVarSingle",
      },
      {
        label: "multiple",
        noteKey: "demo.docsA.accVarMultiple",
      },
      {
        label: "item.extra",
        noteKey: "demo.docsA.accVarExtra",
      },
      {
        label: "unmountAfterHide",
        noteKey: "demo.docsA.accVarUnmount",
      },
    ],
  },
  api: {
    props: [
      {
        name: "items",
        type: "readonly AccordionItem[]",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.accPropItems",
      },
      {
        name: "value",
        type: "string | readonly string[]",
        defaultValue: "undefined",
        noteKey: "demo.docsA.accPropValue",
      },
      {
        name: "defaultValue",
        type: "string | readonly string[]",
        defaultValue: "undefined",
        noteKey: "demo.docsA.accPropDefaultValue",
      },
      {
        name: "onValueChange",
        type: "(value: string | readonly string[]) => void",
        defaultValue: "undefined",
        noteKey: "demo.docsA.accPropOnValueChange",
      },
      {
        name: "multiple",
        type: "boolean",
        defaultValue: "undefined",
        noteKey: "demo.docsA.accPropMultiple",
      },
      {
        name: "unmountAfterHide",
        type: "boolean",
        defaultValue: "false",
        noteKey: "demo.docsA.accPropUnmountAfterHide",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.accPropClassName",
      },
    ],
    types: [
      {
        name: "AccordionItem",
        definition: "{ id: string; title: ReactNode; content: ReactNode; extra?: ReactNode; disabled?: boolean }",
      },
    ],
    inheritanceKeys: ["demo.docsA.accInhHeaderBtn", "demo.docsA.accInhCollapse", "demo.docsA.accInhClosedProps"],
  },
  behavior: ["demo.docsA.accBehSingleToggle", "demo.docsA.accBehDisabled", "demo.docsA.accBehChevron"],
  materials: {
    summaryKey: "demo.docsA.accMatSummary",
    items: [
      {
        label: "CARD",
        noteKey: "demo.docsA.accMatCard",
      },
      {
        label: "DIVIDE_LIST",
        noteKey: "demo.docsA.accMatDivide",
      },
    ],
    fragments: ["CARD", "DIVIDE_LIST"],
    fragmentsNoteKey: "demo.docsA.accMatNote",
  },
  related: [
    {
      route: "feedback/collapse",
      label: "Collapse",
      noteKey: "demo.docsA.accRelCollapse",
    },
    {
      route: "feedback/section-heading",
      label: "SectionHeading / EmptyState",
      noteKey: "demo.docsA.accRelSection",
    },
    {
      route: "data/list",
      label: "List",
      noteKey: "demo.docsA.accRelList",
    },
  ],
};

export const statisticDocData: DemoDocData = {
  componentName: "Statistic",
  routeKey: "data/statistic",
  sourcePath: "src/atoms/Statistic/Statistic.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsA.statWhen",
    variantGuide: [
      {
        label: 'tone="ink"',
        noteKey: "demo.docsA.statVarInk",
      },
      {
        label: 'tone="accent"',
        noteKey: "demo.docsA.statVarAccent",
      },
      {
        label: "unit",
        noteKey: "demo.docsA.statVarUnit",
      },
      {
        label: "delta",
        noteKey: "demo.docsA.statVarDelta",
      },
    ],
  },
  api: {
    props: [
      {
        name: "value",
        type: "ReactNode",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.statPropValue",
      },
      {
        name: "label",
        type: "ReactNode",
        defaultValue: "undefined",
        noteKey: "demo.docsA.statPropLabel",
      },
      {
        name: "unit",
        type: "ReactNode",
        defaultValue: "undefined",
        noteKey: "demo.docsA.statPropUnit",
      },
      {
        name: "delta",
        type: "ReactNode",
        defaultValue: "undefined",
        noteKey: "demo.docsA.statPropDelta",
      },
      {
        name: "tone",
        type: '"ink" | "accent"',
        defaultValue: '"ink"',
        noteKey: "demo.docsA.statPropTone",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.statPropClassName",
      },
    ],
    inheritanceKeys: ["demo.docsA.statInhNoCard", "demo.docsA.statInhFontScale"],
  },
  behavior: ["demo.docsA.statBehOrder", "demo.docsA.statBehSlots"],
  related: [
    {
      route: "data/animated-number",
      label: "AnimatedNumber",
      noteKey: "demo.docsA.statRelAnimated",
    },
    {
      route: "charts/stat-card",
      label: "StatCard",
      noteKey: "demo.docsA.statRelStatCard",
    },
    {
      route: "data/dashboard-parts",
      label: "Dashboard primitives",
      noteKey: "demo.docsA.statRelDash",
    },
  ],
};

export const listDocData: DemoDocData = {
  componentName: "List",
  routeKey: "data/list",
  sourcePath: "src/elements/List/List.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsA.listWhen",
    variantGuide: [
      {
        label: "card=true",
        noteKey: "demo.docsA.listVarCard",
      },
      {
        label: "card=false",
        noteKey: "demo.docsA.listVarNoCard",
      },
      {
        label: "onClick item",
        noteKey: "demo.docsA.listVarOnClick",
      },
      {
        label: "slots",
        noteKey: "demo.docsA.listVarSlots",
      },
      {
        label: "loop",
        noteKey: "demo.docsA.listVarLoop",
      },
    ],
  },
  api: {
    props: [
      {
        name: "items",
        type: "readonly ListItem[]",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.listPropItems",
      },
      {
        name: "card",
        type: "boolean",
        defaultValue: "true",
        noteKey: "demo.docsA.listPropCard",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.listPropClassName",
      },
      {
        name: "loop",
        type: "boolean",
        defaultValue: "false",
        noteKey: "demo.docsA.listPropLoop",
      },
      {
        name: "value",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.listPropValue",
      },
      {
        name: "defaultValue",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.listPropDefaultValue",
      },
      {
        name: "onValueChange",
        type: '(id: string, detail?: { source: "click" | "scroll" | "keyboard" }) => void',
        defaultValue: "undefined",
        noteKey: "demo.docsA.listPropOnValueChange",
      },
      {
        name: "label",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.listPropLabel",
      },
      {
        name: "visibleRows",
        type: "number",
        defaultValue: "5",
        noteKey: "demo.docsA.listPropVisibleRows",
      },
    ],
    types: [
      {
        name: "ListItem",
        definition:
          "{ id: string; title: ReactNode; description?: ReactNode; leading?: ReactNode; trailing?: ReactNode; onClick?: () => void; disabled?: boolean }",
      },
    ],
    inheritanceKeys: ["demo.docsA.listInhRowFragment", "demo.docsA.listInhBody"],
  },
  behavior: [
    "demo.docsA.listBehTruncate",
    "demo.docsA.listBehDisabled",
    "demo.docsA.listBehLoopWheel",
    "demo.docsA.listBehLoopKeyboard",
  ],
  materials: {
    summaryKey: "demo.docsA.listMatSummary",
    items: [
      {
        label: "CARD",
        noteKey: "demo.docsA.listMatCard",
      },
      {
        label: "DIVIDE_LIST",
        noteKey: "demo.docsA.listMatDivide",
      },
      {
        label: "LIST_ROW",
        noteKey: "demo.docsA.listMatRow",
      },
      {
        label: "SCROLLBAR_NONE",
        noteKey: "demo.docsA.listMatScrollbars",
      },
    ],
    fragments: ["CARD", "DIVIDE_LIST", "LIST_ROW", "SCROLLBAR_NONE"],
    fragmentsNoteKey: "demo.docsA.listMatNote",
  },
  related: [
    {
      route: "data/sortable-list",
      label: "SortableList",
      noteKey: "demo.docsA.listRelSortable",
    },
    {
      route: "data/descriptions",
      label: "Descriptions",
      noteKey: "demo.docsA.listRelDesc",
    },
    {
      route: "atoms/avatar",
      label: "Avatar",
      noteKey: "demo.docsA.listRelAvatar",
    },
  ],
};

export const metaDocData: DemoDocData = {
  componentName: "Meta",
  routeKey: "data/meta",
  sourcePath: "src/atoms/Meta/Meta.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsA.metaWhen",
    variantGuide: [
      {
        label: "label + value",
        noteKey: "demo.docsA.metaVarLabel",
      },
      {
        label: "value only",
        noteKey: "demo.docsA.metaVarBare",
      },
    ],
  },
  api: {
    props: [
      {
        name: "items",
        type: "readonly MetaItem[]",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.metaPropItems",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.metaPropClassName",
      },
    ],
    types: [
      {
        name: "MetaItem",
        definition: "{ label?: ReactNode; value: ReactNode }",
      },
    ],
    inheritanceKeys: ["demo.docsA.metaInhFragment", "demo.docsA.metaInhSemantics"],
  },
  behavior: ["demo.docsA.metaBehWrap", "demo.docsA.metaBehLabels"],
  materials: {
    summaryKey: "demo.docsA.metaMatSummary",
    items: [
      {
        label: "META",
        noteKey: "demo.docsA.metaMatMono",
      },
    ],
    fragments: ["META"],
    fragmentsNoteKey: "demo.docsA.metaMatNote",
  },
  related: [
    {
      route: "data/elapsed-time",
      label: "ElapsedTime",
      noteKey: "demo.docsA.metaRelElapsed",
    },
    {
      route: "data/statistic",
      label: "Statistic",
      noteKey: "demo.docsA.metaRelStat",
    },
    {
      route: "data/tag",
      label: "Tag",
      noteKey: "demo.docsA.metaRelTag",
    },
  ],
};

export const descriptionsDocData: DemoDocData = {
  componentName: "Descriptions",
  routeKey: "data/descriptions",
  sourcePath: "src/elements/Descriptions/Descriptions.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsA.descWhen",
    variantGuide: [
      {
        label: "columns={1}",
        noteKey: "demo.docsA.descVarOne",
      },
      {
        label: "columns={2}",
        noteKey: "demo.docsA.descVarTwo",
      },
      {
        label: "columns={3}",
        noteKey: "demo.docsA.descVarThree",
      },
      {
        label: "bordered",
        noteKey: "demo.docsA.descVarBordered",
      },
    ],
  },
  api: {
    props: [
      {
        name: "items",
        type: "readonly DescriptionsItem[]",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.descPropItems",
      },
      {
        name: "columns",
        type: "1 | 2 | 3",
        defaultValue: "2",
        noteKey: "demo.docsA.descPropColumns",
      },
      {
        name: "bordered",
        type: "boolean",
        defaultValue: "true",
        noteKey: "demo.docsA.descPropBordered",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.descPropClassName",
      },
    ],
    types: [
      {
        name: "DescriptionsItem",
        definition: "{ label: ReactNode; value: ReactNode }",
      },
    ],
    inheritanceKeys: ["demo.docsA.descInhContainer", "demo.docsA.descInhCellPair"],
  },
  behavior: ["demo.docsA.descBehAlign", "demo.docsA.descBehFirstRow"],
  related: [
    {
      route: "data/table",
      label: "Table",
      noteKey: "demo.docsA.descRelTable",
    },
    {
      route: "data/pro-table",
      label: "ProTable",
      noteKey: "demo.docsA.descRelPro",
    },
    {
      route: "layout/mobile-chrome",
      label: "SafeArea & TabBar",
      noteKey: "demo.docsA.descRelMobile",
    },
  ],
};

export const comparisonTableDocData: DemoDocData = {
  componentName: "ComparisonTable",
  routeKey: "data/comparison-table",
  sourcePath: "src/elements/ComparisonTable/ComparisonTable.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsA.ctWhen",
    variantGuide: [
      {
        label: "boolean cells",
        noteKey: "demo.docsA.ctVarBool",
      },
      {
        label: "null cells",
        noteKey: "demo.docsA.ctVarNull",
      },
      {
        label: "highlightColumn",
        noteKey: "demo.docsA.ctVarHighlight",
      },
      {
        label: "row.highlight",
        noteKey: "demo.docsA.ctVarRowHi",
      },
    ],
  },
  api: {
    props: [
      {
        name: "columns",
        type: "readonly ReactNode[]",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.ctPropColumns",
      },
      {
        name: "rows",
        type: "readonly ComparisonRow[]",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.ctPropRows",
      },
      {
        name: "highlightColumn",
        type: "number",
        defaultValue: "undefined",
        noteKey: "demo.docsA.ctPropHighlightColumn",
      },
      {
        name: "caption",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.ctPropCaption",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.ctPropClassName",
      },
    ],
    types: [
      {
        name: "ComparisonRow",
        definition: "{ feature: ReactNode; values: readonly (boolean | null | ReactNode)[]; highlight?: boolean }",
      },
    ],
    inheritanceKeys: ["demo.docsA.ctInhTableBase", "demo.docsA.ctInhShortValues"],
  },
  behavior: ["demo.docsA.ctBehRenderCell", "demo.docsA.ctBehBothHighlights"],
  related: [
    {
      route: "data/pro-table",
      label: "ProTable",
      noteKey: "demo.docsA.ctRelPro",
    },
    {
      route: "data/table",
      label: "Table",
      noteKey: "demo.docsA.ctRelTable",
    },
    {
      route: "atoms/badge",
      label: "Badge",
      noteKey: "demo.docsA.ctRelBadge",
    },
  ],
};

export const proTableDocData: DemoDocData = {
  componentName: "ProTable",
  routeKey: "data/pro-table",
  sourcePath: "src/elements/ProTable/ProTable.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsA.ptWhen",
    variantGuide: [
      {
        label: "sortable",
        noteKey: "demo.docsA.ptVarSort",
      },
      {
        label: "pageSize",
        noteKey: "demo.docsA.ptVarPage",
      },
      {
        label: "align",
        noteKey: "demo.docsA.ptVarAlign",
      },
      {
        label: "stickyHeader",
        noteKey: "demo.docsA.ptVarSticky",
      },
    ],
  },
  api: {
    props: [
      {
        name: "rows",
        type: "readonly T[]",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.ptPropRows",
      },
      {
        name: "columns",
        type: "readonly ProColumn<T>[]",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.ptPropColumns",
      },
      {
        name: "pageSize",
        type: "number",
        defaultValue: "undefined",
        noteKey: "demo.docsA.ptPropPageSize",
      },
      {
        name: "rowKey",
        type: "(row: T, index: number) => string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.ptPropRowKey",
      },
      {
        name: "onRowClick",
        type: "(row: T) => void",
        defaultValue: "undefined",
        noteKey: "demo.docsA.ptPropOnRowClick",
      },
      {
        name: "caption",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.ptPropCaption",
      },
      {
        name: "labels",
        type: "{ pager?: string }",
        defaultValue: "undefined",
        noteKey: "demo.docsA.ptPropLabels",
      },
      {
        name: "stickyHeader",
        type: "boolean",
        defaultValue: "undefined",
        noteKey: "demo.docsA.ptPropStickyHeader",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.ptPropClassName",
      },
    ],
    types: [
      {
        name: "ProColumn<T>",
        definition:
          '{ key: string; title?: ReactNode; label?: ReactNode; render: (row: T) => ReactNode; sortable?: boolean; sortValue?: (row: T) => string | number; align?: "start" | "end" | "center"; className?: string }',
      },
    ],
    inheritanceKeys: ["demo.docsA.ptInhTableBase", "demo.docsA.ptInhNoServer"],
  },
  behavior: ["demo.docsA.ptBehSortValue", "demo.docsA.ptBehPageClamp", "demo.docsA.ptBehFooter"],
  materials: {
    summaryKey: "demo.docsA.ptMatSummary",
    items: [
      {
        label: "META",
        noteKey: "demo.docsA.ptMatMeta",
      },
    ],
    fragments: ["META"],
    fragmentsNoteKey: "demo.docsA.ptMatNote",
  },
  related: [
    {
      route: "data/table",
      label: "Table",
      noteKey: "demo.docsA.ptRelTable",
    },
    {
      route: "data/sort-header",
      label: "SortHeader",
      noteKey: "demo.docsA.ptRelSort",
    },
    {
      route: "navigation/pagination",
      label: "Pagination",
      noteKey: "demo.docsA.ptRelPager",
    },
  ],
};

export const tagDocData: DemoDocData = {
  componentName: "Tag",
  routeKey: "data/tag",
  sourcePath: "src/atoms/Tag/Tag.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsA.tagWhen",
    variantGuide: [
      {
        label: 'size="sm"',
        noteKey: "demo.docsA.tagVarSm",
      },
      {
        label: 'size="xs"',
        noteKey: "demo.docsA.tagVarXs",
      },
      {
        label: "accent",
        noteKey: "demo.docsA.tagVarAccent",
      },
      {
        label: "mono",
        noteKey: "demo.docsA.tagVarMono",
      },
    ],
  },
  api: {
    props: [
      {
        name: "children",
        type: "ReactNode",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.tagPropChildren",
      },
      {
        name: "icon",
        type: "ReactNode",
        defaultValue: "undefined",
        noteKey: "demo.docsA.tagPropIcon",
      },
      {
        name: "onClose",
        type: "() => void",
        defaultValue: "undefined",
        noteKey: "demo.docsA.tagPropOnClose",
      },
      {
        name: "accent",
        type: "boolean",
        defaultValue: "undefined",
        noteKey: "demo.docsA.tagPropAccent",
      },
      {
        name: "size",
        type: '"sm" | "xs"',
        defaultValue: '"sm"',
        noteKey: "demo.docsA.tagPropSize",
      },
      {
        name: "mono",
        type: "boolean",
        defaultValue: "false",
        noteKey: "demo.docsA.tagPropMono",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.tagPropClassName",
      },
    ],
    inheritanceKeys: ["demo.docsA.tagInhCloseFragment", "demo.docsA.tagInhNoHtmlSpread"],
  },
  behavior: ["demo.docsA.tagBehEventGuard", "demo.docsA.tagBehNestedButton", "demo.docsA.tagBehAriaLabel"],
  materials: {
    summaryKey: "demo.docsA.tagMatSummary",
    items: [
      {
        label: "CHIP",
        noteKey: "demo.docsA.tagMatChip",
      },
      {
        label: "TAG_CLOSE",
        noteKey: "demo.docsA.tagMatClose",
      },
    ],
    fragments: ["CHIP", "TAG_CLOSE"],
    fragmentsNoteKey: "demo.docsA.tagMatNote",
  },
  related: [
    {
      route: "atoms/badge",
      label: "Badge",
      noteKey: "demo.docsA.tagRelBadge",
    },
    {
      route: "controls/button",
      label: "Button",
      noteKey: "demo.docsA.tagRelButton",
    },
    {
      route: "data/chip-actions",
      label: "ClickToCopy, CapChip & Snippet",
      noteKey: "demo.docsA.tagRelChip",
    },
  ],
};

export const groupAvatarDocData: DemoDocData = {
  componentName: "GroupAvatar",
  routeKey: "data/group-avatar",
  sourcePath: "src/elements/GroupAvatar/GroupAvatar.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsA.gaWhen",
    variantGuide: [
      {
        label: "max",
        noteKey: "demo.docsA.gaVarMax",
      },
      {
        label: "size",
        noteKey: "demo.docsA.gaVarSize",
      },
      {
        label: "fallback",
        noteKey: "demo.docsA.gaVarFallback",
      },
      {
        label: "AgentAvatar companion",
        noteKey: "demo.docsA.gaVarAgent",
      },
    ],
  },
  api: {
    props: [
      {
        name: "items",
        type: "readonly GroupAvatarItem[]",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.gaPropItems",
      },
      {
        name: "size",
        type: "number",
        defaultValue: "28",
        noteKey: "demo.docsA.gaPropSize",
      },
      {
        name: "max",
        type: "number",
        defaultValue: "4",
        noteKey: "demo.docsA.gaPropMax",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.gaPropClassName",
      },
    ],
    types: [
      {
        name: "GroupAvatarItem",
        definition: "{ src?: string; alt?: string; fallback?: ReactNode }",
      },
    ],
    inheritanceKeys: ["demo.docsA.gaInhAvatar", "demo.docsA.gaInhOverflowPlain"],
  },
  behavior: ["demo.docsA.gaBehOverlap", "demo.docsA.gaBehExactMax"],
  related: [
    {
      route: "atoms/avatar",
      label: "Avatar",
      noteKey: "demo.docsA.gaRelAvatar",
    },
    {
      route: "data/favicon",
      label: "Favicon",
      noteKey: "demo.docsA.gaRelFavicon",
    },
    {
      route: "data/statistic",
      label: "Statistic",
      noteKey: "demo.docsA.gaRelStat",
    },
  ],
};

export const faviconDocData: DemoDocData = {
  componentName: "Favicon",
  routeKey: "data/favicon",
  sourcePath: "src/atoms/Favicon/Favicon.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsA.favWhen",
    variantGuide: [
      {
        label: "image slot",
        noteKey: "demo.docsA.favVarImg",
      },
      {
        label: "fallback slot",
        noteKey: "demo.docsA.favVarFallback",
      },
      {
        label: "custom fallbackIcon",
        noteKey: "demo.docsA.favVarCustom",
      },
      {
        label: "FileTypeIcon sibling",
        noteKey: "demo.docsA.favVarFileType",
      },
    ],
  },
  api: {
    props: [
      {
        name: "src",
        type: "string | null",
        defaultValue: "undefined",
        noteKey: "demo.docsA.favPropSrc",
      },
      {
        name: "address",
        type: "string",
        defaultValue: '""',
        noteKey: "demo.docsA.favPropAddress",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.favPropClassName",
      },
      {
        name: "fallbackClassName",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.favPropFallbackClassName",
      },
      {
        name: "fallbackIcon",
        type: "ReactNode",
        defaultValue: "undefined",
        noteKey: "demo.docsA.favPropFallbackIcon",
      },
      {
        name: "iconSize",
        type: "number",
        defaultValue: "14",
        noteKey: "demo.docsA.favPropIconSize",
      },
      {
        name: "graceMs",
        type: "number",
        defaultValue: "8000",
        noteKey: "demo.docsA.favPropGraceMs",
      },
    ],
    types: [
      {
        name: "FaviconMarkProps (companion)",
        definition:
          "{ address: string; className?: string; size?: number } — standalone Tor/globe glyph via faviconFallbackGlyph, for custom loaders that already handle their own <img> state",
      },
      {
        name: "FileTypeIconProps (companion)",
        definition:
          "{ name: string; size?: number; className?: string } — size defaults to 16; maps filename extension via fileTypeOf(name) to tinted icon face",
      },
    ],
    inheritanceKeys: ["demo.docsA.favInhClosedProps", "demo.docsA.favInhImgFallback"],
  },
  behavior: ["demo.docsA.favBehFallbackGlyph", "demo.docsA.favBehSlotParity"],
  related: [
    {
      route: "data/service-icon",
      label: "ServiceIcon",
      noteKey: "demo.docsA.favRelService",
    },
    {
      route: "atoms/avatar",
      label: "Avatar",
      noteKey: "demo.docsA.favRelAvatar",
    },
    {
      route: "data/group-avatar",
      label: "GroupAvatar",
      noteKey: "demo.docsA.favRelGroup",
    },
  ],
};

export const animatedNumberDocData: DemoDocData = {
  componentName: "AnimatedNumber",
  routeKey: "data/animated-number",
  sourcePath: "src/atoms/AnimatedNumber/AnimatedNumber.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsA.anWhen",
    variantGuide: [
      {
        label: "decimals",
        noteKey: "demo.docsA.anVarDecimals",
      },
      {
        label: "prefix / suffix",
        noteKey: "demo.docsA.anVarAffix",
      },
      {
        label: "duration",
        noteKey: "demo.docsA.anVarDuration",
      },
      {
        label: "reduced motion",
        noteKey: "demo.docsA.anVarMotion",
      },
    ],
  },
  api: {
    props: [
      {
        name: "value",
        type: "number",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.anPropValue",
      },
      {
        name: "duration",
        type: "number",
        defaultValue: "600",
        noteKey: "demo.docsA.anPropDuration",
      },
      {
        name: "decimals",
        type: "number",
        defaultValue: "0",
        noteKey: "demo.docsA.anPropDecimals",
      },
      {
        name: "suffix",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.anPropSuffix",
      },
      {
        name: "prefix",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.anPropPrefix",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.anPropClassName",
      },
    ],
    inheritanceKeys: ["demo.docsA.anInhSpanOnly", "demo.docsA.anInhUseMotion"],
  },
  behavior: ["demo.docsA.anBehFromRef", "demo.docsA.anBehRafLoop"],
  related: [
    {
      route: "data/statistic",
      label: "Statistic",
      noteKey: "demo.docsA.anRelStatistic",
    },
    {
      route: "charts/stat-card",
      label: "StatCard",
      noteKey: "demo.docsA.anRelStatCard",
    },
    {
      route: "data/meter",
      label: "Meter",
      noteKey: "demo.docsA.anRelMeter",
    },
  ],
};

export const elapsedTimeDocData: DemoDocData = {
  componentName: "ElapsedTime",
  routeKey: "data/elapsed-time",
  sourcePath: "src/atoms/ElapsedTime/ElapsedTime.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsA.etWhen",
    variantGuide: [
      {
        label: "live (to omitted)",
        noteKey: "demo.docsA.etVarLive",
      },
      {
        label: "fixed span (to given)",
        noteKey: "demo.docsA.etVarFixed",
      },
      {
        label: "running=false",
        noteKey: "demo.docsA.etVarRunning",
      },
      {
        label: "Date or number",
        noteKey: "demo.docsA.etVarDate",
      },
    ],
  },
  api: {
    props: [
      {
        name: "from",
        type: "number | Date",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.etPropFrom",
      },
      {
        name: "to",
        type: "number | Date",
        defaultValue: "undefined",
        noteKey: "demo.docsA.etPropTo",
      },
      {
        name: "running",
        type: "boolean",
        defaultValue: "true",
        noteKey: "demo.docsA.etPropRunning",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.etPropClassName",
      },
    ],
    inheritanceKeys: ["demo.docsA.etInhFormatLib", "demo.docsA.etInhBareSpan"],
  },
  behavior: ["demo.docsA.etBehFormatRules", "demo.docsA.etBehIntervalCleanup"],
  related: [
    {
      route: "data/meta",
      label: "Meta",
      noteKey: "demo.docsA.etRelMeta",
    },
    {
      route: "data/statistic",
      label: "Statistic",
      noteKey: "demo.docsA.etRelStat",
    },
    {
      route: "data/animated-number",
      label: "AnimatedNumber",
      noteKey: "demo.docsA.etRelAn",
    },
  ],
};

export const emojiPickerDocData: DemoDocData = {
  componentName: "EmojiPicker",
  routeKey: "data/emoji-picker",
  sourcePath: "src/elements/EmojiPicker/EmojiPicker.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsA.emojiWhen",
    variantGuide: [
      {
        label: "value + onValueChange",
        noteKey: "demo.docsA.emojiVarCtrl",
      },
      {
        label: "children",
        noteKey: "demo.docsA.emojiVarChildren",
      },
      {
        label: "label",
        noteKey: "demo.docsA.emojiVarLabel",
      },
    ],
  },
  api: {
    props: [
      {
        name: "value",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.emojiPropValue",
      },
      {
        name: "onValueChange",
        type: "(emoji: string) => void",
        defaultValue: "undefined",
        noteKey: "demo.docsA.emojiPropOnValueChange",
      },
      {
        name: "children",
        type: "ReactNode",
        defaultValue: "undefined",
        noteKey: "demo.docsA.emojiPropChildren",
      },
      {
        name: "label",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.emojiPropLabel",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.emojiPropClassName",
      },
    ],
    inheritanceKeys: ["demo.docsA.emojiInhPopover", "demo.docsA.emojiInhSearchBox"],
  },
  behavior: ["demo.docsA.emojiBehCategories", "demo.docsA.emojiBehFilter", "demo.docsA.emojiBehCellA11y"],
  related: [
    {
      route: "feedback/popover",
      label: "Popover",
      noteKey: "demo.docsA.emojiRelPopover",
    },
    {
      route: "controls/search-box",
      label: "SearchBox",
      noteKey: "demo.docsA.emojiRelSearch",
    },
    {
      route: "controls/icon-button",
      label: "IconButton",
      noteKey: "demo.docsA.emojiRelIconBtn",
    },
  ],
};

export const codeDiffDocData: DemoDocData = {
  componentName: "CodeDiff",
  routeKey: "data/code-diff",
  sourcePath: "src/elements/CodeDiff/CodeDiff.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsA.cdWhen",
    variantGuide: [
      {
        label: "filename given",
        noteKey: "demo.docsA.cdVarFile",
      },
      {
        label: "context",
        noteKey: "demo.docsA.cdVarContext",
      },
      {
        label: "DiffStat standalone",
        noteKey: "demo.docsA.cdVarStat",
      },
    ],
  },
  api: {
    props: [
      {
        name: "before",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.cdPropBefore",
      },
      {
        name: "after",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.cdPropAfter",
      },
      {
        name: "filename",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.cdPropFilename",
      },
      {
        name: "context",
        type: "number",
        defaultValue: "3",
        noteKey: "demo.docsA.cdPropContext",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.cdPropClassName",
      },
    ],
    types: [
      {
        name: "DiffStatProps (companion)",
        definition:
          "{ adds: number; dels: number; className?: string } — inline +N / −M counter using U+2212 for deletions",
      },
    ],
    inheritanceKeys: ["demo.docsA.cdInhShell", "demo.docsA.cdInhDiffStat"],
  },
  behavior: ["demo.docsA.cdBehLineNumbers", "demo.docsA.cdBehGapRow", "demo.docsA.cdBehRowTints"],
  related: [
    {
      route: "markdown/block-islands",
      label: "Markdown blocks & islands",
      noteKey: "demo.docsA.cdRelCodeCard",
    },
    {
      route: "markdown/markdown",
      label: "Markdown",
      noteKey: "demo.docsA.cdRelMarkdown",
    },
    {
      route: "data/table",
      label: "Table",
      noteKey: "demo.docsA.cdRelTable",
    },
  ],
};

export const htmlPreviewDocData: DemoDocData = {
  componentName: "HtmlPreview",
  routeKey: "data/html-preview",
  sourcePath: "src/elements/HtmlPreview/HtmlPreview.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsA.htmlWhen",
    variantGuide: [
      {
        label: 'sandbox=""',
        noteKey: "demo.docsA.htmlVarSandbox",
      },
      {
        label: "srcDoc",
        noteKey: "demo.docsA.htmlVarSrcDoc",
      },
      {
        label: "height",
        noteKey: "demo.docsA.htmlVarHeight",
      },
      {
        label: "host styles do not cross",
        noteKey: "demo.docsA.htmlVarNoCss",
      },
    ],
  },
  api: {
    props: [
      {
        name: "html",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.htmlPropHtml",
      },
      {
        name: "height",
        type: "number",
        defaultValue: "240",
        noteKey: "demo.docsA.htmlPropHeight",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.htmlPropClassName",
      },
      {
        name: "title",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.htmlPropTitle",
      },
    ],
    inheritanceKeys: ["demo.docsA.htmlInhIframeTag", "demo.docsA.htmlInhNetwork"],
  },
  behavior: ["demo.docsA.htmlBehOpaqueOrigin", "demo.docsA.htmlBehSrcDocVsClass"],
  related: [
    {
      route: "feedback/drawer",
      label: "Drawer",
      noteKey: "demo.docsA.htmlRelDrawer",
    },
    {
      route: "markdown/prose",
      label: "Prose",
      noteKey: "demo.docsA.htmlRelProse",
    },
    {
      route: "markdown/block-islands",
      label: "Markdown blocks & islands",
      noteKey: "demo.docsA.htmlRelIslands",
    },
  ],
};

export const mathFormulaDocData: DemoDocData = {
  componentName: "MathFormula",
  routeKey: "data/math-formula",
  sourcePath: "src/elements/MathFormula/MathFormula.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsA.mathWhen",
    variantGuide: [
      {
        label: "inline={true}",
        noteKey: "demo.docsA.mathVarInline",
      },
      {
        label: "inline omitted / false",
        noteKey: "demo.docsA.mathVarBlock",
      },
      {
        label: "host stylesheet",
        noteKey: "demo.docsA.mathVarCss",
      },
    ],
  },
  api: {
    props: [
      {
        name: "tex",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.mathPropTex",
      },
      {
        name: "inline",
        type: "boolean",
        defaultValue: "undefined",
        noteKey: "demo.docsA.mathPropInline",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.mathPropClassName",
      },
    ],
    inheritanceKeys: ["demo.docsA.mathInhLazyKatex", "demo.docsA.mathInhSafeHtml"],
  },
  behavior: ["demo.docsA.mathBehErrors", "demo.docsA.mathBehLoadFailure", "demo.docsA.mathBehStaleGuard"],
  related: [
    {
      route: "markdown/markdown",
      label: "Markdown",
      noteKey: "demo.docsA.mathRelMarkdown",
    },
    {
      route: "markdown/prose",
      label: "Prose",
      noteKey: "demo.docsA.mathRelProse",
    },
    {
      route: "markdown/block-islands",
      label: "Markdown blocks & islands",
      noteKey: "demo.docsA.mathRelIslands",
    },
  ],
};

export const sortableListDocData: DemoDocData = {
  componentName: "SortableList",
  routeKey: "data/sortable-list",
  sourcePath: "src/elements/SortableList/SortableList.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsA.sortWhen",
    variantGuide: [
      {
        label: "grip handle drag",
        noteKey: "demo.docsA.sortVarGrip",
      },
      {
        label: "move buttons",
        noteKey: "demo.docsA.sortVarButtons",
      },
      {
        label: "labels",
        noteKey: "demo.docsA.sortVarLabels",
      },
    ],
  },
  api: {
    props: [
      {
        name: "items",
        type: "readonly SortableItem[]",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.sortPropItems",
      },
      {
        name: "onOrderChange",
        type: "(ids: readonly string[]) => void",
        defaultValue: "undefined",
        noteKey: "demo.docsA.sortPropOnOrderChange",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.sortPropClassName",
      },
      {
        name: "labels",
        type: "{ moveUp?: string; moveDown?: string }",
        defaultValue: "undefined",
        noteKey: "demo.docsA.sortPropLabels",
      },
    ],
    types: [
      {
        name: "SortableItem",
        definition: "{ id: string; content: ReactNode }",
      },
    ],
    inheritanceKeys: ["demo.docsA.sortInhSemiControlled", "demo.docsA.sortInhHtml5Dnd"],
  },
  behavior: ["demo.docsA.sortBehPropSync", "demo.docsA.sortBehSplice", "demo.docsA.sortBehDragVisual"],
  materials: {
    summaryKey: "demo.docsA.sortMatSummary",
    items: [
      {
        label: "CARD_FLAT",
        noteKey: "demo.docsA.sortMatCard",
      },
      {
        label: "DIVIDE_LIST",
        noteKey: "demo.docsA.sortMatDivide",
      },
    ],
    fragments: ["CARD_FLAT", "DIVIDE_LIST"],
    fragmentsNoteKey: "demo.docsA.sortMatNote",
  },
  related: [
    {
      route: "data/list",
      label: "List",
      noteKey: "demo.docsA.sortRelList",
    },
    {
      route: "controls/dropdown",
      label: "Dropdown",
      noteKey: "demo.docsA.sortRelDropdown",
    },
    {
      route: "controls/icon-button",
      label: "IconButton",
      noteKey: "demo.docsA.sortRelIconBtn",
    },
  ],
};

export const citationDocData: DemoDocData = {
  componentName: "Citation",
  routeKey: "data/citation",
  sourcePath: "src/elements/Citation/Citation.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsA.citeWhen",
    variantGuide: [
      {
        label: "onClick",
        noteKey: "demo.docsA.citeVarOnClick",
      },
      {
        label: "href (external)",
        noteKey: "demo.docsA.citeVarHref",
      },
      {
        label: "asLink (inside buttons)",
        noteKey: "demo.docsA.citeVarAsLink",
      },
      {
        label: "phantom (no action)",
        noteKey: "demo.docsA.citeVarPhantom",
      },
    ],
  },
  api: {
    props: [
      {
        name: "n",
        type: "number",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.citePropN",
      },
      {
        name: "onClick",
        type: "(event: ReactMouseEvent<HTMLButtonElement>) => void",
        defaultValue: "undefined",
        noteKey: "demo.docsA.citePropOnClick",
      },
      {
        name: "href",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.citePropHref",
      },
      {
        name: "preview",
        type: "CitationPreviewData",
        defaultValue: "undefined",
        noteKey: "demo.docsA.citePropPreview",
      },
      {
        name: "labels",
        type: "{ openSource?: string; previewLabel?: string }",
        defaultValue: "undefined",
        noteKey: "demo.docsA.citePropLabels",
      },
      {
        name: "asLink",
        type: "boolean",
        defaultValue: "undefined",
        noteKey: "demo.docsA.citePropAsLink",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.citePropClassName",
      },
    ],
    types: [
      {
        name: "CitationPreviewData",
        definition:
          "{ title: string; url?: string; domain?: string; favicon?: string; snippet?: string; page?: number | string; badge?: ReactNode } — page numbers format as p.{n}; domain defaults to www-stripped hostname or title; badge overrides Favicon leading glyph",
      },
    ],
    inheritanceKeys: ["demo.docsA.citeInhMarkerAttr", "demo.docsA.citeInhHoverPass", "demo.docsA.citeInhFloatPanel"],
  },
  behavior: ["demo.docsA.citeBehSafeUrl", "demo.docsA.citeBehAsLinkStop", "demo.docsA.citeBehPreviewEvents"],
  materials: {
    summaryKey: "demo.docsA.citeMatSummary",
    items: [
      {
        label: "CITE_CHIP",
        noteKey: "demo.docsA.citeMatChip",
      },
      {
        label: "CITE_CHIP_HOVER",
        noteKey: "demo.docsA.citeMatHover",
      },
      {
        label: "CITE_CHIP_PHANTOM",
        noteKey: "demo.docsA.citeMatPhantom",
      },
    ],
    fragments: ["CITE_CHIP", "CITE_CHIP_HOVER", "CITE_CHIP_PHANTOM"],
    fragmentsNoteKey: "demo.docsA.citeMatNote",
  },
  related: [
    {
      route: "markdown/markdown",
      label: "Markdown",
      noteKey: "demo.docsA.citeRelMarkdown",
    },
    {
      route: "feedback/popover",
      label: "Popover",
      noteKey: "demo.docsA.citeRelPopover",
    },
    {
      route: "data/favicon",
      label: "Favicon",
      noteKey: "demo.docsA.citeRelFavicon",
    },
    {
      route: "ai/chat-kit",
      label: "ChatBot Kit",
      noteKey: "demo.docsA.citeRelChatKit",
    },
  ],
};

export const followUpDocData: DemoDocData = {
  componentName: "FollowUp",
  routeKey: "data/follow-up",
  sourcePath: "src/elements/FollowUp/FollowUp.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsA.fuWhen",
    variantGuide: [
      {
        label: 'variant="chips"',
        noteKey: "demo.docsA.fuVarChips",
      },
      {
        label: 'variant="list"',
        noteKey: "demo.docsA.fuVarList",
      },
      {
        label: "title & icon",
        noteKey: "demo.docsA.fuVarTitle",
      },
    ],
  },
  api: {
    props: [
      {
        name: "questions",
        type: "readonly string[]",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.fuPropQuestions",
      },
      {
        name: "onPick",
        type: "(question: string, index: number) => void",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.fuPropOnPick",
      },
      {
        name: "variant",
        type: '"chips" | "list"',
        defaultValue: '"chips"',
        noteKey: "demo.docsA.fuPropVariant",
      },
      {
        name: "title",
        type: "ReactNode",
        defaultValue: "undefined",
        noteKey: "demo.docsA.fuPropTitle",
      },
      {
        name: "icon",
        type: "ReactNode",
        defaultValue: "undefined",
        noteKey: "demo.docsA.fuPropIcon",
      },
      {
        name: "disabled",
        type: "boolean",
        defaultValue: "false",
        noteKey: "demo.docsA.fuPropDisabled",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.fuPropClassName",
      },
    ],
    inheritanceKeys: ["demo.docsA.fuInhSuggestionChip", "demo.docsA.fuInhFixedH3"],
  },
  behavior: ["demo.docsA.fuBehListRows", "demo.docsA.fuBehListHover"],
  related: [
    {
      route: "data/citation",
      label: "Citation",
      noteKey: "demo.docsA.fuRelCitation",
    },
    {
      route: "ai/chat-kit",
      label: "ChatBot Kit",
      noteKey: "demo.docsA.fuRelChatKit",
    },
    {
      route: "data/tag",
      label: "Tag",
      noteKey: "demo.docsA.fuRelTag",
    },
  ],
};

export const codeCardDocData: DemoDocData = {
  componentName: "CodeCard",
  routeKey: "data/highlighter",
  sourcePath: "src/markdown/CodeCard.tsx",
  importFrom: "@hezhijie0327/zjdesign/markdown",
  overview: {
    whenToUseKey: "demo.docsA.ccWhen",
    variantGuide: [
      {
        label: "lang",
        noteKey: "demo.docsA.ccVarLang",
      },
      {
        label: "highlight={false}",
        noteKey: "demo.docsA.ccVarNoHighlight",
      },
      {
        label: "filename",
        noteKey: "demo.docsA.ccVarFilename",
      },
      {
        label: "wrap / noCopy",
        noteKey: "demo.docsA.ccVarWrap",
      },
    ],
  },
  api: {
    props: [
      {
        name: "code",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.ccPropCode",
      },
      {
        name: "lang",
        type: "string",
        defaultValue: '""',
        noteKey: "demo.docsA.ccPropLang",
      },
      {
        name: "highlight",
        type: "boolean",
        defaultValue: "true",
        noteKey: "demo.docsA.ccPropHighlight",
      },
      {
        name: "filename",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.ccPropFilename",
      },
      {
        name: "noCopy",
        type: "boolean",
        defaultValue: "false",
        noteKey: "demo.docsA.ccPropNoCopy",
      },
      {
        name: "wrap",
        type: "boolean",
        defaultValue: "false",
        noteKey: "demo.docsA.ccPropWrap",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.ccPropClassName",
      },
    ],
    inheritanceKeys: ["demo.docsA.ccInhSharedHighlighter", "demo.docsA.ccInhSubpath"],
  },
  behavior: ["demo.docsA.ccBehPlainPreFallback", "demo.docsA.ccBehShikiEffect", "demo.docsA.ccBehCopyLabel"],
  related: [
    {
      route: "markdown/block-islands",
      label: "Markdown blocks & islands",
      noteKey: "demo.docsA.ccRelIslands",
    },
    {
      route: "markdown/streaming-engine",
      label: "StreamingMarkdown engine",
      noteKey: "demo.docsA.ccRelStream",
    },
    {
      route: "markdown/streamdown",
      label: "Streamdown",
      noteKey: "demo.docsA.ccRelStreamdown",
    },
  ],
};

export const emptyStateDocData: DemoDocData = {
  componentName: "EmptyState",
  routeKey: "data/result",
  sourcePath: "src/elements/EmptyState/EmptyState.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsA.esWhen",
    variantGuide: [
      {
        label: "icon + eyebrow + title + line",
        noteKey: "demo.docsA.esVarHead",
      },
      {
        label: "action & hint",
        noteKey: "demo.docsA.esVarAction",
      },
      {
        label: "bare",
        noteKey: "demo.docsA.esVarBare",
      },
      {
        label: "progress",
        noteKey: "demo.docsA.esVarProgress",
      },
    ],
  },
  api: {
    props: [
      {
        name: "icon",
        type: "ReactNode",
        defaultValue: "undefined",
        noteKey: "demo.docsA.esPropIcon",
      },
      {
        name: "eyebrow",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.esPropEyebrow",
      },
      {
        name: "title",
        type: "ReactNode",
        defaultValue: "undefined",
        noteKey: "demo.docsA.esPropTitle",
      },
      {
        name: "line",
        type: "ReactNode",
        defaultValue: "undefined",
        noteKey: "demo.docsA.esPropLine",
      },
      {
        name: "children",
        type: "ReactNode",
        defaultValue: "undefined",
        noteKey: "demo.docsA.esPropChildren",
      },
      {
        name: "action",
        type: "ReactNode",
        defaultValue: "undefined",
        noteKey: "demo.docsA.esPropAction",
      },
      {
        name: "hint",
        type: "ReactNode",
        defaultValue: "undefined",
        noteKey: "demo.docsA.esPropHint",
      },
      {
        name: "progress",
        type: "{ label: ReactNode; done: number; total: number; cancelLabel?: string; onCancel?: () => void }",
        defaultValue: "undefined",
        noteKey: "demo.docsA.esPropProgress",
      },
      {
        name: "heading",
        type: '"h1" | "h2"',
        defaultValue: '"h2"',
        noteKey: "demo.docsA.esPropHeading",
      },
      {
        name: "id",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.esPropId",
      },
      {
        name: "bare",
        type: "boolean",
        defaultValue: "false",
        noteKey: "demo.docsA.esPropBare",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.esPropClassName",
      },
    ],
    inheritanceKeys: ["demo.docsA.esInhNoPropsSpread", "demo.docsA.esInhMeterTotalZero"],
  },
  behavior: ["demo.docsA.esBehIconClone", "demo.docsA.esBehOrder"],
  materials: {
    summaryKey: "demo.docsA.esMatSummary",
    items: [
      {
        label: "CARD",
        noteKey: "demo.docsA.esMatCard",
      },
      {
        label: "ICON_TILE_SOFT",
        noteKey: "demo.docsA.esMatIcon",
      },
      {
        label: "CARD_TITLE / EYEBROW / META",
        noteKey: "demo.docsA.esMatType",
      },
    ],
    fragments: ["CARD", "CARD_TITLE", "EYEBROW", "ICON_TILE_SOFT", "META"],
    fragmentsNoteKey: "demo.docsA.esMatNote",
  },
  related: [
    {
      route: "feedback/section-heading",
      label: "SectionHeading / EmptyState",
      noteKey: "demo.docsA.esRelCanonical",
    },
    {
      route: "feedback/skeleton",
      label: "Skeleton",
      noteKey: "demo.docsA.esRelSkeleton",
    },
    {
      route: "controls/button",
      label: "Button",
      noteKey: "demo.docsA.esRelButton",
    },
  ],
};

export const downloadButtonDocData: DemoDocData = {
  componentName: "DownloadButton",
  routeKey: "data/download-button",
  sourcePath: "src/elements/DownloadButton/DownloadButton.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsA.dlWhen",
    variantGuide: [
      {
        label: 'variant="primary"',
        noteKey: "demo.docsA.dlVarPrimary",
      },
      {
        label: 'variant="outline"',
        noteKey: "demo.docsA.dlVarOutline",
      },
      {
        label: 'variant="solid"',
        noteKey: "demo.docsA.dlVarSolid",
      },
      {
        label: "size vs variant",
        noteKey: "demo.docsA.dlVarSizeVsVar",
      },
    ],
  },
  api: {
    props: [
      {
        name: "href",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.dlPropHref",
      },
      {
        name: "size",
        type: '"solid" | "outline" | "primary"',
        defaultValue: '"outline"',
        noteKey: "demo.docsA.dlPropSize",
      },
      {
        name: "variant",
        type: '"primary" | "outline" | "solid"',
        defaultValue: "undefined",
        noteKey: "demo.docsA.dlPropVariant",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.dlPropClassName",
      },
      {
        name: "children",
        type: "ReactNode",
        defaultValue: "undefined",
        noteKey: "demo.docsA.dlPropChildren",
      },
    ],
    inheritanceKeys: ["demo.docsA.dlInhAnchorProps", "demo.docsA.dlInhSpreadAfter", "demo.docsA.dlInhForwardRef"],
  },
  behavior: ["demo.docsA.dlBehIcon", "demo.docsA.dlBehBrowserNative"],
  materials: {
    summaryKey: "demo.docsA.dlMatSummary",
    items: [
      {
        label: "BTN_PRIMARY",
        noteKey: "demo.docsA.dlMatPrimary",
      },
      {
        label: "BTN_OUTLINE",
        noteKey: "demo.docsA.dlMatOutline",
      },
      {
        label: "SOLID_STAMP (compact)",
        noteKey: "demo.docsA.dlMatSolid",
      },
    ],
    fragments: ["BTN_OUTLINE", "BTN_PRIMARY"],
    fragmentsNoteKey: "demo.docsA.dlMatNote",
  },
  related: [
    {
      route: "controls/button",
      label: "Button",
      noteKey: "demo.docsA.dlRelButton",
    },
    {
      route: "markdown/block-islands",
      label: "Markdown blocks & islands",
      noteKey: "demo.docsA.dlRelExport",
    },
    {
      route: "controls/copy-button",
      label: "CopyButton",
      noteKey: "demo.docsA.dlRelCopy",
    },
  ],
};
