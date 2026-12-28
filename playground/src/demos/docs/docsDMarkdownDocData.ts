// Pure serializable DemoDoc data for component-role routes in markdown.tsx.
// Type-only imports only; Node-importable and JSON-serializable.
// Syntax guides (navRole=skill) in markdown.tsx are intentionally excluded.

import type { DemoDocData } from "../../workbench/demoDocTypes.ts";

export const markdownDocData: DemoDocData = {
  componentName: "Markdown",
  routeKey: "markdown/markdown",
  sourcePath: "src/markdown/Markdown.tsx",
  importFrom: "@hezhijie0327/zjdesign/markdown",
  overview: {
    whenToUseKey: "demo.docsD.markdown.when",
    variantGuide: [
      { label: 'htmlMode="escape" (default)', noteKey: "demo.docsD.markdown.varEscape" },
      { label: 'htmlMode="allow"', noteKey: "demo.docsD.markdown.varAllow" },
      { label: "lightbox", noteKey: "demo.docsD.markdown.varLightbox" },
      { label: "labels / codeWrap / components", noteKey: "demo.docsD.markdown.varLabelsWrap" },
    ],
  },
  api: {
    props: [
      {
        name: "children",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsD.markdown.propChildren",
      },
      {
        name: "normalize",
        type: "boolean",
        defaultValue: "true",
        noteKey: "demo.docsD.markdown.propNormalize",
      },
      {
        name: "labels",
        type: "MarkdownTableLabels",
        defaultValue: "undefined",
        noteKey: "demo.docsD.markdown.propLabels",
      },
      {
        name: "htmlMode",
        type: '"escape" | "allow"',
        defaultValue: '"escape"',
        noteKey: "demo.docsD.markdown.propHtmlMode",
      },
      {
        name: "components",
        type: "Record<string, (props: Record<string, unknown>) => ReactNode>",
        defaultValue: "undefined",
        noteKey: "demo.docsD.markdown.propComponents",
      },
      {
        name: "lightbox",
        type: "boolean",
        defaultValue: "undefined",
        noteKey: "demo.docsD.markdown.propLightbox",
      },
      {
        name: "lightboxLabels",
        type: "Parameters<typeof LightboxRoot>[0]['labels']",
        defaultValue: "undefined",
        noteKey: "demo.docsD.markdown.propLightboxLabels",
      },
      {
        name: "codeWrap",
        type: "boolean",
        defaultValue: "false",
        noteKey:
          "demo.docsD.markdown.codeWrapProp" in {}
            ? "demo.docsD.markdown.propCodeWrap"
            : "demo.docsD.markdown.propCodeWrap",
      },
      {
        name: "streamChars",
        type: "boolean",
        defaultValue: "false",
        noteKey: "demo.docsD.markdown.propStreamChars",
      },
    ],
    types: [{ name: "MarkdownTableLabels", definition: "{ copyTable?: string; copied?: string }" }],
    inheritanceKeys: ["demo.docsD.markdown.inhStandalone"],
  },
  behavior: [
    "demo.docsD.markdown.behSlug",
    "demo.docsD.markdown.behMath",
    "demo.docsD.markdown.behTableMemo",
    "demo.docsD.markdown.behTableTd",
  ],
  related: [
    { route: "markdown/prose", label: "Prose", noteKey: "demo.docsD.markdown.relProse" },
    { route: "markdown/streamdown", label: "Streamdown", noteKey: "demo.docsD.markdown.relStreamdown" },
    { route: "markdown/tables", label: "Tables & extensions", noteKey: "demo.docsD.markdown.relTables" },
    { route: "markdown/toc", label: "TableOfContents", noteKey: "demo.docsD.markdown.relToc" },
  ],
};

export const streamdownDocData: DemoDocData = {
  componentName: "Streamdown",
  routeKey: "markdown/streamdown",
  sourcePath: "src/markdown/Streamdown.tsx",
  importFrom: "@hezhijie0327/zjdesign/markdown",
  overview: {
    whenToUseKey: "demo.docsD.streamdown.when",
    variantGuide: [
      { label: "settled", noteKey: "demo.docsD.streamdown.varSettled" },
      { label: 'smoothing="balanced"', noteKey: "demo.docsD.streamdown.varBalanced" },
      { label: 'smoothing="silky"', noteKey: "demo.docsD.streamdown.varSilky" },
      { label: 'smoothing="realtime"', noteKey: "demo.docsD.streamdown.varRealtime" },
    ],
  },
  api: {
    props: [
      {
        name: "content",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsD.streamdown.propContent",
      },
      { name: "settled", type: "boolean", defaultValue: "false", noteKey: "demo.docsD.streamdown.propSettled" },
      {
        name: "smoothing",
        type: "SmoothPreset",
        defaultValue: '"balanced"',
        noteKey: "demo.docsD.streamdown.propSmoothing",
      },
      {
        name: "components",
        type: "Record<string, (props: Record<string, unknown>) => ReactNode>",
        defaultValue: "undefined",
        noteKey: "demo.docsD.streamdown.propComponents",
      },
    ],
    types: [
      { name: "SmoothPreset", definition: '"realtime" | "balanced" | "silky"' },
      { name: "StreamdownProps", definition: 'Omit<StreamingMarkdownProps, "normalize">' },
    ],
    inheritanceKeys: ["demo.docsD.streamdown.typeSmooth", "demo.docsD.streamdown.inhStandalone"],
  },
  behavior: [
    "demo.docsD.streamdown.behReveal",
    "demo.docsD.streamdown.behFreeze",
    "demo.docsD.streamdown.behOpenTail",
    "demo.docsD.streamdown.behInlineClose",
    "demo.docsD.streamdown.behCaret",
  ],
  related: [
    {
      route: "markdown/streaming-engine",
      label: "StreamingMarkdown engine",
      noteKey: "demo.docsD.streamdown.relEngine",
    },
    {
      route: "markdown/markdown",
      label: "Markdown",
      noteKey:
        "demo.docsD.markdown.relMarkdownSelf" in {}
          ? "demo.docsD.streamdown.relMarkdown"
          : "demo.docsD.streamdown.relMarkdown",
    },
    {
      route: "markdown/block-islands",
      label: "Markdown blocks & islands",
      noteKey: "demo.docsD.streamdown.relIslands",
    },
    { route: "data/citation", label: "Citation", noteKey: "demo.docsD.streamdown.relCitation" },
  ],
};

export const markdownTableDocData: DemoDocData = {
  componentName: "MarkdownTable",
  routeKey: "markdown/tables",
  sourcePath: "src/markdown/MarkdownTable/MarkdownTable.tsx",
  importFrom: "@hezhijie0327/zjdesign/markdown",
  overview: {
    whenToUseKey: "demo.docsD.table.when",
    variantGuide: [
      { label: "GFM alignment & \\|", noteKey: "demo.docsD.table.varGfm" },
      { label: 'htmlMode="allow" raw table', noteKey: "demo.docsD.table.varRawHtml" },
      { label: "extensions chain", noteKey: "demo.docsD.table.varExtensions" },
      { label: "labels", noteKey: "demo.docsD.table.varLabels" },
    ],
  },
  api: {
    props: [
      {
        name: "labels",
        type: "MarkdownTableLabels",
        defaultValue: "undefined",
        noteKey: "demo.docsD.table.propLabels",
      },
      { name: "node", type: "unknown", defaultValue: "undefined", noteKey: "demo.docsD.table.propNode" },
      { name: "children", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsD.table.propChildren" },
    ],
    types: [{ name: "MarkdownTableLabels", definition: "{ copyTable?: string; copied?: string }" }],
    inheritanceKeys: ["demo.docsD.table.inhStandalone"],
  },
  behavior: [
    "demo.docsD.table.behCopyLazy",
    "demo.docsD.table.behEscape",
    "demo.docsD.table.behCapsule",
    "demo.docsD.table.behEdgeCue",
  ],
  related: [
    { route: "markdown/markdown", label: "Markdown", noteKey: "demo.docsD.table.relMarkdown" },
    { route: "markdown/prose", label: "Prose", noteKey: "demo.docsD.table.relProse" },
    { route: "data/table", label: "Table", noteKey: "demo.docsD.table.relDataTable" },
    { route: "data/comparison-table", label: "ComparisonTable", noteKey: "demo.docsD.table.relComparison" },
  ],
};

export const tocDocData: DemoDocData = {
  componentName: "TableOfContents",
  routeKey: "markdown/toc",
  sourcePath: "src/layout/TableOfContents.tsx",
  importFrom: "@hezhijie0327/zjdesign/layout",
  overview: {
    whenToUseKey: "demo.docsD.toc.when",
    variantGuide: [
      { label: 'variant="rail" (default)', noteKey: "demo.docsD.toc.varRail" },
      { label: 'variant="collapse"', noteKey: "demo.docsD.toc.varCollapse" },
      { label: "label", noteKey: "demo.docsD.toc.varLabel" },
      { label: "extractToc maxDepth", noteKey: "demo.docsD.toc.varExtract" },
    ],
  },
  api: {
    props: [
      { name: "items", type: "TocItem[]", defaultValue: "—", required: true, noteKey: "demo.docsD.toc.propItems" },
      { name: "label", type: "string", defaultValue: "undefined", noteKey: "demo.docsD.toc.propLabel" },
      { name: "variant", type: '"rail" | "collapse"', defaultValue: '"rail"', noteKey: "demo.docsD.toc.propVariant" },
      {
        name: "activeId",
        type: "string | null",
        defaultValue: "undefined",
        noteKey: "demo.docsD.toc.propActiveId",
      },
      {
        name: "onSelect",
        type: "(id: string, event: MouseEvent<HTMLAnchorElement>) => void",
        defaultValue: "undefined",
        noteKey: "demo.docsD.toc.propOnSelect",
      },
    ],
    types: [{ name: "TocItem", definition: "{ id: string; text: string; depth: 2 | 3; href?: string }" }],
    inheritanceKeys: ["demo.docsD.toc.typeTocItem", "demo.docsD.toc.inhStandalone"],
  },
  behavior: ["demo.docsD.toc.behExtract", "demo.docsD.toc.behJump", "demo.docsD.toc.behScrollSpy"],
  materials: {
    summaryKey: "demo.docsD.toc.matSummary",
    items: [{ label: "EYEBROW", noteKey: "demo.docsD.toc.matEyebrow" }],
    fragments: ["EYEBROW"],
    fragmentsNoteKey: "demo.docsD.toc.matFrag",
  },
  related: [
    { route: "markdown/markdown", label: "Markdown", noteKey: "demo.docsD.toc.relMarkdown" },
    { route: "markdown/reader", label: "Reader & TOC", noteKey: "demo.docsD.toc.relReader" },
    { route: "layout/page-frame", label: "Page frame", noteKey: "demo.docsD.toc.relPageFrame" },
    { route: "layout/back-to-top", label: "BackToTop", noteKey: "demo.docsD.toc.relBackToTop" },
  ],
};
