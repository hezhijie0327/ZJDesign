import { type ReactNode, useState } from "react";

import { cn } from "../../styles/index.ts";

export interface ImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  /** Fallback slot (icon / message) rendered on load failure */
  fallback?: ReactNode;
  /** Named shapes (square tile / fixed aspect) */
  fit?: "cover" | "contain";
}

/** Image: the load-aware img — a skeleton ghost while loading, the caller's
 *  fallback slot on failure (MEDIA_FAILED ground).
 *
 *  The lightweight atomic sibling of `media/FallbackImage` — the two are
 *  DELIBERATELY not merged: this file sits in `src/atoms/`, which by the
 *  layering contract may not import `src/media/` (atoms are the bottom
 *  tier; media/FallbackImage rides hooks + FailedImage, one tier up). The
 *  tier separation is the price of the architecture, not duplication —
 *  host-facing failure semantics live in FallbackImage (graceMs, cached
 *  probe, fetchPriority); this atom is the zero-dependency floor used by
 *  atoms/elements themselves. */
export function Image({ src, alt, width, height, className, fallback, fit = "cover" }: ImageProps) {
  const [state, setState] = useState<"loading" | "ok" | "failed">("loading");
  return (
    <span
      className={cn("relative block overflow-hidden", className)}
      style={width || height ? { width, height } : undefined}
    >
      {state !== "ok" ? (
        <span
          className={cn(
            "absolute inset-0 grid place-items-center",
            state === "loading" ? "zjs-skeleton" : "bg-surface-2 text-ink-3",
          )}
        >
          {state === "failed" ? (fallback ?? <span className="text-xs">!</span>) : null}
        </span>
      ) : null}
      <img
        alt={alt}
        className={cn(
          "h-full w-full transition-opacity duration-200",
          fit === "cover" ? "object-cover" : "object-contain",
          state === "ok" ? "opacity-100" : "opacity-0",
        )}
        height={height}
        onLoad={() => setState("ok")}
        onError={() => setState("failed")}
        src={src}
        width={width}
      />
    </span>
  );
}
