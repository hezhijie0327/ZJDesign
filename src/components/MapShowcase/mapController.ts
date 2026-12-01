export interface MapApi {
  zoomBy: (factor: number) => void;
  resetWorld: () => void;
  /** Camera flies to the given viewport [tx, ty, k] (ease-in-out; respects
   *  reduced-motion → instantaneous) */
  flyTo: (view: [number, number, number], durationMs: number) => Promise<void>;
  /** Lights up elements with data-play = idx (the replay choreography) */
  light: (idx: number) => void;
}

export interface MapControllerOptions {
  /** The projected canvas the generator baked (the SVG's coordinate space) */
  width: number;
  height: number;
  zoomMin?: number;
  zoomMax?: number;
}

interface AttachRegistry {
  get(container: HTMLDivElement): MapApi | undefined;
  set(container: HTMLDivElement, api: MapApi): unknown;
  delete(container: HTMLDivElement): unknown;
}

const IDENTITY_TRANSFORM = /translate\(([-\d.]+)[ ,]([-\d.]+)\)\s*scale\(([-\d.]+)\)/;

/** Attaches gestures and the button API to one map container (an
 *  independent viewport state): wheel / two-finger pinch zoom
 *  (pointer-centered), drag to pan, double-click to zoom in; reads and
 *  writes the initial transform the build-time generator baked into
 *  `.map-world` (pins auto-fitted to the viewport, no jump on adopt). The
 *  zoom factor syncs to `--map-zoom` on the root — pins and labels
 *  counter-scale via calc(1/var) to keep a constant on-screen size, lines
 *  draw non-scaling. City-level elements (`data-threshold`) fade in past
 *  their threshold (`cluster-agg` hides in reverse); clicking a cluster
 *  pin pushes the camera into the city view. Returns the detach
 *  function. */
export function attachMapController(
  container: HTMLDivElement,
  registry: AttachRegistry,
  options: MapControllerOptions,
): () => void {
  const { width: MAP_W, height: MAP_H } = options;
  const ZOOM_MIN = options.zoomMin ?? 1;
  const ZOOM_MAX = options.zoomMax ?? 660;
  const svg = container.querySelector("svg");
  const world = container.querySelector(".map-world");
  if (!svg || !(world instanceof SVGGElement)) {
    return () => {};
  }
  // City-level elements: fade in once the zoom factor ≥ data-threshold (cluster pins hide
  // in reverse)
  const cityEls = [...container.querySelectorAll<SVGElement>("[data-threshold]")].map((el) => ({
    el,
    threshold: Number(el.getAttribute("data-threshold")),
    hideWhenOpen: el.classList.contains("cluster-agg"),
  }));
  const updateCityVisibility = () => {
    for (const city of cityEls) {
      const open = state.k >= city.threshold;
      city.el.classList.toggle(city.hideWhenOpen ? "off" : "on", open);
    }
  };
  // Adopt the initial viewport from the build-time transform (no jump)
  const match = IDENTITY_TRANSFORM.exec(world.getAttribute("transform") ?? "");
  const state = {
    k: match ? Number(match[3]) : 1,
    tx: match ? Number(match[1]) : 0,
    ty: match ? Number(match[2]) : 0,
  };

  const clampApply = () => {
    state.k = Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, state.k));
    state.tx = Math.min(0, Math.max(MAP_W * (1 - state.k), state.tx));
    state.ty = Math.min(0, Math.max(MAP_H * (1 - state.k), state.ty));
    svg.style.setProperty("--map-zoom", state.k.toFixed(3));
    world.setAttribute(
      "transform",
      `translate(${state.tx.toFixed(2)} ${state.ty.toFixed(2)}) scale(${state.k.toFixed(3)})`,
    );
    updateCityVisibility();
  };
  // Reconcile cluster/detail visibility with the adopted build-time zoom:
  // the auto-fit viewport can already sit past a cluster threshold, and the
  // toggle otherwise only runs on the first interaction
  clampApply();
  const toUser = (clientX: number, clientY: number): [number, number] => {
    const rect = svg.getBoundingClientRect();
    return [((clientX - rect.left) / rect.width) * MAP_W, ((clientY - rect.top) / rect.height) * MAP_H];
  };
  const zoomAt = (px: number, py: number, next: number) => {
    const k2 = Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, next));
    state.tx = px - ((px - state.tx) * k2) / state.k;
    state.ty = py - ((py - state.ty) * k2) / state.k;
    state.k = k2;
    clampApply();
  };

  const onWheel = (event: WheelEvent) => {
    event.preventDefault();
    const [px, py] = toUser(event.clientX, event.clientY);
    zoomAt(px, py, state.k * Math.exp(-event.deltaY * 0.0016));
  };

  const pointers = new Map<number, [number, number]>();
  let drag: { id: number; lastX: number; lastY: number } | null = null;
  let moved = false; // suppress the anchor click after a drag (accidental pin jumps)
  let pinchDist: number | null = null;

  const onPointerDown = (event: PointerEvent) => {
    pointers.set(event.pointerId, [event.clientX, event.clientY]);
    if (pointers.size === 1) {
      drag = { id: event.pointerId, lastX: event.clientX, lastY: event.clientY };
      moved = false;
      svg.setPointerCapture(event.pointerId);
    } else if (pointers.size === 2) {
      drag = null;
      const pts = [...pointers.values()];
      const a = pts[0];
      const b = pts[1];
      if (a && b) {
        pinchDist = Math.hypot(a[0] - b[0], a[1] - b[1]);
      }
    }
  };
  const onPointerMove = (event: PointerEvent) => {
    if (!pointers.has(event.pointerId)) {
      return;
    }
    pointers.set(event.pointerId, [event.clientX, event.clientY]);
    if (pinchDist !== null && pointers.size === 2) {
      const pts = [...pointers.values()];
      const a = pts[0];
      const b = pts[1];
      if (!a || !b) {
        return;
      }
      const dist = Math.hypot(a[0] - b[0], a[1] - b[1]);
      const [px, py] = toUser(event.clientX, event.clientY);
      if (dist > 0) {
        zoomAt(px, py, state.k * (dist / pinchDist));
      }
      pinchDist = dist;
      return;
    }
    if (drag && event.pointerId === drag.id) {
      const rect = svg.getBoundingClientRect();
      const dx = ((event.clientX - drag.lastX) / rect.width) * MAP_W;
      const dy = ((event.clientY - drag.lastY) / rect.height) * MAP_H;
      if (Math.abs(event.clientX - drag.lastX) + Math.abs(event.clientY - drag.lastY) > 4) {
        moved = true;
      }
      state.tx += dx;
      state.ty += dy;
      clampApply();
      drag.lastX = event.clientX;
      drag.lastY = event.clientY;
    }
  };
  const onPointerUp = (event: PointerEvent) => {
    pointers.delete(event.pointerId);
    if (drag && event.pointerId === drag.id) {
      drag = null;
    }
    if (pointers.size < 2) {
      pinchDist = null;
    }
  };
  // Camera fly-through (ease-in-out; instantaneous under reduced-motion).
  // Driven by setTimeout instead of rAF: rAF is paused in background tabs and the
  // animation would stall.
  const flyTo = (view: [number, number, number], durationMs: number): Promise<void> =>
    new Promise((resolve) => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const duration = reduced ? 0 : durationMs;
      const from = { k: state.k, tx: state.tx, ty: state.ty };
      const t0 = performance.now();
      const frame = () => {
        const p = duration === 0 ? 1 : Math.min(1, (performance.now() - t0) / duration);
        const ease = p < 0.5 ? 4 * p * p * p : 1 - (-2 * p + 2) ** 3 / 2;
        state.k = from.k + (view[2] - from.k) * ease;
        state.tx = from.tx + (view[0] - from.tx) * ease;
        state.ty = from.ty + (view[1] - from.ty) * ease;
        clampApply();
        if (p < 1) {
          window.setTimeout(frame, 16);
        } else {
          resolve();
        }
      };
      window.setTimeout(frame, 16);
    });

  // Swallow the click immediately following a drag/pinch so pin anchors are not hit by
  // accident; clicking a "city ×N" cluster pin → camera pushes into the city view
  // (details and members fade in)
  const onClickCapture = (event: MouseEvent) => {
    if (moved) {
      event.preventDefault();
      event.stopPropagation();
      moved = false;
      return;
    }
    const target = event.target instanceof Element ? event.target : null;
    const agg = target?.closest(".cluster-agg");
    if (agg) {
      event.preventDefault();
      event.stopPropagation();
      const k = Number(agg.getAttribute("data-threshold")) || 8;
      const pos = agg.querySelector<HTMLElement>(".trip-pos");
      const x = parseFloat(pos?.style.getPropertyValue("--x") ?? "0");
      const y = parseFloat(pos?.style.getPropertyValue("--y") ?? "0");
      const tx = Math.max(MAP_W * (1 - k), Math.min(0, MAP_W / 2 - k * x));
      const ty = Math.max(MAP_H * (1 - k), Math.min(0, MAP_H / 2 - k * y));
      void flyTo([tx, ty, k], 900);
    }
  };
  const onDoubleClick = (event: MouseEvent) => {
    const [px, py] = toUser(event.clientX, event.clientY);
    zoomAt(px, py, state.k * 1.7);
  };

  container.addEventListener("wheel", onWheel, { passive: false });
  container.addEventListener("pointerdown", onPointerDown);
  container.addEventListener("pointermove", onPointerMove);
  container.addEventListener("pointerup", onPointerUp);
  container.addEventListener("pointercancel", onPointerUp);
  container.addEventListener("click", onClickCapture, true);
  container.addEventListener("dblclick", onDoubleClick);

  // Button entries: zoom around the viewport center / reset to the whole-map view (shares
  // one state with the gestures)
  const api: MapApi = {
    zoomBy: (factor) => {
      zoomAt(MAP_W / 2, MAP_H / 2, state.k * factor);
    },
    resetWorld: () => {
      state.k = 1;
      state.tx = 0;
      state.ty = 0;
      clampApply();
    },
    flyTo,
    light: (idx) => {
      for (const el of container.querySelectorAll(`[data-play="${idx}"]`)) {
        el.classList.add("on");
      }
    },
  };
  registry.set(container, api);
  return () => {
    registry.delete(container);
    container.removeEventListener("wheel", onWheel);
    container.removeEventListener("pointerdown", onPointerDown);
    container.removeEventListener("pointermove", onPointerMove);
    container.removeEventListener("pointerup", onPointerUp);
    container.removeEventListener("pointercancel", onPointerUp);
    container.removeEventListener("click", onClickCapture, true);
    container.removeEventListener("dblclick", onDoubleClick);
  };
}
