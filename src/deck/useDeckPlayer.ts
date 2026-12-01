import { type Dispatch, type RefObject, type SetStateAction, useCallback, useEffect, useRef, useState } from "react";
import { fitVisibleSlides, observeLateContent } from "./deckFit.ts";

export type DeckMode = "paged" | "stacked";

export interface DeckPlayerLabels {
  /** aria-roledescription of the visible slide ("Slide") */
  slide: string;
  /** aria-label of the visible slide — (m) total, (n) current, 1-based */
  slideN: (m: number, n: number) => string;
}

export interface DeckPlayerOptions {
  total: number;
  rootRef: RefObject<HTMLDivElement | null>;
  stageRef: RefObject<HTMLDivElement | null>;
  canvasRef: RefObject<HTMLDivElement | null>;
  /** Embed form: keyboard rides the focused container's onKeyDown (the
   *  host wires `onKey`), no hash deep links; full form owns the window
   *  listener and the #N deep link. */
  embedded?: boolean;
  /** The content identity that re-arms the hidden/aria/fit pass — the
   *  slide html blob (blog) or the compiled parts (search). Hidden pages
   *  and aria must replay once new content reaches the DOM. */
  contentKey: unknown;
  /** Localized aria labels (read through a ref — pass a fresh object
   *  freely; they never re-trigger the fit pass) */
  labels: DeckPlayerLabels;
  /** Follow "#N" deep links: read on mount, follow hashchange, write the
   *  hash back after the first user interaction (full mode only) */
  deepLink?: boolean;
}

export interface DeckPlayer {
  mode: DeckMode;
  setMode: (mode: DeckMode) => void;
  active: number;
  goTo: (next: number | ((prev: number) => number)) => void;
  showNotes: boolean;
  setShowNotes: Dispatch<SetStateAction<boolean>>;
  fullscreen: boolean;
  toggleFullscreen: () => void;
  /** The keyboard handler: the window listener is wired internally in the
   *  full form; embeds attach it to the focusable container's onKeyDown */
  onKey: (event: { key: string; preventDefault: () => void; target: EventTarget | null }) => void;
  /** Horizontal swipe handlers for the stage (touch page turns) */
  onTouchStart: (event: { touches: ArrayLike<{ clientX: number | undefined }> }) => void;
  onTouchEnd: (event: { changedTouches: ArrayLike<{ clientX: number | undefined }> }) => void;
}

/** The deck player's shared state machine (DESIGN.md §5.2 family
 *  contract) — the mechanisms the ZJBlog DeckViewer and the ZJSearch
 *  DeckView are verbatim twins on: paged↔stacked mode, the functional
 *  page-turn (rapid taps never compute from a stale `active`), the
 *  hidden/aria/fit pass over the resident canvas (page turns toggle
 *  `data-slide-hidden` per section — print and preview need every page
 *  permanently in the document — and the newly visible page gets its
 *  overflow fit), late-content re-fit, the #N deep link (full mode), the
 *  dual-track fullscreen (the native API is half-broken in webviews:
 *  optimistic flips, pseudo-fullscreen fallback), the stacked stage
 *  height sync (transform takes no part in layout), window keyboard
 *  paging and horizontal touch swipes. The host renders: the canvas DOM,
 *  the toolbar, notes, the mermaid islands and its own artifacts. */
export function useDeckPlayer({
  total,
  rootRef,
  stageRef,
  canvasRef,
  embedded = false,
  contentKey,
  labels,
  deepLink = false,
}: DeckPlayerOptions): DeckPlayer {
  const [mode, setMode] = useState<DeckMode>("paged");
  const [active, setActive] = useState(0);
  const [showNotes, setShowNotes] = useState(false);
  // Dual-track fullscreen: the native Fullscreen API can be half-broken in
  // webview/preview environments (DOM state flips but the view never
  // expands, events never dispatch); a rejected promise or an unavailable
  // API falls back to pseudo-fullscreen
  const [nativeFs, setNativeFs] = useState(false);
  const [pseudoFs, setPseudoFs] = useState(false);
  const touchX = useRef<number | null>(null);
  // Whether the user has changed slides: the hash is written only after
  // interaction, so the initial load never stuffs #1 into the URL
  const interacted = useRef(false);
  const labelsRef = useRef(labels);
  labelsRef.current = labels;

  // Functional update: rapid taps or multiple events in one frame never
  // compute from a stale active index
  const goTo = useCallback(
    (next: number | ((prev: number) => number)) => {
      interacted.current = true;
      setActive((prev) => {
        const target = typeof next === "function" ? next(prev) : next;
        return Math.max(0, Math.min(total - 1, target));
      });
    },
    [total],
  );

  // #N deep link consumption (full mode): the stage size is fixed, so slide
  // changes never shift content
  useEffect(() => {
    if (!deepLink || embedded || total === 0) {
      return;
    }
    const initial = parseSlideHash(window.location.hash);
    if (initial !== null) {
      setActive(Math.min(initial, total - 1));
    }
  }, [deepLink, embedded, total]);

  // Slide change = toggling hidden per section on the full DOM (print and
  // preview need every page permanently in the document); display:none ↔
  // block also replays the CSS slide-change animation automatically.
  // Visible sections get aria semantics patched in place (the canvas is
  // inert DOM from dangerouslySetInnerHTML and cannot be declared via JSX).
  // After switching, run the overflow fit on the newly visible page
  // (display:none pages cannot be measured; measure on arrival).
  // biome-ignore lint/correctness/useExhaustiveDependencies: contentKey is intentional, new content reaching the DOM must re-arm the pass
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }
    const t = labelsRef.current;
    canvas.querySelectorAll("section").forEach((section, index) => {
      const isActive = mode === "paged" && index === active;
      section.toggleAttribute("data-slide-hidden", mode === "paged" && index !== active);
      if (isActive) {
        section.setAttribute("role", "group");
        section.setAttribute("aria-roledescription", t.slide);
        section.setAttribute("aria-label", t.slideN(total, index + 1));
      } else {
        section.removeAttribute("role");
        section.removeAttribute("aria-roledescription");
        section.removeAttribute("aria-label");
      }
    });
    fitVisibleSlides(canvas);
  }, [mode, active, contentKey, total, canvasRef]);

  // Late content (a mermaid svg replacing its placeholder, an image load)
  // triggers an overflow re-fit: after a chart renders, its page may go
  // from "fits" to "no longer fits"
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }
    return observeLateContent(canvas);
  }, [canvasRef]);

  // Sync the hash after a slide change (deep-link mode): a hash-only
  // replaceState does not trigger the router's popstate routing; active
  // values arriving from deep links/hashchange are not written back
  useEffect(() => {
    if (!deepLink || embedded) {
      return;
    }
    if (!interacted.current) {
      return;
    }
    window.history.replaceState(null, "", `#${active + 1}`);
  }, [active, deepLink, embedded]);

  // Follow browser back/forward or manual hash edits (deep-link mode; the
  // router does not take over hash-only changes)
  useEffect(() => {
    if (!deepLink || embedded) {
      return;
    }
    const onHashChange = () => {
      const n = parseSlideHash(window.location.hash);
      if (n !== null) {
        setActive(Math.min(n, total - 1));
      }
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [deepLink, embedded, total]);

  // Native fullscreen state sync (Esc / system gesture exits must also
  // land the button state)
  useEffect(() => {
    const onFullscreenChange = () => setNativeFs(document.fullscreenElement === rootRef.current);
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, [rootRef]);

  // Pseudo-fullscreen exit: Esc (native fullscreen's Esc is the browser's
  // own business)
  useEffect(() => {
    if (!pseudoFs) {
      return;
    }
    const onEsc = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setPseudoFs(false);
      }
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [pseudoFs]);

  // Continuous mode: the stage height = the canvas's post-scale actual
  // height (transform takes no part in layout)
  useEffect(() => {
    if (mode !== "stacked") {
      return;
    }
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) {
      return;
    }
    const sync = () => {
      stage.style.height = `${canvas.getBoundingClientRect().height}px`;
    };
    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(canvas);
    return () => {
      observer.disconnect();
      stage.style.height = "";
    };
  }, [mode, stageRef, canvasRef]);

  const onKey = useCallback(
    (event: { key: string; preventDefault: () => void; target: EventTarget | null }) => {
      const target = event.target;
      if (target instanceof HTMLElement && target.closest("input, textarea, select, [contenteditable]")) {
        return;
      }
      switch (event.key) {
        case "ArrowRight":
        case "PageDown":
          event.preventDefault();
          goTo((prev) => prev + 1);
          break;
        case "ArrowLeft":
        case "PageUp":
          event.preventDefault();
          goTo((prev) => prev - 1);
          break;
        case "Home":
          event.preventDefault();
          goTo(0);
          break;
        case "End":
          event.preventDefault();
          goTo(total - 1);
          break;
        default:
          break;
      }
    },
    [goTo, total],
  );

  // Full form: window-level keyboard paging (embeds use the container
  // onKeyDown so article scrolling is not hijacked)
  useEffect(() => {
    if (embedded || mode !== "paged") {
      return;
    }
    const listener = (event: KeyboardEvent) => onKey(event);
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, [embedded, mode, onKey]);

  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) {
      // Optimistic flip: environments where fullscreenchange never
      // dispatches must still land the button state
      setNativeFs(false);
      void document.exitFullscreen().catch(() => {});
      return;
    }
    if (pseudoFs) {
      setPseudoFs(false);
      return;
    }
    const el = rootRef.current;
    if (el?.requestFullscreen && document.fullscreenEnabled) {
      el.requestFullscreen().then(
        () => setNativeFs(true),
        () => setPseudoFs(true),
      );
    } else {
      setPseudoFs(true);
    }
  }, [rootRef, pseudoFs]);

  const onTouchStart = useCallback((event: { touches: ArrayLike<{ clientX: number | undefined }> }) => {
    touchX.current = event.touches[0]?.clientX ?? null;
  }, []);

  const onTouchEnd = useCallback(
    (event: { changedTouches: ArrayLike<{ clientX: number | undefined }> }) => {
      const start = touchX.current;
      touchX.current = null;
      if (start === null || mode !== "paged") {
        return;
      }
      const end = event.changedTouches[0]?.clientX;
      if (end === undefined) {
        return;
      }
      const delta = end - start;
      if (Math.abs(delta) < 48) {
        return;
      }
      goTo((prev) => prev + (delta < 0 ? 1 : -1));
    },
    [goTo, mode],
  );

  return {
    mode,
    setMode,
    active,
    goTo,
    showNotes,
    setShowNotes,
    fullscreen: nativeFs || pseudoFs,
    toggleFullscreen,
    onKey,
    onTouchStart,
    onTouchEnd,
  };
}

/** "#3" / "#slide-3" → the 0-based index; null when the hash is not a
 *  slide reference. */
function parseSlideHash(hash: string): number | null {
  const match = /^#(\d+)$/.exec(hash);
  if (!match) {
    return null;
  }
  const n = Number(match[1]);
  return Number.isInteger(n) && n > 0 ? n - 1 : null;
}
