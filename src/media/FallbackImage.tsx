import { ImageOff } from "lucide-react";
import type { MouseEvent as ReactMouseEvent } from "react";

import { useImgFallback } from "../hooks/index.ts";
import { cn } from "../styles/index.ts";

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
 *  loading="lazy" (LCP). */
export function FallbackImage({
  src,
  alt = "",
  className,
  fallbackClassName,
  graceMs,
  eager = false,
  decoding = "async",
  children,
  onClick,
  onKeyDown,
  referrerPolicy,
}: FallbackImageProps) {
  const [failed, markFailed, ref, loaded, markLoaded] = useImgFallback(src, { graceMs });
  if (failed) {
    return (
      <span className={cn("grid place-items-center bg-surface-2 text-ink-3", fallbackClassName)}>
        {children ?? <ImageOff aria-hidden="true" className="size-4" />}
      </span>
    );
  }
  return (
    <img
      alt={alt}
      className={cn(className, "transition-opacity duration-300", loaded ? "opacity-100" : "opacity-0")}
      decoding={decoding}
      loading={eager ? "eager" : "lazy"}
      onClick={onClick}
      onKeyDown={onKeyDown}
      onError={markFailed}
      onLoad={() => markLoaded(true)}
      ref={ref}
      referrerPolicy={referrerPolicy}
      src={src}
    />
  );
}
