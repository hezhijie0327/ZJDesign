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

export function useZoomPan(): ZoomPanState {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const dragStart = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);

  const zoomBy = useCallback((direction: 1 | -1) => {
    setZoom((prev) => clampZoom(prev * (direction > 0 ? ZOOM_FACTOR : 1 / ZOOM_FACTOR)));
  }, []);

  const resetZoom = useCallback(() => {
    setZoom(1);
    setOffset({ x: 0, y: 0 });
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) {
      return;
    }
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      setZoom((prev) => clampZoom(prev * (event.deltaY < 0 ? ZOOM_FACTOR : 1 / ZOOM_FACTOR)));
    };
    stage.addEventListener("wheel", onWheel, { passive: false });
    return () => stage.removeEventListener("wheel", onWheel);
  }, []);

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
    setOffset({ x: start.ox + (event.clientX - start.x), y: start.oy + (event.clientY - start.y) });
  };

  const onPointerUp = () => {
    dragStart.current = null;
    setDragging(false);
  };

  const onDoubleClick = () => resetZoom();

  return {
    stageRef,
    zoom,
    pct: String(Math.round(zoom * 100)),
    zoomed: zoom > 1,
    contentProps: {
      style: {
        cursor: zoom > 1 ? (dragging ? "grabbing" : "grab") : "auto",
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
