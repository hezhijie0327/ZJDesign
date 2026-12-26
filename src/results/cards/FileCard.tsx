// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { CircleAlert, Download, FileText, Film, Music } from "lucide-react";
import { useState } from "react";

import { Snippet } from "../../elements/Snippet/Snippet.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { AudioPlayer } from "../../media/AudioPlayer.tsx";
import { VideoPlayer } from "../../media/VideoPlayer.tsx";
import { cn } from "../../styles/cn.ts";
import { CHIP_META_OUTLINE, META_ROW_SWIPE } from "../../styles/fragments.ts";
import type { CardProps } from "../cardParts.tsx";
import { EnginesLine, MediaCollapse, PrettyUrl, ResultArticle, Title } from "../cardParts.tsx";

/** General file-download layout, sharing the transfer-card language of the
    torrent card: type icon tile, compact stat strip, primary action. Media
    previews ride the canonical `VideoPlayer` / `AudioPlayer` bars with a
    flat inline error line on failure (never a card inside a card). */
export function FileCard({ result, globals }: CardProps) {
  const t = useZjT();
  const [mediaFailed, setMediaFailed] = useState(false);
  const isMedia = result.mtype === "audio" || result.mtype === "video";
  const tileClass = isMedia ? "bg-accent-soft text-accent" : "bg-surface-2 text-ink-3";
  const tileIcon =
    result.mtype === "audio" ? (
      <Music className="size-6" />
    ) : result.mtype === "video" ? (
      <Film className="size-6" />
    ) : (
      <FileText className="size-6" />
    );
  const stats: Array<[string, string | undefined]> = [
    [t("author"), result.author],
    [t("filename"), result.filename],
    [t("filesize"), result.size],
    [t("date"), result.time],
    [t("type"), result.mimetype],
  ];
  const errorLine = mediaFailed ? (
    <p className="mt-2 flex items-center gap-1.5 text-xs text-danger" role="alert">
      <CircleAlert aria-hidden="true" className="size-3.5 shrink-0" />
      {t("media_source_unavailable")}
    </p>
  ) : null;

  const hasMeta = stats.some(([, value]) => Boolean(value));
  return (
    <ResultArticle priority={result.priority}>
      <div className="flex gap-4">
        <span className={cn("grid size-14 shrink-0 self-start place-items-center rounded-xl", tileClass)}>
          {tileIcon}
        </span>
        <div className="min-w-0 flex-1">
          <PrettyUrl globals={globals} result={result} />
          <div className="mt-1">
            <Title globals={globals} result={result} />
          </div>
          <div className={cn(META_ROW_SWIPE, "mt-1 min-h-5 gap-x-4 text-xs text-ink-3")}>
            {stats
              .filter(([, value]) => Boolean(value))
              .map(([label, value]) => (
                <span className="inline-flex items-center gap-1" key={label}>
                  {label}:
                  <span className="text-ink-2" dir="auto">
                    {value}
                  </span>
                </span>
              ))}
          </div>
          {result.abstract_html ? <Snippet className="mt-1.5 max-w-prose" contentHtml={result.abstract_html} /> : null}
          {result.content_html ? <Snippet className="mt-1.5 max-w-prose" contentHtml={result.content_html} /> : null}
          {result.embedded && isMedia ? (
            result.mtype === "video" ? (
              <MediaCollapse hideLabel={t("hide_media")} showLabel={t("show_media")}>
                {() =>
                  mediaFailed || !result.embedded ? (
                    errorLine
                  ) : (
                    <div className="max-w-lg [&>div]:my-0">
                      <VideoPlayer
                        label={result.title_text || t("play")}
                        onError={() => setMediaFailed(true)}
                        poster={result.thumbnail}
                        src={result.embedded}
                      />
                    </div>
                  )
                }
              </MediaCollapse>
            ) : mediaFailed ? (
              errorLine
            ) : (
              // audio: inline player bar (preload="metadata" inside AudioPlayer keeps it cheap)
              <AudioPlayer
                className="mt-2 max-w-md"
                onError={() => {
                  setMediaFailed(true);
                }}
                src={result.embedded}
                title={result.title_text || t("play")}
              />
            )
          ) : null}
        </div>
      </div>
      {result.embedded && !isMedia ? (
        <div className="mt-2 flex flex-wrap items-center gap-1.5 text-xs">
          <a className={CHIP_META_OUTLINE} download href={result.embedded} rel="noreferrer" target="_blank">
            <Download aria-hidden="true" className="size-3" />
            {t("download")}
          </a>
        </div>
      ) : null}
      <EnginesLine result={result} />
      {hasMeta ? null : <div aria-hidden="true" className="mt-1 h-5" />}
    </ResultArticle>
  );
}
