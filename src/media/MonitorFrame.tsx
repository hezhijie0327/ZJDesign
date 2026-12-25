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
  /** Optional target frame aspect ratio (width / height, e.g. `16 / 9` or the
   *  source's `videoWidth / videoHeight`): in window mode the frame measures its
   *  flex parent box with `ResizeObserver` and fits exact integer `w × h` inside
   *  it, centred, instead of stretching vertically to fill a tall parent.
   *  Ignored when `fullscreen` (which always fills the viewport flush). */
  aspectRatio?: number;
  /** Visual fullscreen mode: flush edge-to-edge frame without radius/border/shadow
   *  (via `data-[fullscreen]` variants inside `MONITOR_FRAME`). The caller owns
   *  the native Fullscreen API and fullscreen element choice. */
  fullscreen?: boolean;
  className?: string;
  mediaClassName?: string;
  children: ReactNode;
}

/** The flat monitor frame: ONE surface card wrapping optional status / control
 *  strips, a fixed-dark `bg-black` media well (letterbox inside the frame) and
 *  an optional bottom dock. Borrowed from the BrowserLightbox language — chrome
 *  lives on the frame's seams instead of floating capsules over the picture.
 *  Slot content and transport state stay with the host. */
export function MonitorFrame({
  status,
  statusActions,
  controls,
  controlActions,
  dock,
  overlay,
  aspectRatio,
  fullscreen = false,
  className,
  mediaClassName,
  children,
}: MonitorFrameProps) {
  const fit = Boolean(aspectRatio && aspectRatio > 0) && !fullscreen;
  const boxRef = useRef<HTMLDivElement>(null);
  const [fitted, setFitted] = useState<{ w: number; h: number } | null>(null);

  useLayoutEffect(() => {
    if (!fit) return;
    const box = boxRef.current;
    if (!box) return;
    const ratio = aspectRatio as number;
    const measure = () => {
      const availW = box.clientWidth;
      const availH = box.clientHeight;
      if (!availW || !availH) return;
      const h = Math.max(1, Math.floor(Math.min(availH, availW / ratio)));
      const w = Math.max(1, Math.floor(h * ratio));
      setFitted((prev) => (prev && prev.w === w && prev.h === h ? prev : { w, h }));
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
      {status || statusActions ? (
        <div className={cn(MONITOR_BAR, "min-h-9 py-1")}>
          <div className="flex min-w-0 items-center gap-2">{status}</div>
          {statusActions ? <div className="flex shrink-0 items-center gap-1.5">{statusActions}</div> : null}
        </div>
      ) : null}
      {controls || controlActions ? (
        <div className={cn(MONITOR_BAR, "min-h-12")}>
          <div className="flex min-w-0 items-center gap-1">{controls}</div>
          {controlActions ? <div className="flex shrink-0 items-center gap-0.5">{controlActions}</div> : null}
        </div>
      ) : null}
      <div className={cn(MONITOR_WELL, mediaClassName)}>
        {children}
        {overlay ? <div className="pointer-events-none absolute inset-0 z-20">{overlay}</div> : null}
      </div>
      {dock ? <div className="shrink-0 border-t border-line bg-surface">{dock}</div> : null}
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
        data-frame-aspect={aspectRatio}
        style={fitted ? { width: fitted.w, height: fitted.h } : { aspectRatio }}
        className={cn(MONITOR_FRAME, "flex-none", className)}
      >
        {body}
      </div>
    </div>
  );
}
