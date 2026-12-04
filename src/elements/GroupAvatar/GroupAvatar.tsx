import type { CSSProperties, ReactNode } from "react";

import { cn } from "../../styles/index.ts";

export interface GroupAvatarItem {
  /** Image src; absent renders the fallback initial */
  src?: string;
  alt?: string;
  /** Fallback initial / node */
  fallback?: ReactNode;
}

export interface GroupAvatarProps {
  items: readonly GroupAvatarItem[];
  /** Per-avatar pixel size (default 28) */
  size?: number;
  /** Max shown before the +N disc (default 4) */
  max?: number;
  className?: string;
}

/** GroupAvatar: the stacked avatar cluster — members overlap, the tail disc
 *  counts the overflow (+N). Deterministic order: callers pass members in
 *  display order. */
export function GroupAvatar({ items, size = 28, max = 4, className }: GroupAvatarProps) {
  const shown = items.slice(0, max);
  const rest = items.length - shown.length;
  const style: CSSProperties = { width: size, height: size, marginLeft: size * -0.28 };
  return (
    <div className={cn("flex items-center", className)}>
      {shown.map((item, i) => (
        <span
          className="z-auto grid shrink-0 place-items-center overflow-hidden rounded-full border border-bg bg-surface-2 text-[10px] font-medium text-ink-2"
          key={i}
          style={i === 0 ? { width: size, height: size } : { ...style, zIndex: shown.length - i }}
        >
          {item.src ? (
            <img alt={item.alt ?? ""} className="size-full object-cover" src={item.src} />
          ) : (
            <span aria-hidden="true">{item.fallback ?? "?"}</span>
          )}
        </span>
      ))}
      {rest > 0 ? (
        <span
          className="grid shrink-0 place-items-center rounded-full border border-bg bg-surface-2 font-mono text-[10px] text-ink-2"
          style={{ ...style, zIndex: 0, marginLeft: style.marginLeft }}
        >
          +{rest}
        </span>
      ) : null}
    </div>
  );
}
