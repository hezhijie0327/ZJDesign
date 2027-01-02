// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Globe, Package, Tag as TagIcon, Truck } from "lucide-react";
import { imageAlt } from "../lib/format.ts";
import { ResultLink } from "./cardParts.tsx";
import { STRIP_SCROLLER, STRIP_TRACK, stripCellClass } from "./stripLayout.ts";
import { TileCell, TileEngines, TilePlaceholder, TileThumb, TileTitle } from "./tileParts.tsx";
import type { GlobalData, ResultItem } from "./types.ts";

export function ProductGrid({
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
      className={layout === "strip" ? stripCellClass("w-56") : undefined}
      hotkeyIndex={indexOffset + index}
      key={`${result.url}-${index}`}
      selected={selected}
    >
      <ResultLink
        className="relative block aspect-square overflow-hidden rounded-xl bg-surface-2"
        globals={globals}
        result={result}
      >
        <TileThumb alt={imageAlt(result)} placeholder={<TilePlaceholder icon={Package} />} src={result.thumbnail} />
      </ResultLink>
      <TileTitle globals={globals} result={result} />
      {/* fixed slots: price and the two-line shipping/country box are
          reserved whether the item carries them or not — every product card
          keeps ONE height in its row (the strict equal-tile contract) */}
      <div className="mt-1 min-h-6">
        {result.price ? (
          <p className="inline-flex items-center gap-1 text-base font-semibold text-ink">
            <TagIcon className="size-3 shrink-0 text-ink-3" />
            {result.price}
          </p>
        ) : null}
      </div>
      <div className="mt-1.5 flex min-h-[2.125rem] flex-col gap-0.5 text-xs text-ink-3">
        {result.shipping ? (
          <span className="inline-flex items-center gap-1">
            <Truck className="size-3 shrink-0" />
            {result.shipping}
          </span>
        ) : null}
        {result.source_country ? (
          <span className="inline-flex items-center gap-1">
            <Globe className="size-3 shrink-0" />
            {result.source_country}
          </span>
        ) : null}
      </div>
      <div className="mt-auto pt-1.5">
        <TileEngines result={result} />
      </div>
    </TileCell>
  ));
  return (
    // self-marked containment: the density ladder keys off the width the
    // grid actually gets, not the viewport (DESIGN.md §8)
    <div className={layout === "strip" ? STRIP_SCROLLER : "@container w-full min-w-0"}>
      <div
        className={
          layout === "strip"
            ? STRIP_TRACK
            : "grid grid-cols-2 gap-x-4 gap-y-8 @sm:grid-cols-3 @[40rem]:grid-cols-4 @[46rem]:grid-cols-5"
        }
      >
        {cells}
      </div>
    </div>
  );
}
