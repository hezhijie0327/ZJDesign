import { type RefObject, useEffect, useRef } from "react";
import type { MapApi, MapControllerOptions } from "../lib/mapController.ts";
import { attachMapController } from "../lib/mapController.ts";

/** Each map (the main view + city close-ups) keeps its own viewport state;
 *  the buttons and choreography address them by container. Attaches the
 *  controller to every `.travel-map` under the root and hands back the
 *  button API. */
export function useMapZoom(rootRef: RefObject<HTMLDivElement | null>, options: MapControllerOptions) {
  // Each map (main + city close-up) keeps its own viewport state; buttons address by container
  const apiMapRef = useRef(new Map<HTMLDivElement, MapApi>());
  const optionsRef = useRef(options);
  optionsRef.current = options;

  useEffect(() => {
    const containers = rootRef.current?.querySelectorAll<HTMLDivElement>(".travel-map");
    const disposers: Array<() => void> = [];
    for (const container of containers ?? []) {
      disposers.push(attachMapController(container, apiMapRef.current, optionsRef.current));
    }
    return () => {
      for (const off of disposers) {
        off();
      }
      apiMapRef.current.clear();
    };
  }, [rootRef]);

  const zoomBy = (container: HTMLDivElement | null, factor: number) => {
    container && apiMapRef.current.get(container)?.zoomBy(factor);
  };
  const resetWorld = (container: HTMLDivElement | null) => {
    container && apiMapRef.current.get(container)?.resetWorld();
  };
  const flyTo = (
    container: HTMLDivElement | null,
    view: [number, number, number],
    durationMs: number,
  ): Promise<void> => {
    const api = container ? apiMapRef.current.get(container) : undefined;
    return api ? api.flyTo(view, durationMs) : Promise.resolve();
  };
  const light = (container: HTMLDivElement | null, idx: number) => {
    container && apiMapRef.current.get(container)?.light(idx);
  };
  return { zoomBy, resetWorld, flyTo, light };
}
