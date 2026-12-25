// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/**
 * Mixed search: ONE relevance flow (the server's merged order) with the
 * grid-shaped verticals folded into bounded strips at their best rank.
 *
 * The server already mixes the categories into one score order; text
 * results stay in payload order and a category whose own page is a GRID
 * (images, videos, music, files, movies, packages, apps, products) is
 * lifted into a horizontal strip AT THE POSITION OF ITS FIRST RESULT.
 * Each strip wears a proper category header (icon + localized label +
 * count + the expand/collapse chip) so the reader always knows which
 * vertical they are looking at, and expanding swaps the strip's one-row
 * shape for that same category's full grid.
 */

import { ChevronDown } from "lucide-react";
import { useMemo, useState } from "react";
import { asAiTranslate, useZjT } from "../i18n/index.ts";
import { capitalize } from "../lib/format.ts";
import { CHIP_OUTLINE_SM, CHIP_OUTLINE_SM_ACTIVE, CHIP_OUTLINE_SM_IDLE, cn, SCROLLBAR_NONE } from "../styles/index.ts";
import { AppsGrid } from "./AppsGrid.tsx";
import { ResultCard } from "./cards/ResultCard.tsx";
import { FilesGrid } from "./FilesGrid.tsx";
import { CategoryIcon } from "./icons.tsx";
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

/** ONE horizontal scroller (the outer wrapper) holding the category's inner
    collection as a max-content non-wrapping flex row at a 12px cell gap —
    the old rule put `overflow-x-auto` on BOTH wrappers and omitted
    `flex-nowrap`, so narrow cells wrapped instead of swiping cleanly. */
const STRIP_ROW = cn(
  "overflow-x-auto pb-2",
  SCROLLBAR_NONE,
  "[&>div>div]:flex [&>div>div]:w-max [&>div>div]:max-w-none [&>div>div]:flex-nowrap [&>div>div]:items-stretch [&>div>div]:gap-3 [&>div>div]:overflow-visible [&>div>div]:pb-1 [&>div>div>*]:m-0 [&>div>div>*]:shrink-0",
);

/** Cell widths of the one-row strip (proportionate to each family's media
    aspect — posters stay compact rather than 300px-tall monoliths). */
const STRIP_CELL: Record<string, string> = {
  images: "[&>div>div>*]:w-[11rem]",
  "stock images": "[&>div>div>*]:w-[11rem]",
  videos: "[&>div>div>*]:w-[18rem]",
  music: "[&>div>div>*]:w-[13rem]",
  files: "[&>div>div>*]:w-[15rem]",
  movies: "[&>div>div>*]:w-[10rem]",
  packages: "[&>div>div>*]:w-[15rem]",
  apps: "[&>div>div>*]:w-[15rem]",
  products: "[&>div>div>*]:w-[14rem]",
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
    <div className="flex flex-col gap-3">
      {flow.map((entry) =>
        entry.kind === "row" ? (
          <ResultRow index={entry.index} key={`r-${entry.index}`} selected={selected === entry.index}>
            <ResultCard autoOpenMap={autoOpenMap} eager={entry.index < 4} globals={globals} result={entry.result} />
          </ResultRow>
        ) : (
          // Extra vertical breathing room around a grid strip so it never
          // crowds the adjacent text cards in the relevance flow.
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

/** One grid-shaped vertical: a labeled category header (icon + localized
    category name + count + family outline toggle) over its own collection
    in a one-row strip, expanding to the full grid on demand. */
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
        <button
          aria-expanded={expanded}
          className={cn(CHIP_OUTLINE_SM, expanded ? CHIP_OUTLINE_SM_ACTIVE : CHIP_OUTLINE_SM_IDLE, "ms-auto")}
          onClick={() => {
            setExpanded((prev) => !prev);
          }}
          type="button"
        >
          {expanded ? t("misc.collapse") : t("misc.expand")}
          <ChevronDown
            aria-hidden="true"
            className={cn("size-3 shrink-0 transition-transform dur-base", expanded && "rotate-180")}
          />
        </button>
      </div>
      <div
        className={expanded ? "animate-fade-in" : `${STRIP_ROW} ${STRIP_CELL[category] ?? "[&>div>div>*]:w-[16rem]"}`}
      >
        <Collection
          category={category}
          globals={globals}
          indexOffset={indexOffset}
          results={results}
          selected={selected}
        />
      </div>
    </section>
  );
}
