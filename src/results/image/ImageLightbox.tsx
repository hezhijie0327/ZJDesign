// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { ChevronLeft, ChevronRight, Download, ExternalLink, ImageOff, Minus, Plus, X } from "lucide-react";
import type { KeyboardEvent as ReactKeyboardEvent } from "react";
import { useCallback, useEffect, useRef } from "react";
import { Button } from "../../atoms/Button/Button.tsx";
import { IconButton } from "../../atoms/IconButton/IconButton.tsx";
import { useHashDismiss } from "../../hooks/useHashDismiss.ts";
import { useZoomPan, ZOOM_MAX, ZOOM_MIN } from "../../hooks/useZoomPan.ts";
import { useZjT } from "../../i18n/context.tsx";
import { formatFilesize, imageAlt } from "../../lib/format.ts";
import { newTabLinkProps, resultHost } from "../../lib/url.ts";
import { LightboxDialogShell } from "../../media/LightboxDialogShell.tsx";
import { ProgressiveImage } from "../../media/ProgressiveImage.tsx";
import { cn } from "../../styles/cn.ts";
import { BTN_OUTLINE, BTN_PRIMARY } from "../../styles/fragments.ts";
import { EnginesLine } from "../cardParts.tsx";
import { useResultsSettings } from "../settingsContext.tsx";
import type { ResultItem } from "../types.ts";

/** Theme-following full-screen image desk on a native `<dialog>`: warm `--bg`
 *  paper ground, opaque `--surface` top/bottom bars with token ink text and
 *  controls, and `IconButton variant="glass"` discs for over-stage paging.
 *  Only physical media veils stay fixed; chrome never locks to black in the
 *  light tier. */

const IMAGE_VIEWER_HASH = "#image-viewer";

function downloadFilename(result: ResultItem): string {
  const raw = result.img_src ?? result.url ?? "image";
  try {
    const base = decodeURIComponent(
      new URL(raw, "https://local.invalid").pathname.split("/").filter(Boolean).pop() ?? "",
    );
    if (base) return base.replaceAll(/[/\\]/g, "_");
  } catch {
    // fall through to title-derived name
  }
  const stem = (result.title_text || "image").replaceAll(/[/\\]/g, "_").slice(0, 60);
  return /\.[a-z0-9]{2,4}$/i.test(stem) ? stem : `${stem}.${(result.img_format || "jpg").toLowerCase()}`;
}

export interface ImageLightboxProps {
  results: ResultItem[];
  index: number;
  /** exit phase: fade out, stop interacting, ignore keys (no second
   *  history.back from a repeated Escape while the fade plays) */
  closing?: boolean;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export function ImageLightbox({ results, index, closing = false, onClose, onNavigate }: ImageLightboxProps) {
  const t = useZjT();
  const settings = useResultsSettings();
  const result = results[index];
  const touchStartX = useRef<number | null>(null);
  const { contentProps, contentRef, pct, resetZoom, stageRef, zoom, zoomBy } = useZoomPan({
    clamp: true,
    cursorAnchor: true,
  });

  // reset whenever another image is opened (resetZoom itself is stable)
  // biome-ignore lint/correctness/useExhaustiveDependencies: index change must re-run the reset
  useEffect(() => {
    resetZoom();
  }, [index, resetZoom]);

  // the mobile back-gesture contract rides the package hook: opening sets
  // #image-viewer, a history unwind closes, a user close unwinds back —
  // `closing` (the exit fade) detaches the listener so a repeated Escape
  // cannot walk history twice
  const dismiss = useHashDismiss(IMAGE_VIEWER_HASH.slice(1), onClose, !closing);
  const close = useCallback(() => {
    dismiss();
  }, [dismiss]);

  const nav = useCallback(
    (delta: number) => {
      resetZoom();
      const next = (index + delta + results.length) % results.length;
      onNavigate(next);
    },
    [index, results.length, onNavigate, resetZoom],
  );

  if (!result) {
    return null;
  }

  const thumbSrc = result.thumbnail_src || result.img_src || "";
  const linkProps = newTabLinkProps(settings.resultsOnNewTab);

  const hostname = resultHost(result.url, result.netloc);
  // the title already names the site; engines whose source field adds
  // information (openverse: "flickr") keep the extra label
  const source = result.source?.toLowerCase() === hostname.toLowerCase() ? null : result.source;
  const formats = result.formats ?? [];

  const onKeyDown = (event: ReactKeyboardEvent<HTMLDialogElement>) => {
    if (closing) return;
    const zoomIn = event.key === "+" || event.key === "=";
    const zoomOut = event.key === "-";
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight" && !zoomIn && !zoomOut && event.key !== "0") {
      return;
    }
    // bubble-phase on dialog + stopPropagation keeps results-page arrow hotkeys quiet
    event.preventDefault();
    event.stopPropagation();
    if (event.key === "ArrowLeft") {
      nav(-1);
    } else if (event.key === "ArrowRight") {
      nav(1);
    } else if (event.key === "0") {
      resetZoom();
    } else if (zoomIn || zoomOut) {
      zoomBy(zoomIn ? 1 : -1);
    }
  };

  return (
    <LightboxDialogShell
      closing={closing}
      label={result.title_text || t("image_viewer")}
      onClose={close}
      onKeyDown={onKeyDown}
      onTouchEnd={(event) => {
        const start = touchStartX.current;
        const end = event.changedTouches[0]?.clientX ?? null;
        touchStartX.current = null;
        // Zoomed past 1x horizontal touch travel is panning, not paging.
        if (zoom <= 1 && start !== null && end !== null && Math.abs(end - start) > 48) {
          nav(end < start ? 1 : -1);
        }
      }}
      onTouchStart={(event) => {
        touchStartX.current = zoom > 1 ? null : (event.changedTouches[0]?.clientX ?? null);
      }}
      open={!closing}
      variant="desk"
    >
      {/* top bar: image details row + zoom controls + close (opaque bg-surface bar) */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-line bg-surface px-3 py-2 sm:px-4">
        <div className="flex min-w-0 flex-1 basis-40 flex-wrap items-center gap-x-4 gap-y-0.5 py-1.5 text-xs leading-5">
          <Label label={t("resolution")} value={result.resolution} />
          <Label label={t("type")} value={result.img_format} />
          <Label label={t("filesize")} value={formatFilesize(result.filesize)} />
          <Label label={t("source")} value={source} />
          {formats.length > 0 ? (
            <span className="inline-flex flex-wrap items-center gap-x-1">
              <span className="text-ink-3">{t("image_formats")}</span>
              {formats.map((ref, index) => (
                <span className="whitespace-nowrap" key={`${ref.url} ${ref.label}`}>
                  {index > 0 ? <span className="text-ink-3">· </span> : null}
                  <a
                    className="text-accent transition-colors dur-fast ease-standard hover:text-accent-hover hover:underline"
                    dir="ltr"
                    href={ref.url}
                    {...linkProps}
                  >
                    {ref.label}
                  </a>
                </span>
              ))}
            </span>
          ) : null}
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <IconButton label={t("lightbox.zoomOut")} onClick={() => zoomBy(-1)} disabled={zoom <= ZOOM_MIN} size="sm">
            <Minus aria-hidden="true" className="size-4" />
          </IconButton>
          <Button
            aria-label={t("lightbox.zoomReset")}
            className="min-h-7 min-w-11 rounded-full px-1.5 font-mono text-xs tabular-nums text-ink-2 transition-colors dur-fast ease-standard hover:bg-surface-2 hover:text-ink"
            onClick={resetZoom}
            variant="bare"
          >
            {pct}%
          </Button>
          <IconButton label={t("lightbox.zoomIn")} onClick={() => zoomBy(1)} disabled={zoom >= ZOOM_MAX} size="sm">
            <Plus aria-hidden="true" className="size-4" />
          </IconButton>
          <IconButton label={t("close")} className="ms-1" data-dialog-close="" onClick={close} variant="ghost">
            <X aria-hidden="true" className="size-4.5" />
          </IconButton>
        </div>
      </div>

      {/* image on the warm paper desk */}
      <div
        className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden p-3 sm:p-5"
        ref={stageRef}
      >
        <div
          aria-label={result.title_text}
          className={cn("flex h-full w-full items-center justify-center", zoom > 1 && "touch-none")}
          onDragStart={(event) => event.preventDefault()}
          role="img"
          ref={contentRef}
          {...contentProps}
        >
          <ProgressiveImage
            alt={imageAlt(result)}
            className="max-h-full max-w-full rounded-field shadow-card"
            fallbackClassName="h-full max-h-96 w-full bg-surface-2 text-ink-3"
            full={result.img_src ?? ""}
            thumbnail={thumbSrc}
          >
            <ImageOff className="size-10" />
          </ProgressiveImage>
        </div>
        <div className="absolute end-4 bottom-4 flex gap-2 sm:end-6">
          <IconButton
            className="size-11"
            label={t("previous_page")}
            onClick={() => {
              nav(-1);
            }}
            variant="glass"
          >
            <ChevronLeft className="size-5" />
          </IconButton>
          <IconButton
            className="size-11"
            label={t("next_page")}
            onClick={() => {
              nav(1);
            }}
            variant="glass"
          >
            <ChevronRight className="size-5" />
          </IconButton>
        </div>
      </div>

      {/* bottom bar: title block + actions; wraps cleanly below sm */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-x-3 gap-y-2 border-t border-line bg-surface px-3 py-2.5 sm:px-5 sm:py-3">
        <div className="min-w-0 flex-1 basis-44">
          {result.url ? (
            <a
              className="block truncate text-sm font-medium text-ink hover:text-accent hover:underline"
              dir="auto"
              href={result.url}
              {...linkProps}
            >
              {result.title_text}
            </a>
          ) : (
            <p className="truncate text-sm font-medium text-ink" dir="auto">
              {result.title_text}
            </p>
          )}
          {hostname ? (
            <p className="truncate text-xs text-ink-3" dir="ltr">
              {hostname}
            </p>
          ) : null}
          <EnginesLine result={result} />
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2 text-control">
          {result.img_src ? (
            <a
              className={cn(BTN_PRIMARY, "h-9 whitespace-nowrap px-3 text-control")}
              href={result.img_src}
              {...linkProps}
            >
              {t("view_original")}
              <ExternalLink aria-hidden="true" className="size-3.5" />
            </a>
          ) : null}
          {result.img_src ? (
            <a
              className={cn(BTN_OUTLINE, "h-9 whitespace-nowrap px-3 text-control")}
              download={downloadFilename(result)}
              href={result.img_src}
              rel="noreferrer"
            >
              <Download aria-hidden="true" className="size-3.5" />
              {t("download")}
            </a>
          ) : null}
        </div>
      </div>
    </LightboxDialogShell>
  );
}

function Label({ label, value }: { label: string; value: string | null | undefined }) {
  if (!value) {
    return null;
  }
  return (
    <span className="whitespace-nowrap">
      <span className="text-ink-3">{label} </span>
      <span className="text-ink-2">{value}</span>
    </span>
  );
}
