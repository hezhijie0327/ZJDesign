// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import type { ReactNode } from "react";
import { cn } from "../styles/index.ts";
import { ResultCard } from "./cards/ResultCard.tsx";
import { ResultRow } from "./ResultRow.tsx";
import type { GlobalData, ResultItem } from "./types.ts";

/** One entry per rendered row, carrying its page-global hotkey index. */
interface CardListEntry {
  result: ResultItem;
  index: number;
}

export function entriesOf(results: readonly ResultItem[]): CardListEntry[] {
  return results.map((result, index) => ({ result, index }));
}

/**
 * Relevance-ordered card list: the presentation of category intent pages
 * without a dedicated grid and the fallback inside mixed-search blocks.
 * `renderItem` swaps the card (dictionary entries, papers); the default
 * renders the template-dispatched `ResultCard`.  `spaced` (default) sets a
 * 12px air gap between cards so highlighted (selected / hovered) cards and
 * dashed cited frames never touch their neighbours.
 */
export function CardList({
  entries,
  globals,
  selected,
  autoOpenMap = false,
  spaced = true,
  renderItem,
}: {
  entries: CardListEntry[];
  globals: GlobalData;
  selected: number;
  autoOpenMap?: boolean;
  spaced?: boolean;
  renderItem?: (result: ResultItem, index: number) => ReactNode;
}) {
  return (
    <div className={cn(spaced && "space-y-3")}>
      {entries.map(({ result, index }) => (
        <ResultRow index={index} key={index} selected={selected === index}>
          {renderItem ? (
            renderItem(result, index)
          ) : (
            <ResultCard autoOpenMap={autoOpenMap} eager={index < 4} globals={globals} result={result} />
          )}
        </ResultRow>
      ))}
    </div>
  );
}
