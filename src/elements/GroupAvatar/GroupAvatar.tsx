import type { ReactNode } from "react";

import { Avatar } from "../../atoms/Avatar/Avatar.tsx";
import { cn } from "../../styles/cn.ts";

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

/** GroupAvatar: the stacked avatar cluster — each disc composes the `Avatar`
 *  atom (shared loader, fallback and failure-slot contract) with logical
 *  `marginInlineStart` overlap (RTL-safe), and the tail `+N` disc counts the
 *  overflow. Deterministic order: callers pass members in display order. */
export function GroupAvatar({ items, size = 28, max = 4, className }: GroupAvatarProps) {
  const shown = items.slice(0, max);
  const rest = items.length - shown.length;
  return (
    <div className={cn("flex items-center", className)}>
      {shown.map((item, i) => (
        <Avatar
          key={i}
          name={item.alt ?? ""}
          src={item.src}
          tone="neutral"
          fallback={item.fallback ?? (item.alt ? undefined : "?")}
          decorative={item.alt ? undefined : true}
          className="border border-bg text-micro"
          style={{
            width: size,
            height: size,
            marginInlineStart: i === 0 ? undefined : size * -0.28,
            zIndex: i === 0 ? undefined : shown.length - i,
          }}
        />
      ))}
      {rest > 0 ? (
        <span
          className="grid shrink-0 place-items-center rounded-full border border-bg bg-surface-2 font-mono text-micro text-ink-2"
          style={{ width: size, height: size, marginInlineStart: size * -0.28, zIndex: 0 }}
        >
          +{rest}
        </span>
      ) : null}
    </div>
  );
}
