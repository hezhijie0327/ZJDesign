// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { useEffect, useRef } from "react";

/**
 * Shared overlay layer manager (Escape ownership + focus trapping).
 *
 * Stack order is bottom-to-top and equals registration / open order: pointer
 * presses do NOT reorder layers automatically (a click inside a portaled child
 * already sits above its parent, and reordering on backdrop clicks would pull
 * outer dialogs above open children). Non-modal windows that want
 * click-to-raise behavior call `bringToFront()` explicitly.
 *
 * One module-level `keydown` capture listener on `window` is installed while
 * at least one layer is registered and removed when the stack empties.
 * Note: DOM listeners on the same target and phase run in registration order,
 * so `stopImmediatePropagation()` blocks every listener registered AFTER this
 * one (plus `stopPropagation()` blocks all bubble-phase document listeners).
 */

export const FOCUSABLE_SELECTOR: string =
  'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [contenteditable="true"], [tabindex]:not([tabindex="-1"])';

const HIDDEN_SELECTOR = '[hidden], [inert], [aria-hidden="true"]';
const HIDDEN_INPUT_SELECTOR = 'input[type="hidden"]';

/**
 * Focusable descendants of `root` in DOM order, including TipTap-style
 * `[contenteditable="true"]` hosts. Excludes `[hidden]`, `[inert]`, and
 * `[aria-hidden="true"]` (on the element or an ancestor), hidden inputs, and
 * elements whose computed `display` is `none`. Deliberately does not inspect
 * `getClientRects()` or `offsetParent`, which are empty/null for everything in
 * jsdom; ancestor `display: none` without `hidden`/`aria-hidden` is likewise
 * left to layout.
 */
export function getFocusableElements(root: HTMLElement): HTMLElement[] {
  const candidates = Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));
  return candidates.filter((el) => {
    if (el.hidden || el.closest(HIDDEN_SELECTOR) || el.matches(HIDDEN_INPUT_SELECTOR)) {
      return false;
    }
    const view = el.ownerDocument.defaultView;
    if (view && typeof view.getComputedStyle === "function" && view.getComputedStyle(el).display === "none") {
      return false;
    }
    return true;
  });
}

export interface OverlayLayerOptions {
  node?: HTMLElement | null | undefined;
  nodeRef?: { readonly current: HTMLElement | null } | undefined;
  getNode?: (() => HTMLElement | null) | undefined;
  onEscape?: ((event: KeyboardEvent) => void) | undefined;
  /** Default true. True + no `onEscape` swallows Escape; false skips this layer for Escape. */
  escapeEnabled?: boolean | undefined;
  /** Default false. */
  trapFocus?: boolean | undefined;
}

interface OverlayEntry {
  id: number;
  options: OverlayLayerOptions;
}

interface OverlayLayerHandle {
  update(next: Partial<OverlayLayerOptions>): void;
  bringToFront(): void;
  unregister(): void;
  readonly id: number;
}

const stack: OverlayEntry[] = [];
let nextLayerId = 1;
let listenersAttached = false;

function resolveNode(options: OverlayLayerOptions): HTMLElement | null {
  return options.node ?? options.nodeRef?.current ?? options.getNode?.() ?? null;
}

/** Ancestor layers always sit BELOW their DOM-contained descendant layers,
 *  regardless of React child-before-parent effect mount order. Bounded passes. */
function normalizeContainmentOrder(): void {
  const bound = stack.length;
  for (let pass = 0; pass < bound; pass++) {
    let moved = false;
    for (let i = 0; i < stack.length && !moved; i++) {
      for (let j = i + 1; j < stack.length; j++) {
        const inner = stack[i];
        const outer = stack[j];
        if (!inner || !outer) continue;
        const innerNode = resolveNode(inner.options);
        const outerNode = resolveNode(outer.options);
        if (innerNode && outerNode && innerNode !== outerNode && outerNode.contains(innerNode)) {
          stack.splice(i, 1);
          stack.splice(j, 0, inner);
          moved = true;
          break;
        }
      }
    }
    if (!moved) return;
  }
}

function findEscapeEntry(): OverlayEntry | undefined {
  for (let i = stack.length - 1; i >= 0; i -= 1) {
    const entry = stack[i];
    if (entry && entry.options.escapeEnabled !== false) {
      return entry;
    }
  }
  return undefined;
}

function findTrapNode(): HTMLElement | null {
  if (typeof document === "undefined") {
    return null;
  }
  const activeElement = document.activeElement;
  for (let i = stack.length - 1; i >= 0; i -= 1) {
    const candidate = stack[i];
    if (candidate?.options.trapFocus !== true) {
      continue;
    }
    const node = resolveNode(candidate.options);
    if (!node) {
      continue;
    }
    let coveredByHigher = false;
    for (let j = i + 1; j < stack.length; j += 1) {
      const higher = stack[j];
      if (!higher) {
        continue;
      }
      const higherNode = resolveNode(higher.options);
      if (higherNode && activeElement && higherNode.contains(activeElement)) {
        coveredByHigher = true;
        break;
      }
    }
    if (!coveredByHigher) {
      return node;
    }
  }
  return null;
}

function consumeEvent(event: KeyboardEvent): void {
  event.preventDefault();
  event.stopPropagation();
  if (typeof event.stopImmediatePropagation === "function") {
    event.stopImmediatePropagation();
  }
}

function handleEscape(event: KeyboardEvent): void {
  const entry = findEscapeEntry();
  if (!entry) {
    return;
  }
  consumeEvent(event);
  entry.options.onEscape?.(event);
}

function handleTab(event: KeyboardEvent): void {
  const node = findTrapNode();
  if (!node) {
    return;
  }
  const focusables = getFocusableElements(node);
  const first = focusables[0];
  const last = focusables[focusables.length - 1];

  if (!first || !last) {
    consumeEvent(event);
    if (!node.hasAttribute("tabindex")) {
      node.tabIndex = -1;
    }
    node.focus();
    return;
  }

  const current = document.activeElement;
  let target: HTMLElement | undefined;
  if (current === null || !node.contains(current)) {
    target = event.shiftKey ? last : first;
  } else if (event.shiftKey && current === first) {
    target = last;
  } else if (!event.shiftKey && current === last) {
    target = first;
  }

  if (target) {
    consumeEvent(event);
    target.focus();
  }
}

function handleKeyDown(event: KeyboardEvent): void {
  if (event.key === "Escape") {
    // Never steal Escape from an active IME composition (cancel candidates first)
    // or from a nested widget that owns Escape locally (e.g. InlineEdit / rename
    // inputs marked with `data-zjs-escape-local`) — let it reach React handlers.
    if (event.isComposing || event.keyCode === 229) return;
    if (typeof Element !== "undefined" && event.target instanceof Element) {
      if (event.target.closest("[data-zjs-escape-local]")) return;
    }
    handleEscape(event);
  } else if (event.key === "Tab") {
    handleTab(event);
  }
}

function syncListeners(): void {
  // Listen on window capture (the root of the DOM capture path): catches real
  // key events from any document target as well as window-dispatched events,
  // with ONE manager dispatching only to the topmost matching layer.
  if (typeof window === "undefined") {
    return;
  }
  if (stack.length > 0 && !listenersAttached) {
    window.addEventListener("keydown", handleKeyDown, true);
    listenersAttached = true;
  } else if (stack.length === 0 && listenersAttached) {
    window.removeEventListener("keydown", handleKeyDown, true);
    listenersAttached = false;
  }
}

/**
 * Register an overlay layer (pushed to the top of the stack). Pure manager:
 * usable outside React. Returns an idempotent handle whose `update` merges
 * option changes without re-registering (so stack position is preserved).
 */
export function registerOverlayLayer(options: OverlayLayerOptions): {
  update(next: Partial<OverlayLayerOptions>): void;
  bringToFront(): void;
  unregister(): void;
  readonly id: number;
} {
  const entry: OverlayEntry = { id: nextLayerId, options: { ...options } };
  nextLayerId += 1;
  stack.push(entry);
  normalizeContainmentOrder();
  syncListeners();

  const handle: OverlayLayerHandle = {
    id: entry.id,
    update(next: Partial<OverlayLayerOptions>): void {
      if (stack.some((item) => item.id === entry.id)) {
        entry.options = { ...entry.options, ...next };
        normalizeContainmentOrder();
      }
    },
    bringToFront(): void {
      const index = stack.findIndex((item) => item.id === entry.id);
      if (index === -1 || index === stack.length - 1) {
        return;
      }
      stack.splice(index, 1);
      stack.push(entry);
      normalizeContainmentOrder();
    },
    unregister(): void {
      const index = stack.findIndex((item) => item.id === entry.id);
      if (index !== -1) {
        stack.splice(index, 1);
      }
      syncListeners();
    },
  };
  return handle;
}

/**
 * True when `id` belongs to an active entry and is the layer that would handle
 * Escape now (the topmost entry with `escapeEnabled !== false`).
 */
export function isTopEscapeTarget(id: number): boolean {
  return findEscapeEntry()?.id === id;
}

/**
 * React binding over `registerOverlayLayer`. Registers on mount (or when
 * `active` becomes true) once a node resolves from `node`, `nodeRef`, or
 * `getNode()`. All other options (including `onEscape` closures and
 * `escapeEnabled`) are synced on every render via `update` without
 * re-registering, so stack order never changes on re-render.
 *
 * `isTopLayer()` returns whether this layer is currently the Escape target.
 */
export function useOverlayLayer(options: OverlayLayerOptions & { active?: boolean }): { isTopLayer(): boolean } {
  const active = options.active !== false;
  const { node, nodeRef } = options;
  const optionsRef = useRef(options);
  optionsRef.current = options;
  const handleRef = useRef<OverlayLayerHandle | null>(null);

  useEffect(() => {
    if (!active) {
      return;
    }
    const current = optionsRef.current;
    const el = node ?? nodeRef?.current ?? current.getNode?.() ?? null;
    if (!el) {
      return;
    }
    // Do not snapshot `node: el` over a live `getNode`/`nodeRef`: portals into a container that
    // mounts one commit later (e.g. Drawer panelNode state) recreate the inner DOM node.
    const handle = registerOverlayLayer({ ...current });
    handleRef.current = handle;
    return () => {
      handleRef.current = null;
      handle.unregister();
    };
  }, [active, node, nodeRef]);

  useEffect(() => {
    handleRef.current?.update(optionsRef.current);
  });

  return {
    isTopLayer(): boolean {
      const handle = handleRef.current;
      return handle !== null && isTopEscapeTarget(handle.id);
    },
  };
}
