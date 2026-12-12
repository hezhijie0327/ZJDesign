import { ImageOff } from "lucide-react";
import type { MouseEvent as ReactMouseEvent } from "react";

import { useImgFallback } from "../hooks/index.ts";
import { cn } from "../styles/index.ts";
import { FailedImage } from "./FailedImage.tsx";

export interface FallbackImageProps {
  src?: string;
  alt?: string;
  /** classes on the live <img> */
  className?: string;
  /** classes on the failed tile (slot geometry lives here — a failed image
   *  must not shift layout) */
  fallbackClassName?: string;
  /** Hung-request grace: the source is treated as failed after the window */
  graceMs?: number;
  eager?: boolean;
  /** Fetch priority hint for LCP-critical images (hero covers, avatars) */
  fetchPriority?: "high" | "low" | "auto";
  /** Intrinsic dimensions (layout space is reserved before load) */
  width?: number;
  height?: number;
  /** Load fade-in (default true); hero covers that must paint immediately
   *  set false */
  fade?: boolean;
  decoding?: "async" | "sync" | "auto";
  /** The failed tile's glyph (defaults to ImageOff size-4) */
  children?: React.ReactNode;
  onClick?: (event: ReactMouseEvent<HTMLImageElement>) => void;
  onKeyDown?: (event: React.KeyboardEvent<HTMLImageElement>) => void;
  referrerPolicy?:
    | "no-referrer"
    | "no-referrer-when-downgrade"
    | "origin"
    | "origin-when-cross-origin"
    | "same-origin"
    | "strict-origin"
    | "strict-origin-when-cross-origin"
    | "unsafe-url";
}

/** The controlled <img> that owns its failure: a broken/stalled (graceMs)
 *  source swaps to the family failed tile with the same slot classes, so
 *  the 33 scattered <img>s stop rendering torn icons. eager images skip
 *  loading="lazy" (LCP).
 *
 *  This is the HOST-facing failure primitive. `atoms/Image` is its atomic
 *  floor and the two are not merged by design: atoms may not import media
 *  (layering contract), so the bottom tier keeps its own zero-dependency
 *  load-aware img. */
export function FallbackImage({
  src,
  alt = "",
  className,
  fallbackClassName,
  graceMs,
  eager = false,
  fetchPriority,
  width,
  height,
  fade = true,
  decoding = "async",
  children,
  onClick,
  onKeyDown,
  referrerPolicy,
}: FallbackImageProps) {
  const [failed, markFailed, ref, loaded, markLoaded] = useImgFallback(src, { graceMs });
  if (failed) {
    // The family failed door: the same tile as every other dead slot (the
    // aria + data-media-failed contract), carrying this slot's geometry
    // classes so the layout does not shift
    return (
      <FailedImage alt={alt} className={fallbackClassName}>
        {children ?? <ImageOff aria-hidden="true" className="size-4" />}
      </FailedImage>
    );
  }
  return (
    <img
      alt={alt}
      className={cn(className, fade && "transition-opacity duration-300", fade && !loaded && "opacity-0")}
      decoding={decoding}
      fetchPriority={fetchPriority}
      height={height}
      loading={eager ? "eager" : "lazy"}
      onClick={onClick}
      onKeyDown={onKeyDown}
      onError={markFailed}
      onLoad={() => markLoaded(true)}
      ref={ref}
      referrerPolicy={referrerPolicy}
      src={src}
      width={width}
    />
  );
}
