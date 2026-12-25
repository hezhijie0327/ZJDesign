import type { Root } from "react-dom/client";

/** Unmount an imperative island React root off the current render/commit stack.
 *  Calling `root.unmount()` synchronously inside another component's effect
 *  cleanup triggers React 19's "Attempted to synchronously unmount a root while
 *  React was already rendering" warning. Queueing a microtask runs after the
 *  host commit completes; the island's own `mountEl` is removed synchronously
 *  by the caller so the live DOM never waits on the microtask. */
export function unmountRootAsync(root: Root): void {
  queueMicrotask(() => {
    root.unmount();
  });
}
