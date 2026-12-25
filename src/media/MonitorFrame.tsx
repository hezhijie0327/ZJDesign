import { type ReactNode, useLayoutEffect, useRef, useState } from "react";

import { cn, MONITOR_BAR, MONITOR_FRAME, MONITOR_WELL } from "../styles/index.ts";

export interface MonitorFrameProps {
  /** Left slot of the slim top status strip (status chips, mono readouts). */
  status?: ReactNode;
  /** Right slot of the slim top status strip. */
  statusActions?: ReactNode;
  /** Left slot of the main control bar (panel triggers / primary tools). */
  controls?: ReactNode;
  /** Right slot of the main control bar (secondary icon actions). */
  controlActions?: ReactNode;
  /** Bottom dock content (rendered on the dock seam, e.g. `ActionDock`). */
  dock?: ReactNode;
  /** Overlay content inside the media well above `children` (`z-20` pass-through shell). */
  overlay?: ReactNode;
  /** Optional target aspect ratio (width / height, e.g. `16 / 9` or source
   *  `videoWidth / videoHeight`) of the MEDIA WELL: in window mode the chrome
   *  strips keep their natural heights and the black media well is fitted to
   *  exact integer `w × h` inside the parent box (so an `object-contain` video
   *  fills it with zero letterbox), instead of stretching the well into a tall
   *  or near-square rectangle. Ignored when `fullscreen` (fills viewport). */
  aspectRatio?: number;
  /** Visual fullscreen mode: flush edge-to-edge frame without radius/border/shadow
   *  (via `data-[fullscreen]` variants inside `MONITOR_FRAME`). The caller owns
   *  the native Fullscreen API and fullscreen element choice. */
  fullscreen?: boolean;
  /** Hide the status/control/dock bars so the media well + `overlay` fill the
   *  whole frame — picture-first takeover where the host supplies floating
   *  (e.g. auto-hiding) chrome through `overlay`. */
  immersive?: boolean;
  className?: string;
  mediaClassName?: string;
  children: ReactNode;
}

/** The flat monitor frame: ONE surface card wrapping optional status / control
 *  strips, a fixed-dark `bg-black` media well and an optional bottom dock.
 *  Chrome lives on the frame's seams instead of floating capsules over the
 *  picture. Slot content and transport state stay with the host. */
export function MonitorFrame({
  status,
  statusActions,
  controls,
  controlActions,
  dock,
  overlay,
  aspectRatio,
  fullscreen = false,
  immersive = false,
  className,
  mediaClassName,
  children,
}: MonitorFrameProps) {
  const fit = Boolean(aspectRatio && aspectRatio > 0) && !fullscreen;
  const boxRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<HTMLDivElement>(null);
  const dockRef = useRef<HTMLDivElement>(null);
  const [fitted, setFitted] = useState<{ cardW: number; wellH: number } | null>(null);

  useLayoutEffect(() => {
    if (!fit) return;
    const box = boxRef.current;
    if (!box) return;
    const ratio = aspectRatio as number;
    const measure = () => {
      const availW = box.clientWidth;
      const availH = box.clientHeight;
      if (!availW || !availH) return;
      const card = cardRef.current;
      const borderX = card ? Math.max(0, card.offsetWidth - card.clientWidth) : 0;
      const borderY = card ? Math.max(0, card.offsetHeight - card.clientHeight) : 0;
      const chromeY =
        (statusRef.current?.offsetHeight ?? 0) +
        (controlsRef.current?.offsetHeight ?? 0) +
        (dockRef.current?.offsetHeight ?? 0) +
        borderY;
      const maxWellW = Math.max(1, availW - borderX);
      const maxWellH = Math.max(1, availH - chromeY);
      const wellH = Math.max(1, Math.floor(Math.min(maxWellH, maxWellW / ratio)));
      const wellW = Math.max(1, Math.floor(wellH * ratio));
      const next = { cardW: wellW + borderX, wellH };
      setFitted((prev) => (prev && prev.cardW === next.cardW && prev.wellH === next.wellH ? prev : next));
    };
    measure();
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", measure);
      return () => window.removeEventListener("resize", measure);
    }
    const ro = new ResizeObserver(measure);
    ro.observe(box);
    return () => ro.disconnect();
  }, [aspectRatio, fit]);

  const body = (
    <>
      {!immersive && (status || statusActions) ? (
        <div ref={statusRef} className={cn(MONITOR_BAR, "min-h-9 py-1")}>
          <div className="flex min-w-0 items-center gap-2">{status}</div>
          {statusActions ? <div className="flex shrink-0 items-center gap-1.5">{statusActions}</div> : null}
        </div>
      ) : null}
      {!immersive && (controls || controlActions) ? (
        <div ref={controlsRef} className={cn(MONITOR_BAR, "min-h-12")}>
          <div className="flex min-w-0 items-center gap-1">{controls}</div>
          {controlActions ? <div className="flex shrink-0 items-center gap-0.5">{controlActions}</div> : null}
        </div>
      ) : null}
      <div
        style={fit && fitted ? { height: fitted.wellH } : undefined}
        className={cn(MONITOR_WELL, fit && "flex-none", mediaClassName)}
      >
        {children}
        {overlay ? <div className="pointer-events-none absolute inset-0 z-20">{overlay}</div> : null}
      </div>
      {!immersive && dock ? (
        <div ref={dockRef} className="shrink-0 border-t border-line bg-surface">
          {dock}
        </div>
      ) : null}
    </>
  );

  if (!fit) {
    return (
      <div data-fullscreen={fullscreen || undefined} className={cn(MONITOR_FRAME, className)}>
        {body}
      </div>
    );
  }

  return (
    <div ref={boxRef} data-aspect-box="" className="flex min-h-0 flex-1 items-center justify-center">
      <div
        ref={cardRef}
        data-frame-aspect={aspectRatio}
        style={fitted ? { width: fitted.cardW } : undefined}
        className={cn(MONITOR_FRAME, "w-full flex-none", className)}
      >
        {body}
      </div>
    </div>
  );
}
