import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { type Dispatch, type SetStateAction, useEffect, useState } from "react";

import { cn } from "../../styles/index.ts";
import { ImageGrid, type ImageGridItem } from "./ImageGrid.tsx";

const TILE_DISC =
  "absolute top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-black/70 text-white transition-colors hover:bg-accent-strong hover:text-accent-contrast";

export interface ImageGalleryProps {
  items: readonly ImageGridItem[];
  /** Start open at this index (controlled lightbox) */
  openIndex?: number | null;
  onOpenChange?: (index: number | null) => void;
  className?: string;
}

/** ImageGallery: the grid + lightbox pair — thumbnails ride ImageGrid's
 *  wall language; picking one opens the full-viewport scrim viewer with
 *  prev/next arrows and a close disc. Escape closes; arrows keyboard too. */
export function ImageGallery({ items, openIndex, onOpenChange, className }: ImageGalleryProps) {
  const [inner, setInner] = useState<number | null>(null);
  const index = openIndex ?? inner;
  const set: Dispatch<SetStateAction<number | null>> = (next) => {
    const resolved = typeof next === "function" ? next(index) : next;
    if (openIndex === undefined) setInner(resolved);
    onOpenChange?.(resolved);
  };
  useEffect(() => {
    if (index === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") set(index - 1 < 0 ? items.length - 1 : index - 1);
      else if (event.key === "ArrowRight") set((index + 1) % items.length);
      else if (event.key === "Escape") set(null);
    };
    document.addEventListener("keydown", onKey, true);
    return () => document.removeEventListener("keydown", onKey, true);
    // set closes over openIndex/onOpenChange which are render-stable in
    // practice; re-arming per render would churn the listener
    // biome-ignore lint/correctness/useExhaustiveDependencies: stable setters
  }, [index, items.length, set]);
  return (
    <div className={className}>
      <ImageGrid items={items} onImageClick={(i: number) => set(i)} />
      {index !== null && items[index] ? (
        <div
          className="fixed inset-0 z-100 grid place-items-center bg-black/80 p-4"
          onClick={() => set(null)}
          role="dialog"
          aria-modal="true"
        >
          <img
            alt={items[index].alt}
            className="max-h-full max-w-full rounded-lg object-contain"
            onClick={(event) => event.stopPropagation()}
            src={items[index].src}
          />
          <button
            aria-label="previous"
            className={cn(TILE_DISC, "left-4")}
            onClick={(event) => {
              event.stopPropagation();
              set(index - 1 < 0 ? items.length - 1 : index - 1);
            }}
            type="button"
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            aria-label="next"
            className={cn(TILE_DISC, "right-4")}
            onClick={(event) => {
              event.stopPropagation();
              set((index + 1) % items.length);
            }}
            type="button"
          >
            <ChevronRight className="size-5" />
          </button>
          <button aria-label="close" className={cn(TILE_DISC, "right-4 top-4")} onClick={() => set(null)} type="button">
            <X className="size-5" />
          </button>
          <p className="absolute bottom-4 left-1/2 -translate-x-1/2 font-mono text-xs text-white/80">
            {index + 1} / {items.length}
          </p>
        </div>
      ) : null}
    </div>
  );
}
