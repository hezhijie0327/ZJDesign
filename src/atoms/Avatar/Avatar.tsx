import type { CSSProperties, ReactNode } from "react";

import { useImgFallback } from "../../hooks/useImgFallback.ts";
import { cn } from "../../styles/cn.ts";

export type AvatarSize = "xs" | "sm" | "md" | "lg";

const SIZES: Record<AvatarSize, string> = {
  xs: "size-5 text-micro",
  sm: "size-6 text-xs",
  md: "size-8 text-sm",
  lg: "size-10 text-base",
};

export type AvatarTone = "accent" | "neutral";

export interface AvatarProps {
  /** Display name — drives the default fallback grapheme and accessible label */
  name?: string;
  /** Image source; a missing or failed source falls back to fallback/initial */
  src?: string;
  size?: AvatarSize;
  tone?: AvatarTone;
  className?: string;
  style?: CSSProperties;
  /** Custom fallback node instead of the name initial (e.g. <Bot/> glyph) */
  fallback?: ReactNode;
  /** Decorative disc (aria-hidden, no role=img) — e.g. lane icons beside a label */
  decorative?: boolean;
}

function firstGrapheme(text: string): string {
  if (!text) return "";
  try {
    const segmenter = new Intl.Segmenter("und", { granularity: "grapheme" });
    return segmenter.segment(text)[Symbol.iterator]().next().value?.segment ?? "";
  } catch {
    return Array.from(text)[0] ?? "";
  }
}

/** The family avatar: a round identity disc that keeps its slot on failure. */
export function Avatar({
  name = "",
  src,
  size = "md",
  tone = "accent",
  className,
  style,
  fallback,
  decorative = false,
}: AvatarProps) {
  const [failed, markFailed, imgRef] = useImgFallback(src);
  const initial = fallback !== undefined ? fallback : firstGrapheme(name);
  return (
    <span
      {...(decorative ? { "aria-hidden": true } : { role: "img", "aria-label": name })}
      style={style}
      className={cn(
        "grid shrink-0 select-none place-items-center overflow-hidden rounded-full font-medium",
        tone === "neutral" ? "bg-surface-2 text-ink-2" : "bg-accent-soft text-accent",
        SIZES[size],
        className,
      )}
    >
      {failed || !src ? (
        initial
      ) : (
        <img ref={imgRef} alt="" className="size-full object-cover" onError={markFailed} src={src} />
      )}
    </span>
  );
}
