// Pure serializable DemoDoc data for the 2 component-role routes in markdown-extra.tsx.
// Type-only imports only; Node-importable and JSON-serializable.

import type { DemoDocData } from "../../workbench/demoDocTypes.ts";

export const streamingEngineDocData: DemoDocData = {
  componentName: "StreamingMarkdown",
  routeKey: "markdown/streaming-engine",
  sourcePath: "src/markdown/StreamingMarkdown.tsx",
  importFrom: "@hezhijie0327/zjdesign/markdown",
  overview: {
    whenToUseKey: "demo.docsD.engine.when",
    variantGuide: [
      { label: 'smoothing="balanced"', noteKey: "demo.docsD.engine.varBalanced" },
      { label: "StreamingBlocks prefix input", noteKey: "demo.docsD.engine.varBlocks" },
      { label: "showCaret & settled gate", noteKey: "demo.docsD.engine.varCaret" },
      { label: "custom code / pre components", noteKey: "demo.docsD.engine.varCustomCode" },
    ],
  },
  api: {
    props: [
      {
        name: "content",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsD.engine.propContent",
      },
      { name: "settled", type: "boolean", defaultValue: "false", noteKey: "demo.docsD.engine.propSettled" },
      {
        name: "smoothing",
        type: "SmoothPreset",
        defaultValue: '"balanced"',
        noteKey: "demo.docsD.engine.propSmoothing",
      },
      {
        name: "components",
        type: "Record<string, (props: Record<string, unknown>) => ReactNode>",
        defaultValue: "undefined",
        noteKey: "demo.docsD.engine.propComponents",
      },
      {
        name: "normalize",
        type: "boolean",
        defaultValue: "true",
        noteKey: "demo.docsD.engine.propNormalize",
      },
    ],
    types: [
      { name: "SmoothPreset", definition: '"realtime" | "balanced" | "silky"' },
      {
        name: "StreamingBlocksProps",
        definition:
          "{ content: string; settled?: boolean; className?: string; components?: Record<string, (props: Record<string, unknown>) => ReactNode>; normalize?: boolean; showCaret?: boolean }",
      },
    ],
    inheritanceKeys: ["demo.docsD.engine.typeProps", "demo.docsD.engine.inhStandalone"],
  },
  behavior: [
    "demo.docsD.engine.behMathFreeze",
    "demo.docsD.engine.behFenceCustom",
    "demo.docsD.engine.behTailClasses",
    "demo.docsD.engine.behReduced",
  ],
  related: [
    { route: "markdown/streamdown", label: "Streamdown", noteKey: "demo.docsD.engine.relStreamdown" },
    { route: "markdown/markdown", label: "Markdown", noteKey: "demo.docsD.engine.relMarkdown" },
    { route: "markdown/block-islands", label: "Markdown blocks & islands", noteKey: "demo.docsD.engine.relIslands" },
  ],
};

export const blockIslandsDocData: DemoDocData = {
  componentName: "CodeCard",
  routeKey: "markdown/block-islands",
  sourcePath: "src/markdown/CodeCard.tsx",
  importFrom: "@hezhijie0327/zjdesign/markdown",
  overview: {
    whenToUseKey: "demo.docsD.islands.when",
    variantGuide: [
      { label: "highlight", noteKey: "demo.docsD.islands.varHighlight" },
      { label: "wrap", noteKey: "demo.docsD.islands.varWrap" },
      { label: "filename / noCopy", noteKey: "demo.docsD.islands.varFilename" },
      { label: "sibling islands", noteKey: "demo.docsD.islands.varIslands" },
    ],
  },
  api: {
    props: [
      { name: "code", type: "string", defaultValue: "—", required: true, noteKey: "demo.docsD.islands.propCode" },
      { name: "lang", type: "string", defaultValue: '""', noteKey: "demo.docsD.islands.propLang" },
      { name: "highlight", type: "boolean", defaultValue: "true", noteKey: "demo.docsD.islands.propHighlight" },
      { name: "filename", type: "string", defaultValue: "undefined", noteKey: "demo.docsD.islands.propFilename" },
      { name: "noCopy", type: "boolean", defaultValue: "false", noteKey: "demo.docsD.islands.propNoCopy" },
      { name: "wrap", type: "boolean", defaultValue: "false", noteKey: "demo.docsD.islands.propWrap" },
    ],
    types: [
      {
        name: "MermaidBlockProps",
        definition:
          "{ chart: string; lightbox?: boolean; label?: string; isDark?: () => boolean; fileName?: string; copyable?: boolean; fullFeatured?: boolean; defaultExpand?: boolean; zoomable?: boolean; bare?: boolean; className?: string }",
      },
      { name: "GeoBlockProps", definition: "{ code: string; lang: string }" },
      { name: "PlantUmlBlockProps", definition: "{ code: string; label?: ReactNode }" },
      { name: "StlBlockProps", definition: "{ code: string }" },
    ],
    inheritanceKeys: [
      "demo.docsD.islands.typeMermaid",
      "demo.docsD.islands.typeGeo",
      "demo.docsD.islands.typePlant",
      "demo.docsD.islands.typeStl",
      "demo.docsD.islands.inhStandalone",
    ],
  },
  behavior: [
    "demo.docsD.islands.behGeometry",
    "demo.docsD.islands.behHighlighter",
    "demo.docsD.islands.behMermaidGeo",
    "demo.docsD.islands.behPlantStl",
    "demo.docsD.islands.behPeer",
  ],
  related: [
    { route: "data/highlighter", label: "Highlighter", noteKey: "demo.docsD.islands.relHighlighter" },
    { route: "markdown/markdown", label: "Markdown", noteKey: "demo.docsD.islands.relMarkdown" },
    { route: "markdown/streaming-engine", label: "StreamingMarkdown engine", noteKey: "demo.docsD.islands.relEngine" },
    { route: "media/model-viewer", label: "ModelViewer", noteKey: "demo.docsD.islands.relModel" },
  ],
};
