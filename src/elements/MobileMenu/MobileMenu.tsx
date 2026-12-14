import { type ReactNode, useEffect } from "react";
import { useZjT } from "../../i18n/index.ts";
import { cn } from "../../styles/index.ts";
import { Collapse } from "../Collapse/index.ts";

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
 *  hamburger toggles this dropdown panel — persistent DOM, the grid-rows
 *  fold animation (smooth both ways, inert when folded), and the list
 *  capped to the viewport with an internal scroll.  The sheet is a fixed
 *  overlay hanging below the family bar — render it anywhere and keep the
 *  trigger button with the host's header row. */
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

  return (
    <Collapse
      className={cn(
        // no bottom inset: the sheet hangs from the bar and its height
        // follows the content — a fixed inset pair would keep the container
        // viewport-tall when folded, and the near-opaque paper would blank
        // the page behind it
        "fixed inset-x-0 top-14 z-40 overflow-hidden border-glass-line bg-glass-strong shadow-pop backdrop-blur-md transition-[height,border-width]",
        open ? "border-t border-line/80" : "border-t-0",
        topClass,
        className,
      )}
      open={open}
    >
      <nav aria-label={navLabel} className="overflow-hidden" id={id}>
        <div className={cn("overflow-y-auto overscroll-contain p-3", maxHeightClass)}>
          <div className="flex flex-col py-1">{children}</div>
        </div>
      </nav>
    </Collapse>
  );
}
