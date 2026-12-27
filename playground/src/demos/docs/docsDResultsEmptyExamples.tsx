// JSX scenario examples for results/empty-meta in results-empty.tsx.
// Imported ONLY by playground/src/demos/results-empty.tsx.
// Uses ./results subpath exports only; never clicks reload in examples and
// never fetches cache links on render (plain anchor hrefs).

import { CacheUrlProvider, EnginesLine, NoResults } from "@hezhijie0327/zjdesign/results";
import { type ReactNode, useState } from "react";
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

function NoResultsFlowSpecimen() {
  const [pageno, setPageno] = useState(3);
  return (
    <div className="w-full space-y-4">
      <NoResults
        hasInfobox={false}
        onFirstPage={() => setPageno(1)}
        onPrev={() => setPageno((p) => Math.max(1, p - 1))}
        pageno={pageno}
      />
      <p className="font-mono text-xs text-ink-3">pageno: {pageno}</p>
    </div>
  );
}

const NO_RESULTS_FLOW_CODE = buildModule(
  ['import { NoResults } from "@hezhijie0327/zjdesign/results";', 'import { useState } from "react";'],
  "NoResultsRecoveryExample",
  ["const [pageno, setPageno] = useState(3);"],
  [
    '<div className="w-full space-y-4">',
    "  <NoResults",
    "    hasInfobox={false}",
    "    onFirstPage={() => setPageno(1)}",
    "    onPrev={() => setPageno((p) => Math.max(1, p - 1))}",
    "    pageno={pageno}",
    "  />",
    '  <p className="font-mono text-xs text-ink-3">pageno: {pageno}</p>',
    "</div>",
  ],
);

const MULTI_RESULT_JSON =
  '{"template":"general","url":"https://example.org/multi","title_html":"Multi source page","title_text":"Multi source page","content_html":"","content_text":"","engines":["duckduckgo","brave","startpage","mojeek","qwant"],"category":"general","priority":"normal","score":14.2}';
const SINGLE_RESULT_JSON =
  '{"template":"general","url":"https://example.org/single","title_html":"Single source page","title_text":"Single source page","content_html":"","content_text":"","engines":["mojeek"],"category":"general","priority":"normal"}';

const ENGINES_CACHE_CODE = buildModule(
  ['import { CacheUrlProvider, EnginesLine } from "@hezhijie0327/zjdesign/results";'],
  "EnginesLineCacheExample",
  [`const multi = ${MULTI_RESULT_JSON};`, `const single = ${SINGLE_RESULT_JSON};`],
  [
    '<div className="w-full min-w-0 space-y-3">',
    '  <CacheUrlProvider cacheUrl="https://cache.example.org/web?u=">',
    "    <EnginesLine result={multi} />",
    "    <EnginesLine compact result={multi} />",
    "    <EnginesLine result={single} />",
    "  </CacheUrlProvider>",
    "</div>",
  ],
);

export const resultsEmptyMetaDocExamples: readonly DemoDocExample[] = [
  docExample(
    "deep-page-recovery-state-machine",
    "NoResultsPageRecovery.tsx",
    "demo.docsD.emptyMeta.exNoResultsTitle",
    "demo.docsD.emptyMeta.exNoResultsWhy",
    NO_RESULTS_FLOW_CODE,
    <NoResultsFlowSpecimen />,
  ),
  docExample(
    "engines-cap-and-cache-links",
    "EnginesLineCapAndCache.tsx",
    "demo.docsD.emptyMeta.exEnginesTitle",
    "demo.docsD.emptyMeta.exEnginesWhy",
    ENGINES_CACHE_CODE,
    <div className="w-full min-w-0 space-y-3">
      <CacheUrlProvider cacheUrl="https://cache.example.org/web?u=">
        <EnginesLine
          result={{
            template: "general",
            url: "https://example.org/multi",
            title_html: "Multi source page",
            title_text: "Multi source page",
            content_html: "",
            content_text: "",
            engines: ["duckduckgo", "brave", "startpage", "mojeek", "qwant"],
            category: "general",
            priority: "normal",
            score: 14.2,
          }}
        />
        <EnginesLine
          compact
          result={{
            template: "general",
            url: "https://example.org/multi",
            title_html: "Multi source page",
            title_text: "Multi source page",
            content_html: "",
            content_text: "",
            engines: ["duckduckgo", "brave", "startpage", "mojeek", "qwant"],
            category: "general",
            priority: "normal",
            score: 14.2,
          }}
        />
        <EnginesLine
          result={{
            template: "general",
            url: "https://example.org/single",
            title_html: "Single source page",
            title_text: "Single source page",
            content_html: "",
            content_text: "",
            engines: ["mojeek"],
            category: "general",
            priority: "normal",
          }}
        />
      </CacheUrlProvider>
    </div>,
  ),
];
