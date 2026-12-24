// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0
import { imageAlt } from "../../lib/format.ts";

/**
 * Kagi-style image lightbox: image centered, top bar with the image details
 * row, prev/next round buttons, bottom bar with actions, keyboard
 * navigation, touch swipe, zoom & drag-pan, and an #image-viewer hash so
 * the back button dismisses it.
 */

import { ChevronLeft, ChevronRight, Download, ExternalLink, ImageOff, X } from "lucide-react";
import { useCallback, useEffect, useRef } from "react";
import { newTabLinkProps, resultHost } from "../../ai/url.ts";
import { useDialogFocus, useHashDismiss, useZoomPan } from "../../hooks/index.ts";
import { useZjT } from "../../i18n/index.ts";
import { formatFilesize } from "../../lib/format.ts";
import { ProgressiveImage } from "../../media/index.ts";
import { EnginesLine } from "../cardParts.tsx";
import { useResultsSettings } from "../settingsContext.tsx";
import type { ResultItem } from "../types.ts";

/** The viewer is a fixed DARK media overlay in every palette (like photo
    viewers everywhere): the physical-black family — bg-black grounds and
    white-alpha text, the sanctioned fixed-dark language (DESIGN.md §2
    scrims / TILE_BADGE), no zinc literals and nothing theme-flipped. */

const IMAGE_VIEWER_HASH = "#image-viewer";
export function Lightbox({
  results,
  index,
  closing = false,
  onClose,
  onNavigate,
}: {
  results: ResultItem[];
  index: number;
  /** exit phase: fade out, stop interacting, ignore keys (no second
      history.back from a repeated Escape while the fade plays) */
  closing?: boolean;
  onClose: () => void;
  onNavigate: (index: number) => void;
}) {
  const t = useZjT();
  const settings = useResultsSettings();
  const result = results[index];
  const touchStartX = useRef<number | null>(null);
  // active=false the moment closing starts: focus returns to the trigger
  // immediately instead of after the exit animation unmounts the viewer
  const dialogRef = useDialogFocus<HTMLDivElement>(!closing);
  const { contentProps, pct, resetZoom, stageRef, zoom, zoomBy } = useZoomPan();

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

  useEffect(() => {
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (closing) {
        return;
      }
      const zoomIn = event.key === "+" || event.key === "=";
      const zoomOut = event.key === "-";
      if (
        event.key !== "Escape" &&
        event.key !== "ArrowLeft" &&
        event.key !== "ArrowRight" &&
        !zoomIn &&
        !zoomOut &&
        event.key !== "0"
      ) {
        return;
      }
      // capture phase so the results-page hotkeys (arrows paginate) don't
      // also fire while the viewer is open
      event.stopPropagation();
      if (event.key === "Escape") {
        close();
      } else if (event.key === "ArrowLeft") {
        nav(-1);
      } else if (event.key === "ArrowRight") {
        nav(1);
      } else if (event.key === "0") {
        resetZoom();
      } else if (zoomIn || zoomOut) {
        // keyboard path of the wheel zoom: same 0.5×–5× window, ±15% steps
        zoomBy(zoomIn ? 1 : -1);
      }
    };
    window.addEventListener("keydown", onKeyDown, { capture: true });
    return () => {
      window.removeEventListener("keydown", onKeyDown, { capture: true });
    };
  }, [closing, close, nav, resetZoom, zoomBy]);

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

  return (
    <div
      aria-label={result.title_text || t("image_viewer")}
      aria-modal="true"
      className={`fixed inset-0 z-100 flex flex-col bg-black/97 ${closing ? "pointer-events-none animate-fade-out" : "animate-fade-in"}`}
      inert={closing || undefined}
      onTouchEnd={(event) => {
        const start = touchStartX.current;
        const end = event.changedTouches[0]?.clientX ?? null;
        touchStartX.current = null;
        if (start !== null && end !== null && Math.abs(end - start) > 48) {
          nav(end < start ? 1 : -1);
        }
      }}
      onTouchStart={(event) => {
        touchStartX.current = event.changedTouches[0]?.clientX ?? null;
      }}
      ref={dialogRef}
      role="dialog"
      tabIndex={-1}
    >
      {/* top bar: the image details as a permanent inline row (wrapping on
          narrow viewports — same data at every width, no toggle), the zoom
          percentage appended while zoomed, close at the end */}
      <div className="flex items-start justify-between gap-3 p-3">
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-4 gap-y-0.5 py-1.5 text-xs leading-5">
          <Label label={t("resolution")} value={result.resolution} />
          <Label label={t("type")} value={result.img_format} />
          <Label label={t("filesize")} value={formatFilesize(result.filesize)} />
          <Label label={t("source")} value={source} />
          {formats.length > 0 ? (
            <span className="inline-flex flex-wrap items-center gap-x-1">
              <span className="text-white/55">{t("image_formats")}</span>
              {formats.map((ref, index) => (
                <span className="whitespace-nowrap" key={`${ref.url} ${ref.label}`}>
                  {index > 0 ? <span className="text-white/40">· </span> : null}
                  <a
                    className="text-white/90 transition-colors hover:text-white hover:underline"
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
          {zoom !== 1 ? (
            <span className="whitespace-nowrap text-white/55" dir="ltr">
              {pct}%
            </span>
          ) : null}
        </div>
        <button
          aria-label={t("close")}
          className="grid size-9 shrink-0 place-items-center rounded-full text-white/75 transition-colors hover:bg-white/10 hover:text-white"
          data-dialog-close=""
          onClick={close}
          type="button"
        >
          <X className="size-4.5" />
        </button>
      </div>

      {/* image */}
      <div
        className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden px-4 pb-4"
        ref={stageRef}
      >
        <div
          aria-label={result.title_text}
          className={`flex items-center justify-center ${zoom > 1 ? "touch-none" : ""}`}
          role="img"
          {...contentProps}
        >
          <ProgressiveImage
            alt={imageAlt(result)}
            className="max-h-[76vh] max-w-full rounded-md"
            fallbackClassName="flex h-[60vh] w-full items-center justify-center bg-transparent text-white/55"
            full={result.img_src ?? ""}
            thumbnail={thumbSrc}
          >
            <ImageOff className="size-10" />
          </ProgressiveImage>
        </div>
        <div className="absolute bottom-2 right-5 flex gap-2">
          <button
            aria-label={t("previous_page")}
            className="grid size-11 place-items-center rounded-full bg-white/10 text-white/90 backdrop-blur transition-colors hover:bg-white/20 hover:text-white"
            onClick={() => {
              nav(-1);
            }}
            type="button"
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            aria-label={t("next_page")}
            className="grid size-11 place-items-center rounded-full bg-white/10 text-white/90 backdrop-blur transition-colors hover:bg-white/20 hover:text-white"
            onClick={() => {
              nav(1);
            }}
            type="button"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>

      {/* bottom bar: title block + the fixed action buttons as the right
          anchor; the image details render as the permanent inline row */}
      <div className="flex items-center gap-x-4 border-t border-white/10 bg-black/97 px-5 py-3">
        <div className="min-w-0 flex-1">
          {result.url ? (
            <a
              className="block truncate text-sm font-medium text-white hover:underline"
              dir="auto"
              href={result.url}
              {...linkProps}
            >
              {result.title_text}
            </a>
          ) : (
            <p className="truncate text-sm font-medium text-white" dir="auto">
              {result.title_text}
            </p>
          )}
          {hostname ? (
            <p className="truncate text-xs text-white/55" dir="ltr">
              {hostname}
            </p>
          ) : null}
          <EnginesLine result={result} tone="dark" />
        </div>

        <div className="flex shrink-0 items-center gap-2 text-control">
          {result.img_src ? (
            <a
              className="inline-flex items-center gap-1.5 rounded-full border border-white/40 px-3 py-1.5 font-medium text-white/90 transition-colors hover:border-white/90"
              href={result.img_src}
              {...linkProps}
            >
              {t("view_original")}
              <ExternalLink className="size-3.5" />
            </a>
          ) : null}
          {result.img_src ? (
            <a
              className="inline-flex items-center gap-1.5 rounded-full bg-accent-strong px-3 py-1.5 font-medium text-accent-contrast transition-colors hover:bg-accent-strong-hover"
              href={result.img_src}
              {...linkProps}
            >
              {t("download")}
              <Download className="size-3.5" />
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function Label({ label, value }: { label: string; value: string | null | undefined }) {
  if (!value) {
    return null;
  }
  return (
    <span className="whitespace-nowrap">
      <span className="text-white/55">{label} </span>
      <span className="text-white/90">{value}</span>
    </span>
  );
}
