import { type ReactNode, useLayoutEffect, useRef, useState } from "react";

import { cn } from "../styles/cn.ts";
import { MONITOR_BAR, MONITOR_FRAME, MONITOR_WELL } from "../styles/fragments.ts";

export interface MonitorFrameProps {
  /** Left slot of the slim top status strip (status chips, mono readouts). */
  status?: ReactNode;
  /** Right slot of the slim top status strip. */
  statusActions?: ReactNode;
  /** Optional shared tab track between the status strip and control bar
   *  (browser page/session tabs); hidden in immersive and counted in chromeY. */
  tabs?: ReactNode;
  /** Left slot of the main control bar (flex-1: panel triggers / address bar). */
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
  /** Control chrome density: default = full monitor console bars (status
      min-h-9, controls min-h-12); "compact" = narrow rail surfaces with
      smaller 28px controls (status min-h-8, controls min-h-10). */
  density?: "default" | "compact";
  className?: string;
  mediaClassName?: string;
  children: ReactNode;
}

/** Matte paper-housing monitor frame: ONE `MONITOR_FRAME` (`bg-surface` +
 *  static `paper-optics`) owns the single diffuse optical field across the
 *  housing and its status / tab / control / dock seams (transparent strip
 *  grounds — never per-bar gradients or double-painted washes), wrapping a
 *  fixed-dark `MONITOR_WELL` (`bg-black`, zero optical overlays) and optional
 *  overlay. Chrome lives on the frame seams; slot content, media geometry,
 *  bar heights and transport state stay unchanged with the host. */
export function MonitorFrame({
  status,
  statusActions,
  tabs,
  controls,
  controlActions,
  dock,
  overlay,
  aspectRatio,
  fullscreen = false,
  immersive = false,
  density = "default",
  className,
  mediaClassName,
  children,
}: MonitorFrameProps) {
  const fit = Boolean(aspectRatio && aspectRatio > 0) && !fullscreen;
  const showStatus = !immersive && Boolean(status || statusActions);
  const showTabs = !immersive && Boolean(tabs);
  const showControls = !immersive && Boolean(controls || controlActions);
  const showDock = !immersive && Boolean(dock);
  const boxRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<HTMLDivElement>(null);
  const dockRef = useRef<HTMLDivElement>(null);
  const [fitted, setFitted] = useState<{ cardW: number; wellH: number } | null>(null);

  // biome-ignore lint/correctness/useExhaustiveDependencies: re-observe chrome strips when slot presence mounts/unmounts a bar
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
        (tabsRef.current?.offsetHeight ?? 0) +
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
    // Chrome strips can grow/shrink (wrapped tabs, badge labels) without
    // changing box.clientHeight — observe them so the well never overflows.
    for (const strip of [statusRef.current, tabsRef.current, controlsRef.current, dockRef.current]) {
      if (strip) ro.observe(strip);
    }
    return () => ro.disconnect();
  }, [aspectRatio, fit, showStatus, showTabs, showControls, showDock]);

  const compact = density === "compact";
  const body = (
    <>
      {showStatus ? (
        <div ref={statusRef} className={cn(MONITOR_BAR, compact ? "min-h-8 py-0.5" : "min-h-9 py-1")}>
          <div className="flex min-w-0 items-center gap-2">{status}</div>
          {statusActions ? <div className="flex shrink-0 items-center gap-1.5">{statusActions}</div> : null}
        </div>
      ) : null}
      {showTabs ? (
        <div ref={tabsRef} data-monitor-tabs="" className="shrink-0 border-b border-line">
          {tabs}
        </div>
      ) : null}
      {showControls ? (
        <div ref={controlsRef} className={cn(MONITOR_BAR, compact ? "min-h-10 py-1" : "min-h-12")}>
          <div className="flex min-w-0 flex-1 items-center gap-1">{controls}</div>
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
      {showDock ? (
        <div ref={dockRef} className="shrink-0 border-t border-line">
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
