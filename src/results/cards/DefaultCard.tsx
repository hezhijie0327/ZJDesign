// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { CircleAlert, Play } from "lucide-react";
import { type ReactNode, useState } from "react";
import { Button } from "../../atoms/Button/Button.tsx";
import { Snippet } from "../../elements/Snippet/Snippet.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { formatLength, imageAlt } from "../../lib/format.ts";
import { AudioPlayer } from "../../media/AudioPlayer.tsx";
import { cn } from "../../styles/cn.ts";
import { CHIP_META_OUTLINE } from "../../styles/fragments.ts";
import type { CardProps } from "../cardParts.tsx";
import { EmbedFrame, MetaLine, PrettyUrl, TextResultCard, ThumbZoomButton, Title } from "../cardParts.tsx";

export interface DefaultCardProps extends CardProps {
  /** Optional right-aligned slot on the URL row (e.g. `[n]` citation chip + read badges on source rails) */
  urlTrailing?: ReactNode;
  /** Optional trailing content on the engines row (e.g. citation count on knowledge sources) */
  enginesTrailing?: ReactNode;
}

/** News results share the DefaultCard anatomy (thumbnail on the right, same
 *  slot rhythm) so with-image and without-image news stay structurally
 *  identical to every other result. Canonical shared source card: SERP text
 *  results, `AiSearchSources` cards and knowledge source cards all render
 *  this one component over `ResultItem`. */
export function DefaultCard({ eager, result, globals, urlTrailing, enginesTrailing }: DefaultCardProps) {
  const t = useZjT();
  const [mediaFailed, setMediaFailed] = useState(false);
  const [mediaOpen, setMediaOpen] = useState(false);
  const mediaToggle =
    result.iframe_src || result.audio_src ? (
      <Button
        aria-expanded={mediaOpen}
        className={cn(CHIP_META_OUTLINE, "shrink-0")}
        onClick={() => {
          setMediaOpen((prev) => !prev);
        }}
        type="button"
        variant="bare"
      >
        <Play aria-hidden="true" className="size-3 shrink-0" />
        {mediaOpen ? t("misc.collapse") : result.iframe_src ? t("show_media") : t("play")}
      </Button>
    ) : null;
  const mediaExpansion =
    mediaOpen && result.iframe_src ? (
      <div className="mx-auto w-full">
        <EmbedFrame src={result.iframe_src} />
      </div>
    ) : mediaOpen && result.audio_src ? (
      mediaFailed ? (
        <p className="flex items-center gap-1.5 text-xs text-danger" role="alert">
          <CircleAlert aria-hidden="true" className="size-3.5 shrink-0" />
          {t("media_source_unavailable")}
        </p>
      ) : (
        <AudioPlayer
          className="mx-auto max-w-md"
          onError={() => {
            setMediaFailed(true);
          }}
          src={result.audio_src}
          title={result.title_text || t("play")}
        />
      )
    ) : null;
  const urlRow = <PrettyUrl globals={globals} result={result} />;
  return (
    <TextResultCard
      enginesTrailing={enginesTrailing}
      expansion={mediaExpansion}
      footer={mediaToggle}
      priority={result.priority}
      result={result}
    >
      <div className="flex h-full items-center gap-4">
        {/* the 2xl cap keeps list lines readable beside the thumbnail; a row
            without one drops the cap — the image slot folds back into the
            text instead of sitting empty */}
        <div className={cn("min-w-0 w-full", result.thumbnail ? "max-w-2xl" : "")}>
          {urlTrailing ? (
            <div className="flex min-w-0 items-center justify-between gap-2">
              <div className="min-w-0 flex-1">{urlRow}</div>
              <div className="flex shrink-0 items-center gap-1.5">{urlTrailing}</div>
            </div>
          ) : (
            urlRow
          )}
          <div className="mt-1">
            <Title globals={globals} result={result} />
          </div>
          <MetaLine result={result} />
          <Snippet
            chipToggle
            className="mt-1.5"
            contentHtml={result.content_html || t("no_description")}
            reserveSpace={false}
          />
        </div>
        {result.thumbnail ? (
          <ThumbZoomButton
            alt={imageAlt(result)}
            className="h-24 w-28 sm:w-40"
            eager={eager}
            lengthDisplay={formatLength(result.length_display, result.length_seconds)}
            src={result.thumbnail}
          />
        ) : null}
      </div>
    </TextResultCard>
  );
}
