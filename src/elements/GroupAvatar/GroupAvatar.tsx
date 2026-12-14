import type { CSSProperties, ReactNode } from "react";

import { useImgFallback } from "../../hooks/index.ts";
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
 *  display order. A failed image falls back to the member's fallback node
 *  (the same broken-image contract the Avatar atom carries). */
export function GroupAvatar({ items, size = 28, max = 4, className }: GroupAvatarProps) {
  const shown = items.slice(0, max);
  const rest = items.length - shown.length;
  const style: CSSProperties = { width: size, height: size, marginLeft: size * -0.28 };
  return (
    <div className={cn("flex items-center", className)}>
      {shown.map((item, i) => (
        <GroupAvatarDisc
          fallback={item.fallback}
          src={item.src}
          alt={item.alt}
          size={size}
          zIndex={i === 0 ? undefined : shown.length - i}
          key={i}
        />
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

/** One cluster disc: the image with the failed-src fallback (the Avatar
 *  contract, pixel-sized for the overlap). */
function GroupAvatarDisc({
  src,
  alt,
  fallback,
  size,
  zIndex,
}: {
  src?: string;
  alt?: string;
  fallback?: ReactNode;
  size: number;
  zIndex?: number;
}) {
  const [failed, markFailed, imgRef] = useImgFallback(src);
  return (
    <span
      className="z-auto grid shrink-0 place-items-center overflow-hidden rounded-full border border-bg bg-surface-2 text-[10px] font-medium text-ink-2"
      style={
        zIndex === undefined
          ? { width: size, height: size }
          : { width: size, height: size, marginLeft: size * -0.28, zIndex }
      }
    >
      {failed || !src ? (
        <span aria-hidden="true">{fallback ?? "?"}</span>
      ) : (
        <img ref={imgRef} alt={alt ?? ""} className="size-full object-cover" onError={markFailed} src={src} />
      )}
    </span>
  );
}
