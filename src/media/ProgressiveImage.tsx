import { ImageOff } from "lucide-react";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";

import { Image as ImageAtom } from "../atoms/Image/Image.tsx";
import { cn } from "../styles/cn.ts";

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
  children?: ReactNode;
}

/** The thumbnail→full two-stage image (the image-results lightbox
 *  pattern): the thumbnail paints instantly, the full source decodes
 *  off-DOM after a beat and swaps in without a flash — a failed thumbnail
 *  (or an empty one) renders the family failed tile through the `Image`
 *  atom's shared load-aware pipeline. */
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
  useEffect(() => {
    setSrc(thumbnail);
    if (!thumbnail || !full || full === thumbnail) {
      return;
    }
    const image = new window.Image();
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

  return (
    <ImageAtom
      alt={alt}
      className={cn("select-none object-contain", className)}
      eager
      fade={false}
      fallback={children ?? <ImageOff aria-hidden="true" className="size-10" />}
      fallbackClassName={fallbackClassName}
      fit="contain"
      src={thumbnail ? src : undefined}
    />
  );
}
