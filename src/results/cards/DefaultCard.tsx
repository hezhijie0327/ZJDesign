// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { CircleAlert } from "lucide-react";
import { useState } from "react";
import { Snippet } from "../../elements/Snippet/Snippet.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { formatLength, imageAlt } from "../../lib/format.ts";
import { AudioPlayer } from "../../media/AudioPlayer.tsx";
import { cn } from "../../styles/cn.ts";
import type { CardProps } from "../cardParts.tsx";
import {
  EmbedFrame,
  EnginesLine,
  hasResultMeta,
  MediaCollapse,
  MetaLine,
  PrettyUrl,
  ResultArticle,
  ThumbZoomButton,
  Title,
} from "../cardParts.tsx";

/** News results share the DefaultCard anatomy (thumbnail on the right, same
    slot rhythm) so with-image and without-image news stay structurally
    identical to every other result. */

export function DefaultCard({ eager, result, globals }: CardProps) {
  const t = useZjT();
  const [mediaFailed, setMediaFailed] = useState(false);
  return (
    <ResultArticle priority={result.priority}>
      <div className="flex gap-4">
        {/* the 2xl cap keeps list lines readable beside the thumbnail; a row
            without one drops the cap — the image slot folds back into the
            text instead of sitting empty */}
        <div className={cn("min-w-0 w-full", result.thumbnail ? "max-w-2xl" : "")}>
          <PrettyUrl globals={globals} result={result} />
          <div className="mt-1">
            <Title globals={globals} result={result} />
          </div>
          <MetaLine result={result} />
          {result.iframe_src ? (
            <div className="mt-2">
              <MediaCollapse hideLabel={t("hide_media")} showLabel={t("show_media")}>
                {() => <EmbedFrame src={result.iframe_src ?? ""} />}
              </MediaCollapse>
            </div>
          ) : null}
          <Snippet className="mt-1.5" contentHtml={result.content_html || t("no_description")} />
          {result.audio_src ? (
            mediaFailed ? (
              <p className="mt-2 flex items-center gap-1.5 text-xs text-danger" role="alert">
                <CircleAlert aria-hidden="true" className="size-3.5 shrink-0" />
                {t("media_source_unavailable")}
              </p>
            ) : (
              <AudioPlayer
                className="mt-2 max-w-md"
                onError={() => {
                  setMediaFailed(true);
                }}
                src={result.audio_src}
                title={result.title_text || t("play")}
              />
            )
          ) : null}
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
      <EnginesLine result={result} />
      {hasResultMeta(result) ? null : <div aria-hidden="true" className="mt-1 h-5" />}
    </ResultArticle>
  );
}
