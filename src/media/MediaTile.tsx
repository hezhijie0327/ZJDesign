import { Film, ImageOff } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "../atoms/Button/Button.tsx";
import { Image } from "../atoms/Image/Image.tsx";
import { cn } from "../styles/cn.ts";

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

/** The family media grid cell (the review/picker wall rhythm): a `Button`
 *  (`variant="bare"`) holding a lazy square `Image` thumb over a neutral
 *  ground, the `data-media-failed` tile keeping the square, and one corner
 *  badge slot. */
export function MediaTile({ src, alt, label, onClick, kind = "image", badge, selected, className }: MediaTileProps) {
  return (
    <Button
      aria-label={label}
      aria-pressed={selected}
      className={cn(
        "group relative block aspect-square w-full overflow-hidden rounded-lg bg-surface-2 press-motion active:scale-[0.985] active:dur-press",
        selected ? "ring-2 ring-accent-strong" : "ring-1 ring-line hover:ring-ink-3/50",
        className,
      )}
      onClick={onClick}
      variant="bare"
    >
      <Image
        alt={alt}
        className="size-full object-cover"
        fallback={<ImageOff aria-hidden="true" className="size-6" />}
        fallbackClassName="aspect-square w-full"
        src={src}
      />
      {badge ??
        (kind === "video" ? <Film aria-hidden="true" className="absolute right-2 bottom-2 size-4 text-ink-2" /> : null)}
    </Button>
  );
}
