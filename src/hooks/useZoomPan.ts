/** The ONE image zoom/pan engine (ZJSearch's viewer, family-wide):
 *  0.5x-5x wheel zoom on the stage (a manually attached non-passive
 *  listener — React's synthetic wheel event cannot preventDefault),
 *  drag-to-pan while zoomed with pointer capture, double-click reset.
 *  Zoom/pan ride transform only — the stage never changes size with
 *  content or zoom level. */

import {
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

export const ZOOM_MIN = 0.5;
export const ZOOM_MAX = 5;

/** Per-step zoom multiplier: one wheel notch, one +/- key, one button. */
const ZOOM_FACTOR = 1.15;

const clampZoom = (value: number): number => Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, Math.round(value * 100) / 100));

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
  const stageRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const dragStart = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);

  const clampZoom = useCallback(
    (value: number): number => Math.min(max, Math.max(min, Math.round(value * 100) / 100)),
    [max, min],
  );

  // the pan cannot push the content's edge past the stage's edge (a scaled
  // image stays within arm's reach instead of drifting off-screen)
  const clampOffset = useCallback(
    (z: number, off: { x: number; y: number }): { x: number; y: number } => {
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

  const resetZoom = useCallback(() => {
    setZoom(1);
    setOffset({ x: 0, y: 0 });
  }, []);

  const zoomBy = useCallback(
    (direction: 1 | -1) => {
      setZoom((prev) => {
        const next = clampZoom(prev * (direction > 0 ? ZOOM_FACTOR : 1 / ZOOM_FACTOR));
        setOffset((off) => clampOffset(next, off));
        return next;
      });
    },
    [clampOffset, clampZoom],
  );

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) {
      return;
    }
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      const rect = stage.getBoundingClientRect();
      const px = event.clientX - rect.left - rect.width / 2;
      const py = event.clientY - rect.top - rect.height / 2;
      setZoom((prev) => {
        const next = clampZoom(prev * (event.deltaY < 0 ? ZOOM_FACTOR : 1 / ZOOM_FACTOR));
        if (!cursorAnchor) {
          return next;
        }
        // the stage point under the cursor keeps its place: shift the offset
        // by the zoom delta around that point
        setOffset((off) =>
          clampOffset(next, {
            x: (px * (prev - next)) / prev + off.x,
            y: (py * (prev - next)) / prev + off.y,
          }),
        );
        return next;
      });
    };
    stage.addEventListener("wheel", onWheel, { passive: false });
    return () => stage.removeEventListener("wheel", onWheel);
  }, [clampOffset, clampZoom, cursorAnchor]);

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (zoom <= 1) {
      return;
    }
    event.currentTarget.setPointerCapture(event.pointerId);
    dragStart.current = { x: event.clientX, y: event.clientY, ox: offset.x, oy: offset.y };
    setDragging(true);
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const start = dragStart.current;
    if (!start || !dragging) {
      return;
    }
    setOffset(clampOffset(zoom, { x: start.ox + (event.clientX - start.x), y: start.oy + (event.clientY - start.y) }));
  };

  const onPointerUp = () => {
    dragStart.current = null;
    setDragging(false);
  };

  const onDoubleClick = () => {
    if (doubleClickFactor !== undefined) {
      // toggle: 1x ⇄ the quick-inspect factor
      if (zoom > 1) {
        resetZoom();
      } else {
        setZoom(clampZoom(doubleClickFactor));
        setOffset({ x: 0, y: 0 });
      }
      return;
    }
    resetZoom();
  };

  return {
    stageRef,
    contentRef,
    zoom,
    pct: String(Math.round(zoom * 100)),
    zoomed: zoom > 1,
    contentProps: {
      style: {
        cursor: zoom > 1 ? (dragging ? "grabbing" : "grab") : doubleClickFactor !== undefined ? "zoom-in" : "auto",
        transform: `translate(${offset.x}px, ${offset.y}px) scale(${zoom})`,
        transition: dragging ? "none" : "transform 0.15s ease-out",
      },
      onPointerDown,
      onPointerMove,
      onPointerUp,
      onDoubleClick,
    },
    zoomBy,
    resetZoom,
  };
}
