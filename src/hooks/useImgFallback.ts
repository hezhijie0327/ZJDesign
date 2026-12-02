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
import { useCallback, useState } from "react";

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

export function useImgFallback(
  src: string | undefined | null,
): readonly [boolean, () => void, (img: HTMLImageElement | null) => void] {
  const [failed, setFailed] = useState(!src);
  const ref = useCallback((img: HTMLImageElement | null) => {
    if (img) {
      rearmSettledImage(img);
    }
  }, []);
  return [failed || !src, () => setFailed(true), ref] as const;
}
