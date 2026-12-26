// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Play } from "lucide-react";
import { useState } from "react";

import { Button } from "../../atoms/Button/Button.tsx";
import { Snippet } from "../../elements/Snippet/Snippet.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { formatLength, imageAlt } from "../../lib/format.ts";
import { MediaEmbed } from "../../media/MediaEmbed.tsx";
import { cn } from "../../styles/cn.ts";
import { CHIP_META_OUTLINE, TILE_ACTION_DARK } from "../../styles/fragments.ts";
import type { CardProps } from "../cardParts.tsx";
import {
  hasResultMeta,
  MetaLine,
  PrettyUrl,
  ResultLink,
  resultSnippetClamp,
  TextResultCard,
  Thumb,
  Title,
} from "../cardParts.tsx";
import { TilePreviewOverlay } from "../TilePreviewOverlay.tsx";

export function VideoCard({ eager, result, globals }: CardProps) {
  const t = useZjT();
  const snippetClamp = resultSnippetClamp(hasResultMeta(result), Boolean(result.metadata));
  const [previewOpen, setPreviewOpen] = useState(false);
  const hasMedia = Boolean(result.iframe_src);
  const embedSrc = result.iframe_src ?? "";

  return (
    <TextResultCard result={result} priority={result.priority}>
      <div className="flex h-full items-center gap-4">
        {/* same doctrine as DefaultCard: no thumbnail, no 2xl cap */}
        <div className={cn("min-w-0 w-full", result.thumbnail ? "max-w-2xl" : "")}>
          <PrettyUrl globals={globals} result={result} />
          <div className="mt-1">
            <Title globals={globals} result={result} />
          </div>
          <MetaLine result={result} />
          {/* Play trigger is reachable BOTH with and without a thumbnail — the
              inline preview branch below now mounts for no-thumbnail results too. */}
          {!result.thumbnail && hasMedia ? (
            <Button
              aria-pressed={previewOpen}
              className={cn(CHIP_META_OUTLINE, "mt-1 self-start")}
              onClick={() => setPreviewOpen((prev) => !prev)}
              variant="bare"
            >
              <Play aria-hidden="true" className="size-3 shrink-0" />
              {previewOpen ? t("hide_video") : t("play")}
            </Button>
          ) : null}
          {hasMedia ? (
            <TilePreviewOverlay open={!result.thumbnail && previewOpen} variant="inline">
              <MediaEmbed className="my-0" lazy={false} src={embedSrc} title={result.title_text} />
            </TilePreviewOverlay>
          ) : null}
          <Snippet
            {...snippetClamp}
            chipToggle
            className="mt-1.5"
            contentHtml={result.content_html || t("no_description")}
          />
        </div>
        {result.thumbnail ? (
          // fixed slot width (no layout-width `transition-all` between two widths)
          <div className="relative ms-auto w-40 shrink-0">
            <div className="relative aspect-video overflow-hidden rounded-xl bg-surface-2">
              <ResultLink className="block size-full" globals={globals} result={result}>
                <Thumb
                  alt={imageAlt(result)}
                  className="size-full"
                  eager={eager}
                  lengthDisplay={formatLength(result.length_display, result.length_seconds)}
                  src={result.thumbnail}
                />
              </ResultLink>
              {hasMedia ? (
                <TilePreviewOverlay
                  className="bg-black"
                  closeLabel={t("hide_video")}
                  onClose={() => {
                    setPreviewOpen(false);
                  }}
                  open={previewOpen}
                >
                  <MediaEmbed
                    className="my-0 aspect-auto size-full rounded-none border-0"
                    iframeClassName="rounded-none"
                    lazy={false}
                    src={embedSrc}
                    title={result.title_text}
                  />
                </TilePreviewOverlay>
              ) : null}
              {hasMedia && !previewOpen ? (
                <Button
                  aria-label={t("play")}
                  className="group/play absolute inset-0 z-10 grid size-full place-items-center bg-scrim/0 text-white transition-colors hover:bg-scrim/30"
                  onClick={() => {
                    setPreviewOpen(true);
                  }}
                  title={t("play")}
                  variant="bare"
                >
                  <span
                    className={cn(
                      TILE_ACTION_DARK,
                      "size-9 shadow-pop group-hover/play:bg-accent-strong group-hover/play:text-accent-contrast",
                    )}
                  >
                    <Play aria-hidden="true" className="size-4.5 translate-x-px" />
                  </span>
                </Button>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>
    </TextResultCard>
  );
}
