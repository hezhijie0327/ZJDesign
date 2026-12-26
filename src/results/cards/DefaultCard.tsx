// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { CircleAlert, Play } from "lucide-react";
import { useState } from "react";
import { Button } from "../../atoms/Button/Button.tsx";
import { Snippet } from "../../elements/Snippet/Snippet.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { formatLength, imageAlt } from "../../lib/format.ts";
import { AudioPlayer } from "../../media/AudioPlayer.tsx";
import { cn } from "../../styles/cn.ts";
import { CHIP_META_OUTLINE } from "../../styles/fragments.ts";
import type { CardProps } from "../cardParts.tsx";
import {
  EmbedFrame,
  hasResultMeta,
  MetaLine,
  PrettyUrl,
  resultSnippetClamp,
  TextResultCard,
  ThumbZoomButton,
  Title,
} from "../cardParts.tsx";

/** News results share the DefaultCard anatomy (thumbnail on the right, same
    slot rhythm) so with-image and without-image news stay structurally
    identical to every other result. */

export function DefaultCard({ eager, result, globals }: CardProps) {
  const t = useZjT();
  const [mediaFailed, setMediaFailed] = useState(false);
  const [mediaOpen, setMediaOpen] = useState(false);
  const snippetClamp = resultSnippetClamp(
    hasResultMeta(result),
    Boolean(result.metadata || result.iframe_src || result.audio_src),
  );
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
  return (
    <TextResultCard expansion={mediaExpansion} footer={mediaToggle} result={result} priority={result.priority}>
      <div className="flex h-full items-center gap-4">
        {/* the 2xl cap keeps list lines readable beside the thumbnail; a row
            without one drops the cap — the image slot folds back into the
            text instead of sitting empty */}
        <div className={cn("min-w-0 w-full", result.thumbnail ? "max-w-2xl" : "")}>
          <PrettyUrl globals={globals} result={result} />
          <div className="mt-1">
            <Title globals={globals} result={result} />
          </div>
          <MetaLine result={result} />
          <Snippet
            {...snippetClamp}
            chipToggle
            className="mt-1.5"
            contentHtml={result.content_html || t("no_description")}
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
