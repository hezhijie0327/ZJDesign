// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Film, Play } from "lucide-react";
import { useState } from "react";

import { useZjT } from "../i18n/context.tsx";
import { formatDate, formatLength, imageAlt } from "../lib/format.ts";
import { MediaEmbed } from "../media/MediaEmbed.tsx";
import { ResultLink } from "./cardParts.tsx";
import { STRIP_SCROLLER, STRIP_TRACK, stripCellClass } from "./stripLayout.ts";
import { TilePreviewOverlay } from "./TilePreviewOverlay.tsx";
import {
  TileBadge,
  TileCell,
  TileCenterAction,
  TileEngines,
  TileFavicon,
  TileMeta,
  TileMetaAuthor,
  TileMetaDate,
  TileMetaViews,
  TilePlaceholder,
  TileThumb,
  TileTitle,
} from "./tileParts.tsx";
import type { GlobalData, ResultItem } from "./types.ts";

export function VideoGrid({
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
  const t = useZjT();
  // Keyed by result URL (never array index) so page appends/reorders never
  // keep playing a different video under the old index.
  const [playingUrl, setPlayingUrl] = useState<string | null>(null);
  const cells = results.map((result, index) => {
    const length = formatLength(result.length_display, result.length_seconds);
    const isPlaying = playingUrl === result.url;
    return (
      <TileCell
        className={layout === "strip" ? stripCellClass("w-72") : undefined}
        hotkeyIndex={indexOffset + index}
        key={`${result.url}-${index}`}
        selected={selected}
      >
        <div className="relative">
          <ResultLink
            className="relative block aspect-video overflow-hidden rounded-xl bg-surface-2"
            globals={globals}
            result={result}
          >
            <TileThumb
              alt={imageAlt(result)}
              eager={indexOffset + index < 4}
              placeholder={<TilePlaceholder icon={Film} />}
              src={result.thumbnail}
            />
            {length ? <TileBadge>{length}</TileBadge> : null}
            <TileFavicon src={result.favicon} url={result.url} />
          </ResultLink>
          {result.iframe_src ? (
            <TilePreviewOverlay
              className="bg-black"
              closeLabel={t("hide_video")}
              onClose={() => {
                setPlayingUrl(null);
              }}
              open={isPlaying}
            >
              <MediaEmbed
                className="my-0 aspect-auto size-full rounded-none border-0"
                iframeClassName="rounded-none"
                lazy={false}
                src={result.iframe_src}
                title={result.title_text}
              />
            </TilePreviewOverlay>
          ) : null}
          {result.iframe_src && !isPlaying ? (
            <TileCenterAction
              icon={<Play className="size-5 translate-x-px" />}
              label={t("play")}
              onClick={() => {
                setPlayingUrl(result.url);
              }}
            />
          ) : null}
        </div>
        <TileTitle globals={globals} result={result} />
        <TileMeta
          left={<TileMetaAuthor author={result.author} />}
          right={
            <>
              <TileMetaViews views={result.views} />
              <TileMetaDate date={result.published_date ? formatDate(result.published_date) : null} />
            </>
          }
        />
        <div className="mt-auto pt-1.5">
          <TileEngines result={result} />
        </div>
      </TileCell>
    );
  });
  // density keys off the column width (self-marked containment — DESIGN.md §8)
  return (
    <div className={layout === "strip" ? STRIP_SCROLLER : "@container w-full min-w-0"}>
      <div
        className={
          layout === "strip"
            ? STRIP_TRACK
            : "grid grid-cols-1 gap-x-4 gap-y-8 @sm:grid-cols-2 @[46rem]:grid-cols-3 @[54rem]:grid-cols-4"
        }
      >
        {cells}
      </div>
    </div>
  );
}
