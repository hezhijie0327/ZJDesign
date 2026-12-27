import { useMotionAllowed } from "@hezhijie0327/zjdesign/hooks";
import { cn } from "@hezhijie0327/zjdesign/styles";
import type { MouseEvent } from "react";
import { animatedScrollToSection } from "./demoDocSection.ts";

export interface DemoDocTocItem {
  /** Target section DOM id (e.g. "api") — also the ?section= value. */
  id: string;
  label: string;
  /** Full hash-safe href ("#/controls/icon-button?section=api"). */
  href: string;
}

export interface DemoDocTocProps {
  items: readonly DemoDocTocItem[];
  label: string;
  activeId?: string | null;
  motionAllowed?: boolean;
  className?: string;
  onNavigate?: (id: string) => void;
}

/** One TOC nav rendered once: inline wrapped links below 2xl, sticky right rail at 2xl via parent placement classes. */
export function DemoDocToc({ items, label, activeId, motionAllowed, className, onNavigate }: DemoDocTocProps) {
  const hookMotionAllowed = useMotionAllowed();
  const canAnimate = motionAllowed ?? hookMotionAllowed;

  const handleClick = (event: MouseEvent<HTMLAnchorElement>, item: DemoDocTocItem) => {
    // Modified clicks (new tab / window / download) keep the valid hash-safe href and browser default.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || (event.button ?? 0) !== 0) {
      return;
    }
    event.preventDefault();
    animatedScrollToSection(item.id, canAnimate);
    const target = document.getElementById(item.id);
    if (target) {
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    }
    window.history.replaceState(null, "", item.href);
    onNavigate?.(item.id);
  };

  return (
    <nav aria-label={label} className={className}>
      <p className="mb-2 hidden px-2.5 text-xs font-medium text-ink-3 2xl:block">{label}</p>
      <ul className="m-0 flex list-none flex-wrap items-center gap-1.5 p-0 2xl:flex-col 2xl:items-stretch 2xl:gap-0.5">
        {items.map((item) => {
          const active = item.id === activeId;
          return (
            <li key={item.id} className="min-w-0">
              <a
                aria-current={active ? "location" : undefined}
                className={cn(
                  "block rounded-field border px-2.5 py-1 text-xs leading-5 transition-colors dur-fast ease-standard 2xl:px-2.5 2xl:py-1.5 2xl:text-xs",
                  active
                    ? "border-accent-strong/50 bg-accent-soft font-medium text-accent"
                    : "border-line bg-surface text-ink-2 hover:border-accent-strong/40 hover:text-ink",
                )}
                href={item.href}
                onClick={(event) => handleClick(event, item)}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
