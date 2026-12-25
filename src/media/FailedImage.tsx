import { createRoot, type Root } from "react-dom/client";

import { FailedImage as FailedImageTile } from "../atoms/FailedImage/FailedImage.tsx";
import { rearmSettledImage } from "../hooks/useImgFallback.ts";
import { unmountRootAsync } from "../lib/unmountRoot.ts";
import { cn } from "../styles/cn.ts";

export type { FailedImageProps } from "../atoms/FailedImage/FailedImage.tsx";
export { FailedImage } from "../atoms/FailedImage/FailedImage.tsx";

const CAPTION_MIN_HEIGHT = 96;

/** The slot a dead <img> leaves behind: its measured box when rendered; when
 *  hidden (its slide is not the active page) the attribute size with the
 *  inline width; nothing to go by → null (the auto-height tile). */
function slotOf(img: HTMLImageElement): { height: number; width: number } | null {
  const width = img.offsetWidth;
  const height = img.offsetHeight;
  if (width > 0 && height > 0) {
    return { height, width };
  }
  const attrWidth = Number(img.getAttribute("width"));
  const attrHeight = Number(img.getAttribute("height"));
  if (attrWidth > 0 && attrHeight > 0) {
    const slotWidth = Number.parseFloat(img.style.width) || attrWidth;
    return { height: (slotWidth * attrHeight) / attrWidth, width: slotWidth };
  }
  return null;
}

/** The failed-image door for build-time HTML (article bodies, deck slides):
 *  there is no React node per <img>, so error is captured on the container
 *  (it does not bubble) and the dead <img> is swapped for a FailedImage
 *  keeping its slot (slotOf) and its own vertical spacing. An img with no
 *  parent was already swapped by an outer door (a deck embedded in an
 *  article). Returns the teardown. */
export function delegateImgFallback(container: HTMLElement): () => void {
  const roots: Root[] = [];
  const fail = (img: HTMLImageElement) => {
    if (!img.parentNode) {
      return;
    }
    const slot = slotOf(img);
    const { marginBottom, marginTop } = getComputedStyle(img);
    const host = document.createElement("span");
    host.style.display = "contents";
    img.replaceWith(host);
    const root = createRoot(host);
    root.render(
      <FailedImageTile
        alt={img.alt}
        caption={(slot?.height ?? 0) >= CAPTION_MIN_HEIGHT}
        className={cn("rounded-field border border-line", !slot && "px-4 py-8")}
        style={{
          ...(slot && { aspectRatio: `${slot.width} / ${slot.height}`, maxWidth: "100%", width: slot.width }),
          marginBottom,
          marginTop,
        }}
      />,
    );
    roots.push(root);
  };
  const onError = (event: Event) => {
    if (event.target instanceof HTMLImageElement) {
      fail(event.target);
    }
  };
  container.addEventListener("error", onError, true);
  for (const img of container.querySelectorAll("img")) {
    rearmSettledImage(img);
  }
  return () => {
    container.removeEventListener("error", onError, true);
    for (const root of roots) {
      unmountRootAsync(root);
    }
  };
}
