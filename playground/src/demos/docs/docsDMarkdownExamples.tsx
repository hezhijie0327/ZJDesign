// JSX scenario examples for component-role routes in markdown.tsx.
// Imported ONLY by playground/src/demos/markdown.tsx (never by skill routes, App or HomePage).
// Code strings are generated deterministically from shared constants so escaping
// is exact and every emitted module has complete imports and one export function.

import { TableOfContents } from "@hezhijie0327/zjdesign/layout";
import { extractToc, Markdown, MarkdownTable, Streamdown } from "@hezhijie0327/zjdesign/markdown";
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

/* ── Markdown (2 examples) ─────────────────────────────────────────────── */

const HTML_POLICY_SAMPLE = "Inline **bold**, `code` and trusted <u>underline</u> or <mark>mark</mark> HTML.";

const MARKDOWN_HTML_CODE = buildModule(
  ['import { Markdown } from "@hezhijie0327/zjdesign/markdown";'],
  "MarkdownRawHtmlPolicyExample",
  [`const sample = ${JSON.stringify(HTML_POLICY_SAMPLE)};`],
  [
    '<div className="grid grid-cols-1 w-full min-w-0 gap-4 sm:grid-cols-2">',
    '<div className="min-w-0 rounded-field border border-line bg-paper p-3">',
    '<p className="mb-2 font-mono text-xs text-ink-3">{"htmlMode default: escape"}</p>',
    "<Markdown>{sample}</Markdown>",
    "</div>",
    '<div className="min-w-0 rounded-field border border-line bg-paper p-3">',
    '<p className="mb-2 font-mono text-xs text-ink-3">{"htmlMode: allow (trusted)"}</p>',
    '<Markdown htmlMode="allow">{sample}</Markdown>',
    "</div>",
    "</div>",
  ],
);

const TABLE_LABELS_SAMPLE = "| Field | Type |\n| :--- | ---: |\n| width \\| height | 16:9 |\n| **accent** | amber |";

const MARKDOWN_TABLE_LABELS_CODE = buildModule(
  ['import { Markdown } from "@hezhijie0327/zjdesign/markdown";'],
  "MarkdownTableLabelsWrapExample",
  [`const sample = ${JSON.stringify(TABLE_LABELS_SAMPLE)};`],
  [
    '<div className="w-full min-w-0">',
    '<Markdown codeWrap labels={{ copyTable: "Copy table markdown", copied: "Copied as markdown" }}>{sample}</Markdown>',
    "</div>",
  ],
);

/* ── Streamdown (2 examples) ───────────────────────────────────────────── */

const STREAM_SETTLED_SAMPLE = [
  "## Release summary",
  "",
  "The **Streamdown** preset keeps `code` verbatim and normalizes emphasis spacing.",
  "",
  "- Completed blocks freeze and never re-parse",
  "- One active caret only while unsettled",
  "",
  "> See [CommonMark](https://commonmark.org) for inline rules.",
].join("\n");

const STREAM_OPEN_SAMPLE = [
  "## Streaming note",
  "",
  "Incremental blocks stay **frozen while the tail soft-closes",
].join("\n");

const STREAMDOWN_SETTLED_CODE = buildModule(
  ['import { Streamdown } from "@hezhijie0327/zjdesign/markdown";'],
  "StreamdownSettledAnswerExample",
  [`const sample = ${JSON.stringify(STREAM_SETTLED_SAMPLE)};`],
  [
    '<div className="w-full min-w-0 rounded-field border border-line bg-paper p-4">',
    "<Streamdown content={sample} settled />",
    "</div>",
  ],
);

const STREAMDOWN_OPEN_CODE = buildModule(
  ['import { Streamdown } from "@hezhijie0327/zjdesign/markdown";'],
  "StreamdownOpenTailExample",
  [`const sample = ${JSON.stringify(STREAM_OPEN_SAMPLE)};`],
  [
    '<div className="w-full min-w-0 rounded-field border border-line bg-paper p-4">',
    '<Streamdown content={sample} smoothing="balanced" settled={false} />',
    "</div>",
  ],
);

/* ── MarkdownTable (2 examples) ────────────────────────────────────────── */

const MARKDOWN_TABLE_STANDALONE_CODE = buildModule(
  ['import { MarkdownTable } from "@hezhijie0327/zjdesign/markdown";'],
  "MarkdownTableStandaloneExample",
  [],
  [
    '<div className="w-full min-w-0 pt-8">',
    '<MarkdownTable labels={{ copyTable: "Copy table GFM", copied: "Table copied" }}>',
    "<thead>",
    '<tr><th>Mode</th><th className="text-right">Latency</th></tr>',
    "</thead>",
    "<tbody>",
    "<tr><td>Edge</td><td>12 ms</td></tr>",
    "<tr><td>Origin</td><td>80 ms</td></tr>",
    "</tbody>",
    "</MarkdownTable>",
    "</div>",
  ],
);

const TABLE_GFM_SAMPLE = "| Align | Value |\n| :--- | ---: |\n| left | 42 |\n| center | 7 |";

const MARKDOWN_TABLE_FROM_MD_CODE = buildModule(
  ['import { Markdown } from "@hezhijie0327/zjdesign/markdown";'],
  "MarkdownTableFromMarkdownExample",
  [`const sample = ${JSON.stringify(TABLE_GFM_SAMPLE)};`],
  [
    '<div className="w-full min-w-0 pt-8">',
    '<Markdown labels={{ copyTable: "Copy GFM table", copied: "Copied!" }}>{sample}</Markdown>',
    "</div>",
  ],
);

/* ── TableOfContents (2 examples) ──────────────────────────────────────── */

const TOC_ITEMS_LITERAL =
  '[{ id: "tokens", text: "Tokens", depth: 2 }, { id: "colors", text: "Colors and palettes", depth: 3 }, { id: "motion", text: "Motion", depth: 2 }]';

const TOC_RAIL_CODE = buildModule(
  ['import { TableOfContents } from "@hezhijie0327/zjdesign/layout";'],
  "TableOfContentsRailExample",
  [],
  [
    '<div className="w-full max-w-xs">',
    `<TableOfContents items={${TOC_ITEMS_LITERAL}} label="Article outline" />`,
    "</div>",
  ],
);

const TOC_MD_SAMPLE = [
  "## Tokens",
  "Intro paragraph for tokens.",
  "### Accent",
  "Accent color details.",
  "#### Implementation detail",
  "Detail paragraph not listed in a depth-3 TOC.",
  "## Motion",
  "Motion section text.",
].join("\n");

const TOC_EXTRACT_CODE = buildModule(
  [
    'import { TableOfContents } from "@hezhijie0327/zjdesign/layout";',
    'import { extractToc, Markdown } from "@hezhijie0327/zjdesign/markdown";',
  ],
  "TableOfContentsFromExtractExample",
  [`const source = ${JSON.stringify(TOC_MD_SAMPLE)};`],
  [
    '<div className="grid grid-cols-1 w-full min-w-0 items-start gap-4 sm:grid-cols-2">',
    "<div>",
    '<TableOfContents items={extractToc(source, 3)} label="Synced outline" />',
    "</div>",
    "<div>",
    "<Markdown>{source}</Markdown>",
    "</div>",
    "</div>",
  ],
);

export const markdownDocExamples: readonly DemoDocExample[] = [
  docExample(
    "html-policy-escape-vs-allow",
    "MarkdownRawHtmlPolicy.tsx",
    "demo.docsD.markdown.exHtmlTitle",
    "demo.docsD.markdown.exHtmlWhy",
    MARKDOWN_HTML_CODE,
    <div className="grid grid-cols-1 w-full min-w-0 gap-4 sm:grid-cols-2">
      <div className="min-w-0 rounded-field border border-line bg-paper p-3">
        <p className="mb-2 font-mono text-xs text-ink-3">{"htmlMode default: escape"}</p>
        <Markdown>{HTML_POLICY_SAMPLE}</Markdown>
      </div>
      <div className="min-w-0 rounded-field border border-line bg-paper p-3">
        <p className="mb-2 font-mono text-xs text-ink-3">{"htmlMode: allow (trusted)"}</p>
        <Markdown htmlMode="allow">{HTML_POLICY_SAMPLE}</Markdown>
      </div>
    </div>,
  ),
  docExample(
    "table-labels-wrap-escape",
    "MarkdownTableCopyLabels.tsx",
    "demo.docsD.markdown.exTableTitle",
    "demo.docsD.markdown.exTableWhy",
    MARKDOWN_TABLE_LABELS_CODE,
    <div className="w-full min-w-0">
      <Markdown codeWrap labels={{ copyTable: "Copy table markdown", copied: "Copied as markdown" }}>
        {TABLE_LABELS_SAMPLE}
      </Markdown>
    </div>,
  ),
];

export const streamdownDocExamples: readonly DemoDocExample[] = [
  docExample(
    "settled-verbatim-answer",
    "StreamdownSettledAnswer.tsx",
    "demo.docsD.streamdown.exSettledTitle",
    "demo.docsD.streamdown.exSettledWhy",
    STREAMDOWN_SETTLED_CODE,
    <div className="w-full min-w-0 rounded-field border border-line bg-paper p-4">
      <Streamdown content={STREAM_SETTLED_SAMPLE} settled />
    </div>,
  ),
  docExample(
    "open-tail-soft-close-caret",
    "StreamdownOpenTail.tsx",
    "demo.docsD.streamdown.exOpenTitle",
    "demo.docsD.streamdown.exOpenWhy",
    STREAMDOWN_OPEN_CODE,
    <div className="w-full min-w-0 rounded-field border border-line bg-paper p-4">
      <Streamdown content={STREAM_OPEN_SAMPLE} smoothing="balanced" settled={false} />
    </div>,
  ),
];

export const markdownTableDocExamples: readonly DemoDocExample[] = [
  docExample(
    "standalone-markdown-table",
    "MarkdownTableStandaloneRows.tsx",
    "demo.docsD.table.exStandaloneTitle",
    "demo.docsD.table.exStandaloneWhy",
    MARKDOWN_TABLE_STANDALONE_CODE,
    <div className="w-full min-w-0 pt-8">
      <MarkdownTable labels={{ copyTable: "Copy table GFM", copied: "Table copied" }}>
        <thead>
          <tr>
            <th>Mode</th>
            <th className="text-right">Latency</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Edge</td>
            <td>12 ms</td>
          </tr>
          <tr>
            <td>Origin</td>
            <td>80 ms</td>
          </tr>
        </tbody>
      </MarkdownTable>
    </div>,
  ),
  docExample(
    "markdown-labels-table-map",
    "MarkdownTableLabelsMap.tsx",
    "demo.docsD.table.exMdLabelsTitle",
    "demo.docsD.table.exMdLabelsWhy",
    MARKDOWN_TABLE_FROM_MD_CODE,
    <div className="w-full min-w-0 pt-8">
      <Markdown labels={{ copyTable: "Copy GFM table", copied: "Copied!" }}>{TABLE_GFM_SAMPLE}</Markdown>
    </div>,
  ),
];

export const tocDocExamples: readonly DemoDocExample[] = [
  docExample(
    "rail-depth-indent",
    "TableOfContentsRailOutline.tsx",
    "demo.docsD.toc.exRailTitle",
    "demo.docsD.toc.exRailWhy",
    TOC_RAIL_CODE,
    <div className="w-full max-w-xs">
      <TableOfContents
        items={[
          { id: "tokens", text: "Tokens", depth: 2 },
          { id: "colors", text: "Colors and palettes", depth: 3 },
          { id: "motion", text: "Motion", depth: 2 },
        ]}
        label="Article outline"
      />
    </div>,
  ),
  docExample(
    "extract-toc-matching-ids",
    "TableOfContentsExtractSync.tsx",
    "demo.docsD.toc.exExtractTitle",
    "demo.docsD.toc.exExtractWhy",
    TOC_EXTRACT_CODE,
    <div className="grid grid-cols-1 w-full min-w-0 items-start gap-4 sm:grid-cols-2">
      <div>
        <TableOfContents items={extractToc(TOC_MD_SAMPLE, 3)} label="Synced outline" />
      </div>
      <div>
        <Markdown>{TOC_MD_SAMPLE}</Markdown>
      </div>
    </div>,
  ),
];
