import { useMemo } from "react";

import { useScrollSpy } from "../../hooks/useScrollSpy.ts";
import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";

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

/** Anchor rail: the on-page section jump list on the shared `useScrollSpy`
 *  (reading-band tracking + bottom-of-page fallback so short trailing
 *  sections highlight; rAF coalesced). Jump behavior stays on native links. */
export function Anchor({ items, className, label }: AnchorProps) {
  const t = useZjT();
  const ids = useMemo(() => items.map((item) => item.id), [items]);
  const { activeId } = useScrollSpy(ids);
  const currentId = activeId ?? items[0]?.id;
  return (
    <nav aria-label={label ?? t("toc.label")} className={cn("flex flex-col gap-0.5", className)}>
      {items.map((item) => (
        <a
          aria-current={item.id === currentId ? "location" : undefined}
          className={cn(
            "flex items-center gap-2 rounded-lg px-2 py-1.5 text-control transition-colors dur-fast ease-standard",
            item.level === 2 && "ps-5",
            item.level === 3 && "ps-8",
            item.id === currentId
              ? "bg-surface-2 font-medium text-ink"
              : "text-ink-3 hover:bg-surface-2 hover:text-ink",
          )}
          href={`#${item.id}`}
          key={item.id}
        >
          <span
            aria-hidden="true"
            className={cn(
              "h-3.5 w-0.5 origin-center rounded-full bg-accent-strong transition-[scale,opacity] dur-base ease-standard",
              item.id === currentId ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0",
            )}
          />
          <span className="truncate">{item.label}</span>
        </a>
      ))}
    </nav>
  );
}
