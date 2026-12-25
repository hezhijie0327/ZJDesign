import type { ReactNode } from "react";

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
  fullscreen = false,
  className,
  mediaClassName,
  children,
}: MonitorFrameProps) {
  return (
    <div data-fullscreen={fullscreen || undefined} className={cn(MONITOR_FRAME, className)}>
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
    </div>
  );
}
