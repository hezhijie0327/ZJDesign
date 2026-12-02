import { useEffect, useState } from "react";

import { useZjT } from "../i18n/index.ts";
import { cn, EYEBROW } from "../styles/index.ts";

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
  className?: string;
}

/** The reading pane's table of contents (the ZJBlog article column,
 *  family-wide): a sticky right rail on wide screens; the current section
 *  highlights while scrolling (an IntersectionObserver enhancement that
 *  degrades to a plain link list). Empty items render nothing. */
export function TableOfContents({ items, label, className }: TableOfContentsProps) {
  const t = useZjT();
  const heading = label ?? t("toc.label");
  const [activeId, setActiveId] = useState<string | null>(null);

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

  return (
    <nav
      aria-label={heading}
      className={cn(
        "sticky top-[calc(5rem+env(safe-area-inset-top))] max-h-[calc(100dvh-6rem-env(safe-area-inset-top))] overflow-y-auto py-2",
        className,
      )}
    >
      <p className={cn(EYEBROW, "mb-3")}>{heading}</p>
      <ul className="space-y-1 border-l border-line">
        {items.map((item) => {
          const active = item.id === activeId;
          return (
            <li key={item.id}>
              <a
                aria-current={active ? "location" : undefined}
                className={cn(
                  "-ml-px block border-l py-1 transition-colors",
                  item.depth === 3 ? "pl-7" : "pl-4",
                  active
                    ? "border-accent-strong font-medium text-ink"
                    : "border-transparent text-ink-3 hover:border-line hover:text-ink",
                )}
                href={`#${item.id}`}
              >
                {item.text}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
