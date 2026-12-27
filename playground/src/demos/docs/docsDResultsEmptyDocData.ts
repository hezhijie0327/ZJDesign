// Pure serializable DemoDoc data for results/empty-meta in results-empty.tsx.
// Multi-component results bundle documented with NoResults primary API and
// exact parameter/type signatures of sibling components in types.
// Type-only imports only; Node-importable and JSON-serializable.

import type { DemoDocData } from "../../workbench/demoDocTypes.ts";

export const resultsEmptyMetaDocData: DemoDocData = {
  componentName: "NoResults",
  routeKey: "results/empty-meta",
  sourcePath: "src/results/NoResults.tsx",
  importFrom: "@hezhijie0327/zjdesign/results",
  overview: {
    whenToUseKey: "demo.docsD.emptyMeta.when",
    variantGuide: [
      { label: "pageno=1 no infobox", noteKey: "demo.docsD.emptyMeta.varNoResultsFirst" },
      { label: "pageno=1 + infobox", noteKey: "demo.docsD.emptyMeta.varNoResultsInfobox" },
      { label: "pageno > 1 deep empty page", noteKey: "demo.docsD.emptyMeta.varNoResultsLater" },
      { label: "EnginesLine cap & compact", noteKey: "demo.docsD.emptyMeta.varEngines" },
    ],
  },
  api: {
    props: [
      { name: "pageno", type: "number", defaultValue: "—", required: true, noteKey: "demo.docsD.emptyMeta.propPageno" },
      {
        name: "hasInfobox",
        type: "boolean",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsD.emptyMeta.propHasInfobox",
      },
      { name: "onPrev", type: "() => void", defaultValue: "undefined", noteKey: "demo.docsD.emptyMeta.propOnPrev" },
      {
        name: "onFirstPage",
        type: "() => void",
        defaultValue: "undefined",
        noteKey: "demo.docsD.emptyMeta.propOnFirstPage",
      },
    ],
    types: [
      {
        name: "GroupHeader (props)",
        definition: "{ category: string; label: string; count: number; collapsed: boolean; onToggle: () => void }",
      },
      {
        name: "SuggestionsBox / Corrections (props)",
        definition: "{ data: SearchPageData; onSearch: (q: string) => void }",
      },
      {
        name: "EnginesLineProps",
        definition:
          "{ result: ResultItem; leading?: ReactNode; trailing?: ReactNode; swipe?: boolean; compact?: boolean }",
      },
      {
        name: "CardProps",
        definition: "{ result: ResultItem; globals: GlobalData; autoOpenMap?: boolean; eager?: boolean }",
      },
    ],
    inheritanceKeys: ["demo.docsD.emptyMeta.typesBundle"],
  },
  behavior: [
    "demo.docsD.emptyMeta.behSuggestions",
    "demo.docsD.emptyMeta.behSuggestionsBox",
    "demo.docsD.emptyMeta.behGroupHeader",
    "demo.docsD.emptyMeta.behCacheUrl",
    "demo.docsD.emptyMeta.behCachePrecedence",
  ],
  materials: {
    summaryKey: "demo.docsD.emptyMeta.matSummary",
    items: [
      { label: "CARD_FLAT info strip", noteKey: "demo.docsD.emptyMeta.matInfoBar" },
      { label: "CHIP_ACCENT_SOFT vs CHIP_META", noteKey: "demo.docsD.emptyMeta.matChips" },
    ],
    fragments: ["CARD_FLAT", "CHIP_ACCENT_SOFT", "SCROLLBAR_NONE", "CHIP_META", "CHIP_META_IDLE"],
    fragmentsNoteKey: "demo.docsD.emptyMeta.matFrag",
  },
  related: [
    { route: "results/flow", label: "Mixed flow & infinite scroll", noteKey: "demo.docsD.emptyMeta.relFlow" },
    { route: "results/row", label: "Result rows", noteKey: "demo.docsD.emptyMeta.relRow" },
    { route: "results/cards", label: "Result cards", noteKey: "demo.docsD.emptyMeta.relCards" },
    { route: "results/sidebar", label: "Sidebar & debug", noteKey: "demo.docsD.emptyMeta.relSidebar" },
  ],
};
