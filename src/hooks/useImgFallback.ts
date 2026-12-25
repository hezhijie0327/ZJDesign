// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/** The result-thumbnail fallback, hooked (cardParts.Favicon's pattern,
    repo-wide): a failed state seeded from src emptiness and flipped by
    the img's own onError -- remote images die at the source, volatile
    bytes die on replay; every image site renders its own fallback shape
    through this one door.  Returns [isFailed, markFailed, ref]; ref goes
    on the <img>.

    The ref is the prerendered sites' seam (ZJBlog): an image can die
    before hydration attaches onError -- that error event has no listener
    and is lost. When the ref attaches, an img that died is re-armed:
    re-setting src makes it fire error again into the now-attached onError.
    A lazy image still waiting for the viewport has not tried yet and is
    left alone. */
import { useCallback, useEffect, useState } from "react";

/** Re-arm an img that died before a listener existed: re-setting the src
    attribute runs the load again. Only an img whose load was attempted and
    settled with no pixels qualifies: complete && naturalWidth === 0 is true
    of exactly that (a lazy img still waiting reports complete === false),
    and a non-empty currentSrc -- the current request's URL, empty until a
    load is attempted -- keeps that reading off any engine detail. */
export function rearmSettledImage(img: HTMLImageElement): void {
  const src = img.getAttribute("src");
  if (src && img.complete && img.naturalWidth === 0 && img.currentSrc !== "") {
    img.setAttribute("src", src);
  }
}

export interface ImgFallbackOptions {
  /** Hung-request grace: a source that has neither loaded nor failed within
   *  the window is treated as failed (the caller renders its placeholder
   *  instead of waiting forever). Omit for the default never-time-out
   *  behaviour. */
  graceMs?: number;
}

export function useImgFallback(
  src: string | undefined | null,
  options?: ImgFallbackOptions,
): readonly [
  boolean,
  () => void,
  (img: HTMLImageElement | null) => (() => void) | undefined,
  /** the image has fired load (the fade-in / placeholder-slot signal) */
  boolean,
  /** bind to the img's onLoad — it clears the grace clock (also wired by ref) */
  (loaded: boolean) => void,
] {
  const [failed, setFailed] = useState(!src);
  const [loaded, setLoaded] = useState(false);
  // the request has actually started: a lazy img outside the viewport has
  // not started anything, and its wait must not read as a hung request
  const [started, setStarted] = useState(false);
  // Reset state synchronously when the source changes (derived-state reset
  // during render, before DOM commit) so a failed slot mounts the new <img>
  // immediately instead of latching the previous failure forever.
  const [prevSrc, setPrevSrc] = useState(src);
  if (prevSrc !== src) {
    setPrevSrc(src);
    setFailed(!src);
    setLoaded(false);
    setStarted(false);
  }
  const graceMs = options?.graceMs;
  // the grace clock: armed only once the request is in flight, cleared by
  // either outcome (markFailed / markLoaded — wired by ref as well as onLoad)
  useEffect(() => {
    if (graceMs === undefined || loaded || failed || !started) {
      return;
    }
    const timer = window.setTimeout(() => setFailed(true), graceMs);
    return () => window.clearTimeout(timer);
  }, [failed, graceMs, loaded, started]);
  const markFailed = useCallback(() => setFailed(true), []);
  const markLoaded = useCallback((_loaded?: boolean) => setLoaded(true), []);
  const ref = useCallback((img: HTMLImageElement | null) => {
    if (!img) {
      return undefined;
    }
    rearmSettledImage(img);
    const onLoadStart = () => setStarted(true);
    const onLoad = () => {
      setLoaded(true);
      setStarted(true);
    };
    // Bind load + loadstart on the element itself so graceMs clears even for
    // callers that only destructure [failed, markFailed, ref] and never wire
    // onLoad (previously loaded favicons expired into fallback after graceMs!).
    img.addEventListener("loadstart", onLoadStart);
    img.addEventListener("load", onLoad);
    if (img.complete && img.naturalWidth > 0 && img.getAttribute("src")) {
      setLoaded(true);
      setStarted(true);
    } else if (img.currentSrc !== "") {
      // a request already in flight (a cached eager hit settled before the
      // ref ran) shows a non-empty currentSrc; a lazy img still waiting for
      // the viewport arms when the fetch begins
      setStarted(true);
    }
    return () => {
      img.removeEventListener("loadstart", onLoadStart);
      img.removeEventListener("load", onLoad);
    };
  }, []);
  return [failed || !src, markFailed, ref, loaded, markLoaded] as const;
}
