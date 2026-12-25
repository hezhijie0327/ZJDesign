// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import type { ReactNode } from "react";

import { useImgFallback } from "../../hooks/useImgFallback.ts";
import { cn } from "../../styles/cn.ts";
import { faviconFallbackGlyph } from "./faviconGlyph.tsx";

export interface FaviconProps {
  src?: string | null;
  /** URL or bare host for the Tor/globe fallback mark */
  address?: string;
  /** Classes on the live <img> (size, radius, plate, positioning) */
  className?: string;
  /** Classes on the fallback wrapper (same slot geometry as <img>) */
  fallbackClassName?: string;
  /** Custom fallback glyph (lane/browser/answer icon) instead of the default Tor/globe glyph */
  fallbackIcon?: ReactNode;
  /** Fallback glyph px size (default 14) */
  iconSize?: number;
  /** Hung-request grace window (default 8000ms — ref-wired load clears it) */
  graceMs?: number;
}

/** The ONE favicon atom: remote favicon with `useImgFallback` (src-change reset
 *  + ref grace-clock clearing) falling back to the Tor/globe glyph or a
 *  caller lane icon on the exact same slot. Replaces the six private favicon
 *  loaders across chat / ai / results. */
export function Favicon({
  src,
  address = "",
  className,
  fallbackClassName,
  fallbackIcon,
  iconSize = 14,
  graceMs = 8000,
}: FaviconProps) {
  const [failed, markFailed, ref] = useImgFallback(src || undefined, { graceMs });
  if (failed || !src) {
    return (
      <span aria-hidden="true" className={cn("inline-grid shrink-0 place-items-center", fallbackClassName)}>
        {fallbackIcon ?? faviconFallbackGlyph(address, iconSize)}
      </span>
    );
  }
  return (
    <img
      alt=""
      aria-hidden="true"
      className={cn("shrink-0 object-contain", className)}
      decoding="async"
      loading="lazy"
      onError={markFailed}
      ref={ref}
      src={src}
    />
  );
}
