// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/**
 * Renders the result collection for the page's detected layout — delegates
 * the category → presentation mapping to the shared `Collection` (the mixed
 * view folds grid-shaped verticals into strips via the same `Collection`).
 */

import { memo } from "react";

import { Collection } from "./Collection.tsx";
import type { ResultsLayout } from "./layout.ts";
import type { GlobalData, ResultItem } from "./types.ts";

/** memo: the AI answer streams through the page-level state -- every chunk
    re-renders ResultsPage, and this tree (hundreds of result rows) must not
    reconcile along; its props are stable references during a stream. */
export const ResultsView = memo(function ResultsView({
  layout,
  results,
  globals,
  selected,
}: {
  layout: ResultsLayout;
  results: ResultItem[];
  globals: GlobalData;
  selected: number;
}) {
  // one breathing offset below the filter row: grids get more, card lists
  // and blocks sit tighter; mixed needs the relative wrapper for stacking
  const wrapper =
    layout.kind === "mixed"
      ? "relative mt-2"
      : layout.kind === "list" || layout.kind === "dictionary" || layout.kind === "science"
        ? "mt-2"
        : "mt-4";
  return (
    <div className={wrapper}>
      <Collection
        autoOpenMap={layout.autoOpenMap}
        globals={globals}
        kind={layout.kind}
        results={results}
        selected={selected}
      />
    </div>
  );
});
