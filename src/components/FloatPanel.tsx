import type { ReactNode } from "react";
import { createPortal } from "react-dom";

import type { FloatPanelState } from "../hooks/index.ts";
import { cn } from "../styles/index.ts";

export interface FloatPanelProps {
  panel: FloatPanelState | null;
  /** Moving onto the panel keeps it (cancels the leave grace) */
  keep: () => void;
  /** Leaving starts the 120ms close grace */
  closeSoon: () => void;
  /** Escape inside the panel (the group panel binds it; the single
   *  chip-panel relies on hover/focus-out) */
  onEscape?: () => void;
  /** Activate the panel (role="button" panels jump to the source) */
  onClick?: () => void;
  ariaLabel?: string;
  /** The panel is interactive or a labelled group — never a bare static
      div (the hover handlers live here) */
  role?: "button" | "group";
  tabIndex?: number;
  className?: string;
  children: ReactNode;
}

/** The anchored hover panel, portalled to <body> so a clamped or
 *  transformed ancestor cannot clip it: viewport-clamped position, the
 *  family paper card face, hover grace via keep/closeSoon. */
export function FloatPanel({
  panel,
  keep,
  closeSoon,
  onEscape,
  onClick,
  ariaLabel,
  role = "group",
  tabIndex = -1,
  className,
  children,
}: FloatPanelProps) {
  if (!panel) {
    return null;
  }
  return createPortal(
    <div
      aria-label={ariaLabel}
      className={cn("fixed z-50 rounded-2xl border border-line bg-surface shadow-pop", className)}
      onClick={onClick}
      onKeyDown={(event) => {
        if (onEscape && event.key === "Escape") {
          onEscape();
        }
        if (onClick && (event.key === "Enter" || event.key === " ")) {
          event.preventDefault();
          onClick();
        }
      }}
      onMouseEnter={keep}
      onMouseLeave={closeSoon}
      role={role}
      style={{ left: panel.x, top: panel.y, width: panel.w }}
      tabIndex={tabIndex}
    >
      {children}
    </div>,
    document.body,
  );
}
