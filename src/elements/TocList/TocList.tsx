import { type MouseEvent, useRef } from "react";

import { useLiquidIndicator } from "../../hooks/useLiquidIndicator.ts";
import { cn } from "../../styles/cn.ts";

interface TocListItem {
  id: string;
  text: string;
  /** Pre-unwrapped inline heading HTML (links already removed); plain `text` when absent. */
  labelHtml?: string;
  href: string;
  depth: 2 | 3;
}

interface TocListProps {
  items: readonly TocListItem[];
  activeId: string | null;
  /** "md" (text-sm page outline — default) or "sm" (text-control compact answer outline). */
  size?: "md" | "sm";
  /** Row activation — parent owns preventDefault, navigation and closing its container. */
  onItemSelect: (id: string, event: MouseEvent<HTMLAnchorElement>) => void;
}

/** Internal shared TOC row core (physical import only — NOT exported from barrels):
 *  ONE row DOM, left rail, depth indent, active `text-accent` color and ONE vertical
 *  liquid ink marker that flows along the left rail between active rows via a
 *  two-endpoint vertical liquid span. Used by `TableOfContents` (rail/collapse),
 *  `PageNavDock` TOC popover and `AnswerToc` (card/floating) so every TOC surface
 *  and variant shares identical row DNA. */
export function TocList({ items, activeId, size = "md", onItemSelect }: TocListProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const indicatorRef = useLiquidIndicator({
    containerRef: wrapRef,
    getTarget: () => wrapRef.current?.querySelector<HTMLElement>('a[aria-current="location"]') ?? null,
    deps: [activeId, items.length, size],
    axis: "y",
    insetX: 0,
    height: 2,
    offsetY: 2,
    maxCrossAxisJump: 12,
  });

  return (
    <div ref={wrapRef} className="relative">
      <span aria-hidden="true" ref={indicatorRef} data-toc-liquid-indicator="" className="liquid-indicator opacity-0" />
      <ul className="space-y-1 border-l border-line">
        {items.map((item) => {
          const active = item.id === activeId;
          return (
            <li key={item.id}>
              <a
                aria-current={active ? "location" : undefined}
                className={cn(
                  "-ml-px block border-l border-transparent py-1 transition-colors dur-fast ease-standard",
                  size === "sm" ? "text-control leading-5" : "text-sm",
                  item.depth === 3 ? "pl-7" : "pl-4",
                  active ? "text-accent" : "text-ink-3 hover:text-ink",
                )}
                href={item.href}
                title={item.text || undefined}
                onClick={(event) => onItemSelect(item.id, event)}
              >
                {item.labelHtml ? (
                  <span
                    className="zjs-toc-label"
                    dir="auto"
                    // biome-ignore lint/security/noDangerouslySetInnerHtml: inline label cloned from rendered heading with nested links unwrapped
                    dangerouslySetInnerHTML={{ __html: item.labelHtml }}
                  />
                ) : (
                  <span className="zjs-toc-label" dir="auto">
                    {item.text}
                  </span>
                )}
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
