import { ChevronLeft, ChevronRight } from "lucide-react";
import { type ReactNode, useRef, useState } from "react";

import { cn } from "../../styles/index.ts";

export interface CarouselProps {
  /** Slides — any nodes; each rides one full-width snap cell */
  slides: readonly ReactNode[];
  /** Accessible label */
  label: string;
  /** Hide the arrow pair (swipe-only) */
  noArrows?: boolean;
  className?: string;
}

/** Carousel: the snap scroll strip — one slide per viewport, scroll-snap
 *  panning, the arrow pair scrolling by one cell (native scroll, no JS
 *  animation loop; reduced-motion safe since it never animates). */
export function Carousel({ slides, label, noArrows, className }: CarouselProps) {
  const t = useZjT();
  const ref = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const scrollTo = (next: number) => {
    const clamped = Math.max(0, Math.min(slides.length - 1, next));
    setIndex(clamped);
    const el = ref.current;
    const cell = el?.children[clamped];
    if (cell) {
      cell.scrollIntoView({ block: "nearest", inline: "center" });
    }
  };
  return (
    <div className={cn("relative", className)} role="region" aria-label={label} aria-roledescription="carousel">
      <div
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [&>*]:flex [&>*]:w-full [&>*]:shrink-0 [&>*]:snap-center [&>*]:items-center [&>*]:justify-center [&>*]:min-h-24"
        onScroll={(event) => {
          const el = event.currentTarget;
          setIndex(Math.round(el.scrollLeft / Math.max(el.clientWidth, 1)));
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
          <button
            aria-label={t("carousel.prev")}
            className="absolute top-1/2 left-0 grid size-8 -translate-y-1/2 place-items-center rounded-full border border-line bg-surface text-ink-2 shadow-pop transition-colors hover:text-ink disabled:pointer-events-none disabled:opacity-30"
            disabled={index <= 0}
            onClick={() => scrollTo(index - 1)}
            type="button"
          >
            <ChevronLeft className="size-4" />
          </button>
          <button
            aria-label={t("carousel.next")}
            className="absolute top-1/2 right-0 grid size-8 -translate-y-1/2 place-items-center rounded-full border border-line bg-surface text-ink-2 shadow-pop transition-colors hover:text-ink disabled:pointer-events-none disabled:opacity-30"
            disabled={index >= slides.length - 1}
            onClick={() => scrollTo(index + 1)}
            type="button"
          >
            <ChevronRight className="size-4" />
          </button>
        </>
      )}
    </div>
  );
}

import { useZjT } from "../../i18n/index.ts";
