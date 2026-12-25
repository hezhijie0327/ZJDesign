import { useEffect, useState } from "react";

export interface UseScrollSpyOptions {
  /** Fixed band top in px (default: 30% of the viewport height). */
  offset?: number;
}

export interface UseScrollSpyResult {
  activeId: string | null;
}

/** Shared scroll-spy for TOC / StoryBar / Anchor rails: tracks the section
 *  crossing the reading band, coalesces scroll + resize work into one rAF,
 *  enhances with IntersectionObserver when available, and applies the
 *  page-bottom fallback (at document bottom the LAST section wins so short
 *  trailing sections always highlight). Pure read-only spy: jump behavior
 *  stays with `jumpToSection` on the links. */
export function useScrollSpy(ids: readonly string[], options: UseScrollSpyOptions = {}): UseScrollSpyResult {
  const [activeId, setActiveId] = useState<string | null>(null);
  const key = ids.join("\u0000");
  const offset = options.offset;

  useEffect(() => {
    if (typeof window === "undefined" || typeof document === "undefined") {
      return;
    }
    const list = key ? key.split("\u0000") : [];
    if (list.length === 0) {
      setActiveId(null);
      return;
    }

    const compute = (): string | null => {
      const doc = document.documentElement;
      const vh = window.innerHeight || doc.clientHeight || 0;
      const scrollY = window.scrollY ?? window.pageYOffset ?? 0;
      const scrollHeight = doc.scrollHeight || 0;

      // Bottom-of-page fallback: the last short section can never cross the
      // reading band, so scrolling to the end always lights the last section.
      if (vh > 0 && scrollHeight > 0 && scrollY + vh >= scrollHeight - 2) {
        for (let i = list.length - 1; i >= 0; i -= 1) {
          const id = list[i];
          if (id && document.getElementById(id)) {
            return id;
          }
        }
        return list[list.length - 1] ?? null;
      }

      const bandTop = offset ?? vh * 0.3;
      const bandBottom = offset ?? vh * 0.45;
      let lastAbove: string | null = null;
      let firstInBand: string | null = null;
      for (const id of list) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= bandTop) {
          lastAbove = id;
        } else if (firstInBand === null && rect.top < bandBottom && rect.bottom > bandTop) {
          firstInBand = id;
        }
      }
      return lastAbove ?? firstInBand;
    };

    let raf = 0;
    const update = () => {
      raf = 0;
      const next = compute();
      setActiveId((prev) => (prev === next ? prev : next));
    };
    const schedule = () => {
      if (!raf) {
        raf = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(() => schedule(), {
        rootMargin: offset !== undefined ? `-${offset}px 0px -55% 0px` : "0px 0px -55% 0px",
      });
      for (const id of list) {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      }
    }

    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer?.disconnect();
    };
  }, [key, offset]);

  return { activeId };
}
