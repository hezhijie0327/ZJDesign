import { Film, ImageOff } from "lucide-react";
import type { ReactNode } from "react";

import { useImgFallback } from "../hooks/index.ts";
import { cn } from "../styles/index.ts";
import { FailedImage } from "./FailedImage.tsx";

export interface MediaTileProps {
  /** The media source (a thumb URL — the caller picks the size) */
  src: string;
  /** Image alt text */
  alt: string;
  /** The button's accessible label (caller-localized — "photo 3 of 12",
   *  the file name…) */
  label: string;
  onClick?: () => void;
  /** "video" renders the default film badge (bottom-right); pass `badge`
   *  to render a custom corner node instead */
  kind?: "image" | "video";
  /** A custom corner badge node (a picked check, a kind mark) — positioned
   *  by the caller, rendered as-is */
  badge?: ReactNode;
  /** The picker-grid selection ring (also reflected as aria-pressed) */
  selected?: boolean;
  className?: string;
}

/** The family media grid cell (the review/picker wall rhythm): a button
 *  holding a lazy square thumb over a neutral ground, the failed tile
 *  keeping the square, and one corner badge slot — the film mark for
 *  videos, the caller's node for anything else. Geometry, the fallback
 *  ladder and the selection ring are the component's; the label and the
 *  badge semantics are the caller's i18n. */
export function MediaTile({ src, alt, label, onClick, kind = "image", badge, selected, className }: MediaTileProps) {
  const [failed, markFailed, fallbackRef] = useImgFallback(src);
  return (
    <button
      aria-label={label}
      aria-pressed={selected}
      className={cn(
        "group relative block aspect-square w-full cursor-pointer overflow-hidden rounded-lg bg-surface-2 transition-all",
        selected ? "ring-2 ring-accent-strong" : "ring-1 ring-line group-hover:ring-ink-3/50",
        className,
      )}
      onClick={onClick}
      type="button"
    >
      {failed ? (
        <FailedImage alt={alt} className="aspect-square w-full">
          <ImageOff aria-hidden="true" className="size-6" />
        </FailedImage>
      ) : (
        <img
          alt={alt}
          className="size-full object-cover"
          decoding="async"
          loading="lazy"
          onError={markFailed}
          ref={fallbackRef}
          src={src}
        />
      )}
      {badge ??
        (kind === "video" ? <Film aria-hidden="true" className="absolute right-2 bottom-2 size-4 text-ink-2" /> : null)}
    </button>
  );
}
