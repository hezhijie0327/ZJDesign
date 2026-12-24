import type { CSSProperties, ReactNode } from "react";
import { useEffect } from "react";

import { useExitPresence } from "../../hooks/index.ts";
import { useZjT } from "../../i18n/index.ts";
import { cn, GLASS_STRONG } from "../../styles/index.ts";

export interface MobileMenuProps {
  open: boolean;
  /** Accessible label for the menu region (defaults to package i18n catalog) */
  label?: string;
  /** Optional element id (matches the trigger button's aria-controls) */
  id?: string;
  /** Called on Escape while open */
  onClose?: () => void;
  /** The menu items (the host's links/buttons — item clicks close the menu
   *  through the host's own handlers) */
  children: ReactNode;
  /** The sheet hangs below the bar; the bar height class is host-owned
   *  (top-14 = the family bar) */
  topClass?: string;
  /** Height cap on the scrollable list — the long-document lesson: a sheet
   *  taller than the viewport needs an internal scroll, or its overflow is
   *  simply clipped and nothing scrolls. */
  maxHeightClass?: string;
  /** Spacing on the animating wrapper */
  className?: string;
}

/** The mobile menu sheet (the ZJBlog navigation rhythm, family-wide): a
 *  hamburger toggles this strong-glass dropdown hanging below the bar at
 *  `z-40`, emerging from the bar with `glass-in` and retracting on
 *  `glass-out` over the default `useExitPresence` window (150 ms), inert
 *  and non-interactive while closing. */
export function MobileMenu({
  open,
  label,
  id,
  onClose,
  children,
  topClass = "top-14",
  maxHeightClass = "max-h-[calc(100dvh-3.5rem)]",
  className,
}: MobileMenuProps) {
  const t = useZjT();
  const navLabel = label ?? t("nav.mobileNav");
  const { render, closing } = useExitPresence(open);

  useEffect(() => {
    if (!open || !onClose) {
      return;
    }
    const onKeydown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeydown);
    return () => {
      window.removeEventListener("keydown", onKeydown);
    };
  }, [open, onClose]);

  if (!render) return null;

  return (
    <div
      inert={closing || undefined}
      className={cn(
        GLASS_STRONG,
        "fixed inset-x-0 z-40 origin-top overflow-hidden rounded-b-menu border-x-0 border-t-0",
        closing ? "pointer-events-none animate-glass-out" : "animate-glass-in",
        topClass,
        className,
      )}
      style={{ "--glass-in-x": "0px", "--glass-in-y": "-0.5rem" } as CSSProperties}
    >
      <nav aria-label={navLabel} className="overflow-hidden" id={id}>
        <div className={cn("overflow-y-auto overscroll-contain p-3", maxHeightClass)}>
          <div className="flex flex-col py-1">{children}</div>
        </div>
      </nav>
    </div>
  );
}
