// Pure serializable data-display documentation data — Node-importable for the
// agent-docs generator (type-only imports; zero JSX/React runtime imports).

import type { DemoDocData } from "../../workbench/demoDocTypes.ts";

export const tableDocData: DemoDocData = {
  componentName: "Table",
  routeKey: "data/table",
  sourcePath: "src/elements/Table/Table.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsB.tbWhen",
    variantGuide: [
      { label: "static rows", noteKey: "demo.docsB.tbVarPlain" },
      { label: "onRowClick", noteKey: "demo.docsB.tbVarInteractive" },
      { label: "stickyHeader", noteKey: "demo.docsB.tbVarSticky" },
      { label: "column.render", noteKey: "demo.docsB.tbVarRender" },
    ],
  },
  api: {
    props: [
      {
        name: "columns",
        type: "readonly TableColumn<R>[]",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsB.tbPropColumns",
      },
      {
        name: "rows",
        type: "readonly R[]",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsB.tbPropRows",
      },
      {
        name: "rowKey",
        type: "(row: R) => string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsB.tbPropRowKey",
      },
      {
        name: "caption",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsB.tbPropCaption",
      },
      {
        name: "onRowClick",
        type: "(row: R) => void",
        defaultValue: "undefined",
        noteKey: "demo.docsB.tbPropOnRowClick",
      },
      {
        name: "stickyHeader",
        type: "boolean",
        defaultValue: "false",
        noteKey: "demo.docsB.tbPropSticky",
      },
    ],
    types: [
      {
        name: "TableColumn<R>",
        definition:
          "{ key: string; label?: ReactNode; title?: ReactNode; render?: (row: R) => ReactNode; className?: string }",
      },
    ],
    inheritanceKeys: ["demo.docsB.tbInheritClass"],
  },
  behavior: [
    "demo.docsB.tbBehHeader",
    "demo.docsB.tbBehColumnClass",
    "demo.docsB.tbBehAria",
    "demo.docsB.tbBehInteractive",
    "demo.docsB.tbBehShell",
    "demo.docsB.tbBehState",
  ],
  materials: {
    summaryKey: "demo.docsB.tbMatSummary",
    items: [
      { label: "TABLE_SHELL", noteKey: "demo.docsB.tbMatShell" },
      { label: "TABLE_HEAD_ROW", noteKey: "demo.docsB.tbMatHead" },
      { label: "TABLE_TH", noteKey: "demo.docsB.tbMatTh" },
      { label: "TABLE_TD", noteKey: "demo.docsB.tbMatTd" },
    ],
    fragments: ["TABLE_SHELL", "TABLE_HEAD_ROW", "TABLE_TH", "TABLE_TD"],
    fragmentsNoteKey: "demo.docsB.tbMatFrag",
  },
  related: [
    { route: "data/sort-header", label: "SortHeader", noteKey: "demo.docsB.tbRelSortHeader" },
    { route: "data/pro-table", label: "ProTable", noteKey: "demo.docsB.tbRelProTable" },
    { route: "data/comparison-table", label: "ComparisonTable", noteKey: "demo.docsB.tbRelComparison" },
    { route: "data/descriptions", label: "Descriptions", noteKey: "demo.docsB.tbRelDescriptions" },
  ],
};

export const sortHeaderDocData: DemoDocData = {
  componentName: "SortHeader",
  routeKey: "data/sort-header",
  sourcePath: "src/elements/SortHeader/SortHeader.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsB.shWhen",
    variantGuide: [
      { label: "active ascending", noteKey: "demo.docsB.shVarActiveAsc" },
      { label: "active descending", noteKey: "demo.docsB.shVarActiveDesc" },
      { label: "inactive", noteKey: "demo.docsB.shVarIdle" },
    ],
  },
  api: {
    props: [
      {
        name: "label",
        type: "ReactNode",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsB.shPropLabel",
      },
      {
        name: "columnKey",
        type: "K",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsB.shPropColumnKey",
      },
      {
        name: "sort",
        type: "SortState<K>",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsB.shPropSort",
      },
      {
        name: "onCycle",
        type: "(key: K) => void",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsB.shPropOnCycle",
      },
    ],
    types: [{ name: "SortState<K>", definition: "{ key: K | null; asc: boolean }" }],
  },
  behavior: [
    "demo.docsB.shBehTriCycle",
    "demo.docsB.shBehAria",
    "demo.docsB.shBehTableLabel",
    "demo.docsB.shBehOnlyProps",
    "demo.docsB.shBehButtonSkin",
  ],
  related: [
    { route: "data/table", label: "Table", noteKey: "demo.docsB.shRelTable" },
    { route: "data/pro-table", label: "ProTable", noteKey: "demo.docsB.shRelProTable" },
    { route: "navigation/pagination", label: "Pagination", noteKey: "demo.docsB.shRelPagination" },
    { route: "controls/button", label: "Button", noteKey: "demo.docsB.shRelButton" },
  ],
};

export const meterDocData: DemoDocData = {
  componentName: "Meter",
  routeKey: "data/meter",
  sourcePath: "src/atoms/Meter/Meter.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsB.mtWhen",
    variantGuide: [
      { label: 'role="progressbar"', noteKey: "demo.docsB.mtVarProgressbar" },
      { label: 'role="meter"', noteKey: "demo.docsB.mtVarMeter" },
      { label: "minFill", noteKey: "demo.docsB.mtVarMinFill" },
      { label: "RingProgress", noteKey: "demo.docsB.mtVarRing" },
    ],
  },
  api: {
    props: [
      {
        name: "value",
        type: "number",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsB.mtPropValue",
      },
      {
        name: "max",
        type: "number",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsB.mtPropMax",
      },
      {
        name: "trackClassName",
        type: "string",
        defaultValue: '"h-1.5 w-24"',
        noteKey: "demo.docsB.mtPropTrack",
      },
      {
        name: "fillClassName",
        type: "string",
        defaultValue: '"bg-accent-strong"',
        noteKey: "demo.docsB.mtPropFill",
      },
      {
        name: "ariaLabel",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsB.mtPropAria",
      },
      {
        name: "minFill",
        type: "number",
        defaultValue: "0",
        noteKey: "demo.docsB.mtPropMinFill",
      },
      {
        name: "role",
        type: '"progressbar" | "meter"',
        defaultValue: '"progressbar"',
        noteKey: "demo.docsB.mtPropRole",
      },
    ],
    types: [
      {
        name: "RingProgressProps",
        definition:
          "{ value: number; max?: number; size?: number; strokeWidth?: number; trackClassName?: string; fillClassName?: string; ariaLabel?: string; className?: string }",
      },
    ],
    inheritanceKeys: ["demo.docsB.mtInheritTrack"],
  },
  behavior: [
    "demo.docsB.mtBehScaleX",
    "demo.docsB.mtBehAriaClamp",
    "demo.docsB.mtBehRingProps",
    "demo.docsB.mtBehRingCap",
    "demo.docsB.mtBehRingA11y",
  ],
  related: [
    { route: "feedback/progress-bar", label: "ProgressBar", noteKey: "demo.docsB.mtRelProgressBar" },
    { route: "charts/gauge", label: "GaugeChart", noteKey: "demo.docsB.mtRelGauge" },
    { route: "data/statistic", label: "Statistic", noteKey: "demo.docsB.mtRelStatistic" },
    { route: "charts/sparkline", label: "Sparkline", noteKey: "demo.docsB.mtRelSparkline" },
  ],
};

export const settingsDocData: DemoDocData = {
  componentName: "SettingRow",
  routeKey: "data/settings",
  sourcePath: "src/elements/SettingParts/SettingParts.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsB.setWhen",
    variantGuide: [
      { label: "default inline row", noteKey: "demo.docsB.setVarInline" },
      { label: "stacked", noteKey: "demo.docsB.setVarStacked" },
      { label: "SettingsCard + SectionLabel", noteKey: "demo.docsB.setVarCardLabel" },
    ],
  },
  api: {
    props: [
      {
        name: "icon",
        type: "ReactNode",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsB.setPropIcon",
      },
      {
        name: "title",
        type: "ReactNode",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsB.setPropTitle",
      },
      {
        name: "description",
        type: "ReactNode",
        defaultValue: "undefined",
        noteKey: "demo.docsB.setPropDesc",
      },
      {
        name: "children",
        type: "ReactNode",
        defaultValue: "undefined",
        noteKey: "demo.docsB.setPropChildren",
      },
      {
        name: "stacked",
        type: "boolean",
        defaultValue: "undefined",
        noteKey: "demo.docsB.setPropStacked",
      },
    ],
    types: [
      { name: "SettingsCardProps", definition: "{ children: ReactNode; className?: string }" },
      { name: "SectionLabelProps", definition: "{ label: string; actions?: ReactNode }" },
    ],
    inheritanceKeys: ["demo.docsB.setInheritClass"],
  },
  behavior: ["demo.docsB.setTypes", "demo.docsB.setBehShell", "demo.docsB.setBehRowPad", "demo.docsB.setBehLabel"],
  materials: {
    summaryKey: "demo.docsB.setMatSummary",
    items: [
      { label: "CARD_FLAT", noteKey: "demo.docsB.setMatCard" },
      { label: "ICON_TILE_SOFT", noteKey: "demo.docsB.setMatTile" },
    ],
    fragments: ["CARD_FLAT", "ICON_TILE_SOFT"],
    fragmentsNoteKey: "demo.docsB.setMatFrag",
  },
  related: [
    { route: "controls/switch", label: "Switch", noteKey: "demo.docsB.setRelSwitch" },
    { route: "controls/segmented", label: "Segmented", noteKey: "demo.docsB.setRelSegmented" },
    { route: "controls/select", label: "Select", noteKey: "demo.docsB.setRelSelect" },
    { route: "controls/slider", label: "Slider", noteKey: "demo.docsB.setRelSlider" },
  ],
};

export const progressBarDocData: DemoDocData = {
  componentName: "ProgressBar",
  routeKey: "feedback/progress-bar",
  sourcePath: "src/atoms/ProgressBar/ProgressBar.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsB.pbarWhen",
    variantGuide: [
      { label: "indeterminate (no value)", noteKey: "demo.docsB.pbarVarIndet" },
      { label: "determinate (value)", noteKey: "demo.docsB.pbarVarDet" },
    ],
  },
  api: {
    props: [
      {
        name: "value",
        type: "number",
        defaultValue: "undefined",
        noteKey: "demo.docsB.pbarPropValue",
      },
    ],
    inheritanceKeys: ["demo.docsB.pbarInheritClass"],
  },
  behavior: [
    "demo.docsB.pbarBehFixed",
    "demo.docsB.pbarBehAria",
    "demo.docsB.pbarBehMotion",
    "demo.docsB.pbarMatTokens",
  ],
  related: [
    { route: "data/meter", label: "Meter", noteKey: "demo.docsB.pbarRelMeter" },
    { route: "feedback/skeleton", label: "Skeleton", noteKey: "demo.docsB.pbarRelSkeleton" },
    { route: "ai/ping-dot", label: "PingDot", noteKey: "demo.docsB.pbarRelPingDot" },
  ],
};

export const skeletonDocData: DemoDocData = {
  componentName: "Skeleton",
  routeKey: "feedback/skeleton",
  sourcePath: "src/atoms/Skeleton/Skeleton.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsB.skWhen",
    variantGuide: [
      { label: "className", noteKey: "demo.docsB.skVarClass" },
      { label: "children", noteKey: "demo.docsB.skVarChildren" },
    ],
  },
  behavior: [
    "demo.docsB.skInheritClass",
    "demo.docsB.skBehAria",
    "demo.docsB.skBehCss",
    "demo.docsB.skBehMotion",
    "demo.docsB.skBehBench",
  ],
  related: [
    { route: "atoms/spinner-skeleton", label: "Spinner", noteKey: "demo.docsB.skRelSpinner" },
    { route: "feedback/progress-bar", label: "ProgressBar", noteKey: "demo.docsB.skRelProgressBar" },
    { route: "data/statistic", label: "Statistic", noteKey: "demo.docsB.skRelStatistic" },
  ],
};

export const usageFooterDocData: DemoDocData = {
  componentName: "UsageFooter",
  routeKey: "feedback/usage-footer",
  sourcePath: "src/matter/UsageFooter/UsageFooter.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsB.ufWhen",
    variantGuide: [
      { label: "model", noteKey: "demo.docsB.ufVarModel" },
      { label: "segments", noteKey: "demo.docsB.ufVarSegments" },
      { label: "halt", noteKey: "demo.docsB.ufVarHalt" },
      { label: "outcome", noteKey: "demo.docsB.ufVarOutcome" },
    ],
  },
  api: {
    props: [
      {
        name: "model",
        type: "{ name: string; title?: string; icon?: ReactNode } | null",
        defaultValue: "undefined",
        noteKey: "demo.docsB.ufPropModel",
      },
      {
        name: "segments",
        type: "UsageSegment[]",
        defaultValue: "undefined",
        noteKey: "demo.docsB.ufPropSegments",
      },
      {
        name: "halt",
        type: "{ label: string; detail?: string; icon?: ReactNode } | null",
        defaultValue: "undefined",
        noteKey: "demo.docsB.ufPropHalt",
      },
      {
        name: "outcome",
        type: "UsageOutcome | null",
        defaultValue: "undefined",
        noteKey: "demo.docsB.ufPropOutcome",
      },
    ],
    types: [
      {
        name: "UsageSegment",
        definition: "{ key?: string; icon?: ReactNode; title?: string; label?: string; value?: ReactNode }",
      },
      {
        name: "UsageOutcome",
        definition: '{ tone: "ok" | "warn" | "danger" | "neutral"; text: string; icon?: ReactNode }',
      },
      {
        name: "TokenUsageInput",
        definition:
          '{ model?: string; icon?: ReactNode; inputTokens?: number; outputTokens?: number; tokensPerSecond?: number; cachedTokens?: number; cacheHitPercent?: number; reasoningTokens?: number; costLabel?: string; extraMetrics?: readonly RunUsageExtraMetric[]; status?: "done" | "interrupted" | "error"; formatTokens?: (n: number) => string; labels?: TokenUsageLabels }',
      },
    ],
    inheritanceKeys: ["demo.docsB.ufInheritClass"],
  },
  behavior: [
    "demo.docsB.ufBehScoller",
    "demo.docsB.ufBehTones",
    "demo.docsB.ufBehFormat",
    "demo.docsB.ufBehAdapter",
    "demo.docsB.ufBehOutcomeNowrap",
  ],
  materials: {
    summaryKey: "demo.docsB.ufMatSummary",
    items: [
      { label: "SCROLLBAR_NONE", noteKey: "demo.docsB.ufMatScroll" },
      { label: "Badge soft neutral", noteKey: "demo.docsB.ufMatBadge" },
    ],
    fragments: ["SCROLLBAR_NONE"],
    fragmentsNoteKey: "demo.docsB.ufMatFrag",
  },
  related: [
    { route: "ai/run-footer", label: "AiRunFooter", noteKey: "demo.docsB.ufRelAiFooter" },
    { route: "ai/run-header", label: "RunHeader", noteKey: "demo.docsB.ufRelRunHeader" },
    { route: "feedback/progress-bar", label: "ProgressBar", noteKey: "demo.docsB.ufRelProgressBar" },
  ],
};
