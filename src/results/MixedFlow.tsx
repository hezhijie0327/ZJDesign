// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/**
 * Mixed search: ONE relevance flow (the server's merged order) with the
 * grid-shaped verticals folded into bounded strips at their best rank.
 *
 * Text results stay in payload order and a category whose own page is a GRID
 * is lifted into a horizontal strip AT THE POSITION OF ITS FIRST RESULT.
 * Each strip header toggles the collection between strip and grid layout
 * (`layout` prop on `Collection` — a layout-mode switch with `aria-pressed`,
 * not an `aria-expanded` disclosure, because every item stays mounted).
 */

import { ChevronDown } from "lucide-react";
import { useMemo, useState } from "react";

import { Button } from "../atoms/Button/Button.tsx";
import { asAiTranslate, useZjT } from "../i18n/context.tsx";
import { capitalize } from "../lib/format.ts";
import { cn } from "../styles/cn.ts";
import { CHIP_OUTLINE_SM, CHIP_OUTLINE_SM_ACTIVE, CHIP_OUTLINE_SM_IDLE, PRESS } from "../styles/fragments.ts";
import { CategoryIcon } from "./CategoryIcon.tsx";
import { Collection } from "./Collection.tsx";
import { ResultCard } from "./cards/ResultCard.tsx";
import { ResultRow } from "./ResultRow.tsx";
import type { GlobalData, ResultItem } from "./types.ts";

/** The categories whose own page is a GRID -- the ones lifted into a strip. */
const STRIP_CATEGORIES = new Set([
  "images",
  "stock images",
  "videos",
  "music",
  "files",
  "movies",
  "packages",
  "apps",
  "products",
]);

type FlowEntry =
  | { kind: "row"; result: ResultItem; index: number }
  | { kind: "strip"; category: string; results: ResultItem[]; index: number };

export function MixedFlow({
  results,
  globals,
  selected,
  autoOpenMap,
}: {
  results: ResultItem[];
  globals: GlobalData;
  selected: number;
  autoOpenMap: boolean;
}) {
  const { flow } = useMemo(() => {
    const strips = new Map<string, { results: ResultItem[]; index: number }>();
    const entries: FlowEntry[] = [];
    results.forEach((result, index) => {
      const category = String(result.category ?? "");
      if (STRIP_CATEGORIES.has(category)) {
        const strip = strips.get(category);
        if (strip) {
          strip.results.push(result);
          return;
        }
        const fresh = { results: [result], index };
        strips.set(category, fresh);
        entries.push({ kind: "strip", category, results: fresh.results, index });
        return;
      }
      entries.push({ kind: "row", result, index });
    });
    return { flow: entries };
  }, [results]);

  // Only the FIRST map card on the page may auto-open an OpenLayers map.
  const firstMapIndex = autoOpenMap ? results.findIndex((result) => result.template === "map") : -1;

  return (
    <div className="flex flex-col gap-3">
      {flow.map((entry) =>
        entry.kind === "row" ? (
          <ResultRow
            index={entry.index}
            key={`r-${entry.result.url || entry.index}`}
            selected={selected === entry.index}
          >
            <ResultCard
              autoOpenMap={entry.result.template === "map" && entry.index === firstMapIndex}
              eager={entry.index < 4}
              globals={globals}
              result={entry.result}
            />
          </ResultRow>
        ) : (
          <div className="py-2" key={`s-${entry.category}`}>
            <Strip
              category={entry.category}
              globals={globals}
              indexOffset={entry.index}
              results={entry.results}
              selected={selected}
            />
          </div>
        ),
      )}
    </div>
  );
}

/** One grid-shaped vertical: a labeled category header over its collection in
 *  a one-row strip, switching to the full grid layout on demand. */
function Strip({
  category,
  results,
  globals,
  selected,
  indexOffset,
}: {
  category: string;
  results: ResultItem[];
  globals: GlobalData;
  selected: number;
  indexOffset: number;
}) {
  const t = asAiTranslate(useZjT());
  const [expanded, setExpanded] = useState(false);
  const key = `cat_${category.replaceAll(" ", "_")}`;
  const raw = t(key);
  const label = raw === key ? capitalize(category) : raw;
  return (
    <section aria-label={label} className="min-w-0">
      <div className="mb-2 flex items-center gap-1.5 px-0.5">
        <CategoryIcon category={category} className="size-3.5 shrink-0 text-accent" />
        <h2 className="text-sm font-semibold text-ink">{label}</h2>
        <span className="font-mono text-xs tabular-nums text-ink-3">{results.length}</span>
        <Button
          aria-pressed={expanded}
          className={cn(CHIP_OUTLINE_SM, "ms-auto", PRESS, expanded ? CHIP_OUTLINE_SM_ACTIVE : CHIP_OUTLINE_SM_IDLE)}
          onClick={() => {
            setExpanded((prev) => !prev);
          }}
          variant="bare"
        >
          {expanded ? t("misc.collapse") : t("misc.expand")}
          <ChevronDown
            aria-hidden="true"
            className={cn("size-3 shrink-0 transition-transform dur-base ease-standard", expanded && "rotate-180")}
          />
        </Button>
      </div>
      <Collection
        globals={globals}
        indexOffset={indexOffset}
        kind={category}
        results={results}
        selected={selected}
        variant={expanded ? "grid" : "strip"}
      />
    </section>
  );
}
