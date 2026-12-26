import { ChevronLeft, ChevronRight, Maximize2, Minimize2, Minus, Plus, X } from "lucide-react";
import type { KeyboardEvent, ReactNode } from "react";
import { useCallback, useEffect, useRef, useState } from "react";

import { Button } from "../atoms/Button/Button.tsx";
import { IconButton } from "../atoms/IconButton/IconButton.tsx";
import { Image } from "../atoms/Image/Image.tsx";
import { useExitPresence } from "../hooks/useExitPresence.ts";
import { useZoomPan, ZOOM_MAX, ZOOM_MIN } from "../hooks/useZoomPan.ts";
import { useZjT } from "../i18n/context.tsx";
import { cn } from "../styles/cn.ts";
import { LightboxDialogShell } from "./LightboxDialogShell.tsx";
import { type ModelFormat, ModelViewer } from "./ModelViewer.tsx";

export interface LightboxLabels {
  close?: string;
  zoomIn?: string;
  zoomOut?: string;
  prev?: string;
  next?: string;
  zoomReset?: string;
  fullscreen?: string;
  exitFullscreen?: string;
}

export interface LightboxProps {
  open: boolean;
  onClose: () => void;
  /** Accessible label for the dialog */
  label: string;
  children: ReactNode;
  className?: string;
  /** Optional fullscreen toggle labels (default the catalog's fullscreen labels) */
  labels?: Pick<LightboxLabels, "exitFullscreen" | "fullscreen">;
}

/** The family lightbox shell: a native <dialog> over the physical --scrim
 *  backdrop (`z-100`; caller owns panel material). Esc and backdrop clicks
 *  request close; `useExitPresence(open)` keeps the dialog in the top layer
 *  through the token `animate-fade-out` opacity fade (`dur-fast`) before
 *  unmounting, and closes immediately when motion is disallowed. */
export function Lightbox({ open, onClose, label, children, className, labels }: LightboxProps) {
  const t = useZjT();
  const { render, closing } = useExitPresence(open);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const openRef = useRef(open);
  openRef.current = open;
  const closingRef = useRef(closing);
  closingRef.current = closing;
  const requestedRef = useRef(false);
  if (open) requestedRef.current = false;

  const fullscreenText = labels?.fullscreen ?? t("deck.fullscreen");
  const exitFullscreenText = labels?.exitFullscreen ?? t("deck.exitFullscreen");

  const requestClose = () => {
    if (!openRef.current || closingRef.current || requestedRef.current) return;
    requestedRef.current = true;
    onCloseRef.current();
  };

  if (!render) return null;

  return (
    <LightboxDialogShell
      className={className}
      closing={closing}
      label={label}
      onClose={requestClose}
      open={open}
      variant="stage"
    >
      {({ fullscreen, toggleFullscreen }) => (
        <>
          {children}
          <IconButton
            className="absolute end-2 top-2 z-10 size-8"
            label={fullscreen ? exitFullscreenText : fullscreenText}
            onClick={toggleFullscreen}
            variant="glass"
          >
            {fullscreen ? (
              <Minimize2 aria-hidden="true" className="size-4" />
            ) : (
              <Maximize2 aria-hidden="true" className="size-4" />
            )}
          </IconButton>
        </>
      )}
    </LightboxDialogShell>
  );
}

/** A gallery item: a bitmap URL, or trusted SVG markup serialized at click
 *  time (a mermaid securityLevel product — SVG-as-image secure static mode
 *  does not render foreignObject, so the svg must ride inline to zoom as
 *  vectors). */
export type LightboxItem =
  | { alt: string; kind: "img"; src: string }
  | { alt: string; html: string; kind: "svg" }
  | { alt: string; format?: ModelFormat; kind: "model"; poster?: string; src: string };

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
 *  cleanly off the dimmed page in every palette. Esc / arrows / +/- / 0 and
 *  `useExitPresence` follow the shared motion & reduced-motion contract. */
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
  const { contentProps, pct, resetZoom, stageRef, zoom, zoomBy, zoomed } = useZoomPan();
  const zjT = useZjT();
  const t = {
    close: labels?.close ?? zjT("lightbox.close"),
    zoomIn: labels?.zoomIn ?? zjT("lightbox.zoomIn"),
    zoomOut: labels?.zoomOut ?? zjT("lightbox.zoomOut"),
    prev: labels?.prev ?? zjT("lightbox.prev"),
    next: labels?.next ?? zjT("lightbox.next"),
    zoomReset: labels?.zoomReset ?? zjT("lightbox.zoomReset"),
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
              </>
            ) : null}
            <IconButton label={fullscreen ? t.exitFullscreen : t.fullscreen} onClick={toggleFullscreen} size="sm">
              {fullscreen ? (
                <Minimize2 aria-hidden="true" className="size-4" />
              ) : (
                <Maximize2 aria-hidden="true" className="size-4" />
              )}
            </IconButton>
            <IconButton label={t.close} onClick={requestClose} size="sm">
              <X aria-hidden="true" className="size-4" />
            </IconButton>
          </div>

          {/* Stage: theme paper mat with a fixed stage box — image/SVG fit by
              max-w/max-h inside the h-full wrapper; zoom/pan only transform. */}
          <div
            className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-field border border-line/80 bg-bg p-2 sm:p-3"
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
                className={cn("flex h-full w-full items-center justify-center", zoomed && "touch-none")}
                {...contentProps}
              >
                {item.kind === "img" ? (
                  <Image
                    alt={item.alt}
                    caption
                    className="max-h-full max-w-full select-none rounded-field object-contain shadow-card"
                    eager
                    fade={false}
                    fallbackClassName="max-h-full max-w-full rounded-field p-6"
                    fit="contain"
                    src={item.src}
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="flex h-full w-full select-none items-center justify-center [&_svg]:mx-auto [&_svg]:block [&_svg]:h-auto [&_svg]:max-h-full [&_svg]:max-w-full [&_svg]:w-auto"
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
