import { ChevronDown } from "lucide-react";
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
  /** "rail" (default) is the sticky wide-screen sidebar; "collapse" is the
   *  small-screen `<details>` disclosure rendered above the body — the host
   *  hides its rail below its own breakpoint and shows this one instead */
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
  );

  if (variant === "collapse") {
    return (
      <nav aria-label={heading} className={cn("print-hide", className)}>
        <details className="group rounded-xl border border-line bg-surface-2/40 px-4 py-2.5">
          <summary className="flex cursor-pointer list-none items-center justify-between [&::-webkit-details-marker]:hidden">
            <span className={cn(EYEBROW, "mb-0")}>{heading}</span>
            <ChevronDown aria-hidden="true" className="size-4 text-ink-3 transition-transform group-open:rotate-180" />
          </summary>
          <div className="mt-3 text-sm">{list}</div>
        </details>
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
