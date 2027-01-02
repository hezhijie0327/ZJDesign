import type { CSSProperties, KeyboardEvent as ReactKeyboardEvent, ReactNode } from "react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { Button } from "../../atoms/Button/Button.tsx";
import { useExitPresence } from "../../hooks/useExitPresence.ts";
import { clampViewportX, FLOAT_MARGIN } from "../../lib/float.ts";
import { useOverlayLayer } from "../../lib/overlayStack.ts";
import { cn } from "../../styles/cn.ts";
import { MENU, MENU_ROW } from "../../styles/fragments.ts";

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
  /** The surface that opens the menu on right click */
  children: ReactNode;
  className?: string;
  /** Portal host (defaults to document.body; pass native dialog / overlay panel) */
  container?: HTMLElement | null;
}

/** Context menu: strong-glass `role="menu"` built from `Button` atoms.
 *  Escape rides the shared overlay stack (top layer only); ArrowUp/Down/Home/
 *  End move focus across enabled `menuitem` buttons; closes on pick / outside
 *  pointerdown / scroll / resize. */
export function ContextMenu({ items, children, className, container }: ContextMenuProps) {
  const [point, setPoint] = useState<{ x: number; y: number } | null>(null);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  if (point) lastPointRef.current = point;
  const open = point !== null;
  const { render, closing } = useExitPresence(open);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ left: number; top: number }>({ left: 0, top: 0 });

  useOverlayLayer({
    active: Boolean(open && render && !closing),
    getNode: () => menuRef.current,
    trapFocus: false,
    onEscape: () => setPoint(null),
    escapeEnabled: true,
  });

  useLayoutEffect(() => {
    if (!open || !render || !point || !menuRef.current) return;
    const menu = menuRef.current;
    const width = menu.offsetWidth || 176;
    const height = menu.offsetHeight || items.length * 36 + 8;
    const left = clampViewportX(point.x, width, FLOAT_MARGIN);
    const top = Math.max(FLOAT_MARGIN, Math.min(point.y, window.innerHeight - height - FLOAT_MARGIN));
    setPos({ left: Math.round(left), top: Math.round(top) });
  }, [open, render, point, items.length]);

  // Focus first enabled menuitem once positioned
  useEffect(() => {
    if (!open || !render) return;
    const first = menuRef.current?.querySelector<HTMLElement>('[role="menuitem"]:not([disabled])');
    first?.focus();
  }, [open, render]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setPoint(null);
    };
    const closeOnMove = () => setPoint(null);
    const onScroll = (event: Event) => {
      const target = event.target;
      if (target instanceof Node && menuRef.current?.contains(target)) return;
      setPoint(null);
    };
    document.addEventListener("pointerdown", onPointerDown, true);
    window.addEventListener("scroll", onScroll, true);
    window.addEventListener("resize", closeOnMove);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true);
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", closeOnMove);
    };
  }, [open]);

  const onMenuKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
    const menu = menuRef.current;
    if (!menu) return;
    const nodes = Array.from(menu.querySelectorAll<HTMLElement>('[role="menuitem"]:not([disabled])'));
    if (nodes.length === 0) return;
    event.preventDefault();
    const currentIdx = nodes.indexOf(document.activeElement as HTMLElement);
    let next = currentIdx;
    if (event.key === "ArrowDown") next = currentIdx < 0 ? 0 : (currentIdx + 1) % nodes.length;
    else if (event.key === "ArrowUp") next = currentIdx <= 0 ? nodes.length - 1 : currentIdx - 1;
    else if (event.key === "Home") next = 0;
    else next = nodes.length - 1;
    nodes[next]?.focus();
  };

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
              onKeyDown={onMenuKeyDown}
              className={cn(
                "fixed z-90 max-h-[min(24rem,calc(100dvh-1rem))] w-44 origin-top-left overflow-y-auto overscroll-contain",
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
                <Button
                  variant="bare"
                  className={cn(
                    MENU_ROW,
                    item.danger && "text-danger hover:bg-danger-soft",
                    item.disabled && "opacity-40",
                  )}
                  disabled={item.disabled}
                  key={item.id}
                  onClick={() => {
                    if (item.disabled) return;
                    item.onSelect?.();
                    setPoint(null);
                  }}
                  role="menuitem"
                  tabIndex={-1}
                >
                  {item.icon}
                  {item.label}
                </Button>
              ))}
            </div>,
            container ?? document.body,
          )
        : null}
    </div>
  );
}
