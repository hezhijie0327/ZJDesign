import { Clapperboard } from "lucide-react";
import { type MouseEvent, type ReactNode, useEffect, useState } from "react";

import { scrollIntoViewAnimated } from "../hooks/index.ts";
import { cn } from "../styles/index.ts";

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
  /** Custom anchor jump handler; defaults to smooth scrolling + replaceState + focus follow */
  onJump?: (event: MouseEvent<HTMLAnchorElement>, id: string) => void;
  className?: string;
}

function defaultJump(event: MouseEvent<HTMLAnchorElement>, id: string): void {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
    return;
  }
  const target = document.getElementById(id);
  if (!target) {
    return;
  }
  event.preventDefault();
  scrollIntoViewAnimated(target, "start");
  window.history.replaceState(null, "", `#${id}`);
  if (!target.hasAttribute("tabindex")) {
    target.setAttribute("tabindex", "-1");
  }
  target.focus({ preventScroll: true });
}

/** Sticky in-flow chapter navigation bar (md+): sits below the top NavBar and
 *  tracks the active section with a rAF-throttled 30%–45% viewport decision
 *  band plus a page-bottom fallback so short trailing sections still highlight. */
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

  const handleJump = onJump ?? defaultJump;

  return (
    <nav
      aria-label={label}
      className={cn(
        "sticky top-[calc(3.5rem+env(safe-area-inset-top))] z-40 hidden border-b border-line bg-bg/95 backdrop-blur-md md:block",
        className,
      )}
    >
      <div className="container mx-auto flex h-11 items-center justify-between gap-4 px-4">
        <span className="flex shrink-0 items-center gap-2 font-mono text-xs tracking-[0.18em] text-ink-3">
          <Clapperboard aria-hidden="true" className="size-3.5" />
          {label}
        </span>
        <div className="flex items-center gap-1">
          {sections.map((section) => {
            const active = section.id === activeId;
            return (
              <a
                aria-current={active ? "location" : undefined}
                className={cn(
                  "flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs transition-colors",
                  active ? "bg-surface-2 text-ink" : "text-ink-3 hover:text-ink",
                )}
                href={`#${section.id}`}
                key={section.id}
                onClick={(event) => handleJump(event, section.id)}
              >
                <span
                  aria-hidden="true"
                  className={cn("film-number font-mono text-[10px]", active ? "text-accent" : "text-ink-3 opacity-70")}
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
