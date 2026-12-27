// Pure serializable run-surface documentation data — Node-importable for
// agent-docs (type-only imports; zero JSX/React runtime imports).

import type { DemoDocData } from "../../workbench/demoDocTypes.ts";

export const runHeaderDocData: DemoDocData = {
  componentName: "RunHeader",
  routeKey: "ai/run-header",
  sourcePath: "src/matter/run/RunHeader.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsB.rhWhen",
    variantGuide: [
      { label: "RunHeader", noteKey: "demo.docsB.rhVarHeader" },
      { label: "PhaseStrip", noteKey: "demo.docsB.rhVarSpine" },
      { label: "RunProcess", noteKey: "demo.docsB.rhVarProcess" },
    ],
  },
  api: {
    props: [
      {
        name: "icon",
        type: 'ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>',
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsB.rhPropIcon",
      },
      { name: "title", type: "ReactNode", defaultValue: "—", required: true, noteKey: "demo.docsB.rhPropTitle" },
      { name: "count", type: "string | number", defaultValue: "undefined", noteKey: "demo.docsB.rhPropCount" },
      { name: "trailing", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsB.rhPropTrailing" },
      {
        name: "headingLevel",
        type: "2 | 3 | 4",
        defaultValue: "3",
        noteKey: "demo.docsB.rhPropHeadingLevel",
      },
    ],
    types: [
      { name: "PhaseStripState", definition: '"streaming" | "awaiting" | "done" | "stopped" | "error"' },
      {
        name: "PhaseStripProps",
        definition:
          "{ segments: readonly { key: string; label: string }[]; current?: string; state?: PhaseStripState; className?: string }",
      },
    ],
    inheritanceKeys: ["demo.docsB.rhInheritClass", "demo.docsB.rhTypesPs"],
  },
  behavior: [
    "demo.docsB.rhBehPhaseNull",
    "demo.docsB.rhBehPhaseStates",
    "demo.docsB.rhBehPhaseConnect",
    "demo.docsB.rhBehPhaseSegmentsOf",
    "demo.docsB.rhBehProcessState",
    "demo.docsB.rhBehProcessDom",
    "demo.docsB.rhBehIntent",
  ],
  related: [
    { route: "ai/ping-dot", label: "PingDot", noteKey: "demo.docsB.rhRelPingDot" },
    { route: "ai/run-footer", label: "AiRunFooter", noteKey: "demo.docsB.rhRelRunFooter" },
    { route: "ai/call-row", label: "CallRow", noteKey: "demo.docsB.rhRelCallRow" },
    { route: "navigation/steps", label: "Steps", noteKey: "demo.docsB.rhRelSteps" },
  ],
};

export const pingDotDocData: DemoDocData = {
  componentName: "PingDot",
  routeKey: "ai/ping-dot",
  sourcePath: "src/matter/run/PingDot.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsB.pdWhen",
    variantGuide: [
      { label: "active + live", noteKey: "demo.docsB.pdVarActiveLive" },
      { label: "active + live={false}", noteKey: "demo.docsB.pdVarSettled" },
      { label: 'state="pending"', noteKey: "demo.docsB.pdVarPending" },
    ],
  },
  api: {
    props: [
      {
        name: "state",
        type: '"active" | "pending"',
        defaultValue: '"active"',
        noteKey: "demo.docsB.pdPropState",
      },
      { name: "live", type: "boolean", defaultValue: "true", noteKey: "demo.docsB.pdPropLive" },
    ],
    types: [
      {
        name: "PingDot props (inline)",
        definition: '{ state?: "active" | "pending"; live?: boolean; className?: string }',
      },
    ],
    inheritanceKeys: ["demo.docsB.pdInheritClass"],
  },
  behavior: ["demo.docsB.pdBehAria", "demo.docsB.pdBehHaloGate", "demo.docsB.pdBehHaloBox"],
  related: [
    { route: "ai/run-header", label: "RunHeader", noteKey: "demo.docsB.pdRelRunHeader" },
    { route: "ai/run-footer", label: "AiRunFooter", noteKey: "demo.docsB.pdRelRunFooter" },
    { route: "feedback/progress-bar", label: "ProgressBar", noteKey: "demo.docsB.pdRelProgressBar" },
  ],
};

export const debugPaneDocData: DemoDocData = {
  componentName: "DebugPane",
  routeKey: "ai/debug-pane",
  sourcePath: "src/matter/run/DebugPane.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsB.dpWhen",
    variantGuide: [
      { label: "dir", noteKey: "demo.docsB.dpVarDir" },
      { label: "error", noteKey: "demo.docsB.dpVarError" },
    ],
  },
  api: {
    props: [
      { name: "label", type: "string", defaultValue: "—", required: true, noteKey: "demo.docsB.dpPropLabel" },
      { name: "content", type: "string", defaultValue: "—", required: true, noteKey: "demo.docsB.dpPropContent" },
      { name: "dir", type: '"ltr" | "auto"', defaultValue: '"ltr"', noteKey: "demo.docsB.dpPropDir" },
      { name: "maxH", type: "string", defaultValue: '"max-h-40"', noteKey: "demo.docsB.dpPropMaxH" },
      { name: "error", type: "boolean", defaultValue: "false", noteKey: "demo.docsB.dpPropError" },
      { name: "children", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsB.dpPropChildren" },
    ],
    inheritanceKeys: ["demo.docsB.dpInheritClass"],
  },
  behavior: ["demo.docsB.dpBehPane", "demo.docsB.dpBehCopy", "demo.docsB.dpBehTouch"],
  materials: {
    summaryKey: "demo.docsB.dpMatSummary",
    items: [{ label: "READ_PANE", noteKey: "demo.docsB.dpMatReadPane" }],
    fragments: ["READ_PANE"],
    fragmentsNoteKey: "demo.docsB.dpMatFrag",
  },
  related: [
    { route: "ai/call-row", label: "CallRow", noteKey: "demo.docsB.dpRelCallRow" },
    { route: "ai/run-header", label: "RunHeader", noteKey: "demo.docsB.dpRelRunHeader" },
    { route: "controls/copy-button", label: "CopyButton", noteKey: "demo.docsB.dpRelCopyButton" },
  ],
};
