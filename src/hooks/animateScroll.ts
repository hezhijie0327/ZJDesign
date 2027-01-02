// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/**
 * Motion preferences for JS-driven scrolling.  The global stylesheet guard
 * (`prefers-reduced-motion` → transition/animation/scroll-behavior) cannot
 * reach JS-initiated smooth scrolling, and native `behavior: "smooth"` is
 * not a safe primitive anyway: webviews built with smooth scrolling disabled
 * (embedded browsers, some in-app engines) SILENTLY DROP every smooth
 * scroll — `window.scrollTo`, `scrollIntoView` and CSS `scroll-behavior`
 * alike no-op instead of animating or snapping, so the scroll never happens
 * at all.  Every programmatic scroll therefore goes through `animateScroll`
 * / `scrollIntoViewAnimated`, which tween instant scrolls via anime.js — they
 * work in every engine, give one consistent easing/duration across browsers,
 * and collapse to an instant jump under reduced motion.
 */

import { animate, type JSAnimation } from "animejs/animation";
import { registerTweenFlight } from "../lib/motionEngine.ts";
import { isMotionAllowedNow, motionSpeedFactor } from "../lib/motionGate.ts";
import { reducedMotion } from "./motion.ts";

export { reducedMotion } from "./motion.ts";

type ScrollTarget = { top?: number; left?: number };

// one active tween per scroller — a second call supersedes the first
const active = new WeakMap<object, () => void>();

function stopTween(key: object): void {
  active.get(key)?.();
}

/** Shared per-frame tween of instant scrolls (works where native smooth
    scrolling is disabled).  Cancels on user scroll input (wheel / touch /
    keys) and when superseded by another tween on the same scroller. */
function tweenScroll(
  key: object,
  stepAt: (eased: number) => void,
  distance: number,
  opts?: { durationMs?: number },
): void {
  stopTween(key);
  const duration = opts?.durationMs ?? Math.min(600, Math.max(240, distance * 0.45));
  const speed = motionSpeedFactor();
  let timer: ReturnType<typeof setTimeout> | undefined;
  let stopped = false;
  let untrack: () => void = () => {};
  let anim: JSAnimation | null = null;
  const onUserScroll = () => stop();
  const removeListeners = () => {
    if (typeof window === "undefined") return;
    window.removeEventListener("wheel", onUserScroll);
    window.removeEventListener("touchstart", onUserScroll);
    window.removeEventListener("keydown", onUserScroll);
  };
  const stop = () => {
    if (stopped) return;
    stopped = true;
    if (timer !== undefined) clearTimeout(timer);
    untrack();
    anim?.cancel();
    removeListeners();
    active.delete(key);
  };
  // Anime.js spring family clock (easeInOutCubic = exact former cubic in-out curve);
  // plain proxy tween — zero hand-rolled requestAnimationFrame loop.
  const proxy = { t: 0 };
  anim = animate(proxy, {
    t: 1,
    duration,
    ease: "inOutCubic",
    playbackRate: speed,
    onUpdate: () => {
      if (!stopped && typeof window !== "undefined") stepAt(proxy.t);
    },
    onComplete: () => {
      if (stopped) return;
      if (typeof window !== "undefined") stepAt(1);
      stop();
    },
  });
  untrack = registerTweenFlight(anim);
  // a starved anime clock (occluded tab, frozen pipeline) must never strand the
  // scroll mid-way — one-shot safety timer (never an interval) lands exact target
  timer = setTimeout(
    () => {
      if (stopped) return;
      if (typeof window !== "undefined") stepAt(1);
      stop();
    },
    duration / speed + 150,
  );
  // attach the cancel listeners AFTER the current dispatch completes: the
  // initiating event (a hotkey keydown) would otherwise reach the fresh
  // listener synchronously and cancel its own scroll
  queueMicrotask(() => {
    if (stopped || typeof window === "undefined") {
      return;
    }
    window.addEventListener("wheel", onUserScroll, { passive: true });
    window.addEventListener("touchstart", onUserScroll, { passive: true });
    window.addEventListener("keydown", onUserScroll);
  });
  active.set(key, stop);
}

/** Animated scroll of the window towards absolute `top`/`left` coordinates
    (undefined axis = leave unchanged). */
export function animateScroll(
  scroller: HTMLElement | Window,
  target: ScrollTarget,
  opts?: { durationMs?: number },
): void {
  if (typeof window === "undefined") return;
  if (!(scroller instanceof HTMLElement)) {
    animateWindow(target, opts);
  } else {
    animateBox(scroller, target, opts);
  }
}

function animateWindow(target: ScrollTarget, opts?: { durationMs?: number }): void {
  const top = target.top;
  const left = target.left;
  if ((top === undefined || top === window.scrollY) && (left === undefined || left === window.scrollX)) {
    return;
  }
  if (reducedMotion() || !isMotionAllowedNow()) {
    stopTween(window);
    // behavior: "instant" — the page-level scroll-behavior: smooth would
    // otherwise promote this two-argument form into a nested animation
    window.scrollTo({ left: left ?? window.scrollX, top: top ?? window.scrollY, behavior: "instant" });
    return;
  }
  const topFrom = window.scrollY;
  const leftFrom = window.scrollX;
  const distance = Math.max(
    top === undefined ? 0 : Math.abs(top - topFrom),
    left === undefined ? 0 : Math.abs(left - leftFrom),
  );
  tweenScroll(
    window,
    (eased) => {
      // behavior: "instant" per frame — the page-level scroll-behavior: smooth
      // would otherwise turn every tween frame into a nested smooth animation
      // (the browser cancels the previous one each frame: chase-stutter)
      window.scrollTo({
        left: left === undefined ? window.scrollX : Math.round(leftFrom + (left - leftFrom) * eased),
        top: top === undefined ? window.scrollY : Math.round(topFrom + (top - topFrom) * eased),
        behavior: "instant",
      });
    },
    distance,
    opts,
  );
}

function animateBox(box: HTMLElement, target: ScrollTarget, opts?: { durationMs?: number }): void {
  const top = target.top;
  const left = target.left;
  if ((top === undefined || top === box.scrollTop) && (left === undefined || left === box.scrollLeft)) {
    return;
  }
  const apply = (t: number | undefined, l: number | undefined) => {
    if (t !== undefined) {
      box.scrollTop = t;
    }
    if (l !== undefined) {
      box.scrollLeft = l;
    }
  };
  if (reducedMotion() || !isMotionAllowedNow()) {
    stopTween(box);
    apply(top, left);
    return;
  }
  const topFrom = box.scrollTop;
  const leftFrom = box.scrollLeft;
  const distance = Math.max(
    top === undefined ? 0 : Math.abs(top - topFrom),
    left === undefined ? 0 : Math.abs(left - leftFrom),
  );
  tweenScroll(
    box,
    (eased) => {
      apply(
        top === undefined ? undefined : Math.round(topFrom + (top - topFrom) * eased),
        left === undefined ? undefined : Math.round(leftFrom + (left - leftFrom) * eased),
      );
    },
    distance,
    opts,
  );
}

/** The element's scrollable vertical ancestors, nearest first (overflow-y
    auto/scroll AND actually overflowing). */
function scrollableAncestors(el: HTMLElement): HTMLElement[] {
  const boxes: HTMLElement[] = [];
  let node: HTMLElement | null = el.parentElement;
  while (node) {
    if (node.scrollHeight > node.clientHeight) {
      const overflowY = getComputedStyle(node).overflowY;
      if (overflowY === "auto" || overflowY === "scroll") {
        boxes.push(node);
      }
    }
    node = node.parentElement;
  }
  return boxes;
}

/** `scrollIntoView` semantics (block start/center, honouring
    `scroll-margin-top`) driven through `animateScroll`.  Fixed-height
    workspaces scroll INSIDE a column, not the window, so the scroll lands
    on the element's own scrollable ancestors — the window stays the
    fallback for the single-surface pages where nothing inner scrolls. */
export function scrollIntoViewAnimated(el: HTMLElement, block: "start" | "center" = "start"): void {
  const rect = el.getBoundingClientRect();
  const margin = Number.parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
  const boxes = scrollableAncestors(el);
  if (boxes.length === 0) {
    const top =
      block === "start"
        ? rect.top + window.scrollY - margin
        : rect.top + window.scrollY - (window.innerHeight - rect.height) / 2;
    animateScroll(window, { top });
    return;
  }
  // native scrollIntoView alignment, per overflowing ancestor: the target
  // offset of each box's scrollTop brings the element's edge to the box's
  // own edge (center uses the BOX's height, not the window's)
  for (const box of boxes) {
    const boxRect = box.getBoundingClientRect();
    const target =
      block === "start"
        ? box.scrollTop + rect.top - boxRect.top - margin
        : box.scrollTop + rect.top - boxRect.top - (boxRect.height - rect.height) / 2;
    animateScroll(box, { top: target });
  }
}

/** Smooth-scroll to the `#id` section with `replaceState` (keeps router back
    semantics) and focus follow for keyboard / screen-reader users; modified
    clicks (new tab etc.) are left to browser defaults. Plain left clicks ALWAYS
    preventDefault (even when target is missing) so a bare `#id` href never
    overwrites a hash-router route (`#/...`) and unmounts the current page. */
export function jumpToSection(
  event: {
    metaKey: boolean;
    ctrlKey: boolean;
    shiftKey: boolean;
    altKey: boolean;
    button?: number;
    preventDefault: () => void;
  },
  id: string,
): void {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || (event.button ?? 0) !== 0) {
    return;
  }
  event.preventDefault();
  const target = document.getElementById(id);
  if (!target) {
    return;
  }
  scrollIntoViewAnimated(target, "start");
  // Under a hash router (`#/<route>`) `location.hash` IS the route — never replace
  // it with `#id`. History-router / plain document pages keep the `#id` fragment.
  if (!window.location.hash.startsWith("#/")) {
    window.history.replaceState(null, "", `#${id}`);
  }
  if (!target.hasAttribute("tabindex")) {
    target.setAttribute("tabindex", "-1");
  }
  target.focus({ preventScroll: true });
}
