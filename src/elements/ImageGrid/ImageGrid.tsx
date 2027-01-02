import { Button } from "../../atoms/Button/Button.tsx";
import { Image } from "../../atoms/Image/Image.tsx";
import { cn } from "../../styles/cn.ts";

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
  /** Click fires with the index (the host opens its own lightbox); omit for passive wall */
  onImageClick?: (index: number) => void;
}

/** ImageGrid: the uniform square-tile wall composing `Image` + `Button` atoms —
 *  container-query columns, shared `data-media-failed` failure slots via `Image`,
 *  and interactive `<button>` tiles ONLY when `onImageClick` is supplied (passive
 *  walls render plain divs, never dead focusable buttons). */
export function ImageGrid({ items, columns = 3, gap, className, onImageClick }: ImageGridProps) {
  const cols = columns === 2 ? "@sm:grid-cols-2" : columns === 4 ? "@sm:grid-cols-4" : "@sm:grid-cols-3";
  return (
    <div className={cn("@container grid w-full min-w-0 grid-cols-2", cols, gap ?? "gap-1.5", className)}>
      {items.map((item, i) => {
        const key = item.src;
        return onImageClick ? (
          <Button
            className="group relative aspect-square overflow-hidden rounded-field bg-surface-2 p-0"
            key={key}
            onClick={() => onImageClick(i)}
            variant="bare"
          >
            <Image
              alt={item.alt}
              className="size-full transition-transform dur-base group-hover:scale-[1.03]"
              fallbackClassName="size-full"
              fit="cover"
              src={item.src}
            />
          </Button>
        ) : (
          <div className="group relative aspect-square overflow-hidden rounded-field bg-surface-2" key={key}>
            <Image
              alt={item.alt}
              className="size-full transition-transform dur-base group-hover:scale-[1.03]"
              fallbackClassName="size-full"
              fit="cover"
              src={item.src}
            />
          </div>
        );
      })}
    </div>
  );
}
