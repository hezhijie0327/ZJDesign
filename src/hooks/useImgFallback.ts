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
  (img: HTMLImageElement | null) => void,
  /** the image has fired load (the fade-in / placeholder-slot signal) */
  boolean,
  /** bind to the img's onLoad — it clears the grace clock */
  (loaded: boolean) => void,
] {
  const [failed, setFailed] = useState(!src);
  const [loaded, setLoaded] = useState(false);
  // the request has actually started: a lazy img outside the viewport has
  // not started anything, and its wait must not read as a hung request
  const [started, setStarted] = useState(false);
  const graceMs = options?.graceMs;
  // the grace clock: armed only once the request is in flight, cleared by
  // either outcome (markFailed / markLoaded)
  useEffect(() => {
    if (graceMs === undefined || loaded || failed || !started) {
      return;
    }
    const timer = window.setTimeout(() => setFailed(true), graceMs);
    return () => window.clearTimeout(timer);
  }, [failed, graceMs, loaded, started]);
  const markFailed = useCallback(() => setFailed(true), []);
  const markLoaded = useCallback(() => setLoaded(true), []);
  const ref = useCallback((img: HTMLImageElement | null) => {
    if (img) {
      rearmSettledImage(img);
      // a request already in flight (a cached eager hit settled before the
      // ref ran) shows a non-empty currentSrc; a lazy img still waiting for
      // the viewport arms here and starts its grace when the fetch begins
      if (img.currentSrc !== "") {
        setStarted(true);
      } else {
        img.addEventListener("loadstart", () => setStarted(true), { once: true });
      }
    }
  }, []);
  return [failed || !src, markFailed, ref, loaded, markLoaded] as const;
}
