// JSX scenario examples for the 2 component-role routes in markdown-extra.tsx.
// Imported ONLY by playground/src/demos/markdown-extra.tsx.
// Examples deliberately avoid closed Shiki fences / KaTeX math / WebGL / remote
// PlantUML images so specimens render deterministically offline without extra
// network or GPU contexts; heavy/live paths stay in the page Playground.

import { CodeCard, StreamingBlocks, StreamingMarkdown } from "@hezhijie0327/zjdesign/markdown";
import type { ReactNode } from "react";
import type { StringKey } from "../../lib/i18n/en.ts";
import type { DemoDocExample } from "../../workbench/demoDocTypes.ts";

function buildModule(importLines: string[], exportName: string, bodyLines: string[], jsxLines: string[]): string {
  return [
    ...importLines,
    "",
    `export function ${exportName}() {`,
    ...bodyLines.map((line) => `  ${line}`),
    "  return (",
    ...jsxLines.map((line) => `    ${line}`),
    "  );",
    "}",
    "",
  ].join("\n");
}

function docExample(
  id: string,
  filename: string,
  titleKey: StringKey,
  rationaleKey: StringKey,
  code: string,
  specimen: ReactNode,
): DemoDocExample {
  return { id, filename, titleKey, rationaleKey, code, specimen };
}

const OPEN_FENCE_SAMPLE = [
  "## Stream report",
  "",
  "Frozen intro paragraph stays memoized.",
  "",
  "```ts",
  "export const budgetMs = 120;",
].join("\n");

const STREAMING_BLOCKS_OPEN_CODE = buildModule(
  ['import { StreamingBlocks } from "@hezhijie0327/zjdesign/markdown";'],
  "StreamingBlocksOpenFenceExample",
  [`const sample = ${JSON.stringify(OPEN_FENCE_SAMPLE)};`],
  ['<div className="w-full min-w-0">', "<StreamingBlocks content={sample} settled={false} />", "</div>"],
);

const REALTIME_SAMPLE = [
  "## Wire prefix",
  "",
  "Realtime preset emits each **wire chunk** immediately with zero reveal lag while preserving the active caret.",
].join("\n");

const STREAMING_REALTIME_CODE = buildModule(
  ['import { StreamingMarkdown } from "@hezhijie0327/zjdesign/markdown";'],
  "StreamingMarkdownRealtimeExample",
  [`const sample = ${JSON.stringify(REALTIME_SAMPLE)};`],
  [
    '<div className="w-full min-w-0 rounded-field border border-line bg-paper p-4">',
    '<StreamingMarkdown content={sample} smoothing="realtime" />',
    "</div>",
  ],
);

const CODE_READONLY_SAMPLE = [
  "export interface StreamBudget {",
  "  readonly maxLagMs: number;",
  "  readonly tickMs: number;",
  "}",
].join("\n");

const CODE_READONLY_CODE = buildModule(
  ['import { CodeCard } from "@hezhijie0327/zjdesign/markdown";'],
  "CodeCardReadOnlySnippetExample",
  [`const code = ${JSON.stringify(CODE_READONLY_SAMPLE)};`],
  [
    '<div className="w-full min-w-0">',
    '<CodeCard code={code} filename="streamBudget.ts" highlight={false} noCopy />',
    "</div>",
  ],
);

const CODE_WRAP_SAMPLE =
  "const message = 'A long single-line telemetry payload without spaces that would otherwise force horizontal scrolling inside a narrow column';";

const CODE_WRAP_CODE = buildModule(
  ['import { CodeCard } from "@hezhijie0327/zjdesign/markdown";'],
  "CodeCardSoftWrapExample",
  [`const code = ${JSON.stringify(CODE_WRAP_SAMPLE)};`],
  ['<div className="w-full min-w-0 max-w-sm">', '<CodeCard code={code} lang="text" wrap />', "</div>"],
);

export const streamingEngineDocExamples: readonly DemoDocExample[] = [
  docExample(
    "streaming-blocks-open-fence",
    "StreamingBlocksOpenFence.tsx",
    "demo.docsD.engine.exOpenFenceTitle",
    "demo.docsD.engine.exOpenFenceWhy",
    STREAMING_BLOCKS_OPEN_CODE,
    <div className="w-full min-w-0">
      <StreamingBlocks content={OPEN_FENCE_SAMPLE} settled={false} />
    </div>,
  ),
  docExample(
    "streaming-realtime-preset",
    "StreamingMarkdownRealtimePreset.tsx",
    "demo.docsD.engine.exRealtimeTitle",
    "demo.docsD.engine.exRealtimeWhy",
    STREAMING_REALTIME_CODE,
    <div className="w-full min-w-0 rounded-field border border-line bg-paper p-4">
      <StreamingMarkdown content={REALTIME_SAMPLE} smoothing="realtime" />
    </div>,
  ),
];

export const blockIslandsDocExamples: readonly DemoDocExample[] = [
  docExample(
    "codecard-filename-plain-nocopy",
    "CodeCardReadOnlySnippet.tsx",
    "demo.docsD.islands.exReadOnlyTitle",
    "demo.docsD.islands.exReadOnlyWhy",
    CODE_READONLY_CODE,
    <div className="w-full min-w-0">
      <CodeCard code={CODE_READONLY_SAMPLE} filename="streamBudget.ts" highlight={false} noCopy />
    </div>,
  ),
  docExample(
    "codecard-wrap-text",
    "CodeCardSoftWrap.tsx",
    "demo.docsD.islands.exWrapTitle",
    "demo.docsD.islands.exWrapWhy",
    CODE_WRAP_CODE,
    <div className="w-full min-w-0 max-w-sm">
      <CodeCard code={CODE_WRAP_SAMPLE} lang="text" wrap />
    </div>,
  ),
];
