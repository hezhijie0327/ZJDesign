// Pure serializable AI-surface documentation data — Node-importable for
// agent-docs (type-only imports; zero JSX/React runtime imports).

import type { DemoDocData } from "../../workbench/demoDocTypes.ts";

export const aiOverviewDocData: DemoDocData = {
  componentName: "OverviewCard",
  routeKey: "ai/overview",
  sourcePath: "src/ai/render/OverviewCard.tsx",
  importFrom: "@hezhijie0327/zjdesign/ai",
  overview: {
    whenToUseKey: "demo.docsB.ovWhen",
    variantGuide: [
      { label: "OverviewPhase", noteKey: "demo.docsB.ovVarPhases" },
      { label: "OverviewTrigger hasContent", noteKey: "demo.docsB.ovVarTrigger" },
      { label: "OverviewState", noteKey: "demo.docsB.ovVarStateShape" },
    ],
  },
  api: {
    props: [
      { name: "state", type: "OverviewState", defaultValue: "—", required: true, noteKey: "demo.docsB.ovPropState" },
      { name: "sourceMeta", type: "AiSourceMeta[]", defaultValue: "[]", noteKey: "demo.docsB.ovPropSourceMeta" },
      {
        name: "onCite",
        type: "(index: number) => void",
        defaultValue: "undefined",
        noteKey: "demo.docsB.ovPropOnCite",
      },
      { name: "q", type: "string", defaultValue: "undefined", noteKey: "demo.docsB.ovPropQ" },
      {
        name: "host",
        type: 'Pick<AiHost, "followupThread">',
        defaultValue: "undefined",
        noteKey: "demo.docsB.ovPropHost",
      },
      {
        name: "renderFollowup",
        type: "(submit: (q: string, mode?: string, attachments?: unknown[]) => void) => ReactNode",
        defaultValue: "undefined",
        noteKey: "demo.docsB.ovPropRenderFollowup",
      },
    ],
    types: [
      { name: "OverviewPhase", definition: '"idle" | "streaming" | "done" | "error"' },
      {
        name: "OverviewTriggerProps",
        definition: "{ phase: OverviewPhase; open: boolean; hasContent: boolean; onToggle: () => void }",
      },
      {
        name: "OverviewState",
        definition:
          "{ phase: OverviewPhase; query: string; text: string; open: boolean; error: string | null; threadId: string; steps: OverviewStep[]; start: (q: string, context: string, images?: string[], sources?: OverviewSourceSeed[]) => void; toggle: (q: string, context: string, images?: string[], sources?: OverviewSourceSeed[]) => void; regenerate: () => void; reset: () => void }",
      },
    ],
  },
  behavior: [
    "demo.docsB.ovInheritClass",
    "demo.docsB.ovBehSplit",
    "demo.docsB.ovBehProcess",
    "demo.docsB.ovBehFooterFollow",
    "demo.docsB.ovBehIdUnique",
    "demo.docsB.ovBehBench",
  ],
  materials: {
    summaryKey: "demo.docsB.ovMatSummary",
    items: [
      { label: "PAPER_CARD", noteKey: "demo.docsB.ovMatPaper" },
      { label: "META_TOGGLE", noteKey: "demo.docsB.ovMatTrigger" },
    ],
    fragments: ["PAPER_CARD", "META_TOGGLE"],
    fragmentsNoteKey: "demo.docsB.ovMatFrag",
  },
  related: [
    { route: "ai/run-footer", label: "AiRunFooter", noteKey: "demo.docsB.ovRelFooter" },
    { route: "ai/sources", label: "AiSearchSources", noteKey: "demo.docsB.ovRelSources" },
    { route: "ai/decisions", label: "DecisionsCard", noteKey: "demo.docsB.ovRelDecisions" },
    { route: "ai/run-header", label: "RunHeader", noteKey: "demo.docsB.ovRelRunHeader" },
  ],
};

export const decisionsDocData: DemoDocData = {
  componentName: "DecisionsCard",
  routeKey: "ai/decisions",
  sourcePath: "src/ai/rail/DecisionsCard.tsx",
  importFrom: "@hezhijie0327/zjdesign/ai",
  overview: {
    whenToUseKey: "demo.docsB.dcWhen",
    variantGuide: [
      { label: "calibrated view", noteKey: "demo.docsB.dcVarCalibrated" },
      { label: "legacy answer / record", noteKey: "demo.docsB.dcVarLegacy" },
    ],
  },
  api: {
    props: [
      {
        name: "decisions",
        type: "AiDecision[]",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsB.dcPropDecisions",
      },
      { name: "threshold", type: "number", defaultValue: "undefined", noteKey: "demo.docsB.dcPropThreshold" },
      {
        name: "labels",
        type: "{ showMore?: string; showLess?: string }",
        defaultValue: "undefined",
        noteKey: "demo.docsB.dcPropLabels",
      },
      { name: "onCite", type: "(n: number) => void", defaultValue: "undefined", noteKey: "demo.docsB.dcPropOnCite" },
    ],
    types: [
      {
        name: "AiDecision",
        definition:
          "{ purpose: string; id?: string; question?: string; target?: string; answer?: unknown; ms?: number; threshold?: number; view?: AiDecisionView; images?: string[]; record?: Record<string, unknown>; record_questions?: Array<{ name?: unknown; instructions?: unknown; why?: unknown }> }",
      },
      {
        name: "AiDecisionView",
        definition:
          '{ items: AiDecisionViewItem[]; version?: 1; outcome?: string; threshold?: number; verdict?: "high" | "mixed" | "low" | (string & {}); summary?: string; score?: number }',
      },
    ],
    inheritanceKeys: ["demo.docsB.dcInheritClass"],
  },
  behavior: [
    "demo.docsB.dcBehHeadCap",
    "demo.docsB.dcBehOpenKey",
    "demo.docsB.dcBehGauge",
    "demo.docsB.dcBehCalibrate",
    "demo.docsB.dcBehBodyImages",
  ],
  materials: {
    summaryKey: "demo.docsB.dcMatSummary",
    items: [
      { label: "SURFACE_CELL", noteKey: "demo.docsB.dcMatCell" },
      { label: "ScoreGauge 4px", noteKey: "demo.docsB.dcMatGauge" },
    ],
    fragments: ["SURFACE_CELL"],
    fragmentsNoteKey: "demo.docsB.dcMatFrag",
  },
  related: [
    { route: "ai/overview", label: "OverviewCard", noteKey: "demo.docsB.dcRelOverview" },
    { route: "ai/call-row", label: "CallRow", noteKey: "demo.docsB.dcRelCallRow" },
    { route: "ai/run-footer", label: "AiRunFooter", noteKey: "demo.docsB.dcRelRunFooter" },
    { route: "ai/sources", label: "AiSearchSources", noteKey: "demo.docsB.dcRelSources" },
  ],
};

export const aiRunFooterDocData: DemoDocData = {
  componentName: "AiRunFooter",
  routeKey: "ai/run-footer",
  sourcePath: "src/ai/render/AiRunFooter.tsx",
  importFrom: "@hezhijie0327/zjdesign/ai",
  overview: {
    whenToUseKey: "demo.docsB.arfWhen",
    variantGuide: [
      { label: "finish outcomes", noteKey: "demo.docsB.arfVarFinish" },
      { label: "haltReason", noteKey: "demo.docsB.arfVarHalt" },
    ],
  },
  api: {
    props: [
      { name: "finish", type: "string | null", defaultValue: "undefined", noteKey: "demo.docsB.arfPropFinish" },
      { name: "model", type: "string | null", defaultValue: "undefined", noteKey: "demo.docsB.arfPropModel" },
      { name: "usage", type: "AiUsage | null", defaultValue: "undefined", noteKey: "demo.docsB.arfPropUsage" },
      { name: "tokensPerSecond", type: "number | null", defaultValue: "undefined", noteKey: "demo.docsB.arfPropTps" },
      { name: "haltReason", type: "string | null", defaultValue: "undefined", noteKey: "demo.docsB.arfPropHalt" },
    ],
    types: [
      {
        name: "AiUsage",
        definition:
          "{ input: number; output: number; thoughts: number | null; cached: number; cache_write: number; research?: AiUsagePhase | null; write?: AiUsagePhase | null; gates?: (AiUsagePhase & { calls: number }) | null; rerank?: { calls: number; tokens: number }; decision?: { calls: number; tokens: number; output?: number }; embedding?: { calls: number; tokens: number; chars?: number } }",
      },
      {
        name: "AiUsagePhase",
        definition: "{ input: number; output: number; thoughts?: number; cached?: number; cache_write?: number }",
      },
    ],
  },
  behavior: [
    "demo.docsB.arfInheritClass",
    "demo.docsB.arfBehNull",
    "demo.docsB.arfBehSegments",
    "demo.docsB.arfTypesUsage",
    "demo.docsB.arfBehAdapterOnly",
    "demo.docsB.arfBehNarrowOutcome",
  ],
  related: [
    { route: "feedback/usage-footer", label: "UsageFooter", noteKey: "demo.docsB.arfRelUsageFooter" },
    { route: "ai/overview", label: "OverviewCard", noteKey: "demo.docsB.arfRelOverview" },
    { route: "ai/run-header", label: "RunHeader", noteKey: "demo.docsB.arfRelRunHeader" },
  ],
};

export const thinkScrollDocData: DemoDocData = {
  componentName: "ThinkPane",
  routeKey: "ai/think-scroll",
  sourcePath: "src/matter/run/ThinkPane.tsx",
  importFrom: "@hezhijie0327/zjdesign/ai",
  overview: {
    whenToUseKey: "demo.docsB.tpWhen",
    variantGuide: [
      { label: "active={true}", noteKey: "demo.docsB.tpVarLive" },
      { label: "active={false}", noteKey: "demo.docsB.tpVarSettled" },
      { label: "markdown", noteKey: "demo.docsB.tpVarMd" },
    ],
  },
  api: {
    props: [
      { name: "active", type: "boolean", defaultValue: "—", required: true, noteKey: "demo.docsB.tpPropActive" },
      { name: "text", type: "string", defaultValue: "—", required: true, noteKey: "demo.docsB.tpPropText" },
      { name: "maxHeightClassName", type: "string", defaultValue: '"max-h-40"', noteKey: "demo.docsB.tpPropMaxH" },
      { name: "autoScroll", type: "boolean", defaultValue: "true", noteKey: "demo.docsB.tpPropAutoScroll" },
      { name: "markdown", type: "boolean", defaultValue: "false", noteKey: "demo.docsB.tpPropMarkdown" },
      {
        name: "markdownComponents",
        type: "Record<string, (props: Record<string, unknown>) => ReactNode>",
        defaultValue: "undefined",
        noteKey: "demo.docsB.tpPropMdComp",
      },
      {
        name: "transformMarkdown",
        type: "(text: string) => string",
        defaultValue: "undefined",
        noteKey: "demo.docsB.tpPropTransformMd",
      },
      {
        name: "renderText",
        type: "(text: string) => ReactNode",
        defaultValue: "undefined",
        noteKey: "demo.docsB.tpPropRenderText",
      },
    ],
    inheritanceKeys: ["demo.docsB.tpInheritClass"],
  },
  behavior: ["demo.docsB.tpBehReveal", "demo.docsB.tpBehCopy", "demo.docsB.tpBehPaneClasses"],
  materials: {
    summaryKey: "demo.docsB.tpMatSummary",
    items: [{ label: "READ_PANE", noteKey: "demo.docsB.tpMatRead" }],
    fragments: ["READ_PANE"],
    fragmentsNoteKey: "demo.docsB.tpMatFrag",
  },
  related: [
    { route: "ai/run-header", label: "RunHeader", noteKey: "demo.docsB.tpRelRunHeader" },
    { route: "ai/overview", label: "OverviewCard", noteKey: "demo.docsB.tpRelOverview" },
    { route: "ai/debug-pane", label: "DebugPane", noteKey: "demo.docsB.tpRelDebugPane" },
  ],
};

export const aiCallRowDocData: DemoDocData = {
  componentName: "CallRow",
  routeKey: "ai/call-row",
  sourcePath: "src/matter/run/CallRow.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsB.crWhen",
    variantGuide: [
      { label: "expandable rule", noteKey: "demo.docsB.crVarExpandable" },
      { label: "status", noteKey: "demo.docsB.crVarStatus" },
      { label: "debuggable", noteKey: "demo.docsB.crVarDebug" },
    ],
  },
  api: {
    props: [
      {
        name: "status",
        type: "CallRowStatus",
        typeDetail: '"pending" | "ok" | "approval" | "interrupted" | "duplicate" | "error"',
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsB.crPropStatus",
      },
      { name: "icon", type: "ReactNode", defaultValue: "—", required: true, noteKey: "demo.docsB.crPropIcon" },
      { name: "label", type: "ReactNode", defaultValue: "—", required: true, noteKey: "demo.docsB.crPropLabel" },
      { name: "metric", type: "string", defaultValue: "undefined", noteKey: "demo.docsB.crPropMetric" },
      { name: "ms", type: "number", defaultValue: "undefined", noteKey: "demo.docsB.crPropMs" },
      { name: "open", type: "boolean", defaultValue: "false", noteKey: "demo.docsB.crPropOpen" },
      { name: "onToggle", type: "() => void", defaultValue: "undefined", noteKey: "demo.docsB.crPropOnToggle" },
      { name: "children", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsB.crPropChildren" },
      { name: "debuggable", type: "boolean", defaultValue: "false", noteKey: "demo.docsB.crPropDebuggable" },
      { name: "debugOpen", type: "boolean", defaultValue: "false", noteKey: "demo.docsB.crPropDebugOpen" },
      {
        name: "onToggleDebug",
        type: "() => void",
        defaultValue: "undefined",
        noteKey: "demo.docsB.crPropOnToggleDebug",
      },
      { name: "debugContent", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsB.crPropDebugContent" },
      { name: "labels", type: "CallRowLabels", defaultValue: "undefined", noteKey: "demo.docsB.crPropLabels" },
    ],
    types: [
      {
        name: "CallRowStatus",
        definition: '"pending" | "ok" | "approval" | "interrupted" | "duplicate" | "error"',
      },
      {
        name: "CallRowLabels",
        definition: "{ debug?: string; interrupted?: string; duplicate?: string; approval?: string; failed?: string }",
      },
      {
        name: "CallResultsProps",
        definition: "{ results: AiSearchSource[]; more?: AiSearchResultMore[]; head?: ReactNode[] }",
      },
    ],
    inheritanceKeys: ["demo.docsB.crInheritClass"],
  },
  behavior: [
    "demo.docsB.crBehMetricTail",
    "demo.docsB.crBehStructure",
    "demo.docsB.crBehCollapses",
    "demo.docsB.crBehCompanions",
  ],
  materials: {
    summaryKey: "demo.docsB.crMatSummary",
    items: [{ label: "SHIMMER_TEXT", noteKey: "demo.docsB.crMatShimmer" }],
    fragments: ["SHIMMER_TEXT"],
    fragmentsNoteKey: "demo.docsB.crMatFrag",
  },
  related: [
    { route: "ai/run-header", label: "RunHeader", noteKey: "demo.docsB.crRelRunHeader" },
    { route: "ai/debug-pane", label: "DebugPane", noteKey: "demo.docsB.crRelDebugPane" },
    { route: "ai/decisions", label: "DecisionsCard", noteKey: "demo.docsB.crRelDecisions" },
    { route: "ai/sources", label: "AiSearchSources", noteKey: "demo.docsB.crRelSources" },
  ],
};

export const aiSourcesDocData: DemoDocData = {
  componentName: "AiSearchSources",
  routeKey: "ai/sources",
  sourcePath: "src/ai/rail/AiSearchSources.tsx",
  importFrom: "@hezhijie0327/zjdesign/ai",
  overview: {
    whenToUseKey: "demo.docsB.asWhen",
    variantGuide: [
      { label: "filter chips", noteKey: "demo.docsB.asVarFilter" },
      { label: "data-ai-cited hook", noteKey: "demo.docsB.asVarCitedAttr" },
      { label: 'kind="answer"', noteKey: "demo.docsB.asVarAnswer" },
    ],
  },
  api: {
    props: [
      {
        name: "sources",
        type: "AiSearchSource[]",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsB.asPropSources",
      },
      { name: "cited", type: "Set<number>", defaultValue: "—", required: true, noteKey: "demo.docsB.asPropCited" },
      { name: "expanded", type: "boolean", defaultValue: "—", required: true, noteKey: "demo.docsB.asPropExpanded" },
      {
        name: "onToggleExpanded",
        type: "(next: boolean) => void",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsB.asPropOnToggle",
      },
      { name: "locateN", type: "number | null", defaultValue: "null", noteKey: "demo.docsB.asPropLocate" },
      { name: "onFilter", type: "() => void", defaultValue: "undefined", noteKey: "demo.docsB.asPropOnFilter" },
      {
        name: "answers",
        type: "ReadonlyMap<number, AnswerSurfaceData>",
        defaultValue: "undefined",
        noteKey: "demo.docsB.asPropAnswers",
      },
    ],
    types: [{ name: "SourceFilter", definition: '"cited" | "crawled" | "all"' }],
  },
  behavior: [
    "demo.docsB.asInheritClass",
    "demo.docsB.asBehFilterFallback",
    "demo.docsB.asBehRailCap",
    "demo.docsB.asBehCardVariants",
  ],
  materials: {
    summaryKey: "demo.docsB.asMatSummary",
    items: [{ label: "CHIP_OUTLINE_SM family", noteKey: "demo.docsB.asMatChip" }],
    fragments: ["CHIP_OUTLINE_SM", "CHIP_OUTLINE_SM_ACTIVE", "CHIP_OUTLINE_SM_IDLE"],
    fragmentsNoteKey: "demo.docsB.asMatFrag",
  },
  related: [
    { route: "ai/overview", label: "OverviewCard", noteKey: "demo.docsB.asRelOverview" },
    { route: "ai/call-row", label: "CallRow", noteKey: "demo.docsB.asRelCallRow" },
    { route: "ai/decisions", label: "DecisionsCard", noteKey: "demo.docsB.asRelDecisions" },
  ],
};
