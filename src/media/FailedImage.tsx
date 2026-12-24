import { ImageOff } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { createRoot, type Root } from "react-dom/client";

import { rearmSettledImage } from "../hooks/index.ts";
import { cn, MEDIA_FAILED } from "../styles/index.ts";

/** The caption needs room: smaller boxes (icons, small inline images) get the glyph only */
const CAPTION_MIN_HEIGHT = 96;

export interface FailedImageProps {
  /** The dead <img>'s alt: names the tile when non-empty, decorative when empty */
  alt?: string;
  /** Show the alt under the glyph (article figures) */
  caption?: boolean;
  className?: string;
  style?: CSSProperties;
  /** The site's own glyph (defaults to ImageOff) */
  children?: ReactNode;
}

/** Failed-image tile: the one shape every dead image slot renders through the
 *  useImgFallback door (DESIGN.md §5.4). The site supplies its slot's own
 *  geometry (aspect / size / radius — a failed image must not shift layout)
 *  and the icon saying what is missing; `alt` carries the <img alt> semantics:
 *  non-empty names the tile, empty keeps it decorative. */
export function FailedImage({ alt = "", caption = false, className, style, children }: FailedImageProps) {
  return (
    <span
      {...(alt ? { "aria-label": alt, role: "img" } : { "aria-hidden": true })}
      className={cn(MEDIA_FAILED, className)}
      data-media-failed=""
      style={style}
    >
      {children ?? <ImageOff aria-hidden="true" className="size-6" />}
      {caption && alt ? <span className="px-4 text-center text-xs">{alt}</span> : null}
    </span>
  );
}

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
    // The spacing belongs to the slot, not to the tag: .prose gives its
    // figures 2em, which a span would not get (it has to be read while the
    // img is still in the document)
    const { marginBottom, marginTop } = getComputedStyle(img);
    const host = document.createElement("span");
    // No box of its own: the tile takes the <img>'s place in the layout
    host.style.display = "contents";
    img.replaceWith(host);
    const root = createRoot(host);
    root.render(
      <FailedImage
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
  // Images that died before the listener existed
  for (const img of container.querySelectorAll("img")) {
    rearmSettledImage(img);
  }
  return () => {
    container.removeEventListener("error", onError, true);
    for (const root of roots) {
      root.unmount();
    }
  };
}
