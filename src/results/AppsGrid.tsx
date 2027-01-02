// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0
import { imageAlt } from "../lib/format.ts";

/** App-store tiles for the apps category (google play, fdroid, apk mirror):
    square store icon beside the app name, short description below. */

import { Image as ImageIcon } from "lucide-react";
import { ResultLink } from "./cardParts.tsx";
import { STRIP_SCROLLER, STRIP_TRACK, stripCellClass } from "./stripLayout.ts";
import { TileCell, TileEngines, TilePlaceholder, TileThumb, TileTitle } from "./tileParts.tsx";
import type { GlobalData, ResultItem } from "./types.ts";

export function AppsGrid({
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
      className={layout === "strip" ? stripCellClass("w-60") : undefined}
      hotkeyIndex={indexOffset + index}
      key={`${result.url}-${index}`}
      selected={selected}
    >
      <div className="flex items-center gap-3">
        <ResultLink className="relative block shrink-0" globals={globals} result={result}>
          <TileThumb
            alt={imageAlt(result)}
            imgClassName="size-14 rounded-xl border border-line object-cover"
            placeholder={<TilePlaceholder icon={ImageIcon} />}
            src={result.thumbnail}
          />
        </ResultLink>
        <TileTitle className="min-h-[2.5rem]" globals={globals} result={result} />
      </div>
      {/* fixed two-line slot: apps with and without a blurb keep the same
          card height (the strict equal-tile contract) */}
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
            : "grid grid-cols-1 gap-x-4 gap-y-6 @sm:grid-cols-2 @[46rem]:grid-cols-3 @5xl:grid-cols-4"
        }
      >
        {cells}
      </div>
    </div>
  );
}
