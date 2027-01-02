// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/** Music-intent layout: square album-art tiles mirroring the video grid.
    Playable results open a shared `AudioPlayer` bar (or the unified
    `MediaEmbed` player when embeddable / when raw audio fails). */

import { Music as MusicIcon, Play, X } from "lucide-react";
import { useState } from "react";

import { IconButton } from "../atoms/IconButton/IconButton.tsx";
import { useZjT } from "../i18n/context.tsx";
import { formatDate, formatLength, imageAlt } from "../lib/format.ts";
import { AudioPlayer } from "../media/AudioPlayer.tsx";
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
  TilePlaceholder,
  TileThumb,
  TileTitle,
} from "./tileParts.tsx";
import type { GlobalData, ResultItem } from "./types.ts";

export function MusicGrid({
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
  // Playback + audio fallback keyed by result URL so reordered/appended pages
  // never swap which track is open under a stale array index.
  const [playingUrl, setPlayingUrl] = useState<string | null>(null);
  const [audioFallback, setAudioFallback] = useState<Record<string, boolean>>({});
  const close = () => setPlayingUrl(null);

  const cells = results.map((result, index) => {
    const length = formatLength(result.length_display, result.length_seconds);
    const isPlaying = playingUrl === result.url;
    const audioSrc = result.audio_src || "";
    const embedSrc = result.iframe_src || "";
    const playable = Boolean(audioSrc || embedSrc);
    const useEmbed = !audioSrc || Boolean(audioFallback[result.url]);

    return (
      <TileCell
        className={layout === "strip" ? stripCellClass("w-52") : undefined}
        hotkeyIndex={indexOffset + index}
        key={`${result.url}-${index}`}
        selected={selected}
      >
        <div className="relative">
          <ResultLink
            className="relative block aspect-square overflow-hidden rounded-xl bg-surface-2"
            globals={globals}
            result={result}
          >
            <TileThumb
              alt={imageAlt(result)}
              eager={indexOffset + index < 4}
              placeholder={<TilePlaceholder icon={MusicIcon} />}
              src={result.thumbnail}
            />
            {length ? <TileBadge>{length}</TileBadge> : null}
            <TileFavicon src={result.favicon} url={result.url} />
          </ResultLink>
          {playable && !useEmbed ? (
            <TilePreviewOverlay open={isPlaying} variant="inline">
              <div className="flex items-center gap-1.5">
                <AudioPlayer
                  autoPlay
                  className="min-w-0 flex-1 rounded-field p-2"
                  compact
                  onError={() => {
                    // raw stream failed — fall back to the embed when one exists, else close
                    if (embedSrc) {
                      setAudioFallback((prev) => ({ ...prev, [result.url]: true }));
                    } else {
                      setPlayingUrl(null);
                    }
                  }}
                  src={audioSrc}
                  title={result.title_text}
                />
                <IconButton label={t("close")} onClick={close} size="sm">
                  <X aria-hidden="true" className="size-3.5" />
                </IconButton>
              </div>
            </TilePreviewOverlay>
          ) : null}
          {embedSrc && useEmbed ? (
            <TilePreviewOverlay className="bg-black" closeLabel={t("hide_media")} onClose={close} open={isPlaying}>
              <MediaEmbed
                className="my-0 aspect-auto size-full rounded-none border-0"
                iframeClassName="rounded-none"
                lazy={false}
                src={embedSrc}
                title={result.title_text}
              />
            </TilePreviewOverlay>
          ) : null}
          {playable && !isPlaying ? (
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
          right={<TileMetaDate date={result.published_date ? formatDate(result.published_date) : null} />}
        />
        <div className="mt-auto pt-1.5">
          <TileEngines result={result} />
        </div>
      </TileCell>
    );
  });
  return (
    <div className={layout === "strip" ? STRIP_SCROLLER : "@container w-full min-w-0"}>
      <div
        className={
          layout === "strip"
            ? STRIP_TRACK
            : "grid grid-cols-2 gap-x-4 gap-y-8 @sm:grid-cols-3 @[46rem]:grid-cols-4 @5xl:grid-cols-5"
        }
      >
        {cells}
      </div>
    </div>
  );
}
