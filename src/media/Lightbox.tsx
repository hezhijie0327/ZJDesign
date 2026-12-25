import { ChevronLeft, ChevronRight, Maximize2, Minimize2, Minus, Plus, X } from "lucide-react";
import {
  type KeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
  type RefObject,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { useExitPresence, useZoomPan, ZOOM_MAX, ZOOM_MIN } from "../hooks/index.ts";
import { useZjT } from "../i18n/index.ts";
import { cn, GLASS_ICON_BTN, ICON_BTN } from "../styles/index.ts";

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

/** Dual-track fullscreen (native API when available, state fallback for
 *  webviews / jsdom where requestFullscreen is missing or half-broken). */
function useMediaFullscreen(targetRef: RefObject<HTMLElement | null>) {
  const [nativeFs, setNativeFs] = useState(false);
  const [pseudoFs, setPseudoFs] = useState(false);

  useEffect(() => {
    const onChange = () => setNativeFs(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  const toggleFullscreen = () => {
    if (nativeFs || document.fullscreenElement) {
      setNativeFs(false);
      if (document.exitFullscreen) void document.exitFullscreen().catch(() => {});
      return;
    }
    if (pseudoFs) {
      setPseudoFs(false);
      return;
    }
    const el = targetRef.current;
    if (el?.requestFullscreen && document.fullscreenEnabled) {
      el.requestFullscreen().then(
        () => setNativeFs(true),
        () => setPseudoFs(true),
      );
    } else {
      setPseudoFs(true);
    }
  };

  return { fullscreen: nativeFs || pseudoFs, toggleFullscreen };
}

/** The family lightbox shell: a native <dialog> over the physical --scrim
 *  backdrop (`z-100`; caller owns panel material, glass fullscreen disc uses
 *  GLASS_ICON_BTN). Esc and backdrop clicks request close; `useExitPresence(open)` keeps the
 *  dialog in the top layer through a `dur-fast` fade + 0.98 scale settle
 *  before unmounting, and closes immediately when motion is disallowed. */
export function Lightbox({ open, onClose, label, children, className, labels }: LightboxProps) {
  const t = useZjT();
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const lastDialogRef = useRef<HTMLDialogElement | null>(null);
  const { fullscreen, toggleFullscreen } = useMediaFullscreen(dialogRef);
  const { render, closing } = useExitPresence(open);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const openRef = useRef(open);
  openRef.current = open;
  const closingRef = useRef(closing);
  closingRef.current = closing;
  const closeByPropRef = useRef(!open);
  closeByPropRef.current = !open || closing;
  const requestedRef = useRef(false);
  if (open) requestedRef.current = false;

  const fullscreenText = labels?.fullscreen ?? t("deck.fullscreen");
  const exitFullscreenText = labels?.exitFullscreen ?? t("deck.exitFullscreen");

  const requestClose = () => {
    if (!openRef.current || closingRef.current || requestedRef.current) return;
    requestedRef.current = true;
    closeByPropRef.current = true;
    onCloseRef.current();
  };

  const attachDialog = useCallback((el: HTMLDialogElement | null) => {
    if (el) {
      lastDialogRef.current = el;
      dialogRef.current = el;
    } else {
      const previous = lastDialogRef.current;
      if (previous?.open) {
        try {
          previous.close();
        } catch {
          // already closed or stub without close
        }
      }
      dialogRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (!render) return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open && openRef.current) {
      try {
        dialog.showModal();
      } catch {
        // already showing modally
      }
    }
    const onNativeClose = () => {
      if (closeByPropRef.current) {
        closeByPropRef.current = false;
        return;
      }
      onCloseRef.current();
    };
    dialog.addEventListener("close", onNativeClose);
    return () => dialog.removeEventListener("close", onNativeClose);
  }, [render]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !render || !open || dialog.open) return;
    try {
      dialog.showModal();
    } catch {
      // already open in the top layer
    }
  }, [render, open]);

  if (!render) return null;

  return (
    <dialog
      aria-label={label}
      className={cn(
        "lightbox z-100 m-auto max-h-[92dvh] max-w-[92vw] bg-transparent p-0 backdrop:bg-scrim",
        closing ? "pointer-events-none animate-fade-out" : "animate-fade-in",
        className,
      )}
      inert={closing}
      onCancel={(event) => {
        event.preventDefault();
        requestClose();
      }}
      onClick={(event: ReactMouseEvent<HTMLDialogElement>) => {
        if (event.target === event.currentTarget) requestClose();
      }}
      onKeyDown={(event: KeyboardEvent<HTMLDialogElement>) => {
        if (event.key === "Escape") {
          event.preventDefault();
          requestClose();
        }
      }}
      ref={attachDialog}
      style={
        closing
          ? { animation: "fade-out var(--dur-fast) var(--ease-exit) both", scale: "0.98" }
          : { animation: "fade-in var(--dur-base) var(--ease-standard) backwards" }
      }
    >
      {children}
      <button
        aria-label={fullscreen ? exitFullscreenText : fullscreenText}
        className={cn(GLASS_ICON_BTN, "absolute top-2 right-2 z-10 size-8")}
        onClick={toggleFullscreen}
        title={fullscreen ? exitFullscreenText : fullscreenText}
        type="button"
      >
        {fullscreen ? (
          <Minimize2 aria-hidden="true" className="size-4" />
        ) : (
          <Maximize2 aria-hidden="true" className="size-4" />
        )}
      </button>
    </dialog>
  );
}

/** A gallery item: a bitmap URL, or trusted SVG markup serialized at click
 *  time (a mermaid securityLevel product — SVG-as-image secure static mode
 *  does not render foreignObject, so the svg must ride inline to zoom as
 *  vectors). */
export type LightboxItem = { alt: string; kind: "img"; src: string } | { alt: string; html: string; kind: "svg" };

export interface LightboxViewerProps {
  items: LightboxItem[];
  initialIndex: number;
  onClose: () => void;
  /** Accessible labels (defaults: package catalog); hosts pass their locale */
  labels?: LightboxLabels;
  className?: string;
}

/** The gallery viewer on the family paper/ink/glass grammar: an opaque
 *  theme-following `bg-surface` dialog frame (dialogs never ride glass), an
 *  opaque `bg-bg` paper mat stage for the artwork, token-ink toolbar buttons
 *  and `GLASS_ICON_BTN` floating discs (gold-stamp hover) on the stage edges.
 *  `--scrim` stays the physical dark page veil so the paper lightbox lifts
 *  cleanly off the dimmed page in every palette. Esc / arrows / +/- / 0 and
 *  `useExitPresence` follow the shared motion & reduced-motion contract. */
export function LightboxViewer({ items, initialIndex, onClose, labels, className }: LightboxViewerProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const lastDialogRef = useRef<HTMLDialogElement | null>(null);
  const [open, setOpen] = useState(true);
  const [index, setIndex] = useState(initialIndex);
  const [failed, setFailed] = useState(false);
  const { fullscreen, toggleFullscreen } = useMediaFullscreen(dialogRef);
  const { render, closing } = useExitPresence(open);
  const item = items[index];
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
  const openRef = useRef(open);
  openRef.current = open;

  const notifyClose = useCallback(() => {
    if (notifiedRef.current) return;
    notifiedRef.current = true;
    onCloseRef.current();
  }, []);

  const requestClose = useCallback(() => {
    if (!openRef.current) return;
    openRef.current = false;
    setOpen(false);
  }, []);

  // Attach `<dialog>` modal on mount. On unmount of the dialog node (after
  // the exit window ends), close natively first if still open; the exit
  // effect below calls notifyClose so hosts unmount even when `close()`
  // dispatches no DOM event (test stubs).
  const attachDialog = useCallback((el: HTMLDialogElement | null) => {
    if (el) {
      lastDialogRef.current = el;
      dialogRef.current = el;
    } else {
      const previous = lastDialogRef.current;
      if (previous?.open) {
        try {
          previous.close();
        } catch {
          // already closed
        }
      }
      dialogRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (!render) {
      notifyClose();
      return;
    }
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      try {
        dialog.showModal();
      } catch {
        // already showing modally
      }
    }
    if (!dialog) return;
    // Focus the dialog frame itself rather than letting showModal autofocus the
    // first toolbar button (zoom-out): arrow keys / Escape / +/- still bubble
    // to the dialog, and opening never shows a stray ring on zoom-out.
    try {
      dialog.focus({ preventScroll: true });
    } catch {
      // non-focusable stub
    }
    dialog.addEventListener("close", notifyClose);
    return () => dialog.removeEventListener("close", notifyClose);
  }, [render, notifyClose]);

  const step = (delta: number) => {
    setIndex((current) => (current + delta + items.length) % items.length);
    setFailed(false);
    resetZoom();
  };

  const onDialogClick = (event: ReactMouseEvent<HTMLDialogElement>) => {
    if (closing) return;
    if (event.clientX === 0 && event.clientY === 0) {
      return;
    }
    const rect = dialogRef.current?.getBoundingClientRect();
    if (!rect) {
      return;
    }
    if (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    ) {
      requestClose();
    }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      requestClose();
      return;
    }
    if (closing) return;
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

  if (!render || !item) {
    return null;
  }

  const overlayButton = ICON_BTN;

  return (
    <dialog
      {...(item.alt ? { "aria-label": item.alt } : {})}
      className={cn(
        "lightbox fixed inset-0 z-100 m-auto flex h-[min(92dvh,46rem)] w-[min(94vw,60rem)] flex-col overflow-hidden rounded-card border border-line bg-surface p-3 text-ink shadow-pop outline-none sm:p-4 backdrop:bg-scrim",
        fullscreen && "h-dvh max-h-none w-screen max-w-none rounded-none border-0",
        closing ? "pointer-events-none animate-fade-out" : "animate-fade-in",
        className,
      )}
      inert={closing}
      onCancel={(event) => {
        event.preventDefault();
        requestClose();
      }}
      onClick={onDialogClick}
      onKeyDown={onKeyDown}
      ref={attachDialog}
      tabIndex={-1}
      style={
        closing
          ? { animation: "fade-out var(--dur-fast) var(--ease-exit) both", scale: "0.98" }
          : { animation: "fade-in var(--dur-base) var(--ease-standard) backwards" }
      }
    >
      {/* Toolbar: counter + zoom controls + fullscreen + close */}
      <div className="flex min-h-9 shrink-0 items-center justify-end gap-1 pb-2">
        {items.length > 1 && (
          <span className="me-auto font-mono text-xs tabular-nums text-ink-2">
            {index + 1} / {items.length}
          </span>
        )}
        <button
          aria-label={t.zoomOut}
          className={overlayButton}
          disabled={zoom <= ZOOM_MIN}
          onClick={() => zoomBy(-1)}
          type="button"
        >
          <Minus aria-hidden="true" className="size-4.5" />
        </button>
        {/* Click the percentage to reset to 100% */}
        <button
          aria-label={t.zoomReset}
          className="min-h-8 min-w-12 rounded-full px-2 font-mono text-xs tabular-nums text-ink-2 transition-colors dur-fast hover:bg-surface-2 hover:text-ink"
          onClick={resetZoom}
          type="button"
        >
          {pct}%
        </button>
        <button
          aria-label={t.zoomIn}
          className={overlayButton}
          disabled={zoom >= ZOOM_MAX}
          onClick={() => zoomBy(1)}
          type="button"
        >
          <Plus aria-hidden="true" className="size-4.5" />
        </button>
        <button
          aria-label={fullscreen ? t.exitFullscreen : t.fullscreen}
          className={overlayButton}
          onClick={toggleFullscreen}
          title={fullscreen ? t.exitFullscreen : t.fullscreen}
          type="button"
        >
          {fullscreen ? (
            <Minimize2 aria-hidden="true" className="size-4.5" />
          ) : (
            <Maximize2 aria-hidden="true" className="size-4.5" />
          )}
        </button>
        <button aria-label={t.close} className={overlayButton} onClick={requestClose} type="button">
          <X aria-hidden="true" className="size-4.5" />
        </button>
      </div>

      {/* Stage: theme paper mat with a fixed stage box — image/SVG fit by
          max-w/max-h inside the h-full wrapper; zoom/pan only transform. */}
      <div
        className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-field border border-line/80 bg-bg p-2 sm:p-3"
        ref={stageRef}
      >
        <div className={cn("flex h-full w-full items-center justify-center", zoomed && "touch-none")} {...contentProps}>
          {item.kind === "img" ? (
            failed ? (
              <span className="grid place-items-center gap-2 rounded-field bg-surface-2 p-6 text-ink-2">
                <span className="text-xs">{item.alt}</span>
              </span>
            ) : (
              <img
                alt={item.alt}
                className="max-h-full max-w-full select-none rounded-field object-contain shadow-card"
                draggable={false}
                onError={() => setFailed(true)}
                src={item.src}
              />
            )
          ) : (
            <div
              aria-hidden="true"
              className="flex h-full w-full select-none items-center justify-center [&_svg]:mx-auto [&_svg]:block [&_svg]:h-auto [&_svg]:max-h-full [&_svg]:max-w-full [&_svg]:w-auto"
              dangerouslySetInnerHTML={{ __html: item.html }}
            />
          )}
        </div>
        {items.length > 1 && (
          <>
            <button
              aria-label={t.prev}
              className={cn(GLASS_ICON_BTN, "absolute top-1/2 left-2 size-10 -translate-y-1/2")}
              onClick={() => step(-1)}
              type="button"
            >
              <ChevronLeft aria-hidden="true" className="size-5" />
            </button>
            <button
              aria-label={t.next}
              className={cn(GLASS_ICON_BTN, "absolute top-1/2 right-2 size-10 -translate-y-1/2")}
              onClick={() => step(1)}
              type="button"
            >
              <ChevronRight aria-hidden="true" className="size-5" />
            </button>
          </>
        )}
      </div>
    </dialog>
  );
}
