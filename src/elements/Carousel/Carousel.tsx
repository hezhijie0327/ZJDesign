import { ChevronLeft, ChevronRight } from "lucide-react";
import { type KeyboardEvent, type ReactNode, useEffect, useRef, useState } from "react";

import { IconButton } from "../../atoms/IconButton/IconButton.tsx";
import { useMotionAllowed } from "../../hooks/motion.ts";
import { useZjT } from "../../i18n/context.tsx";
import { rubberBandDistance } from "../../lib/liquid.ts";
import { createSpring, SPRING_PRESETS, type Spring } from "../../lib/spring.ts";
import { DUR } from "../../motion.ts";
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
 *  index math via cell center positions, RTL-safe). Arrow / keyboard paging
 *  glides through a closed-form analytical spring (`SPRING_PRESETS.settle`) baked
 *  into per-frame `instant` scroll writes (works in webviews that drop native
 *  smooth scroll, never fights `scroll-behavior: smooth` or scroll-snap), and
 *  hitting the first/last boundary with Arrow keys gives a bounded Apple-style
 *  rubber-band pull and spring release back (`rubberBandDistance` + `boundary`
 *  spring). `MotionProvider` off / reduced motion pages instantly with no rAF
 *  or rubber-band transform. Never calls `scrollIntoView` (which would scroll
 *  vertical ancestors and jump the page). */
export function Carousel({ slides, label, noArrows, className }: CarouselProps) {
  const t = useZjT();
  const motionAllowed = useMotionAllowed();
  const ref = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const tweeningRef = useRef(false);
  const tweenRafRef = useRef(0);
  const tweenTimerRef = useRef(0);
  const rubberRafRef = useRef(0);
  const rubberTimerRef = useRef(0);
  const slideCountRef = useRef(slides.length);
  slideCountRef.current = slides.length;

  const clearTweenHandles = () => {
    cancelAnimationFrame(tweenRafRef.current);
    window.clearTimeout(tweenTimerRef.current);
    tweenRafRef.current = 0;
    tweenTimerRef.current = 0;
  };

  const stopTween = (restoreSnap: boolean) => {
    clearTweenHandles();
    tweeningRef.current = false;
    const el = ref.current;
    if (el && restoreSnap) el.style.scrollSnapType = "";
  };

  const stopRubber = () => {
    cancelAnimationFrame(rubberRafRef.current);
    window.clearTimeout(rubberTimerRef.current);
    rubberRafRef.current = 0;
    rubberTimerRef.current = 0;
    const el = ref.current;
    if (el) el.style.transform = "";
  };

  useEffect(() => {
    return () => {
      cancelAnimationFrame(tweenRafRef.current);
      window.clearTimeout(tweenTimerRef.current);
      cancelAnimationFrame(rubberRafRef.current);
      window.clearTimeout(rubberTimerRef.current);
    };
  }, []);

  // Keep index in range when slides shrink dynamically.
  useEffect(() => {
    setIndex((prev) => (prev > slides.length - 1 ? Math.max(0, slides.length - 1) : prev));
  }, [slides.length]);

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

  const rubberNudge = (dir: -1 | 1) => {
    const el = ref.current;
    if (!el || !motionAllowed || slides.length === 0) return;
    stopRubber();
    const isRtl = getComputedStyle(el).direction === "rtl";
    // dir = -1 (tried to go before first): content pulls right (+x) against left stop.
    // dir = +1 (tried to go past last): content pulls left (-x) against right stop.
    const logicalSign = dir === -1 ? 1 : -1;
    const physicalSign = isRtl ? -logicalSign : logicalSign;
    const startOffset = physicalSign * rubberBandDistance(48, Math.max(el.clientWidth, 240));
    const spring: Spring = createSpring(startOffset, SPRING_PRESETS.boundary, 0.08);
    spring.set(0);

    let last = performance.now();
    const t0 = last;
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      cancelAnimationFrame(rubberRafRef.current);
      window.clearTimeout(rubberTimerRef.current);
      rubberRafRef.current = 0;
      rubberTimerRef.current = 0;
      if (ref.current === el) el.style.transform = "";
    };

    el.style.transform = `translate3d(${startOffset.toFixed(2)}px, 0, 0)`;
    const loop = () => {
      if (settled) return;
      const now = performance.now();
      const dt = Math.min(64, Math.max(0, now - last));
      last = now;
      const next = spring.advance(dt);
      if (next.settled || now - t0 >= DUR.slow) {
        finish();
        return;
      }
      el.style.transform = `translate3d(${next.value.toFixed(2)}px, 0, 0)`;
      rubberRafRef.current = requestAnimationFrame(loop);
    };
    rubberRafRef.current = requestAnimationFrame(loop);
    rubberTimerRef.current = window.setTimeout(finish, DUR.slow + DUR.fast);
  };

  const goTo = (next: number) => {
    const count = slideCountRef.current;
    const clamped = Math.max(0, Math.min(Math.max(0, count - 1), next));
    stopRubber();
    setIndex(clamped);
    const el = ref.current;
    const cell = el?.children[clamped];
    if (!el || !(cell instanceof HTMLElement)) return;
    const boxRect = el.getBoundingClientRect();
    const cellRect = cell.getBoundingClientRect();
    const delta = cellRect.left + cellRect.width / 2 - (boxRect.left + boxRect.width / 2);
    const fromLeft = el.scrollLeft;
    const targetLeft = fromLeft + delta;

    stopTween(true);
    if (!motionAllowed) {
      el.scrollTo({ left: targetLeft, behavior: "instant" });
      return;
    }

    // Temporarily suspend CSS mandatory snap so per-frame spring writes are not
    // hijacked mid-flight; restore snap at exact target on settle.
    el.style.scrollSnapType = "none";
    tweeningRef.current = true;
    const spring = createSpring(fromLeft, SPRING_PRESETS.settle, 0.5);
    spring.set(targetLeft);

    // Immediate first write keeps per-frame `instant` contract observable from click tick.
    el.scrollTo({ left: Math.round(fromLeft), behavior: "instant" });

    let last = performance.now();
    const t0 = last;
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      clearTweenHandles();
      tweeningRef.current = false;
      if (ref.current === el) {
        el.scrollTo({ left: targetLeft, behavior: "instant" });
        el.style.scrollSnapType = "";
      }
    };

    const loop = () => {
      if (done) return;
      const now = performance.now();
      const dt = Math.min(64, Math.max(0, now - last));
      last = now;
      const nextStep = spring.advance(dt);
      if (nextStep.settled || now - t0 >= DUR.elaborate) {
        finish();
        return;
      }
      el.scrollTo({ left: Math.round(nextStep.value), behavior: "instant" });
      tweenRafRef.current = requestAnimationFrame(loop);
    };
    tweenRafRef.current = requestAnimationFrame(loop);
    tweenTimerRef.current = window.setTimeout(finish, DUR.elaborate + DUR.fast);
  };

  const onRegionKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.defaultPrevented || event.nativeEvent.isComposing || event.keyCode === 229) return;
    if (
      event.target instanceof HTMLElement &&
      event.target.closest("input, textarea, select, [contenteditable='true']")
    ) {
      return;
    }
    const el = ref.current;
    if (!el || slides.length === 0) return;
    const isRtl = getComputedStyle(el).direction === "rtl";
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") nextIndex = index + (isRtl ? -1 : 1);
    else if (event.key === "ArrowLeft") nextIndex = index + (isRtl ? 1 : -1);
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = slides.length - 1;
    if (nextIndex === null) return;
    event.preventDefault();
    if (nextIndex < 0 || nextIndex >= slides.length) {
      rubberNudge(nextIndex < 0 ? -1 : 1);
      return;
    }
    goTo(nextIndex);
  };

  return (
    <div
      className={cn("relative", className)}
      role="region"
      aria-label={label}
      aria-roledescription="carousel"
      tabIndex={0}
      onKeyDown={onRegionKeyDown}
    >
      <div
        className={cn(
          SCROLLBAR_NONE,
          "flex snap-x snap-mandatory gap-4 overflow-x-auto pb-1 [&>*]:flex [&>*]:w-full [&>*]:shrink-0 [&>*]:snap-center [&>*]:items-center [&>*]:justify-center [&>*]:min-h-24",
        )}
        onScroll={(event) => {
          if (tweeningRef.current) return;
          const next = nearestIndex(event.currentTarget);
          setIndex((prev) => (prev === next ? prev : next));
        }}
        onWheel={() => {
          if (tweeningRef.current) stopTween(true);
        }}
        onTouchStart={() => {
          if (tweeningRef.current) stopTween(true);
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
