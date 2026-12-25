import { Clapperboard } from "lucide-react";
import { type MouseEvent, type ReactNode, useEffect, useState } from "react";

import { jumpToSection } from "../hooks/index.ts";
import { cn, MEASURE } from "../styles/index.ts";

export interface StorySection {
  id: string;
  no: string;
  label: string;
}

export interface StoryBarProps {
  sections: StorySection[];
  /** Left-hand mono eyebrow label & nav aria-label */
  label: string;
  /** Optional right-hand trailing slot (e.g. an archive/blog link) */
  trailing?: ReactNode;
  /** Custom anchor jump handler; defaults to `jumpToSection` */
  onJump?: (event: MouseEvent<HTMLAnchorElement>, id: string) => void;
  className?: string;
}

/** Sticky in-flow chapter navigation bar: sits below the top NavBar and
 *  tracks the active section with a rAF-throttled 30%–45% viewport decision
 *  band plus a page-bottom fallback so short trailing sections still
 *  highlight. The section row scrolls horizontally on narrow screens — the
 *  affordance is never dropped (DESIGN.md §8 narrow floor). */
export function StoryBar({ sections, label, trailing, onJump, className }: StoryBarProps) {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const visible = sections
      .map((section) => ({ id: section.id, el: document.getElementById(section.id) }))
      .filter((s): s is { id: string; el: HTMLElement } => s.el !== null);
    const last = visible[visible.length - 1];
    if (!last) {
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      // Page-end fallback: when the document is scrolled to the bottom the
      // band often still holds the previous section, so light up the last item
      if (window.scrollY + vh >= document.documentElement.scrollHeight - 1) {
        setActiveId(last.id);
        return;
      }
      const bandTop = vh * 0.3;
      const bandBottom = vh * 0.45;
      let current: string | null = null;
      for (const { id, el } of visible) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= bandBottom && rect.bottom > bandTop) {
          current = id;
        }
      }
      setActiveId(current);
    };
    const schedule = () => {
      if (!raf) {
        raf = requestAnimationFrame(update);
      }
    };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    update();
    return () => {
      if (raf) {
        cancelAnimationFrame(raf);
      }
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [sections]);

  const handleJump = onJump ?? jumpToSection;

  return (
    <nav
      aria-label={label}
      className={cn(
        "sticky top-[calc(3.5rem+env(safe-area-inset-top))] z-40 border-b border-glass-line bg-glass shadow-glass backdrop-blur-glass backdrop-saturate-125",
        className,
      )}
    >
      <div className={cn(MEASURE, "flex h-11 items-center justify-between gap-4")}>
        <span className="flex shrink-0 items-center gap-2 font-mono text-xs tracking-[0.18em] text-ink-3">
          <Clapperboard aria-hidden="true" className="size-3.5" />
          {label}
        </span>
        <div className="flex min-w-0 items-center gap-1 overflow-x-auto">
          {sections.map((section) => {
            const active = section.id === activeId;
            return (
              <a
                aria-current={active ? "location" : undefined}
                className={cn(
                  "flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-1 text-control transition-colors",
                  active ? "bg-surface-2/60 text-accent" : "text-ink-3 hover:text-ink",
                )}
                href={`#${section.id}`}
                key={section.id}
                onClick={(event) => handleJump(event, section.id)}
              >
                <span
                  aria-hidden="true"
                  className={cn("film-number font-mono text-micro", active ? "text-accent" : "text-ink-3")}
                >
                  {section.no}
                </span>
                {section.label}
              </a>
            );
          })}
        </div>
        {trailing ?? <span aria-hidden="true" className="hidden lg:block" />}
      </div>
    </nav>
  );
}
