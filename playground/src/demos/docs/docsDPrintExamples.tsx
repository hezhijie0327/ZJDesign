// JSX scenario examples for the 2 component-role routes in print.tsx.
// Imported ONLY by playground/src/demos/print.tsx.
// Examples mount action buttons and source content only — never auto-print or
// auto-fetch on page view.

import { Button } from "@hezhijie0327/zjdesign";
import { ExportActions, PrintButton } from "@hezhijie0327/zjdesign/print";
import { type ReactNode, useRef } from "react";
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

const PRINT_REF_CODE = buildModule(
  [
    'import { Button } from "@hezhijie0327/zjdesign";',
    'import { PrintButton } from "@hezhijie0327/zjdesign/print";',
    'import { useRef } from "react";',
  ],
  "PrintButtonRefScopeExample",
  ["const sheetRef = useRef<HTMLDivElement>(null);"],
  [
    '<div className="w-full space-y-4 rounded-card border border-line bg-paper p-4 paper-optics">',
    '<div className="flex items-center justify-between gap-3">',
    '<h3 className="font-serif text-lg font-semibold text-ink">Quarterly token report</h3>',
    "<PrintButton",
    '  brand="ZJBlog"',
    "  getSource={() => sheetRef.current}",
    "  sources={[{ n: 1, title: 'Token contract', netloc: 'example.com' }]}",
    '  sourcesLabel="References"',
    '  title="Quarterly design report"',
    "/>",
    "</div>",
    '<div ref={sheetRef} className="space-y-2">',
    '<p className="text-sm text-ink-2">Printable body paragraph — buttons on screen are stripped from paper.</p>',
    '<details><summary>Print expands details</summary><p className="text-xs text-ink-2">Hidden detail becomes visible on print.</p></details>',
    '<Button size="sm" variant="outline">Interactive filter (stripped on paper)</Button>',
    "</div>",
    "</div>",
  ],
);

function PrintRefSpecimen() {
  const sheetRef = useRef<HTMLDivElement>(null);
  return (
    <div className="w-full space-y-4 rounded-card border border-line bg-paper p-4 paper-optics">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-serif text-lg font-semibold text-ink">Quarterly token report</h3>
        <PrintButton
          brand="ZJBlog"
          getSource={() => sheetRef.current}
          sources={[{ n: 1, title: "Token contract", netloc: "example.com" }]}
          sourcesLabel="References"
          title="Quarterly design report"
        />
      </div>
      <div ref={sheetRef} className="space-y-2">
        <p className="text-sm text-ink-2">Printable body paragraph — buttons on screen are stripped from paper.</p>
        <details>
          <summary>Print expands details</summary>
          <p className="text-xs text-ink-2">Hidden detail becomes visible on print.</p>
        </details>
        <Button size="sm" variant="outline">
          Interactive filter (stripped on paper)
        </Button>
      </div>
    </div>
  );
}

const PRINT_DECK_CODE = buildModule(
  ['import { PrintButton } from "@hezhijie0327/zjdesign/print";'],
  "PrintButtonDeckPaperExample",
  [],
  [
    '<div className="w-full space-y-3">',
    '<div className="flex items-center justify-between">',
    '<span className="text-xs text-ink-3">Custom selector scope</span>',
    '<PrintButton paper="deck" sourceSelector="[data-doc-slide-sheet]" title="Quarterly slides" wordmark={false} />',
    "</div>",
    '<div data-doc-slide-sheet className="rounded-field border border-line bg-surface p-3">',
    '<p className="font-serif text-base text-ink">Slide cover sheet content</p>',
    "</div>",
    "</div>",
  ],
);

const EXPORT_INLINE_MD = "# Design brief\n\nWarm paper, ink and amber gold.";

const EXPORT_INLINE_CODE = buildModule(
  ['import { ExportActions } from "@hezhijie0327/zjdesign/print";'],
  "ExportActionsInlineExample",
  [`const markdown = ${JSON.stringify(EXPORT_INLINE_MD)};`],
  [
    '<div className="flex flex-wrap items-center justify-between gap-3">',
    '<span className="text-xs text-ink-2">Inline memory markdown (no fetch)</span>',
    '<ExportActions brand="ZJBlog" markdown={markdown} title="Design brief" />',
    "</div>",
  ],
);

const EXPORT_URL_CODE = buildModule(
  ['import { ExportActions } from "@hezhijie0327/zjdesign/print";'],
  "ExportActionsUrlExample",
  [],
  [
    '<div className="flex flex-wrap items-center justify-between gap-3">',
    '<span className="text-xs text-ink-2">Lazy endpoint markdown on click only</span>',
    '<ExportActions brand="ZJDesign" copyLabel="Copy markdown source" markdownUrl="/llms.txt" printHint="Review paper before saving PDF" printLabel="Print notes" title="Architecture notes" />',
    "</div>",
  ],
);

export const printButtonDocExamples: readonly DemoDocExample[] = [
  docExample(
    "scoped-getsource-with-sources",
    "PrintButtonScopedSource.tsx",
    "demo.docsD.printButton.exRefTitle",
    "demo.docsD.printButton.exRefWhy",
    PRINT_REF_CODE,
    <PrintRefSpecimen />,
  ),
  docExample(
    "deck-paper-custom-selector",
    "PrintButtonDeckSelector.tsx",
    "demo.docsD.printButton.exDeckTitle",
    "demo.docsD.printButton.exDeckWhy",
    PRINT_DECK_CODE,
    <div className="w-full space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs text-ink-3">Custom selector scope</span>
        <PrintButton paper="deck" sourceSelector="[data-doc-slide-sheet]" title="Quarterly slides" wordmark={false} />
      </div>
      <div data-doc-slide-sheet className="rounded-field border border-line bg-surface p-3">
        <p className="font-serif text-base text-ink">Slide cover sheet content</p>
      </div>
    </div>,
  ),
];

export const exportActionsDocExamples: readonly DemoDocExample[] = [
  docExample(
    "inline-markdown-copy",
    "ExportActionsInlineMarkdown.tsx",
    "demo.docsD.export.exInlineTitle",
    "demo.docsD.export.exInlineWhy",
    EXPORT_INLINE_CODE,
    <div className="flex flex-wrap items-center justify-between gap-3">
      <span className="text-xs text-ink-2">Inline memory markdown (no fetch)</span>
      <ExportActions brand="ZJBlog" markdown={EXPORT_INLINE_MD} title="Design brief" />
    </div>,
  ),
  docExample(
    "markdown-url-custom-labels",
    "ExportActionsUrlLabels.tsx",
    "demo.docsD.export.exUrlTitle",
    "demo.docsD.export.exUrlWhy",
    EXPORT_URL_CODE,
    <div className="flex flex-wrap items-center justify-between gap-3">
      <span className="text-xs text-ink-2">Lazy endpoint markdown on click only</span>
      <ExportActions
        brand="ZJDesign"
        copyLabel="Copy markdown source"
        markdownUrl="/llms.txt"
        printHint="Review paper before saving PDF"
        printLabel="Print notes"
        title="Architecture notes"
      />
    </div>,
  ),
];
