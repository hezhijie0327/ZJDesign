import { ChevronLeft, ChevronRight } from "lucide-react";
import { type ReactNode, useRef, useState } from "react";

import { IconButton } from "../../atoms/IconButton/IconButton.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import { SCROLLBAR_NONE } from "../../styles/fragments.ts";

export interface CarouselProps {
  /** Slides — any nodes; each rides one full-width snap cell */
  slides: readonly ReactNode[];
  /** Accessible label */
  label: string;
  /** Hide the arrow pair (swipe-only) */
  noArrows?: boolean;
  className?: string;
}

/** Carousel: the snap scroll strip — one slide per viewport (`gap-4` aware
 *  index math via cell center positions, RTL-safe), scroll-snap panning, and
 *  `IconButton` paging via `scroller.scrollTo({ behavior: "instant" })` on the
 *  horizontal scroller itself (never `scrollIntoView`, which walks vertical
 *  ancestors and jumps the page). Reduced-motion safe since paging never
 *  animates. */
export function Carousel({ slides, label, noArrows, className }: CarouselProps) {
  const t = useZjT();
  const ref = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const nearestIndex = (scroller: HTMLDivElement): number => {
    const boxRect = scroller.getBoundingClientRect();
    const center = boxRect.left + boxRect.width / 2;
    let best = 0;
    let bestDistance = Number.POSITIVE_INFINITY;
    for (let i = 0; i < scroller.children.length; i++) {
      const child = scroller.children[i];
      if (!(child instanceof HTMLElement)) continue;
      const rect = child.getBoundingClientRect();
      const distance = Math.abs(rect.left + rect.width / 2 - center);
      if (distance < bestDistance) {
        bestDistance = distance;
        best = i;
      }
    }
    return best;
  };

  const goTo = (next: number) => {
    const clamped = Math.max(0, Math.min(slides.length - 1, next));
    setIndex(clamped);
    const el = ref.current;
    const cell = el?.children[clamped];
    if (!el || !(cell instanceof HTMLElement)) return;
    const boxRect = el.getBoundingClientRect();
    const cellRect = cell.getBoundingClientRect();
    const delta = cellRect.left + cellRect.width / 2 - (boxRect.left + boxRect.width / 2);
    el.scrollTo({ left: el.scrollLeft + delta, behavior: "instant" });
  };

  return (
    <div className={cn("relative", className)} role="region" aria-label={label} aria-roledescription="carousel">
      <div
        className={cn(
          SCROLLBAR_NONE,
          "flex snap-x snap-mandatory gap-4 overflow-x-auto pb-1 [&>*]:flex [&>*]:w-full [&>*]:shrink-0 [&>*]:snap-center [&>*]:items-center [&>*]:justify-center [&>*]:min-h-24",
        )}
        onScroll={(event) => {
          const next = nearestIndex(event.currentTarget);
          setIndex((prev) => (prev === next ? prev : next));
        }}
        ref={ref}
      >
        {slides.map((slide, i) => (
          <div aria-label={`${i + 1} / ${slides.length}`} aria-roledescription="slide" key={i}>
            {slide}
          </div>
        ))}
      </div>
      {noArrows || slides.length < 2 ? null : (
        <>
          <IconButton
            size="sm"
            label={t("carousel.prev")}
            className="absolute start-0 top-1/2 size-8 -translate-y-1/2 border border-line bg-surface text-ink-2 shadow-pop hover:bg-surface-2 hover:text-ink disabled:opacity-30"
            disabled={index <= 0}
            onClick={() => goTo(index - 1)}
          >
            <ChevronLeft aria-hidden="true" className="size-4 rtl:-scale-x-100" />
          </IconButton>
          <IconButton
            size="sm"
            label={t("carousel.next")}
            className="absolute end-0 top-1/2 size-8 -translate-y-1/2 border border-line bg-surface text-ink-2 shadow-pop hover:bg-surface-2 hover:text-ink disabled:opacity-30"
            disabled={index >= slides.length - 1}
            onClick={() => goTo(index + 1)}
          >
            <ChevronRight aria-hidden="true" className="size-4 rtl:-scale-x-100" />
          </IconButton>
        </>
      )}
    </div>
  );
}
