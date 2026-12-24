import { ListTree } from "lucide-react";

import { useEffect, useRef, useState } from "react";

import { Popover } from "../elements/Popover/Popover.tsx";
import { jumpToSection } from "../hooks/index.ts";
import { useZjT } from "../i18n/index.ts";
import { cn, EYEBROW, GLASS, ICON_BTN } from "../styles/index.ts";

export interface TocItem {
  /** The heading's anchor id (the same origin as rehype-slug anchors) */
  id: string;
  text: string;
  /** 2 = top level, 3 = one indent in */
  depth: 2 | 3;
}

export interface TableOfContentsProps {
  items: TocItem[];
  /** The nav's accessible label / eyebrow (defaults to "On this page") */
  label?: string;
  /** "rail" (default) is the sticky wide-screen sidebar; "collapse" is the
   *  small-screen floating trigger (docked above BackToTop) that opens the
   *  section list as an anchored panel — the host hides its rail below its
   *  own breakpoint and shows this one instead */
  variant?: "rail" | "collapse";
  className?: string;
}

/** The reading pane's table of contents (the ZJBlog article column,
 *  family-wide): a sticky right rail on wide screens; the current section
 *  highlights while scrolling (an IntersectionObserver enhancement that
 *  degrades to a plain link list). Empty items render nothing. */
export function TableOfContents({ items, label, variant = "rail", className }: TableOfContentsProps) {
  const t = useZjT();
  const heading = label ?? t("toc.label");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [tocOpen, setTocOpen] = useState(false);
  const tocFabRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (items.length === 0) {
      return;
    }
    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    if (headings.length === 0) {
      return;
    }
    // A heading counts as the current section once it crosses the viewport's
    // upper third
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "0px 0px -66% 0px" },
    );
    for (const heading of headings) {
      observer.observe(heading);
    }
    return () => {
      observer.disconnect();
    };
  }, [items]);

  if (items.length === 0) {
    return null;
  }

  const list = (
    <ul className="space-y-1 border-l border-line">
      {items.map((item) => {
        const active = item.id === activeId;
        return (
          <li key={item.id}>
            <a
              aria-current={active ? "location" : undefined}
              className={cn(
                "-ml-px block border-l py-1 text-sm transition-colors",
                item.depth === 3 ? "pl-7" : "pl-4",
                active
                  ? "border-accent font-medium text-accent"
                  : "border-transparent text-ink-3 hover:border-line hover:text-ink",
              )}
              href={`#${item.id}`}
              onClick={(event) => {
                jumpToSection(event, item.id);
                if (variant === "collapse") {
                  setTocOpen(false);
                }
              }}
            >
              {item.text}
            </a>
          </li>
        );
      })}
    </ul>
  );

  if (variant === "collapse") {
    // The small-screen variant is the floating trigger alone: an inline
    // disclosure above the article once duplicated it, but once the reader
    // is a screen deep it is unreachable and the trigger makes it dead
    // weight — removed. The trigger docks above BackToTop's corner; the
    // panel dismisses when a section jump lands.
    return (
      <nav aria-label={heading} className={cn("print-hide", className)}>
        <div className="fixed bottom-[5.5rem] end-6 z-40 print-hide">
          <button
            ref={tocFabRef}
            type="button"
            aria-label={heading}
            aria-expanded={tocOpen}
            onClick={() => setTocOpen(!tocOpen)}
            className={cn(ICON_BTN, GLASS, "size-10 rounded-full")}
          >
            <ListTree aria-hidden="true" className="size-4" />
          </button>
          <Popover open={tocOpen} onClose={() => setTocOpen(false)} anchorRef={tocFabRef} side="top" align="end">
            <div className="p-3 text-sm">{list}</div>
          </Popover>
        </div>
      </nav>
    );
  }

  return (
    <nav
      aria-label={heading}
      className={cn(
        "sticky top-[calc(5rem+env(safe-area-inset-top))] max-h-[calc(100dvh-6rem-env(safe-area-inset-top))] overflow-y-auto py-2",
        className,
      )}
    >
      <p className={cn(EYEBROW, "mb-3")}>{heading}</p>
      {list}
    </nav>
  );
}
