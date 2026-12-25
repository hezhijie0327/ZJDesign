/** The ONE image zoom/pan engine (ZJSearch's viewer, family-wide):
 *  0.5x-5x wheel zoom on the stage (a manually attached non-passive
 *  listener — React's synthetic wheel event cannot preventDefault),
 *  drag-to-pan while zoomed with pointer capture, double-click reset.
 *  Zoom/pan ride transform only — the stage never changes size with
 *  content or zoom level.
 *
 *  Motion is driven by analytical springs (`lib/spring.ts`) on a single
 *  self-stopping rAF loop — no CSS transform transition, no state updates
 *  inside other updaters, and no scheduled frames once springs settle. */

import {
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import type { Spring } from "../lib/spring.ts";
import { createSpring, SPRING_PRESETS, stepCoast } from "../lib/spring.ts";
import { useMotionAllowed } from "./motion.ts";

export const ZOOM_MIN = 0.5;
export const ZOOM_MAX = 5;

/** Per-step zoom multiplier: one wheel notch, one +/- key, one button. */
const ZOOM_FACTOR = 1.15;

/** Fraction of overshoot past a clamp bound that stretches during drag. */
const RUBBER_BAND = 0.3;
/** Velocity sampling window (ms) and staleness cutoff after the last move. */
const SAMPLE_WINDOW_MS = 80;
const SAMPLE_STALE_MS = 100;
/** Release speed cap (px/s) and minimum fling speed (px/s) before coast engages. */
const MAX_COAST_SPEED = 3200;
const MIN_FLING_SPEED = 20;

interface ViewState {
  zoom: number;
  x: number;
  y: number;
}

interface Offset {
  x: number;
  y: number;
}

interface PointerSample {
  x: number;
  y: number;
  t: number;
}

interface DragSession {
  pointerId: number;
  target: HTMLDivElement;
  startX: number;
  startY: number;
  ox: number;
  oy: number;
  samples: PointerSample[];
}

/** Finite Coulomb + viscous coast integrated along a unit release direction. */
interface CoastSession {
  originX: number;
  originY: number;
  dirX: number;
  dirY: number;
  dist: number;
  speed: number;
  done: boolean;
}

interface SpringSet {
  z: Spring;
  x: Spring;
  y: Spring;
}

type EngineMode = "idle" | "zoom" | "coast";

function nowMs(): number {
  return typeof performance !== "undefined" && typeof performance.now === "function" ? performance.now() : Date.now();
}

/** Linear rubber-band resistance past `limit` (identity inside the bounds). */
function stretchAxis(value: number, limit: number): number {
  if (value > limit) {
    return limit + (value - limit) * RUBBER_BAND;
  }
  if (value < -limit) {
    return -limit + (value + limit) * RUBBER_BAND;
  }
  return value;
}

export interface ZoomPanState {
  /** Ref for the stage element (the wheel listener attaches here) */
  stageRef: React.RefObject<HTMLDivElement | null>;
  /** Current zoom factor */
  zoom: number;
  /** Zoom as a rounded percentage string ("128") */
  pct: string;
  /** True while zoomed past 1x (enables pan + touch-none) */
  zoomed: boolean;
  /** Spread onto the transformed content wrapper */
  contentProps: {
    style: CSSProperties;
    onPointerDown: (event: ReactPointerEvent<HTMLDivElement>) => void;
    onPointerMove: (event: ReactPointerEvent<HTMLDivElement>) => void;
    onPointerUp: () => void;
    onPointerCancel: () => void;
    onDoubleClick: () => void;
  };
  zoomBy: (direction: 1 | -1) => void;
  resetZoom: () => void;
}

export interface ZoomPanOptions {
  /** Clamp the pan offset so the content cannot fly out of the stage
   *  (measured through the returned `contentRef` — spread it on the
   *  transformed content). */
  clamp?: boolean;
  /** Wheel zoom anchors at the pointer: the stage point under the cursor
   *  stays put while the factor changes. */
  cursorAnchor?: boolean;
  min?: number;
  max?: number;
  /** Double-click toggles between 1x and this factor (default: a plain
   *  reset back to 1x). */
  doubleClickFactor?: number;
}

export function useZoomPan(options: ZoomPanOptions = {}): ZoomPanState & {
  /** Ref for the transformed content element (the clamp measures through
   *  it — spread alongside `contentProps`) */
  contentRef: React.RefObject<HTMLDivElement | null>;
} {
  const { clamp = false, cursorAnchor = false, min = ZOOM_MIN, max = ZOOM_MAX, doubleClickFactor } = options;
  const motionAllowed = useMotionAllowed();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  const [view, setView] = useState<ViewState>({ zoom: 1, x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);

  const viewRef = useRef<ViewState>(view);
  const mountedRef = useRef(true);
  const springsRef = useRef<SpringSet | null>(null);
  if (springsRef.current === null) {
    springsRef.current = {
      z: createSpring(1, SPRING_PRESETS.settle, 0.001),
      x: createSpring(0, SPRING_PRESETS.settle),
      y: createSpring(0, SPRING_PRESETS.settle),
    };
  }

  const rafRef = useRef<number | null>(null);
  const lastTsRef = useRef<number | null>(null);
  const modeRef = useRef<EngineMode>("idle");
  const anchorRef = useRef<{ px: number; py: number } | null>(null);
  const coastRef = useRef<CoastSession | null>(null);
  const dragRef = useRef<DragSession | null>(null);
  const tickRef = useRef<(ts: number) => void>(() => {});

  // Latest-value refs keep event/spring callbacks stable and immune to stale closures.
  const clampRef = useRef(clamp);
  const cursorAnchorRef = useRef(cursorAnchor);
  const doubleClickFactorRef = useRef(doubleClickFactor);
  const motionAllowedRef = useRef(motionAllowed);
  clampRef.current = clamp;
  cursorAnchorRef.current = cursorAnchor;
  doubleClickFactorRef.current = doubleClickFactor;
  motionAllowedRef.current = motionAllowed;

  const clampZoom = useCallback(
    (value: number): number => Math.min(max, Math.max(min, Math.round(value * 100) / 100)),
    [max, min],
  );

  // The pan cannot push the content's edge past the stage's edge (a scaled
  // image stays within arm's reach instead of drifting off-screen).
  // Non-clamped mode and z <= 1 keep the historical {0, 0} return value.
  const clampOffset = useCallback(
    (z: number, off: Offset): Offset => {
      if (!clamp || z <= 1) {
        return { x: 0, y: 0 };
      }
      const stage = stageRef.current;
      const content = contentRef.current;
      if (!stage || !content) {
        return off;
      }
      const maxX = Math.max(0, (content.clientWidth * z - stage.clientWidth) / 2);
      const maxY = Math.max(0, (content.clientHeight * z - stage.clientHeight) / 2);
      return {
        x: Math.min(maxX, Math.max(-maxX, off.x)),
        y: Math.min(maxY, Math.max(-maxY, off.y)),
      };
    },
    [clamp],
  );

  const rubberOffset = useCallback(
    (z: number, off: Offset): Offset => {
      if (!clamp || z <= 1) {
        return clampOffset(z, off);
      }
      const stage = stageRef.current;
      const content = contentRef.current;
      if (!stage || !content) {
        return off;
      }
      const maxX = Math.max(0, (content.clientWidth * z - stage.clientWidth) / 2);
      const maxY = Math.max(0, (content.clientHeight * z - stage.clientHeight) / 2);
      return { x: stretchAxis(off.x, maxX), y: stretchAxis(off.y, maxY) };
    },
    [clamp, clampOffset],
  );

  const stopLoop = useCallback(() => {
    if (rafRef.current !== null) {
      if (typeof cancelAnimationFrame === "function") {
        cancelAnimationFrame(rafRef.current);
      }
      rafRef.current = null;
    }
    lastTsRef.current = null;
  }, []);

  const commitView = useCallback((next: ViewState) => {
    viewRef.current = next;
    if (mountedRef.current) {
      setView(next);
    }
  }, []);

  const applyImmediate = useCallback(
    (next: ViewState) => {
      stopLoop();
      modeRef.current = "idle";
      anchorRef.current = null;
      coastRef.current = null;
      const sp = springsRef.current;
      if (sp) {
        sp.z.snap(next.zoom);
        sp.x.snap(next.x);
        sp.y.snap(next.y);
      }
      commitView(next);
    },
    [commitView, stopLoop],
  );

  const startLoop = useCallback(() => {
    if (!mountedRef.current || rafRef.current !== null || typeof requestAnimationFrame !== "function") {
      return;
    }
    lastTsRef.current = null;
    rafRef.current = requestAnimationFrame((ts) => tickRef.current(ts));
  }, []);

  // Single spring driver for both zoom and release inertia:
  // - "zoom": `z` springs to its target. With cursorAnchor, offset is derived
  //   each frame from the CURRENT displayed zoom/pan so the point under the
  //   cursor never drifts (`offNext = px - (px - offCurr) * (zNext / zPrev)`,
  //   which telescopes to the exact anchor offset and equals the linear
  //   formula when offStart = 0); otherwise offset springs to clamped target.
  // - "coast": release velocity decelerates finitely via `stepCoast`; each
  //   frame's coast position is bounded through `clampOffset`, and the
  //   `settle` x/y springs track that bounded target — so overshoot pulls
  //   back into bounds and the final rest point is ALWAYS inside clampOffset.
  //   rAF stops once coast is done AND both springs report settled.
  tickRef.current = (ts: number) => {
    rafRef.current = null;
    if (!mountedRef.current) {
      return;
    }
    const now = Number.isFinite(ts) ? ts : nowMs();
    const dtMs = lastTsRef.current === null ? 16 : Math.min(100, Math.max(0, now - lastTsRef.current));
    lastTsRef.current = now;

    const sp = springsRef.current;
    if (!sp) {
      return;
    }
    const cur = viewRef.current;

    if (modeRef.current === "coast") {
      const coast = coastRef.current;
      if (!coast) {
        modeRef.current = "idle";
        return;
      }
      if (!coast.done) {
        const step = stepCoast(coast.dist, coast.speed, dtMs);
        coast.dist = step.value;
        coast.speed = step.velocity;
        coast.done = step.done;
      }
      const bounded = clampOffset(cur.zoom, {
        x: coast.originX + coast.dirX * coast.dist,
        y: coast.originY + coast.dirY * coast.dist,
      });
      sp.x.set(bounded.x);
      sp.y.set(bounded.y);
      const sx = sp.x.advance(dtMs);
      const sy = sp.y.advance(dtMs);
      const next: ViewState = { zoom: cur.zoom, x: sx.value, y: sy.value };
      if (next.x !== cur.x || next.y !== cur.y || next.zoom !== cur.zoom) {
        commitView(next);
      }
      if (coast.done && sx.settled && sy.settled) {
        // advance() already snapped sx/sy to the exact bounded target.
        modeRef.current = "idle";
        coastRef.current = null;
        lastTsRef.current = null;
        return;
      }
    } else if (modeRef.current === "zoom") {
      const zStep = sp.z.advance(dtMs);
      const zNext = zStep.value;
      const anchor = anchorRef.current;
      let nextX: number;
      let nextY: number;
      let xySettled: boolean;
      if (anchor) {
        const ratio = cur.zoom > 0 ? zNext / cur.zoom : 1;
        const rawX = anchor.px - (anchor.px - cur.x) * ratio;
        const rawY = anchor.py - (anchor.py - cur.y) * ratio;
        const bounded = clampRef.current ? clampOffset(zNext, { x: rawX, y: rawY }) : { x: rawX, y: rawY };
        nextX = bounded.x;
        nextY = bounded.y;
        sp.x.snap(nextX);
        sp.y.snap(nextY);
        xySettled = true;
      } else {
        const sx = sp.x.advance(dtMs);
        const sy = sp.y.advance(dtMs);
        nextX = sx.value;
        nextY = sy.value;
        xySettled = sx.settled && sy.settled;
      }
      const next: ViewState = { zoom: zNext, x: nextX, y: nextY };
      if (next.x !== cur.x || next.y !== cur.y || next.zoom !== cur.zoom) {
        commitView(next);
      }
      if (zStep.settled && xySettled) {
        // Springs snapped to exact targets inside advance(); loop stops here.
        modeRef.current = "idle";
        anchorRef.current = null;
        lastTsRef.current = null;
        return;
      }
    } else {
      lastTsRef.current = null;
      return;
    }

    if (mountedRef.current && typeof requestAnimationFrame === "function") {
      rafRef.current = requestAnimationFrame((nextTs) => tickRef.current(nextTs));
    }
  };

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      stopLoop();
    };
  }, [stopLoop]);

  // If motion is turned off mid-flight, finish the active spring immediately.
  useEffect(() => {
    if (!motionAllowed && modeRef.current !== "idle") {
      const cur = viewRef.current;
      const sp = springsRef.current;
      if (modeRef.current === "zoom" && sp) {
        const targetZoom = sp.z.target();
        const targetOff = anchorRef.current
          ? clampOffset(targetZoom, { x: cur.x, y: cur.y })
          : { x: sp.x.target(), y: sp.y.target() };
        applyImmediate({ zoom: targetZoom, x: targetOff.x, y: targetOff.y });
      } else {
        applyImmediate({ zoom: cur.zoom, ...clampOffset(cur.zoom, { x: cur.x, y: cur.y }) });
      }
    }
  }, [motionAllowed, applyImmediate, clampOffset]);

  const animateTo = useCallback(
    (targetZoom: number, targetOffset: Offset, anchor: { px: number; py: number } | null) => {
      const sp = springsRef.current;
      if (!sp) {
        return;
      }
      if (dragRef.current) {
        dragRef.current = null;
        setDragging(false);
      }
      if (!motionAllowedRef.current) {
        applyImmediate({ zoom: targetZoom, x: targetOffset.x, y: targetOffset.y });
        return;
      }
      sp.z.set(targetZoom);
      coastRef.current = null;
      anchorRef.current = anchor;
      if (!anchor) {
        sp.x.set(targetOffset.x);
        sp.y.set(targetOffset.y);
      }
      modeRef.current = "zoom";
      startLoop();
    },
    [applyImmediate, startLoop],
  );

  const resetZoom = useCallback(() => {
    animateTo(1, { x: 0, y: 0 }, null);
  }, [animateTo]);

  const zoomBy = useCallback(
    (direction: 1 | -1) => {
      const sp = springsRef.current;
      const baseZoom = sp ? sp.z.target() : viewRef.current.zoom;
      const next = clampZoom(baseZoom * (direction > 0 ? ZOOM_FACTOR : 1 / ZOOM_FACTOR));
      const cur = viewRef.current;
      animateTo(next, clampOffset(next, { x: cur.x, y: cur.y }), null);
    },
    [animateTo, clampOffset, clampZoom],
  );

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) {
      return;
    }
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      const sp = springsRef.current;
      const baseZoom = sp ? sp.z.target() : viewRef.current.zoom;
      const next = clampZoom(baseZoom * (event.deltaY < 0 ? ZOOM_FACTOR : 1 / ZOOM_FACTOR));
      const cur = viewRef.current;
      if (!cursorAnchorRef.current) {
        animateTo(next, clampOffset(next, { x: cur.x, y: cur.y }), null);
        return;
      }
      const rect = stage.getBoundingClientRect();
      const px = event.clientX - rect.left - rect.width / 2;
      const py = event.clientY - rect.top - rect.height / 2;
      animateTo(next, { x: cur.x, y: cur.y }, { px, py });
    };
    stage.addEventListener("wheel", onWheel, { passive: false });
    return () => stage.removeEventListener("wheel", onWheel);
  }, [animateTo, clampOffset, clampZoom]);

  const onPointerDown = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      if (viewRef.current.zoom <= 1) {
        return;
      }
      const currentTarget = event.currentTarget;
      if (typeof currentTarget.setPointerCapture === "function") {
        try {
          currentTarget.setPointerCapture(event.pointerId);
        } catch {
          // jsdom / synthetic pointers may not support capture
        }
      }
      stopLoop();
      const cur = viewRef.current;
      const sp = springsRef.current;
      if (sp) {
        sp.z.snap(cur.zoom);
        sp.x.snap(cur.x);
        sp.y.snap(cur.y);
      }
      modeRef.current = "idle";
      anchorRef.current = null;
      coastRef.current = null;
      dragRef.current = {
        pointerId: event.pointerId,
        target: currentTarget,
        startX: event.clientX,
        startY: event.clientY,
        ox: cur.x,
        oy: cur.y,
        samples: [{ x: event.clientX, y: event.clientY, t: nowMs() }],
      };
      setDragging(true);
    },
    [stopLoop],
  );

  const onPointerMove = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      const drag = dragRef.current;
      if (!drag) {
        return;
      }
      const t = nowMs();
      drag.samples.push({ x: event.clientX, y: event.clientY, t });
      while (drag.samples.length > 2) {
        const oldest = drag.samples[0];
        if (!oldest || t - oldest.t <= SAMPLE_WINDOW_MS) {
          break;
        }
        drag.samples.shift();
      }
      const z = viewRef.current.zoom;
      const nextOff = rubberOffset(z, {
        x: drag.ox + (event.clientX - drag.startX),
        y: drag.oy + (event.clientY - drag.startY),
      });
      const sp = springsRef.current;
      if (sp) {
        sp.x.snap(nextOff.x);
        sp.y.snap(nextOff.y);
      }
      commitView({ zoom: z, x: nextOff.x, y: nextOff.y });
    },
    [commitView, rubberOffset],
  );

  const releaseDrag = useCallback(
    (allowCoast: boolean) => {
      const drag = dragRef.current;
      if (!drag) {
        return;
      }
      dragRef.current = null;
      if (typeof drag.target.releasePointerCapture === "function") {
        try {
          drag.target.releasePointerCapture(drag.pointerId);
        } catch {
          // capture was already released by the browser
        }
      }
      setDragging(false);

      const cur = viewRef.current;
      const bounded = clampOffset(cur.zoom, { x: cur.x, y: cur.y });
      const sp = springsRef.current;
      if (!sp) {
        commitView({ zoom: cur.zoom, x: bounded.x, y: bounded.y });
        return;
      }

      // Reduced motion / cancelled pointer / non-zoomed: no coast frames.
      if (!allowCoast || !motionAllowedRef.current || cur.zoom <= 1) {
        applyImmediate({ zoom: cur.zoom, x: bounded.x, y: bounded.y });
        return;
      }

      // Estimate release velocity (px/s) over the recent sample window.
      const t = nowMs();
      const samples = drag.samples;
      const last = samples[samples.length - 1];
      let vx = 0;
      let vy = 0;
      if (last && samples.length >= 2 && t - last.t <= SAMPLE_STALE_MS) {
        const first = samples[0] ?? last;
        const spanMs = Math.max(8, last.t - first.t);
        vx = ((last.x - first.x) / spanMs) * 1000;
        vy = ((last.y - first.y) / spanMs) * 1000;
      }
      const speed = Math.hypot(vx, vy);
      sp.z.snap(cur.zoom);
      if (speed < MIN_FLING_SPEED) {
        // Negligible fling (or released from rubber-band overshoot): pull straight into bounds.
        coastRef.current = {
          originX: cur.x,
          originY: cur.y,
          dirX: 0,
          dirY: 0,
          dist: 0,
          speed: 0,
          done: true,
        };
      } else {
        const capped = Math.min(speed, MAX_COAST_SPEED);
        const unitScale = capped / speed;
        coastRef.current = {
          originX: cur.x,
          originY: cur.y,
          dirX: vx * unitScale,
          dirY: vy * unitScale,
          dist: 0,
          speed: capped,
          done: false,
        };
      }
      modeRef.current = "coast";
      startLoop();
    },
    [applyImmediate, clampOffset, commitView, startLoop],
  );

  const onPointerUp = useCallback(() => {
    releaseDrag(true);
  }, [releaseDrag]);

  const onPointerCancel = useCallback(() => {
    releaseDrag(false);
  }, [releaseDrag]);

  const onDoubleClick = useCallback(() => {
    const factor = doubleClickFactorRef.current;
    if (factor !== undefined) {
      if (viewRef.current.zoom > 1) {
        resetZoom();
      } else {
        animateTo(clampZoom(factor), { x: 0, y: 0 }, null);
      }
      return;
    }
    resetZoom();
  }, [animateTo, clampZoom, resetZoom]);

  return {
    stageRef,
    contentRef,
    zoom: view.zoom,
    pct: String(Math.round(view.zoom * 100)),
    zoomed: view.zoom > 1,
    contentProps: {
      style: {
        cursor: view.zoom > 1 ? (dragging ? "grabbing" : "grab") : doubleClickFactor !== undefined ? "zoom-in" : "auto",
        transform: `translate(${view.x}px, ${view.y}px) scale(${view.zoom})`,
        touchAction: view.zoom > 1 ? "none" : undefined,
      },
      onPointerDown,
      onPointerMove,
      onPointerUp,
      onPointerCancel,
      onDoubleClick,
    },
    zoomBy,
    resetZoom,
  };
}
