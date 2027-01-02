import { type ReactNode, useRef } from "react";
import { createPortal } from "react-dom";

import { useExitPresence } from "../../hooks/useExitPresence.ts";
import type { FloatPanelState } from "../../hooks/useFloatPanel.ts";
import { useOverlayLayer } from "../../lib/overlayStack.ts";
import { cn } from "../../styles/cn.ts";
import { PANEL } from "../../styles/fragments.ts";

export interface FloatPanelProps {
  panel: FloatPanelState | null;
  /** Moving onto the panel keeps it (cancels the leave grace) */
  keep: () => void;
  /** Leaving starts the 120ms close grace */
  closeSoon: () => void;
  /** Escape inside the panel (rides the overlay stack when set — top layer only) */
  onEscape?: () => void;
  /** Activate the panel (role="button" panels jump to the source) */
  onClick?: () => void;
  ariaLabel?: string;
  /** The panel is interactive or a labelled group — never a bare static
      div (the hover handlers live here) */
  role?: "button" | "group";
  tabIndex?: number;
  /** Portal host (defaults to document.body so viewport-fixed coordinates hold) */
  container?: HTMLElement | null;
  className?: string;
  children: ReactNode;
}

/** The anchored hover panel, portalled to <body> (or `container`) so a clamped
 *  or transformed ancestor cannot clip it: viewport-clamped position, the
 *  family paper card face (`PANEL` opaque paper — text preview), enter/exit
 *  `paper-in`/`paper-out` over `useExitPresence` (last non-null geometry kept
 *  through exit so nulling `panel` never unmounts abruptly), hover grace via
 *  keep/closeSoon. Enter/Space only fires `onClick` from the panel root itself
 *  (`event.target === event.currentTarget`), never bubbled from child buttons
 *  or links. */
export function FloatPanel({
  panel,
  keep,
  closeSoon,
  onEscape,
  onClick,
  ariaLabel,
  role = "group",
  tabIndex = -1,
  container,
  className,
  children,
}: FloatPanelProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const lastPanelRef = useRef<FloatPanelState | null>(null);
  if (panel) lastPanelRef.current = panel;
  const activePanel = panel ?? lastPanelRef.current;
  const { render, closing } = useExitPresence(Boolean(panel));

  useOverlayLayer({
    active: Boolean(render && panel && !closing && onEscape),
    getNode: () => panelRef.current,
    trapFocus: false,
    onEscape: onEscape ? () => onEscape() : undefined,
    escapeEnabled: Boolean(onEscape),
  });

  if (!render || !activePanel) {
    return null;
  }
  return createPortal(
    <div
      ref={panelRef}
      aria-label={ariaLabel}
      data-zjs-escape-local={panel && onEscape ? "" : undefined}
      className={cn(
        "fixed z-90",
        PANEL,
        closing ? "pointer-events-none animate-paper-out" : "animate-paper-in",
        className,
      )}
      inert={closing || undefined}
      onClick={onClick}
      onKeyDown={(event) => {
        if (onEscape && event.key === "Escape" && !event.defaultPrevented) {
          event.preventDefault();
          event.stopPropagation();
          onEscape();
          return;
        }
        if (onClick && event.target === event.currentTarget && (event.key === "Enter" || event.key === " ")) {
          event.preventDefault();
          onClick();
        }
      }}
      onMouseEnter={keep}
      onMouseLeave={closeSoon}
      role={role}
      style={{ left: activePanel.x, top: activePanel.y, width: activePanel.w }}
      tabIndex={tabIndex}
    >
      {children}
    </div>,
    container ?? document.body,
  );
}
