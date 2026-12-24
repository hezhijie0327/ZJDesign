import type { CSSProperties, ReactNode } from "react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { useExitPresence } from "../../hooks/index.ts";
import { clampViewportX, FLOAT_MARGIN } from "../../lib/float.ts";
import { cn, MENU, MENU_ROW } from "../../styles/index.ts";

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

/** Context menu: the right-click strong-glass menu (`MENU` + `MENU_ROW`).
 *  Portals to the body as a `position: fixed` surface at the pointer,
 *  clamped to the viewport, and closes on any pick / outside click /
 *  Escape / scroll. Opens with `glass-in` and exits on `glass-out`. */
export function ContextMenu({ items, children, className }: ContextMenuProps) {
  const [point, setPoint] = useState<{ x: number; y: number } | null>(null);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  if (point) lastPointRef.current = point;
  const open = point !== null;
  const { render, closing } = useExitPresence(open);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ left: number; top: number }>({ left: 0, top: 0 });

  useLayoutEffect(() => {
    if (!open || !render || !point || !menuRef.current) return;
    const menu = menuRef.current;
    const width = menu.offsetWidth || 176;
    const height = menu.offsetHeight || items.length * 36 + 8;
    const left = clampViewportX(point.x, width, FLOAT_MARGIN);
    const top = Math.max(FLOAT_MARGIN, Math.min(point.y, window.innerHeight - height - FLOAT_MARGIN));
    setPos({ left: Math.round(left), top: Math.round(top) });
  }, [open, render, point, items.length]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setPoint(null);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        setPoint(null);
      }
    };
    const closeOnMove = () => setPoint(null);
    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("keydown", onKey, true);
    window.addEventListener("scroll", closeOnMove, true);
    window.addEventListener("resize", closeOnMove);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true);
      document.removeEventListener("keydown", onKey, true);
      window.removeEventListener("scroll", closeOnMove, true);
      window.removeEventListener("resize", closeOnMove);
    };
  }, [open]);

  const shownPoint = point ?? lastPointRef.current;
  return (
    <div
      className={cn("relative", className)}
      onContextMenu={(event) => {
        event.preventDefault();
        setPoint({ x: event.clientX, y: event.clientY });
      }}
      ref={rootRef}
    >
      {children}
      {render && shownPoint
        ? createPortal(
            <div
              ref={menuRef}
              inert={closing || undefined}
              className={cn(
                "fixed z-90 w-44 origin-top-left",
                MENU,
                closing ? "pointer-events-none animate-glass-out" : "animate-glass-in",
              )}
              role="menu"
              style={
                {
                  left: pos.left,
                  top: pos.top,
                  "--glass-in-x": "-0.25rem",
                  "--glass-in-y": "-0.25rem",
                } as CSSProperties
              }
            >
              {items.map((item) => (
                <button
                  className={cn(
                    MENU_ROW,
                    item.danger && "text-danger hover:bg-danger-soft",
                    item.disabled && "pointer-events-none opacity-40",
                  )}
                  disabled={item.disabled}
                  key={item.id}
                  onClick={() => {
                    item.onSelect?.();
                    setPoint(null);
                  }}
                  role="menuitem"
                  type="button"
                >
                  {item.icon}
                  {item.label}
                </button>
              ))}
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
