import { useSyncExternalStore } from "react";

/** Short landscape phones (coarse pointer, height <= 500px, landscape):
 *  status + tabs + address bars would eat most of the viewport height, so
 *  the browser takeover switches to the immersive picture stage with a
 *  floating auto-hiding pill. Reactive to rotation / split-view changes. */
const QUERY = "(pointer: coarse) and (max-height: 500px) and (orientation: landscape)";

function subscribe(callback: () => void): () => void {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function snapshot(): boolean {
  return window.matchMedia(QUERY).matches;
}

export function useLandscapeCompact(): boolean {
  return useSyncExternalStore(subscribe, snapshot, () => false);
}
