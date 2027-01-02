// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0
import { imageAlt } from "../lib/format.ts";

/** Poster wall for the movies category (`!movies`, tmdb / imdb): portrait
    posters in a denser grid, mirroring the video grid's tile language. */

import { Clapperboard } from "lucide-react";
import { ResultLink } from "./cardParts.tsx";
import { STRIP_SCROLLER, STRIP_TRACK, stripCellClass } from "./stripLayout.ts";
import { TileCell, TileEngines, TileFavicon, TilePlaceholder, TileThumb, TileTitle } from "./tileParts.tsx";
import type { GlobalData, ResultItem } from "./types.ts";

export function PosterGrid({
  results,
  globals,
  selected,
  indexOffset = 0,
  layout = "grid",
}: {
  results: ResultItem[];
  globals: GlobalData;
  selected?: number;
  /** hotkey indices are page-global: offset by the grid's first result index */
  indexOffset?: number;
  /** Explicit container shape: "grid" (category page) or "strip" (one-row swipe) */
  layout?: "grid" | "strip";
}) {
  const cells = results.map((result, index) => (
    <TileCell
      className={layout === "strip" ? stripCellClass("w-40") : undefined}
      hotkeyIndex={indexOffset + index}
      key={`${result.url}-${index}`}
      selected={selected}
    >
      <ResultLink
        className="relative block aspect-phi-portrait overflow-hidden rounded-field bg-surface-2"
        globals={globals}
        result={result}
      >
        <TileThumb
          alt={imageAlt(result)}
          eager={indexOffset + index < 4}
          placeholder={<TilePlaceholder icon={Clapperboard} />}
          src={result.thumbnail}
        />
        <TileFavicon src={result.favicon} url={result.url} />
      </ResultLink>
      <TileTitle globals={globals} result={result} />
      {/* fixed two-line slot: a poster with a synopsis and one without keep
          the SAME card height (the strict equal-tile contract) */}
      <div className="mt-1.5 min-h-[2.5rem]">
        {result.content_html ? (
          <p
            className="line-clamp-2 text-xs leading-relaxed text-ink-2"
            dangerouslySetInnerHTML={{ __html: result.content_html }}
            dir="auto"
          />
        ) : null}
      </div>
      <div className="mt-auto pt-1.5">
        <TileEngines result={result} />
      </div>
    </TileCell>
  ));
  return (
    <div className={layout === "strip" ? STRIP_SCROLLER : "@container w-full min-w-0"}>
      <div
        className={
          layout === "strip"
            ? STRIP_TRACK
            : "grid grid-cols-2 gap-x-4 gap-y-8 @sm:grid-cols-3 @[40rem]:grid-cols-4 @[46rem]:grid-cols-5 @5xl:grid-cols-6"
        }
      >
        {cells}
      </div>
    </div>
  );
}
