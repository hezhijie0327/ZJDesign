import { useEffect, useState } from "react";

import { cn } from "../../styles/index.ts";

export interface AnchorItem {
  /** The heading element id to scroll to */
  id: string;
  label: string;
  level?: 1 | 2 | 3;
}

export interface AnchorProps {
  items: readonly AnchorItem[];
  className?: string;
  /** Accessible nav label */
  label?: string;
}

/** Anchor rail: the on-page section jump list with scroll-spy — the
 *  section currently under the reading head wears the gold marker and
 *  ink text. IntersectionObserver driven, no scroll listeners. */
export function Anchor({ items, className, label }: AnchorProps) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");
  useEffect(() => {
    const heads = items.map((item) => document.getElementById(item.id)).filter((el): el is HTMLElement => el !== null);
    if (heads.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-15% 0px -70% 0px" },
    );
    for (const head of heads) observer.observe(head);
    return () => observer.disconnect();
  }, [items]);
  return (
    <nav aria-label={label ?? "On this page"} className={cn("flex flex-col gap-0.5", className)}>
      {items.map((item) => (
        <a
          aria-current={item.id === activeId ? "location" : undefined}
          className={cn(
            "flex items-center gap-2 rounded-lg px-2 py-1.5 text-control transition-colors",
            item.level === 2 && "ps-5",
            item.level === 3 && "ps-8",
            item.id === activeId ? "bg-surface-2 font-medium text-ink" : "text-ink-3 hover:bg-surface-2 hover:text-ink",
          )}
          href={`#${item.id}`}
          key={item.id}
        >
          <span
            aria-hidden="true"
            className={cn(
              "h-3.5 w-0.5 rounded-full transition-colors",
              item.id === activeId ? "bg-accent-strong" : "bg-transparent",
            )}
          />
          <span className="truncate">{item.label}</span>
        </a>
      ))}
    </nav>
  );
}
