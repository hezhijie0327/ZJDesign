// Pure serializable documentation data for results.tsx component routes.
// All exports come from @hezhijie0327/zjdesign/results (never root ".").
// Type-only imports only — Node-importable and JSON-serializable.

import type { DemoDocData } from "../../workbench/demoDocTypes.ts";

export const resultsRowDocData = {
  componentName: "ResultRow",
  routeKey: "results/row",
  sourcePath: "src/results/ResultRow.tsx",
  importFrom: "@hezhijie0327/zjdesign/results",
  overview: {
    whenToUseKey: "demo.docsC.rRowWhen",
    variantGuide: [
      { label: "ResultRow (wrapper)", noteKey: "demo.docsC.rRowVarWrapper" },
      { label: "DefaultCard (CardProps)", noteKey: "demo.docsC.rRowVarCard" },
      { label: "selected", noteKey: "demo.docsC.rRowVarSelected" },
      { label: "iframe_src / audio_src", noteKey: "demo.docsC.rRowVarEmbed" },
    ],
  },
  api: {
    props: [
      {
        name: "index",
        type: "number",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.rRowPropIndex",
      },
      {
        name: "selected",
        type: "boolean",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.rRowPropSelected",
      },
      {
        name: "children",
        type: "ReactNode",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.rRowPropChildren",
      },
    ],
    inheritanceKeys: ["demo.docsC.rRowInherit"],
  },
  behavior: [
    "demo.docsC.rRowBehInlineProps",
    "demo.docsC.rRowBehCardProps",
    "demo.docsC.rRowBehResultItemWire",
    "demo.docsC.rRowBehTextCardShell",
    "demo.docsC.rRowBehThumbAndEmbed",
  ],
  materials: {
    summaryKey: "demo.docsC.rRowMatSummary",
    items: [
      { label: "CARD_FLAT via RESULT_CARD", noteKey: "demo.docsC.rRowMatShell" },
      { label: "selected ring", noteKey: "demo.docsC.rRowMatSelected" },
      { label: "CHIP_META_OUTLINE embed chip", noteKey: "demo.docsC.rRowMatChip" },
    ],
    fragments: ["CARD_FLAT", "CHIP_META_OUTLINE"],
    fragmentsNoteKey: "demo.docsC.rRowMatFragNote",
  },
  related: [
    { route: "results/cards", label: "Result cards", noteKey: "demo.docsC.relResultCardsScene" },
    { route: "results/flow", label: "Mixed flow & infinite scroll", noteKey: "demo.docsC.relResultsFlow" },
    { route: "results/view-layouts", label: "ResultsView & layouts", noteKey: "demo.docsC.relViewLayouts" },
  ],
} satisfies DemoDocData;

export const resultsFlowDocData = {
  componentName: "InfiniteScrollSentinel",
  routeKey: "results/flow",
  sourcePath: "src/results/InfiniteScrollSentinel.tsx",
  importFrom: "@hezhijie0327/zjdesign/results",
  overview: {
    whenToUseKey: "demo.docsC.rFlowWhen",
    variantGuide: [
      { label: "MixedFlow (autoOpenMap required)", noteKey: "demo.docsC.rFlowVarMixed" },
      { label: "CardList + entriesOf", noteKey: "demo.docsC.rFlowVarCardList" },
      { label: "InfiniteScrollSentinel", noteKey: "demo.docsC.rFlowVarSentinel" },
    ],
  },
  api: {
    props: [
      {
        name: "onNext",
        type: "() => void",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.sentPropOnNext",
      },
      {
        name: "loading",
        type: "boolean",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.sentPropLoading",
      },
      {
        name: "error",
        type: "boolean",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.sentPropError",
      },
      {
        name: "hasMore",
        type: "boolean",
        defaultValue: "true",
        noteKey: "demo.docsC.sentPropHasMore",
      },
    ],
    inheritanceKeys: ["demo.docsC.sentInherit"],
  },
  behavior: [
    "demo.docsC.sentBehPrecedence",
    "demo.docsC.sentBehAutoObserve",
    "demo.docsC.sentBehWrapperStable",
    "demo.docsC.rFlowBehMixedCategories",
    "demo.docsC.rFlowBehMixedSwitch",
    "demo.docsC.rFlowBehCardListKeys",
    "demo.docsC.rFlowBehEntriesOf",
  ],
  materials: {
    summaryKey: "demo.docsC.rFlowMatSummary",
    items: [
      { label: "OUTLINE_PILL", noteKey: "demo.docsC.rFlowMatPill" },
      { label: "CHIP_OUTLINE_SM strip toggle", noteKey: "demo.docsC.rFlowMatStripChip" },
    ],
    fragments: ["OUTLINE_PILL", "CHIP_OUTLINE_SM"],
    fragmentsNoteKey: "demo.docsC.rFlowMatFragNote",
  },
  related: [
    { route: "results/row", label: "Result rows", noteKey: "demo.docsC.relResultRowsScene" },
    { route: "results/view-layouts", label: "ResultsView & layouts", noteKey: "demo.docsC.relViewLayouts" },
    { route: "results/empty-meta", label: "Empty states & suggestions", noteKey: "demo.docsC.relEmptyMeta" },
  ],
} satisfies DemoDocData;

export const resultCardsDocData = {
  componentName: "PaperCard",
  routeKey: "results/cards",
  sourcePath: "src/results/cardParts.tsx",
  importFrom: "@hezhijie0327/zjdesign/results",
  overview: {
    whenToUseKey: "demo.docsC.rCardsWhen",
    variantGuide: [
      { label: "PaperCard", noteKey: "demo.docsC.rCardsVarPaper" },
      { label: "VideoCard", noteKey: "demo.docsC.rCardsVarVideo" },
      { label: "ProductCard", noteKey: "demo.docsC.rCardsVarProduct" },
      { label: "shared CardProps", noteKey: "demo.docsC.rCardsVarCardProps" },
    ],
  },
  api: {
    props: [
      {
        name: "result",
        type: "ResultItem",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.rCardsPropResult",
      },
      {
        name: "globals",
        type: "GlobalData",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.rCardsPropGlobals",
      },
      {
        name: "eager",
        type: "boolean",
        defaultValue: "—",
        noteKey: "demo.docsC.rCardsPropEager",
      },
      {
        name: "autoOpenMap",
        type: "boolean",
        defaultValue: "—",
        noteKey: "demo.docsC.rCardsPropAutoOpenMap",
      },
    ],
    inheritanceKeys: ["demo.docsC.rCardsInherit"],
  },
  behavior: [
    "demo.docsC.rCardsBehPaperMeta",
    "demo.docsC.rCardsBehPaperChips",
    "demo.docsC.rCardsBehVideoIframe",
    "demo.docsC.rCardsBehVideoModes",
    "demo.docsC.rCardsBehProductMeta",
    "demo.docsC.rCardsBehSnippetFallbacks",
  ],
  materials: {
    summaryKey: "demo.docsC.rCardsMatSummary",
    items: [
      { label: "META_ROW_SWIPE", noteKey: "demo.docsC.rCardsMatSwipe" },
      { label: "CHIP_META_ACCENT + CHIP_META_OUTLINE", noteKey: "demo.docsC.rCardsMatChips" },
      { label: "TILE_ACTION_DARK", noteKey: "demo.docsC.rCardsMatPlayDisc" },
    ],
    fragments: ["META_ROW_SWIPE", "CHIP_META_ACCENT", "CHIP_META_OUTLINE", "TILE_ACTION_DARK"],
    fragmentsNoteKey: "demo.docsC.rCardsMatFragNote",
  },
  related: [
    { route: "results/row", label: "Result rows", noteKey: "demo.docsC.relResultRowsScene" },
    { route: "results/card-gallery", label: "Specialized result cards", noteKey: "demo.docsC.relCardGallery" },
    { route: "results/tile-anatomy", label: "Tile & card parts anatomy", noteKey: "demo.docsC.relTileAnatomy" },
  ],
} satisfies DemoDocData;

export const infoboxDocData = {
  componentName: "Infobox",
  routeKey: "results/infobox",
  sourcePath: "src/results/Infobox.tsx",
  importFrom: "@hezhijie0327/zjdesign/results",
  overview: {
    whenToUseKey: "demo.docsC.infoWhen",
    variantGuide: [
      { label: "infobox.img_src", noteKey: "demo.docsC.infoVarImage" },
      { label: "attributes with image_src", noteKey: "demo.docsC.infoVarAttrImages" },
      { label: "urls + related_topics", noteKey: "demo.docsC.infoVarLinksPills" },
      { label: "sourceKey", noteKey: "demo.docsC.infoVarSourceKey" },
    ],
  },
  api: {
    props: [
      {
        name: "infobox",
        type: "InfoboxData",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.infoPropInfobox",
      },
      {
        name: "globals",
        type: "GlobalData",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.infoPropGlobals",
      },
      {
        name: "onSearch",
        type: "(q: string) => void",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.infoPropOnSearch",
      },
      {
        name: "sourceKey",
        type: "string",
        defaultValue: "—",
        noteKey: "demo.docsC.infoPropSourceKey",
      },
    ],
    inheritanceKeys: ["demo.docsC.infoInherit"],
  },
  behavior: [
    "demo.docsC.infoBehSelfFramed",
    "demo.docsC.infoBehWireRequired",
    "demo.docsC.infoBehClamp288",
    "demo.docsC.infoBehFiguresLightbox",
    "demo.docsC.infoBehLinksAndSearch",
    "demo.docsC.infoBehNoExampleReason",
  ],
  materials: {
    summaryKey: "demo.docsC.infoMatSummary",
    items: [
      { label: "PAPER_CARD", noteKey: "demo.docsC.infoMatPaper" },
      { label: "aspect-phi + ImageOff fallback", noteKey: "demo.docsC.infoMatPhi" },
    ],
    fragments: ["PAPER_CARD"],
    fragmentsNoteKey: "demo.docsC.infoMatFragNote",
  },
  related: [
    { route: "results/sidebar", label: "Sidebar & debug", noteKey: "demo.docsC.relResultsSidebar" },
    { route: "results/answers", label: "Answers", noteKey: "demo.docsC.relResultsAnswers" },
    { route: "media/lightbox-direct", label: "Lightbox & LightboxViewer", noteKey: "demo.docsC.relLightboxDirect" },
  ],
} satisfies DemoDocData;

export const resultsAnswersDocData = {
  componentName: "CalculatorAnswer",
  routeKey: "results/answers",
  sourcePath: "src/results/answers/CalculatorAnswer.tsx",
  importFrom: "@hezhijie0327/zjdesign/results",
  overview: {
    whenToUseKey: "demo.docsC.ansWhen",
    variantGuide: [
      { label: "Answers (framed owner)", noteKey: "demo.docsC.ansVarAnswers" },
      { label: "AnswerSurface (unframed)", noteKey: "demo.docsC.ansVarSurface" },
      { label: "DirectAnswerCard (own frame)", noteKey: "demo.docsC.ansVarDirectCard" },
      { label: "CalculatorAnswer framed", noteKey: "demo.docsC.ansVarCalcFramed" },
    ],
  },
  api: {
    props: [
      {
        name: "calc",
        type: "CalculationAnswer",
        typeDetail: '{ expr: string; value: number } (CalculatorAnswerProps["calc"])',
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.ansPropCalc",
      },
      {
        name: "framed",
        type: "boolean",
        defaultValue: "true",
        noteKey: "demo.docsC.ansPropFramed",
      },
    ],
    inheritanceKeys: ["demo.docsC.ansInherit"],
  },
  behavior: [
    "demo.docsC.ansBehFramingTruth",
    "demo.docsC.ansBehTierSizes",
    "demo.docsC.ansBehWeatherMerge",
    "demo.docsC.ansBehSurfaceDispatch",
    "demo.docsC.ansBehStockLocaleAndPercent",
    "demo.docsC.ansBehUnitConverter",
    "demo.docsC.ansBehTranslations",
    "demo.docsC.ansBehWeatherLeaf",
    "demo.docsC.ansBehDirectCardCanonical",
  ],
  materials: {
    summaryKey: "demo.docsC.ansMatSummary",
    items: [
      { label: "answerShellClass / ANSWER_CARD (local)", noteKey: "demo.docsC.ansMatCard" },
      { label: "ANSWER_CELL (exported from /results, not styles)", noteKey: "demo.docsC.ansMatCell" },
      { label: "META + PRESS (fragments.ts)", noteKey: "demo.docsC.ansMatCalcFr" },
    ],
    fragments: ["META", "PRESS"],
    fragmentsNoteKey: "demo.docsC.ansMatFragNote",
  },
  related: [
    { route: "ai/tool-views", label: "Tool result views", noteKey: "demo.docsC.relToolViewsDirect" },
    { route: "ai/sources", label: "Sources rail", noteKey: "demo.docsC.relSourcesRail" },
    { route: "results/infobox", label: "Infobox", noteKey: "demo.docsC.relInfoboxComp" },
  ],
} satisfies DemoDocData;

export const resultsSidebarDocData = {
  componentName: "DebugPanels",
  routeKey: "results/sidebar",
  sourcePath: "src/results/DebugPanels.tsx",
  importFrom: "@hezhijie0327/zjdesign/results",
  overview: {
    whenToUseKey: "demo.docsC.sideWhen",
    variantGuide: [
      { label: "Sidebar (shareUrl + onSearch)", noteKey: "demo.docsC.sideVarSidebar" },
      { label: "DebugPanels (searchUrl + open?)", noteKey: "demo.docsC.sideVarDebug" },
      { label: "SearchPageData wire", noteKey: "demo.docsC.sideVarWire" },
    ],
  },
  behavior: [
    "demo.docsC.sideBehPropContrast",
    "demo.docsC.sideBehSidebarBody",
    "demo.docsC.sideBehPostUrlBox",
    "demo.docsC.sideBehInitialOpenPanel",
    "demo.docsC.sideBehMetaLabels",
    "demo.docsC.sideBehExportClick",
    "demo.docsC.sideBehEnginesPanel",
    "demo.docsC.sideBehSearchPageRequired",
  ],
  materials: {
    summaryKey: "demo.docsC.sideMatSummary",
    items: [
      { label: "CARD_FLAT", noteKey: "demo.docsC.sideMatCardFlat" },
      { label: "META_TOGGLE + ICON_TILE_SOFT", noteKey: "demo.docsC.sideMatToggle" },
      { label: "SCROLLBAR_NONE meta row", noteKey: "demo.docsC.sideMatScroll" },
    ],
    fragments: ["CARD_FLAT", "META_TOGGLE", "ICON_TILE_SOFT", "META", "PILL", "SCROLLBAR_NONE"],
    fragmentsNoteKey: "demo.docsC.sideMatFragNote",
  },
  related: [
    { route: "results/infobox", label: "Infobox", noteKey: "demo.docsC.relInfoboxComp" },
    { route: "results/flow", label: "Mixed flow & infinite scroll", noteKey: "demo.docsC.relResultsFlow" },
    { route: "data/meter", label: "Meter", noteKey: "demo.docsC.relMeter" },
  ],
} satisfies DemoDocData;

export const imageResultsGridDocData = {
  componentName: "ImageResultsGrid",
  routeKey: "results/image-grid",
  sourcePath: "src/results/image/ImageResultsGrid.tsx",
  importFrom: "@hezhijie0327/zjdesign/results",
  overview: {
    whenToUseKey: "demo.docsC.imgGridWhen",
    variantGuide: [
      { label: 'layout="grid" (default)', noteKey: "demo.docsC.imgGridVarGrid" },
      { label: 'layout="strip"', noteKey: "demo.docsC.imgGridVarStrip" },
      { label: "internal ImageLightbox", noteKey: "demo.docsC.imgGridVarLightbox" },
    ],
  },
  api: {
    props: [
      {
        name: "results",
        type: "ResultItem[]",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.imgGridPropResults",
      },
      {
        name: "layout",
        type: '"grid" | "strip"',
        defaultValue: '"grid"',
        noteKey: "demo.docsC.imgGridPropLayout",
      },
    ],
    inheritanceKeys: ["demo.docsC.imgGridInherit"],
  },
  behavior: [
    "demo.docsC.imgGridBehFilterFirst",
    "demo.docsC.imgGridBehContainerGrid",
    "demo.docsC.imgGridBehCaptions",
    "demo.docsC.imgGridBehStrip",
    "demo.docsC.imgGridBehFailedCount",
    "demo.docsC.imgGridBehInternalDesk",
  ],
  materials: {
    summaryKey: "demo.docsC.imgGridMatSummary",
    items: [
      { label: "surface-2 borderless tiles", noteKey: "demo.docsC.imgGridMatTile" },
      { label: "over-media caption scrim", noteKey: "demo.docsC.imgGridMatScrim" },
      { label: "SCROLLBAR_NONE strip", noteKey: "demo.docsC.imgGridMatStrip" },
    ],
    fragments: ["SCROLLBAR_NONE"],
    fragmentsNoteKey: "demo.docsC.imgGridMatFragNote",
  },
  related: [
    { route: "results/view-layouts", label: "ResultsView & layouts", noteKey: "demo.docsC.relViewLayouts" },
    { route: "media/lightbox-direct", label: "Lightbox & LightboxViewer", noteKey: "demo.docsC.relLightboxDirect" },
    { route: "results/card-gallery", label: "Specialized result cards", noteKey: "demo.docsC.relCardGallery" },
  ],
} satisfies DemoDocData;
