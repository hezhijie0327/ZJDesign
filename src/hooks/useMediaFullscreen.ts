import { type RefObject, useCallback, useEffect, useRef, useState } from "react";

export interface MediaFullscreenState {
  /** True while either native fullscreen or the pseudo-fullscreen fallback is active. */
  fullscreen: boolean;
  nativeFullscreen: boolean;
  pseudoFullscreen: boolean;
  toggleFullscreen: () => void;
  exitFullscreen: () => void;
}

/** Dual-track media fullscreen shared by lightboxes and VideoPlayer: native
 *  Fullscreen API when available, state-driven pseudo-fullscreen fallback for
 *  webviews / jsdom where requestFullscreen is missing or rejects. While
 *  pseudo-fullscreen is active, Escape exits it at window capture and consumes
 *  the event so an enclosing dialog / lightbox does not also close. */
export function useMediaFullscreen(targetRef: RefObject<HTMLElement | null>): MediaFullscreenState {
  const [nativeFs, setNativeFs] = useState(false);
  const [pseudoFs, setPseudoFs] = useState(false);
  const targetRefRef = useRef(targetRef);
  targetRefRef.current = targetRef;

  useEffect(() => {
    const onChange = () => {
      const el = targetRefRef.current.current;
      const active = Boolean(document.fullscreenElement) && (!el || document.fullscreenElement === el);
      setNativeFs(active);
      if (active) {
        setPseudoFs(false);
      }
    };
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  const exitFullscreen = useCallback(() => {
    if (typeof document !== "undefined" && document.fullscreenElement) {
      setNativeFs(false);
      if (typeof document.exitFullscreen === "function") {
        void document.exitFullscreen().catch(() => {});
      }
    }
    setPseudoFs(false);
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (typeof document === "undefined") return;
    if (document.fullscreenElement || nativeFs) {
      exitFullscreen();
      return;
    }
    if (pseudoFs) {
      setPseudoFs(false);
      return;
    }
    const el = targetRefRef.current.current;
    if (el?.requestFullscreen && document.fullscreenEnabled) {
      el.requestFullscreen().then(
        () => {
          setNativeFs(true);
          setPseudoFs(false);
        },
        () => setPseudoFs(true),
      );
    } else {
      setPseudoFs(true);
    }
  }, [exitFullscreen, nativeFs, pseudoFs]);

  // Pseudo-fullscreen is a state-only overlay (no browser fullscreen session
  // to swallow Escape), so consume Escape at window capture BEFORE native
  // <dialog> cancel or parent Escape listeners see it.
  useEffect(() => {
    if (!pseudoFs || typeof window === "undefined") {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      event.stopPropagation();
      setPseudoFs(false);
    };
    window.addEventListener("keydown", onKeyDown, { capture: true });
    return () => window.removeEventListener("keydown", onKeyDown, { capture: true });
  }, [pseudoFs]);

  return {
    fullscreen: nativeFs || pseudoFs,
    nativeFullscreen: nativeFs,
    pseudoFullscreen: pseudoFs,
    toggleFullscreen,
    exitFullscreen,
  };
}
