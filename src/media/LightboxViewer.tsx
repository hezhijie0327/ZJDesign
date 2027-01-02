import { ChevronLeft, ChevronRight, Download, Minus, Plus, X } from "lucide-react";
import type { KeyboardEvent } from "react";
import { useCallback, useEffect, useRef, useState } from "react";

import { Button } from "../atoms/Button/Button.tsx";
import { IconButton } from "../atoms/IconButton/IconButton.tsx";
import { Image } from "../atoms/Image/Image.tsx";
import { MorphIcon } from "../elements/MorphIcon/MorphIcon.tsx";
import { useExitPresence } from "../hooks/useExitPresence.ts";
import { useZoomPan, ZOOM_MAX, ZOOM_MIN } from "../hooks/useZoomPan.ts";
import { useZjT } from "../i18n/context.tsx";
import { MORPH_GLYPHS } from "../lib/morphGlyphs.ts";
import { cn } from "../styles/cn.ts";
import type { LightboxLabels } from "./Lightbox.tsx";
import { LightboxDialogShell } from "./LightboxDialogShell.tsx";
import { type ModelFormat, ModelViewer } from "./ModelViewer.tsx";

/** A gallery item: a bitmap URL, or trusted SVG markup serialized at click
 *  time (a mermaid securityLevel product — SVG-as-image secure static mode
 *  does not render foreignObject, so the svg must ride inline to zoom as
 *  vectors). */
export type LightboxItem =
  | { alt: string; kind: "img"; src: string }
  | { alt: string; html: string; kind: "svg" }
  | { alt: string; format?: ModelFormat; kind: "model"; poster?: string; src: string };

function downloadFilename(item: Extract<LightboxItem, { kind: "img" | "svg" }>): string {
  if (item.kind === "img") {
    try {
      const base = decodeURIComponent(
        new URL(item.src, "https://local.invalid").pathname.split("/").filter(Boolean).pop() ?? "",
      );
      const clean = base.replaceAll(/[/\\]/g, "_").trim();
      if (clean) return clean;
    } catch {
      // fall through to alt-derived name
    }
  }
  const stem = (item.alt.trim() || "image").replaceAll(/[/\\]/g, "_").slice(0, 60);
  if (item.kind === "svg") {
    return /\.svg$/i.test(stem) ? stem : `${stem}.svg`;
  }
  return /\.[a-z0-9]{2,5}$/i.test(stem) ? stem : `${stem}.jpg`;
}

const IMAGE_MIME_EXT: Record<string, string> = {
  "image/avif": ".avif",
  "image/bmp": ".bmp",
  "image/gif": ".gif",
  "image/jpeg": ".jpg",
  "image/jpg": ".jpg",
  "image/png": ".png",
  "image/svg+xml": ".svg",
  "image/tiff": ".tiff",
  "image/webp": ".webp",
  "image/vnd.microsoft.icon": ".ico",
  "image/x-icon": ".ico",
};

function extensionForMime(mime: string): string {
  const norm = (mime.split(";")[0] ?? "").trim().toLowerCase();
  if (IMAGE_MIME_EXT[norm]) return IMAGE_MIME_EXT[norm];
  if (norm.startsWith("image/")) {
    const sub = norm.slice(6).replace(/^x-/, "");
    if (/^[a-z0-9]{2,5}$/.test(sub)) return `.${sub}`;
  }
  return "";
}

function altImageStem(alt: string): string {
  const stem = alt
    .trim()
    .replaceAll(/[/\\]/g, "_")
    .replace(/\.(avif|bmp|gif|jpe?g|png|svg|tiff?|webp|ico)$/i, "")
    .trim()
    .slice(0, 60);
  return stem || "image";
}

function clickDownloadAnchor(href: string, download: string, rel?: string): void {
  const a = document.createElement("a");
  a.href = href;
  a.download = download;
  if (rel) a.rel = rel;
  document.body.append(a);
  a.click();
  a.remove();
}

/** Decrypted sealed images are `blob:` URLs holding plaintext bytes (or inline
 *  `data:` URIs). Their pathname tail is a random UUID without an extension, so
 *  name the file from `alt` + the blob's MIME type and download those decrypted
 *  bytes directly — never revoking the shared page blob URL. */
async function downloadInlineImage(item: { alt: string; kind: "img"; src: string }): Promise<void> {
  let mime = item.src.startsWith("data:") ? (item.src.slice(5).split(/[;,]/)[0] ?? "") : "";
  if (!mime) {
    try {
      const response = await fetch(item.src);
      mime = (await response.blob()).type;
    } catch {
      // fall through — still download item.src under the alt-derived name
    }
  }
  const ext = extensionForMime(mime);
  const fallbackName = item.alt.trim().replaceAll(/[/\\]/g, "_").slice(0, 60) || "image";
  clickDownloadAnchor(item.src, ext ? `${altImageStem(item.alt)}${ext}` : fallbackName);
}

function triggerDownload(item: Extract<LightboxItem, { kind: "img" | "svg" }>): void {
  if (item.kind === "img") {
    if (item.src.startsWith("blob:") || item.src.startsWith("data:")) {
      void downloadInlineImage(item);
      return;
    }
    clickDownloadAnchor(item.src, downloadFilename(item), "noreferrer");
    return;
  }
  const markup = item.html.includes("xmlns")
    ? item.html
    : item.html.replace(/<svg\b/, '<svg xmlns="http://www.w3.org/2000/svg"');
  const objectUrl = URL.createObjectURL(new Blob([markup], { type: "image/svg+xml;charset=utf-8" }));
  clickDownloadAnchor(objectUrl, downloadFilename(item));
  // Defer revoke: revoking synchronously can race the browser's blob fetch and cancel the download.
  setTimeout(() => URL.revokeObjectURL(objectUrl), 0);
}

export interface LightboxViewerProps {
  items: LightboxItem[];
  initialIndex: number;
  onClose: () => void;
  /** Controlled open state (optional). Omit for mount-driven usage: mount opens,
   *  user close plays the exit fade and calls `onClose` once after unmount. When
   *  passed, `onClose` fires immediately on dismissal and the host flips `open`
   *  to false to play the exit fade before unmounting. */
  open?: boolean;
  /** Accessible labels (defaults: package catalog); hosts pass their locale */
  labels?: LightboxLabels;
  className?: string;
}

/** The gallery viewer on the family paper/ink/glass grammar: an opaque
 *  theme-following `bg-surface` dialog frame (dialogs never ride glass), an
 *  opaque `bg-bg` paper mat stage for the artwork, token-ink toolbar buttons
 *  and `IconButton variant="glass"` floating discs on the stage edges.
 *  `--scrim` stays the physical dark page veil so the paper lightbox lifts
 *  cleanly off the dimmed page in every palette. Wheel zooms at the cursor,
 *  dragging pans while zoomed past 1x (edge-clamped), and img/svg items carry
 *  a download button. Esc / arrows / +/- / 0 and `useExitPresence` follow the
 *  shared motion & reduced-motion contract. */
export function LightboxViewer({
  items,
  initialIndex,
  onClose,
  open: openProp,
  labels,
  className,
}: LightboxViewerProps) {
  const [internalOpen, setInternalOpen] = useState(true);
  const requestedOpen = openProp !== undefined ? openProp : internalOpen;
  const { render, closing } = useExitPresence(requestedOpen);
  const [index, setIndex] = useState(initialIndex);
  const { contentProps, contentRef, pct, resetZoom, stageRef, zoom, zoomBy, zoomed } = useZoomPan({
    clamp: true,
    cursorAnchor: true,
  });
  const zjT = useZjT();
  const t = {
    close: labels?.close ?? zjT("lightbox.close"),
    zoomIn: labels?.zoomIn ?? zjT("lightbox.zoomIn"),
    zoomOut: labels?.zoomOut ?? zjT("lightbox.zoomOut"),
    prev: labels?.prev ?? zjT("lightbox.prev"),
    next: labels?.next ?? zjT("lightbox.next"),
    zoomReset: labels?.zoomReset ?? zjT("lightbox.zoomReset"),
    download: labels?.download ?? zjT("download"),
    fullscreen: labels?.fullscreen ?? zjT("deck.fullscreen"),
    exitFullscreen: labels?.exitFullscreen ?? zjT("deck.exitFullscreen"),
  };

  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const notifiedRef = useRef(false);
  if (requestedOpen) notifiedRef.current = false;
  const closeRequestedRef = useRef(false);
  const requestedOpenRef = useRef(requestedOpen);
  requestedOpenRef.current = requestedOpen;
  const closingRef = useRef(closing);
  closingRef.current = closing;

  const notifyCloseOnce = useCallback(() => {
    if (notifiedRef.current) return;
    notifiedRef.current = true;
    onCloseRef.current();
  }, []);

  const requestClose = useCallback(() => {
    if (!requestedOpenRef.current || closingRef.current) return;
    if (openProp !== undefined) {
      // Controlled `open`: notify once; host flips `open` false to run exit.
      notifyCloseOnce();
      return;
    }
    closeRequestedRef.current = true;
    setInternalOpen(false);
  }, [notifyCloseOnce, openProp]);

  // Mount-driven mode: onClose lands once the exit fade finishes (or at once
  // when motion is disallowed), after which render=false unmounts the dialog.
  useEffect(() => {
    if (!render && closeRequestedRef.current) {
      notifyCloseOnce();
    }
  }, [render, notifyCloseOnce]);

  const step = (delta: number) => {
    setIndex((current) => (current + delta + items.length) % items.length);
    resetZoom();
  };

  const onDialogKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (closing) return;
    if (items[index]?.kind === "model") {
      if (event.key === "ArrowLeft" && items.length > 1) {
        event.preventDefault();
        step(-1);
      } else if (event.key === "ArrowRight" && items.length > 1) {
        event.preventDefault();
        step(1);
      }
      return;
    }
    if (event.key === "ArrowLeft" || event.key === "-") {
      event.preventDefault();
      if (event.key === "ArrowLeft" && items.length > 1) {
        step(-1);
      } else if (event.key === "-") {
        zoomBy(-1);
      }
      return;
    }
    if (event.key === "ArrowRight" || event.key === "+" || event.key === "=") {
      event.preventDefault();
      if (event.key === "ArrowRight" && items.length > 1) {
        step(1);
      } else {
        zoomBy(1);
      }
      return;
    }
    if (event.key === "0") {
      resetZoom();
    }
  };

  const item = items[index];
  if (!render || !item) {
    return null;
  }

  return (
    <LightboxDialogShell
      className={className}
      closing={closing}
      label={item.alt || zjT("image_viewer")}
      onClose={requestClose}
      onKeyDown={onDialogKeyDown}
      open={requestedOpen}
      variant="viewer"
    >
      {({ fullscreen, toggleFullscreen }) => (
        <>
          {/* Toolbar: counter + zoom controls + fullscreen + close (size-sm controls fit 320px) */}
          <div className="flex min-h-9 shrink-0 flex-wrap items-center justify-end gap-1 pb-2">
            {items.length > 1 && (
              <span className="me-auto font-mono text-xs tabular-nums text-ink-2">
                {index + 1} / {items.length}
              </span>
            )}
            {item.kind !== "model" ? (
              <>
                <IconButton label={t.zoomOut} onClick={() => zoomBy(-1)} disabled={zoom <= ZOOM_MIN} size="sm">
                  <Minus aria-hidden="true" className="size-4" />
                </IconButton>
                <Button
                  aria-label={t.zoomReset}
                  className="min-h-7 min-w-11 rounded-full px-1.5 font-mono text-xs tabular-nums text-ink-2 transition-colors dur-fast hover:bg-surface-2 hover:text-ink"
                  onClick={resetZoom}
                  variant="bare"
                >
                  {pct}%
                </Button>
                <IconButton label={t.zoomIn} onClick={() => zoomBy(1)} disabled={zoom >= ZOOM_MAX} size="sm">
                  <Plus aria-hidden="true" className="size-4" />
                </IconButton>
                <IconButton label={t.download} onClick={() => triggerDownload(item)} size="sm">
                  <Download aria-hidden="true" className="size-4" />
                </IconButton>
              </>
            ) : null}
            <IconButton label={fullscreen ? t.exitFullscreen : t.fullscreen} onClick={toggleFullscreen} size="sm">
              <MorphIcon
                className={fullscreen ? "size-4 lucide-minimize-2" : "size-4 lucide-maximize-2"}
                icon={fullscreen ? MORPH_GLYPHS.minimize2 : MORPH_GLYPHS.maximize2}
              />
            </IconButton>
            <IconButton label={t.close} onClick={requestClose} size="sm">
              <X aria-hidden="true" className="size-4" />
            </IconButton>
          </div>

          {/* Stage: theme paper mat hugging the artwork's natural ratio in normal
              mode (capped by image max-h below min(92dvh,46rem)); fullscreen and 3D
              models get a full fixed stage. Zoom/pan only transform content. */}
          <div
            className={cn(
              "relative flex min-h-20 items-center justify-center overflow-hidden rounded-field border border-line/80 bg-bg p-2 sm:p-3",
              fullscreen ? "min-h-0 flex-1" : item.kind === "model" && "h-[min(70dvh,40rem)]",
            )}
            ref={stageRef}
          >
            {item.kind === "model" ? (
              <div className="h-full w-full overflow-hidden rounded-field">
                <ModelViewer
                  alt={item.alt}
                  autoLoad
                  className="size-full rounded-none border-0 bg-surface-2/40"
                  format={item.format}
                  lightbox={false}
                  src={item.src}
                />
              </div>
            ) : (
              <div
                className={cn(
                  "flex items-center justify-center",
                  fullscreen && "h-full w-full",
                  item.kind === "svg" && !fullscreen && "w-[min(86vw,50rem)]",
                  zoomed && "touch-none",
                )}
                ref={contentRef}
                {...contentProps}
              >
                {item.kind === "img" ? (
                  <Image
                    alt={item.alt}
                    caption
                    className={cn(
                      "select-none rounded-field object-contain shadow-card",
                      fullscreen ? "max-h-full max-w-full" : "max-h-[calc(min(92dvh,46rem)-6rem)] max-w-full",
                    )}
                    draggable={false}
                    eager
                    fade={false}
                    fallbackClassName={cn(
                      "rounded-field p-6",
                      fullscreen ? "max-h-full max-w-full" : "min-h-24 max-w-full",
                    )}
                    fit="contain"
                    src={item.src}
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className={cn(
                      "flex select-none items-center justify-center [&_svg]:mx-auto [&_svg]:block [&_svg]:h-auto [&_svg]:w-auto",
                      fullscreen
                        ? "h-full w-full [&_svg]:max-h-full [&_svg]:max-w-full"
                        : "[&_svg]:max-h-[calc(min(92dvh,46rem)-6rem)] [&_svg]:max-w-full",
                    )}
                    dangerouslySetInnerHTML={{ __html: item.html }}
                  />
                )}
              </div>
            )}
            {items.length > 1 && (
              <>
                <IconButton
                  className="absolute top-1/2 start-2 size-10 -translate-y-1/2"
                  label={t.prev}
                  onClick={() => step(-1)}
                  variant="glass"
                >
                  <ChevronLeft aria-hidden="true" className="size-5" />
                </IconButton>
                <IconButton
                  className="absolute top-1/2 end-2 size-10 -translate-y-1/2"
                  label={t.next}
                  onClick={() => step(1)}
                  variant="glass"
                >
                  <ChevronRight aria-hidden="true" className="size-5" />
                </IconButton>
              </>
            )}
          </div>
        </>
      )}
    </LightboxDialogShell>
  );
}
