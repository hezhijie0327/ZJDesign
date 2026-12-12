import { useState } from "react";

import { cn } from "../../styles/index.ts";

export interface ImageGridItem {
  src: string;
  alt: string;
}

export interface ImageGridProps {
  items: readonly ImageGridItem[];
  /** Grid columns at sm+ (default 3) */
  columns?: 2 | 3 | 4;
  /** Gap class override */
  gap?: string;
  className?: string;
  /** Click fires with the index (the host opens its own lightbox) */
  onImageClick?: (index: number) => void;
}

/** ImageGrid: the uniform square-tile wall (the media wall language) —
 *  deterministic layout, click-through to the host viewer. Columns key off
 *  the container the wall actually gets, not the viewport. */
export function ImageGrid({ items, columns = 3, gap, className, onImageClick }: ImageGridProps) {
  const [failed, setFailed] = useState<Set<number>>(() => new Set());
  const cols = columns === 2 ? "@sm:grid-cols-2" : columns === 4 ? "@sm:grid-cols-4" : "@sm:grid-cols-3";
  return (
    <div className={cn("@container grid grid-cols-2", cols, gap ?? "gap-1.5", className)}>
      {items.map((item, i) => (
        <button
          className="group relative aspect-square overflow-hidden rounded-lg bg-surface-2"
          key={`${item.src}-${i}`}
          onClick={() => onImageClick?.(i)}
          type="button"
        >
          {failed.has(i) ? (
            <span aria-hidden="true" className="absolute inset-0 grid place-items-center text-ink-3">
              ✕
            </span>
          ) : (
            <img
              alt={item.alt}
              className="size-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
              loading="lazy"
              onError={() => setFailed((prev) => new Set(prev).add(i))}
              src={item.src}
            />
          )}
        </button>
      ))}
    </div>
  );
}
