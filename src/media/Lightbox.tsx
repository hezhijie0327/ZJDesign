import { ChevronLeft, ChevronRight, Minus, Plus, X } from "lucide-react";
import {
  type KeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";

import { useZoomPan, ZOOM_MAX, ZOOM_MIN } from "../hooks/index.ts";
import { useZjT } from "../i18n/index.ts";
import { cn, ICON_BTN } from "../styles/index.ts";

export interface LightboxProps {
  open: boolean;
  onClose: () => void;
  /** Accessible label for the dialog */
  label: string;
  children: ReactNode;
  className?: string;
}

/** The family lightbox: a native <dialog> over the --scrim backdrop (the
 *  .lightbox[open] enter animation lives in behaviors.css). Esc and backdrop
 *  clicks close it; content is free-form (an <img>, a video, a gallery). */
export function Lightbox({ open, onClose, label, children, className }: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose_ = () => onClose();
    const onClick = (event: MouseEvent) => {
      // backdrop clicks land on the <dialog> itself (the content box is the target otherwise)
      if (event.target === dialog) onClose();
    };
    dialog.addEventListener("close", onClose_);
    dialog.addEventListener("click", onClick);
    return () => {
      dialog.removeEventListener("close", onClose_);
      dialog.removeEventListener("click", onClick);
    };
  }, [onClose]);

  return (
    <dialog
      aria-label={label}
      className={cn("lightbox m-auto max-h-[92dvh] max-w-[92vw] bg-transparent p-0 backdrop:bg-transparent", className)}
      ref={dialogRef}
    >
      {children}
    </dialog>
  );
}

/** A gallery item: a bitmap URL, or trusted SVG markup serialized at click
 *  time (a mermaid securityLevel product — SVG-as-image secure static mode
 *  does not render foreignObject, so the svg must ride inline to zoom as
 *  vectors). */
export type LightboxItem = { alt: string; kind: "img"; src: string } | { alt: string; html: string; kind: "svg" };

export interface LightboxLabels {
  close?: string;
  zoomIn?: string;
  zoomOut?: string;
  prev?: string;
  next?: string;
}

export interface LightboxViewerProps {
  items: LightboxItem[];
  initialIndex: number;
  onClose: () => void;
  /** Accessible labels (defaults: English); hosts pass their locale */
  labels?: LightboxLabels;
  className?: string;
}

/** The gallery viewer (ZJSearch's attachment lightbox, family-wide): a
 *  fixed-size stage — content centered with object-contain, 0.5x–5x zoom
 *  (wheel / +− keys / buttons, double-click or the percentage resets),
 *  drag-to-pan while zoomed, prev/next walks every item (Arrow keys too),
 *  toolbar with the counter, and clicks outside the panel close. */
export function LightboxViewer({ items, initialIndex, onClose, labels, className }: LightboxViewerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(initialIndex);
  const [failed, setFailed] = useState(false);
  const item = items[index];
  const { contentProps, pct, resetZoom, stageRef, zoom, zoomBy, zoomed } = useZoomPan();
  const zjT = useZjT();
  const t = {
    close: labels?.close ?? zjT("lightbox.close"),
    zoomIn: labels?.zoomIn ?? zjT("lightbox.zoomIn"),
    zoomOut: labels?.zoomOut ?? zjT("lightbox.zoomOut"),
    prev: labels?.prev ?? zjT("lightbox.prev"),
    next: labels?.next ?? zjT("lightbox.next"),
  };

  // Modal on mount; every close path funnels through the native close()
  // (Esc does naturally), the parent syncs state off the close event —
  // close the dialog FIRST (releases the top layer, focus can move out),
  // then unmount the component. Guard open: re-running under HMR on an
  // already-open dialog makes showModal throw.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, [onClose]);

  const step = (delta: number) => {
    setIndex((current) => (current + delta + items.length) % items.length);
    setFailed(false);
    resetZoom();
  };

  const close = () => dialogRef.current?.close();

  const onDialogClick = (event: ReactMouseEvent<HTMLDialogElement>) => {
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
      close();
    }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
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

  if (!item) {
    return null;
  }

  return (
    <dialog
      {...(item.alt ? { "aria-label": item.alt } : {})}
      className={cn(
        "rounded-2xl border border-line bg-surface shadow-card",
        "lightbox fixed inset-0 m-auto flex h-[min(92dvh,44rem)] w-[min(94vw,56rem)] flex-col p-4 sm:p-5",
        className,
      )}
      onClick={onDialogClick}
      onKeyDown={onKeyDown}
      ref={dialogRef}
    >
      {/* Toolbar: counter + zoom controls + close */}
      <div className="flex min-h-9 items-center justify-end gap-2 pb-2">
        {items.length > 1 && (
          <span className="me-auto font-mono text-xs text-ink-3">
            {index + 1} / {items.length}
          </span>
        )}
        <button
          aria-label={t.zoomOut}
          className={ICON_BTN}
          disabled={zoom <= ZOOM_MIN}
          onClick={() => zoomBy(-1)}
          type="button"
        >
          <Minus aria-hidden="true" className="size-4.5" />
        </button>
        {/* Click the percentage to reset to 100% */}
        <button
          className="min-h-6 min-w-12 rounded px-2 font-mono text-xs text-ink-2 transition-colors hover:text-ink"
          onClick={resetZoom}
          type="button"
        >
          {pct}%
        </button>
        <button
          aria-label={t.zoomIn}
          className={ICON_BTN}
          disabled={zoom >= ZOOM_MAX}
          onClick={() => zoomBy(1)}
          type="button"
        >
          <Plus aria-hidden="true" className="size-4.5" />
        </button>
        <button aria-label={t.close} className={ICON_BTN} onClick={close} type="button">
          <X aria-hidden="true" className="size-4.5" />
        </button>
      </div>

      {/* Stage: fixed size, content centered with object-contain; zoom/pan
          ride transform and never touch layout */}
      <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden" ref={stageRef}>
        <div
          className={cn("flex items-center justify-center", item.kind === "svg" && "w-full", zoomed && "touch-none")}
          {...contentProps}
        >
          {item.kind === "img" ? (
            failed ? (
              <span className="grid max-h-[64dvh] max-w-[min(86vw,52rem)] place-items-center gap-2 self-stretch rounded-lg bg-surface-2/60 p-6 text-ink-3">
                <span className="text-xs">{item.alt}</span>
              </span>
            ) : (
              <img
                alt={item.alt}
                className="max-h-[64dvh] max-w-[min(86vw,52rem)] select-none object-contain"
                draggable={false}
                onError={() => setFailed(true)}
                src={item.src}
              />
            )
          ) : (
            <div
              aria-hidden="true"
              className="w-full max-w-[min(86vw,52rem)] select-none [&_svg]:mx-auto [&_svg]:block [&_svg]:h-auto [&_svg]:max-h-[64dvh] [&_svg]:w-full"
              dangerouslySetInnerHTML={{ __html: item.html }}
            />
          )}
        </div>
        {items.length > 1 && (
          <>
            <button
              aria-label={t.prev}
              className={cn(ICON_BTN, "absolute left-2 top-1/2 size-10 -translate-y-1/2 bg-bg/90 shadow-card")}
              onClick={() => step(-1)}
              type="button"
            >
              <ChevronLeft aria-hidden="true" className="size-5" />
            </button>
            <button
              aria-label={t.next}
              className={cn(ICON_BTN, "absolute right-2 top-1/2 size-10 -translate-y-1/2 bg-bg/90 shadow-card")}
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
