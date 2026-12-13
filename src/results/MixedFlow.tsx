// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/**
 * Mixed search: ONE relevance flow (the server's merged order) with the
 * grid-shaped verticals folded into bounded strips at their best rank.
 *
 * The server already mixes the categories into one score order (a run of at
 * most 8 per category); the mixed page used to re-group that order into one
 * block per category, which threw the cross-category ranking away.  Here the
 * text results stay in the payload order and a category whose own page is a
 * GRID (images, videos, music, files, movies, packages, apps, products) is
 * lifted into a horizontal strip AT THE POSITION OF ITS FIRST RESULT -- the
 * strip's placement is the category's best hit's rank, not a fixed slot.
 * The strip renders the category's OWN collection (masonry, grid, cards);
 * "expand" swaps the strip's one-row shape for that same grid in full.
 */

import { ChevronDown } from "lucide-react";
import { useMemo, useState } from "react";
import { asAiTranslate, useZjT } from "../i18n/index.ts";
import { SCROLLBAR_NONE } from "../styles/index.ts";
import { AppsGrid } from "./AppsGrid.tsx";
import { ResultCard } from "./cards/ResultCard.tsx";
import { FilesGrid } from "./FilesGrid.tsx";
import { ImageGrid } from "./image/ImageGrid.tsx";
import { MusicGrid } from "./MusicGrid.tsx";
import { PackageGrid } from "./PackageGrid.tsx";
import { PosterGrid } from "./PosterGrid.tsx";
import { ProductGrid } from "./ProductGrid.tsx";
import { ResultRow } from "./ResultRow.tsx";
import type { GlobalData, ResultItem } from "./types.ts";
import { VideoGrid } from "./VideoGrid.tsx";

/** The categories whose own page is a GRID -- the ones lifted into a strip.
    Everything else is a card in the flow. */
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

/** One row of the category's own grid.  The collection renders
    `<div class="@container"><div class="{grid|columns}">`, so the strip
    reaches the inner grid through child variants: flex + scroll there, the
    cells' own width fixed per family.  Expanded, these classes are dropped
    and the grid is itself. */
const STRIP_ROW = `overflow-x-auto [&>div>div]:flex [&>div>div]:gap-2 [&>div>div]:overflow-x-auto [&>div>div]:pb-1 [&>div>div>*]:m-0 [&>div>div>*]:shrink-0 [&>div>div::-webkit-scrollbar]:hidden ${SCROLLBAR_NONE}`;

/** The images strip's own tile: ONE height in both shapes, cropped
    (object-cover) -- the natural masonry's portrait skyscrapers read badly
    at the narrow column counts the strip often lands on.  The image itself
    is intact behind the click (the lightbox). */
const IMAGE_CELL = "[&>div>div>*]:h-[7.5rem] [&_img]:h-full";

/** How many cells the one-row strip shows.  A category can carry hundreds
    of results; a row of all of them is an endless horizontal scroll, so the
    row is a SCREENFUL and the expand control carries the full collection. */
const STRIP_PREVIEW = 8;

const STRIP_CELL: Record<string, string> = {
  images: "[&>div>div>*]:w-[10.5rem]",
  "stock images": "[&>div>div>*]:w-[10.5rem]",
  videos: "[&>div>div>*]:w-[18rem]",
  files: "[&>div>div>*]:w-[15rem]",
};

/** The category's own collection (the single-category page's presentation). */
function Collection({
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
  switch (category) {
    case "images":
    case "stock images":
      return <ImageGrid results={results} />;
    case "videos":
      return <VideoGrid globals={globals} indexOffset={indexOffset} results={results} selected={selected} />;
    case "music":
      return <MusicGrid globals={globals} indexOffset={indexOffset} results={results} selected={selected} />;
    case "files":
      return <FilesGrid globals={globals} indexOffset={indexOffset} results={results} selected={selected} />;
    case "movies":
      return <PosterGrid globals={globals} indexOffset={indexOffset} results={results} selected={selected} />;
    case "packages":
      return <PackageGrid globals={globals} indexOffset={indexOffset} results={results} selected={selected} />;
    case "apps":
      return <AppsGrid globals={globals} indexOffset={indexOffset} results={results} selected={selected} />;
    case "products":
      return <ProductGrid globals={globals} indexOffset={indexOffset} results={results} selected={selected} />;
    default:
      return null;
  }
}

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
  return (
    <div className="flex flex-col [&>*+*]:mt-1">
      {flow.map((entry) =>
        entry.kind === "row" ? (
          <ResultRow index={entry.index} key={`r-${entry.index}`} selected={selected === entry.index}>
            <ResultCard autoOpenMap={autoOpenMap} eager={entry.index < 4} globals={globals} result={entry.result} />
          </ResultRow>
        ) : (
          <Strip
            category={entry.category}
            globals={globals}
            indexOffset={entry.index}
            key={`s-${entry.category}`}
            results={entry.results}
            selected={selected}
          />
        ),
      )}
    </div>
  );
}

/** One grid-shaped vertical: its own collection in a one-row strip, the
    expand control swapping that row for the category's full grid.  No type
    label -- the content says what it is; the only chrome is the control. */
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
  return (
    <section aria-label={category} className="mt-4">
      <div className="flex justify-end">
        <button
          aria-expanded={expanded}
          className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs text-ink-3 transition-colors hover:text-ink"
          onClick={() => {
            setExpanded((prev) => !prev);
          }}
          type="button"
        >
          {expanded ? t("misc.collapse") : t("misc.expand")}
          <ChevronDown className={`size-3.5 shrink-0 transition-transform ${expanded ? "rotate-180" : ""}`} />
        </button>
      </div>
      <div
        className={`${category === "images" || category === "stock images" ? IMAGE_CELL : ""} ${
          expanded ? "" : `${STRIP_ROW} ${STRIP_CELL[category] ?? "[&>div>div>*]:w-[16rem]"}`
        }`}
      >
        <Collection
          category={category}
          globals={globals}
          indexOffset={indexOffset}
          results={expanded ? results : results.slice(0, STRIP_PREVIEW)}
          selected={selected}
        />
      </div>
    </section>
  );
}
