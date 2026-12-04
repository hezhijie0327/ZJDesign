import { type ReactNode, useEffect, useRef, useState } from "react";

import { useExitPresence } from "../../hooks/index.ts";
import { cn } from "../../styles/index.ts";

export interface ContextMenuItem {
  id: string;
  label: ReactNode;
  icon?: ReactNode;
  danger?: boolean;
  disabled?: boolean;
  onSelect?: () => void;
}

export interface ContextMenuProps {
  items: readonly ContextMenuItem[];
  /** The surface that opens the menu on right click (rendered as-is) */
  children: ReactNode;
  className?: string;
}

/** Context menu: the right-click paper menu. Opens at the pointer, closes
 *  on any pick / outside click / Escape. Items are plain rows (icon +
 *  label), danger rows in the danger ink. */
export function ContextMenu({ items, children, className }: ContextMenuProps) {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const { render, closing } = useExitPresence(pos !== null);
  const rootRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (pos === null) return;
    const close = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setPos(null);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPos(null);
    };
    document.addEventListener("pointerdown", close, true);
    document.addEventListener("keydown", onKey, true);
    return () => {
      document.removeEventListener("pointerdown", close, true);
      document.removeEventListener("keydown", onKey, true);
    };
  }, [pos]);
  return (
    <div
      className={cn("relative", className)}
      onContextMenu={(event) => {
        event.preventDefault();
        const rect = event.currentTarget.getBoundingClientRect();
        setPos({ x: event.clientX - rect.left, y: event.clientY - rect.top });
      }}
      ref={rootRef}
    >
      {children}
      {render && pos ? (
        <div
          aria-hidden={closing || undefined}
          className={cn(
            "absolute z-90 w-44 rounded-xl border border-line bg-surface p-1 shadow-pop",
            closing ? "animate-fade-out" : "animate-fade-up",
          )}
          role="menu"
          style={{
            left: Math.min(pos.x, 180),
            top: pos.y,
          }}
        >
          {items.map((item) => (
            <button
              className={cn(
                "flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-[13px] transition-colors hover:bg-surface-2",
                item.danger ? "text-danger hover:bg-danger/10" : "text-ink",
                item.disabled && "pointer-events-none opacity-40",
              )}
              key={item.id}
              onClick={() => {
                item.onSelect?.();
                setPos(null);
              }}
              role="menuitem"
              type="button"
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
