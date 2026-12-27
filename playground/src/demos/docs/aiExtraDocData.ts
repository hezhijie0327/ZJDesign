// Pure serializable documentation data for ai-extra.tsx component routes.
// All runtime imports in examples live in aiExtraExamples.tsx from /ai or main ".".
// Type-only imports only here — Node-importable and JSON-serializable.

import type { DemoDocData } from "../../workbench/demoDocTypes.ts";

export const clarifyPartsDocData = {
  componentName: "ClarifyGate",
  routeKey: "ai/clarify-parts",
  sourcePath: "src/ai/clarify/ClarifyGate.tsx",
  importFrom: "@hezhijie0327/zjdesign/ai",
  overview: {
    whenToUseKey: "demo.docsC.cpWhen",
    variantGuide: [
      { label: "ClarifyGate", noteKey: "demo.docsC.cpVarGate" },
      { label: "AnswerValue", noteKey: "demo.docsC.cpVarAnswerValue" },
      { label: "SourceFavicon / CopyValue / BodyRow / DirectoryGrid", noteKey: "demo.docsC.cpVarSmall" },
      { label: "AiSearchSourcesSkeleton vs AiSearchSources", noteKey: "demo.docsC.cpVarSources" },
    ],
  },
  api: {
    props: [
      {
        name: "ask",
        type: "{ intro: string; questions: AiAskQuestion[] } | null",
        typeDetail: 'AiAskQuestion = { q: string; type: "single" | "multi"; options: string[] }',
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.cpPropAsk",
      },
      {
        name: "open",
        type: "boolean",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.cpPropOpen",
      },
      {
        name: "onSubmit",
        type: "(text: string | null) => void",
        defaultValue: "—",
        noteKey: "demo.docsC.cpPropOnSubmit",
      },
    ],
    inheritanceKeys: ["demo.docsC.cpInherit"],
  },
  behavior: [
    "demo.docsC.cpBehGateFormDialog",
    "demo.docsC.cpBehNullOnEmptyConfirm",
    "demo.docsC.cpBehResetKey",
    "demo.docsC.cpBehSelectionModes",
    "demo.docsC.cpBehAnswerValueBranches",
    "demo.docsC.cpBehAnswerValueProbRow",
    "demo.docsC.cpBehSourceFaviconCollision",
    "demo.docsC.cpBehSmallParts",
    "demo.docsC.cpBehDirectoryTrailingZero",
    "demo.docsC.cpBehSourcesVsSkeleton",
  ],
  materials: {
    summaryKey: "demo.docsC.cpMatSummary",
    items: [
      { label: "CHIP_OUTLINE option chips", noteKey: "demo.docsC.cpMatChip" },
      { label: "SURFACE_CELL boxes", noteKey: "demo.docsC.cpMatSurfaceCell" },
      { label: "FormDialog / Modal paper shell", noteKey: "demo.docsC.cpMatModal" },
    ],
    fragments: ["CHIP_OUTLINE", "CHIP_OUTLINE_ACTIVE", "CHIP_OUTLINE_IDLE", "SURFACE_CELL"],
    fragmentsNoteKey: "demo.docsC.cpMatFragNote",
  },
  related: [
    { route: "ai/sources", label: "Sources rail", noteKey: "demo.docsC.relSourcesRail" },
    { route: "feedback/form-dialog", label: "FormDialog", noteKey: "demo.docsC.relFormDialog" },
    { route: "ai/tool-views", label: "Tool result views", noteKey: "demo.docsC.relToolViews" },
  ],
} satisfies DemoDocData;

export const browsePartsDocData = {
  componentName: "Browser browse-tool & mirror parts",
  routeKey: "ai/browse-parts",
  importFrom: "@hezhijie0327/zjdesign/ai",
  overview: {
    whenToUseKey: "demo.docsC.bpWhen",
    variantGuide: [
      { label: "LocationLine / BrowserOutline / TabStripView", noteKey: "demo.docsC.bpVarReadout" },
      { label: "MultiSteps", noteKey: "demo.docsC.bpVarMulti" },
      { label: "PageTabs / BrowserToolbar / SessionMenu", noteKey: "demo.docsC.bpVarChrome" },
      { label: "FrameImage / ActionMark / FramePlaceholder / BrowserLightbox", noteKey: "demo.docsC.bpVarStage" },
    ],
  },
  behavior: [
    "demo.docsC.bpBehTranslateAndTransport",
    "demo.docsC.bpBehTypeExports",
    "demo.docsC.bpBehOutlineRefsGuard",
    "demo.docsC.bpBehOutlineRendering",
    "demo.docsC.bpBehLocationOutbound",
    "demo.docsC.bpBehTabStripPassive",
    "demo.docsC.bpBehMultiStepsNull",
    "demo.docsC.bpBehMultiStepsData",
    "demo.docsC.bpBehPageTabsIndex",
    "demo.docsC.bpBehToolbarUrlSafety",
    "demo.docsC.bpBehFrameImageSrc",
    "demo.docsC.bpBehFrameOverlayFallback",
    "demo.docsC.bpBehActionMarkPk",
    "demo.docsC.bpBehActionMarkGeometry",
    "demo.docsC.bpBehLightboxTabIsSession",
    "demo.docsC.bpBehLightboxEscapeAndInput",
    "demo.docsC.bpBehSessionMenu",
  ],
  materials: {
    summaryKey: "demo.docsC.bpMatSummary",
    items: [
      { label: "READ_PANE (BrowserOutline)", noteKey: "demo.docsC.bpMatReadPane" },
      { label: "SURFACE_CELL (LocationLine)", noteKey: "demo.docsC.bpMatSurfaceCell" },
      { label: "TOOLBAR + ICON_BTN immersive glass", noteKey: "demo.docsC.bpMatToolbar" },
    ],
    fragments: ["READ_PANE", "SURFACE_CELL", "TOOLBAR"],
    fragmentsNoteKey: "demo.docsC.bpMatFragNote",
  },
  related: [
    { route: "media/monitor-frame", label: "MonitorFrame", noteKey: "demo.docsC.relMonitorFrame" },
    { route: "ai/tool-views", label: "Tool result views", noteKey: "demo.docsC.relToolViews" },
    { route: "controls/search-box", label: "SearchBox", noteKey: "demo.docsC.relSearchBox" },
  ],
} satisfies DemoDocData;

export const aiDocumentsDocData = {
  componentName: "ReportPaper",
  routeKey: "ai/documents",
  sourcePath: "src/ai/render/report/ReportPaper.tsx",
  importFrom: "@hezhijie0327/zjdesign/ai",
  overview: {
    whenToUseKey: "demo.docsC.aiDocWhen",
    variantGuide: [
      { label: "ReportPaper (shell + postmark)", noteKey: "demo.docsC.aiDocVarReport" },
      { label: "MarkdownAnswer (unframed stream)", noteKey: "demo.docsC.aiDocVarMarkdown" },
      { label: "DocumentView (sectioned report)", noteKey: "demo.docsC.aiDocVarDocument" },
      { label: "DeckView / AnswerGallery", noteKey: "demo.docsC.aiDocVarDeckGallery" },
    ],
  },
  api: {
    props: [
      {
        name: "title",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.rpPropTitle",
      },
      {
        name: "children",
        type: "ReactNode",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.rpPropChildren",
      },
      {
        name: "settled",
        type: "boolean",
        defaultValue: "false",
        noteKey: "demo.docsC.rpPropSettled",
      },
      {
        name: "stampDate",
        type: "string | number | null",
        defaultValue: "—",
        noteKey: "demo.docsC.rpPropStampDate",
      },
      {
        name: "stampLabel",
        type: "string",
        defaultValue: "—",
        noteKey: "demo.docsC.rpPropStampLabel",
      },
      {
        name: "subtitle",
        type: "string",
        defaultValue: "—",
        noteKey: "demo.docsC.rpPropSubtitle",
      },
      {
        name: "eyebrow",
        type: "string",
        defaultValue: "—",
        noteKey: "demo.docsC.rpPropEyebrow",
      },
      {
        name: "metaLine",
        type: "ReactNode",
        defaultValue: "—",
        noteKey: "demo.docsC.rpPropMetaLine",
      },
      {
        name: "footer",
        type: "ReactNode",
        defaultValue: "—",
        noteKey: "demo.docsC.rpPropFooter",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "—",
        noteKey: "demo.docsC.rpPropClassName",
      },
    ],
    inheritanceKeys: ["demo.docsC.rpInherit"],
  },
  behavior: [
    "demo.docsC.rpBehStampGate",
    "demo.docsC.rpBehStampDateFormats",
    "demo.docsC.rpBehProseRoot",
    "demo.docsC.mdAnsBehPropsAndDefaults",
    "demo.docsC.mdAnsBehSmoothing",
    "demo.docsC.mdAnsBehCiteToLinks",
    "demo.docsC.mdAnsBehNoLocalMap",
    "demo.docsC.mdAnsBehMetaResolution",
    "demo.docsC.mdAnsBehGalleriesAndLightbox",
    "demo.docsC.docViewBehPropsAndRawMd",
    "demo.docsC.docViewBehSectionStates",
    "demo.docsC.docViewBehThinkFold",
    "demo.docsC.deckViewBehPropsAndCompile",
    "demo.docsC.deckViewBehCitationsAndPrint",
    "demo.docsC.deckViewBehFallback",
    "demo.docsC.galleryBehItemAndCallback",
    "demo.docsC.galleryBehBuiltInViewer",
  ],
  materials: {
    summaryKey: "demo.docsC.aiDocMatSummary",
    items: [
      { label: "PAPER_CARD", noteKey: "demo.docsC.aiDocMatPaperCard" },
      { label: ".zjs-prose root", noteKey: "demo.docsC.aiDocMatProse" },
      { label: "META_TOGGLE + SHIMMER_TEXT think fold", noteKey: "demo.docsC.aiDocMatThink" },
    ],
    fragments: ["PAPER_CARD", "EYEBROW", "META_TOGGLE", "SHIMMER_TEXT"],
    fragmentsNoteKey: "demo.docsC.aiDocMatFragNote",
  },
  related: [
    { route: "markdown/streaming-engine", label: "StreamingMarkdown engine", noteKey: "demo.docsC.relStreamingEngine" },
    { route: "markdown/markdown", label: "Markdown", noteKey: "demo.docsC.relMarkdown" },
    { route: "ai/sources", label: "Sources rail", noteKey: "demo.docsC.relSourcesRail" },
  ],
} satisfies DemoDocData;
