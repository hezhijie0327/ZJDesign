/**
 * Tail-follow for live streaming panes (the think stream / answer stream /
 * chat spine pattern): while following, the pane keeps its newest line in
 * view. Detach/re-attach blends LobeHub's active-input intent rule with the
 * programmatic-caret stamp:
 * - Active upward intent (`wheel` with deltaY < 0, `touchmove`, or PageUp /
 *   ArrowUp / Home outside editable fields) detaches IMMEDIATELY — even when
 *   the caret is only 2px up, still inside the bottom band. Wheeling down or
 *   scrolling back inside `reattachThreshold` re-engages following.
 * - Every programmatic `scrollTop` write stamps its caret position because
 *   `scroll` events dispatch ASYNC: on a busy main thread a follow's own
 *   late scroll event can land after the next content growth, and reading
 *   it at face value used to misjudge our own follow as "the reader scrolled
 *   away" and un-pin the pane forever. A scroll event still sitting exactly
 *   on the stamp is our own echo and never changes `following`.
 * - ResizeObserver follows box growth while `active`, and through a short
 *   `settleQuietMs` layout-quiet window after `active` turns false (late
 *   syntax highlighting / images). Idle inactive panes never pull the caret.
 */

import { type UIEvent, useCallback, useEffect, useRef, useState } from "react";

import { animateScroll } from "./animateScroll.ts";

export interface TailFollowOptions {
  /** px band from bottom that counts as visually at bottom (default 24) */
  bottomThreshold?: number;
  /** tighter px threshold below which following re-engages on upward scroll (default 24) */
  reattachThreshold?: number;
  /** ms of layout quiet after `active` turns false before settling follow stops (default 1500; 0 disables) */
  settleQuietMs?: number;
}

/** The px band above the bottom that still counts as "reading the tail". */
const PIN_BAND = 24;
const DEFAULT_SETTLE_QUIET_MS = 1500;
const ACTIVE_INPUT_WINDOW_MS = 500;
const DETACH_KEYS = new Set(["PageUp", "ArrowUp", "Home"]);

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  if (target.tagName === "INPUT" || target.tagName === "TEXTAREA") return true;
  const editable = target.closest("[contenteditable]");
  return editable !== null && editable.getAttribute("contenteditable") !== "false";
}

export function useTailFollow<T extends HTMLElement = HTMLDivElement>(active: boolean, options?: TailFollowOptions) {
  const bottomThreshold = options?.bottomThreshold ?? PIN_BAND;
  const reattachThreshold = options?.reattachThreshold ?? PIN_BAND;
  const settleQuietMs = options?.settleQuietMs ?? DEFAULT_SETTLE_QUIET_MS;

  const ref = useRef<T | null>(null);
  const pinnedRef = useRef(true);
  const followingRef = useRef(true);
  const activeRef = useRef(active);
  const settlingRef = useRef(false);
  const distanceRef = useRef(0);
  const prevScrollTopRef = useRef<number | null>(null);
  // -Infinity (not 0): performance.now() starts near 0 on page load, so 0
  // would read as "just scrolled" during the first 500ms of a session.
  const lastActiveInputAtRef = useRef(Number.NEGATIVE_INFINITY);
  const programmaticTopRef = useRef<number | null>(null);
  const settleTimerRef = useRef<number | null>(null);
  const prevActiveRef = useRef(active);
  const thresholdsRef = useRef({ bottomThreshold, reattachThreshold, settleQuietMs });

  const [pinned, setPinned] = useState(true);
  const [following, setFollowing] = useState(true);
  const [distanceFromBottom, setDistanceFromBottom] = useState(0);

  useEffect(() => {
    thresholdsRef.current = { bottomThreshold, reattachThreshold, settleQuietMs };
  }, [bottomThreshold, reattachThreshold, settleQuietMs]);

  const commitPinned = useCallback((next: boolean) => {
    pinnedRef.current = next;
    setPinned((prev) => (prev === next ? prev : next));
  }, []);

  const commitFollowing = useCallback((next: boolean) => {
    followingRef.current = next;
    setFollowing((prev) => (prev === next ? prev : next));
  }, []);

  const commitDistance = useCallback((next: number) => {
    distanceRef.current = next;
    setDistanceFromBottom((prev) => (prev === next ? prev : next));
  }, []);

  const clearSettleTimer = useCallback(() => {
    if (settleTimerRef.current !== null) {
      window.clearTimeout(settleTimerRef.current);
      settleTimerRef.current = null;
    }
  }, []);

  const restartSettleTimer = useCallback(() => {
    clearSettleTimer();
    const ms = thresholdsRef.current.settleQuietMs;
    if (ms <= 0) {
      settlingRef.current = false;
      return;
    }
    settleTimerRef.current = window.setTimeout(() => {
      settleTimerRef.current = null;
      settlingRef.current = false;
    }, ms);
  }, [clearSettleTimer]);

  const snapToBottom = useCallback(
    (el: T) => {
      const target = Math.max(0, el.scrollHeight - el.clientHeight);
      if (el.scrollTop !== target) {
        programmaticTopRef.current = target;
        el.scrollTop = target;
      }
      prevScrollTopRef.current = el.scrollTop;
      const distance = Math.max(0, el.scrollHeight - el.scrollTop - el.clientHeight);
      commitDistance(distance);
      commitPinned(distance <= thresholdsRef.current.bottomThreshold);
    },
    [commitDistance, commitPinned],
  );

  const onScroll = (event: UIEvent<T>) => {
    const el = event.currentTarget;
    const distance = Math.max(0, el.scrollHeight - el.scrollTop - el.clientHeight);
    const withinBand = distance <= bottomThreshold;
    const prevTop = prevScrollTopRef.current;
    prevScrollTopRef.current = el.scrollTop;

    const stamp = programmaticTopRef.current;
    if (stamp !== null && el.scrollTop === stamp) {
      // Our own programmatic snap echo (possibly arriving after growth):
      // keep following untouched; position inside the band is still pinned.
      programmaticTopRef.current = null;
      commitDistance(distance);
      commitPinned(withinBand);
      return;
    }
    programmaticTopRef.current = null;
    commitDistance(distance);

    const recentUpwardInput = performance.now() - lastActiveInputAtRef.current < ACTIVE_INPUT_WINDOW_MS;
    const scrolledUp = prevTop !== null && el.scrollTop < prevTop;
    const withinReattach = distance <= reattachThreshold || distance <= 1;
    if (withinReattach && !(recentUpwardInput && scrolledUp)) {
      // Back at the tail (and not still mid upward gesture inside the band).
      commitFollowing(true);
    } else if (scrolledUp && (recentUpwardInput || !withinReattach)) {
      commitFollowing(false);
    }
    // Otherwise (e.g. a passive scroll event while content grows below a
    // stationary caret): leave `following` exactly as it was.
    commitPinned(withinBand);
  };

  /** Re-pin: jump to the tail (the back-to-bottom affordance). */
  const scrollToBottom = useCallback(
    (opts?: { smooth?: boolean }) => {
      lastActiveInputAtRef.current = Number.NEGATIVE_INFINITY;
      commitFollowing(true);
      const el = ref.current;
      if (!el) {
        commitPinned(true);
        commitDistance(0);
        return;
      }
      const target = Math.max(0, el.scrollHeight - el.clientHeight);
      if (opts?.smooth === true) {
        // Signature deceleration tween per frame (DESIGN.md §6): native
        // behavior:"smooth" silently no-ops in some webviews and ignores
        // reduced motion. Downward frames keep `following` true (never
        // misread as upward user detach), and user wheel/touch cancels tween.
        programmaticTopRef.current = null;
        animateScroll(el, { top: target });
        // Immediately settle the affordance state on click intent — the pill
        // retracts on press instead of lingering through the glide.
        commitDistance(0);
        commitPinned(true);
      } else if (el.scrollTop !== target) {
        programmaticTopRef.current = target;
        el.scrollTop = target;
      } else {
        programmaticTopRef.current = null;
      }
      if (opts?.smooth !== true) {
        prevScrollTopRef.current = el.scrollTop;
        const distance = Math.max(0, el.scrollHeight - el.scrollTop - el.clientHeight);
        commitDistance(distance);
        commitPinned(distance <= thresholdsRef.current.bottomThreshold);
      }
    },
    [commitDistance, commitFollowing, commitPinned],
  );

  // Native intent listeners on the scroller itself (wheel / touchmove passive
  // so we never block compositor scrolling; keydown guarded for editors).
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onWheel = (event: WheelEvent) => {
      if (event.deltaY >= 0) return;
      // LobeHub active-input intent rule: an upward wheel detaches at once,
      // even before its scroll event lands and even inside the pin band.
      lastActiveInputAtRef.current = performance.now();
      settlingRef.current = false;
      clearSettleTimer();
      commitFollowing(false);
      commitPinned(false);
    };
    const onTouchMove = () => {
      lastActiveInputAtRef.current = performance.now();
      settlingRef.current = false;
      clearSettleTimer();
      commitFollowing(false);
      commitPinned(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (!DETACH_KEYS.has(event.key) || isEditableTarget(event.target)) return;
      lastActiveInputAtRef.current = performance.now();
      settlingRef.current = false;
      clearSettleTimer();
      commitFollowing(false);
      commitPinned(false);
    };
    el.addEventListener("wheel", onWheel, { passive: true });
    el.addEventListener("touchmove", onTouchMove, { passive: true });
    el.addEventListener("keydown", onKeyDown);
    return () => {
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("touchmove", onTouchMove);
      el.removeEventListener("keydown", onKeyDown);
    };
  }, [clearSettleTimer, commitFollowing, commitPinned]);

  // Settling quiet window after active → false.
  useEffect(() => {
    const wasActive = prevActiveRef.current;
    prevActiveRef.current = active;
    activeRef.current = active;
    if (active) {
      settlingRef.current = false;
      clearSettleTimer();
      return;
    }
    if (wasActive && settleQuietMs > 0 && followingRef.current) {
      settlingRef.current = true;
      restartSettleTimer();
    } else if (settleQuietMs <= 0) {
      settlingRef.current = false;
      clearSettleTimer();
    }
  }, [active, settleQuietMs, clearSettleTimer, restartSettleTimer]);

  useEffect(() => () => clearSettleTimer(), [clearSettleTimer]);

  // Content growth observation: scroller + its inner content column (re-bound
  // when the first child node is replaced). Only pulls while following AND
  // (active OR inside the post-run settling quiet window).
  useEffect(() => {
    const scroller = ref.current;
    if (!scroller || typeof ResizeObserver === "undefined") return;
    let observedChild: Element | null = null;
    const syncChild = () => {
      const child = scroller.firstElementChild;
      if (child === observedChild) return;
      if (observedChild) observer.unobserve(observedChild);
      if (child) observer.observe(child);
      observedChild = child;
    };
    const observer = new ResizeObserver(() => {
      syncChild();
      if (!followingRef.current) return;
      if (!activeRef.current && !settlingRef.current) return;
      snapToBottom(scroller);
      if (!activeRef.current && settlingRef.current) {
        restartSettleTimer();
      }
    });
    observer.observe(scroller);
    syncChild();
    const mutationObserver = typeof MutationObserver !== "undefined" ? new MutationObserver(() => syncChild()) : null;
    mutationObserver?.observe(scroller, { childList: true });
    prevScrollTopRef.current = scroller.scrollTop;
    return () => {
      observer.disconnect();
      mutationObserver?.disconnect();
    };
  }, [restartSettleTimer, snapToBottom]);

  // Follow pass after every render on purpose (no dependency array): the pane
  // is controlled and its content grows on every streamed delta.
  useEffect(() => {
    const el = ref.current;
    if (active && el && followingRef.current) {
      snapToBottom(el);
    }
  });

  return { onScroll, ref, pinned, following, distanceFromBottom, scrollToBottom };
}
