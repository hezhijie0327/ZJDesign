import { ImageOff } from "lucide-react";
import { useEffect, useState } from "react";

import { cn } from "../styles/index.ts";

export interface ProgressiveImageProps {
  /** The instant placeholder (the thumbnail URL); empty renders the
   *  failed tile right away */
  thumbnail?: string;
  /** The full image swapped in once decoded; equal to the thumbnail (or
   *  empty) the component keeps the placeholder */
  full?: string;
  alt?: string;
  /** classes on the live <img> (slot geometry lives here) */
  className?: string;
  /** classes on the failed tile */
  fallbackClassName?: string;
  /** Delay before the full source starts loading (the thumbnail needs a
   *  beat to paint — default 600ms) */
  delayMs?: number;
  /** The failed tile's glyph (defaults to ImageOff size-10) */
  children?: React.ReactNode;
}

/** The thumbnail→full two-stage image (the image-results lightbox
 *  pattern): the thumbnail paints instantly, the full source decodes
 *  off-DOM after a beat and swaps in without a flash — a failed swap
 *  falls back to the thumbnail, a failed thumbnail renders the family
 *  failed tile. */
export function ProgressiveImage({
  thumbnail,
  full,
  alt = "",
  className,
  fallbackClassName,
  delayMs = 600,
  children,
}: ProgressiveImageProps) {
  const [src, setSrc] = useState(thumbnail);
  const [failed, setFailed] = useState(!thumbnail);
  useEffect(() => {
    setSrc(thumbnail);
    // the failed state is PER-IMAGE: without this reset one broken source
    // would render the placeholder for every image navigated to afterwards
    // (the component instance survives the navigation)
    setFailed(!thumbnail);
    if (!full || full === thumbnail) {
      return;
    }
    const image = new Image();
    const timer = window.setTimeout(() => {
      image.onload = () => {
        setSrc(full);
      };
      image.onerror = () => {
        setSrc(thumbnail);
      };
      image.src = full;
    }, delayMs);
    return () => {
      window.clearTimeout(timer);
      image.onload = null;
      image.onerror = null;
    };
  }, [thumbnail, full, delayMs]);
  if (failed) {
    return (
      <span className={cn("grid place-items-center bg-surface-2/60 text-ink-3", fallbackClassName)}>
        {children ?? <ImageOff aria-hidden="true" className="size-10" />}
      </span>
    );
  }
  return (
    <img
      alt={alt}
      className={cn("select-none object-contain", className)}
      draggable={false}
      onError={() => {
        setFailed(true);
      }}
      src={src}
    />
  );
}
