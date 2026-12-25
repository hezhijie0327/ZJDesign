// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import type { ReactNode } from "react";
import { cn } from "../styles/cn.ts";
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

/** Stable content-identity keys (URL + occurrence count for duplicate URLs,
 *  never bare array index so stateful media cards keep their own state on
 *  reorder/append). */
function stableKeys(entries: readonly CardListEntry[]): string[] {
  const counts = new Map<string, number>();
  return entries.map(({ result, index }) => {
    const base = result.url || result.title_text || String(index);
    const seen = counts.get(base) ?? 0;
    counts.set(base, seen + 1);
    return seen === 0 ? base : `${base}\u0000${seen}`;
  });
}

/**
 * Relevance-ordered card list: the presentation of category intent pages
 * without a dedicated grid and the fallback inside mixed-search blocks.
 * Only the FIRST map card auto-opens when `autoOpenMap` is set (prevents N
 * OpenLayers instances on map-intent pages).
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
  const keys = stableKeys(entries);
  const firstMapIndex = autoOpenMap ? entries.findIndex(({ result }) => result.template === "map") : -1;
  return (
    <div className={cn(spaced && "space-y-3")}>
      {entries.map(({ result, index }, position) => (
        <ResultRow index={index} key={keys[position]} selected={selected === index}>
          {renderItem ? (
            renderItem(result, index)
          ) : (
            <ResultCard
              autoOpenMap={result.template === "map" && index === firstMapIndex}
              eager={index < 4}
              globals={globals}
              result={result}
            />
          )}
        </ResultRow>
      ))}
    </div>
  );
}
