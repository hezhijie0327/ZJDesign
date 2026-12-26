// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { CircleAlert, Download, FileText, Film, Music, Play } from "lucide-react";
import { type ReactNode, useState } from "react";

import { Button } from "../../atoms/Button/Button.tsx";
import { Snippet } from "../../elements/Snippet/Snippet.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { AudioPlayer } from "../../media/AudioPlayer.tsx";
import { VideoPlayer } from "../../media/VideoPlayer.tsx";
import { cn } from "../../styles/cn.ts";
import { CHIP_META_OUTLINE, META_ROW_SWIPE } from "../../styles/fragments.ts";
import type { CardProps } from "../cardParts.tsx";
import { PrettyUrl, resultSnippetClamp, TextResultCard, Title } from "../cardParts.tsx";

/** General file-download layout, sharing the transfer-card language of the
    torrent card: type icon tile, compact stat strip, primary action. Media
    previews ride the canonical `VideoPlayer` / `AudioPlayer` bars with a
    flat inline error line on failure (never a card inside a card). */
export function FileCard({ result, globals }: CardProps) {
  const t = useZjT();
  const [mediaFailed, setMediaFailed] = useState(false);
  const [mediaOpen, setMediaOpen] = useState(false);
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

  const snippetClamp = resultSnippetClamp(
    stats.some(([, value]) => Boolean(value)),
    Boolean((result.embedded && !isMedia) || result.metadata || (result.embedded && isMedia)),
  );
  const footerChips: ReactNode[] = [];
  if (result.embedded && !isMedia) {
    footerChips.push(
      <a className={CHIP_META_OUTLINE} download href={result.embedded} key="download" rel="noreferrer" target="_blank">
        <Download aria-hidden="true" className="size-3 shrink-0" />
        {t("download")}
      </a>,
    );
  }
  if (result.embedded && isMedia) {
    footerChips.push(
      <Button
        aria-expanded={mediaOpen}
        className={CHIP_META_OUTLINE}
        key="media"
        onClick={() => {
          setMediaOpen((prev) => !prev);
        }}
        type="button"
        variant="bare"
      >
        <Play aria-hidden="true" className="size-3 shrink-0" />
        {mediaOpen ? t("misc.collapse") : result.mtype === "video" ? t("show_media") : t("play")}
      </Button>,
    );
  }
  const footer = footerChips.length > 0 ? footerChips : null;
  const mediaExpansion =
    mediaOpen && result.embedded && isMedia ? (
      result.mtype === "video" ? (
        mediaFailed ? (
          errorLine
        ) : (
          <div className="mx-auto w-full max-w-lg [&>div]:my-0">
            <VideoPlayer
              label={result.title_text || t("play")}
              onError={() => setMediaFailed(true)}
              poster={result.thumbnail}
              src={result.embedded}
            />
          </div>
        )
      ) : mediaFailed ? (
        errorLine
      ) : (
        <AudioPlayer
          className="mx-auto max-w-md"
          onError={() => setMediaFailed(true)}
          src={result.embedded}
          title={result.title_text || t("play")}
        />
      )
    ) : null;
  return (
    <TextResultCard expansion={mediaExpansion} footer={footer} result={result} priority={result.priority}>
      <div className="flex gap-4">
        <span className={cn("grid size-14 shrink-0 self-start place-items-center rounded-xl", tileClass)}>
          {tileIcon}
        </span>
        <div className="min-w-0 flex-1">
          <PrettyUrl globals={globals} result={result} />
          <div className="mt-1">
            <Title globals={globals} result={result} />
          </div>
          {stats.some(([, value]) => Boolean(value)) ? (
            <div className={cn(META_ROW_SWIPE, "mt-1 min-h-5 gap-1 text-xs text-ink-3")}>
              {stats
                .filter(([, value]) => Boolean(value))
                .map(([label, value], index) => (
                  <span className="inline-flex items-center gap-1" key={label}>
                    {index > 0 ? <span className="text-ink-3"> · </span> : null}
                    {label}:
                    <span className="text-ink-2" dir="auto">
                      {value}
                    </span>
                  </span>
                ))}
            </div>
          ) : null}
          {result.abstract_html ? (
            <Snippet {...snippetClamp} chipToggle className="mt-1.5 max-w-prose" contentHtml={result.abstract_html} />
          ) : null}
          {result.content_html ? (
            <Snippet {...snippetClamp} chipToggle className="mt-1.5 max-w-prose" contentHtml={result.content_html} />
          ) : null}
        </div>
      </div>
    </TextResultCard>
  );
}
