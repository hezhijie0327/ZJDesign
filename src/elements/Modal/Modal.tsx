import { type ReactNode, useEffect } from "react";
import { createPortal } from "react-dom";

import { useDialogFocus, useExitPresence } from "../../hooks/index.ts";
import { CARD, cn, MODAL_SCRIM, MODAL_SCRIM_PANEL } from "../../styles/index.ts";
import { useOverlayPanel } from "../Drawer/overlayPanel.ts";

export interface ModalProps {
  open: boolean;
  onClose?: () => void;
  /** blocking modals (connect gate) hide the close affordance */
  dismissible?: boolean;
  /** accessibility label for the dialog */
  label: string;
  className?: string;
  children: ReactNode;
}

/** Family modal: ink scrim + blur, paper panel floating up, 240 ms exit
 *  animation with timeout fallback (DESIGN.md animation contract).  Opened
 *  from inside a Drawer (the drawer is the page), the dialog is scoped to
 *  the drawer panel — the scrim covers the panel and the panel centers in
 *  it, never floating over the dimmed viewport on the far side. */
export function Modal({ open, onClose, dismissible = true, label, className, children }: ModalProps) {
  const { render, closing } = useExitPresence(open, 240);
  // a dialog rendered inside the overlay drawer's React tree belongs to
  // that panel (the context crosses portals, the DOM target changes)
  const overlayPanel = useOverlayPanel();
  // focus enters the dialog on open (first [data-dialog-close], else the panel)
  // and returns to the trigger on close; Tab stays trapped inside
  const panelRef = useDialogFocus<HTMLDivElement>(render && !closing);

  useEffect(() => {
    if (!render || !dismissible || !onClose) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        onClose();
      }
    };
    document.addEventListener("keydown", onKey, true);
    return () => document.removeEventListener("keydown", onKey, true);
  }, [render, dismissible, onClose]);

  if (!render) return null;

  return createPortal(
    // biome-ignore lint/a11y/noStaticElementInteractions: the scrim itself is the click-to-dismiss affordance (family modal language)
    <div
      className={cn(
        overlayPanel ? MODAL_SCRIM_PANEL : MODAL_SCRIM,
        "py-6",
        closing ? "animate-fade-out" : "animate-fade-in",
      )}
      role="presentation"
      onMouseDown={(event) => {
        if (dismissible && onClose && event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        className={cn(
          CARD,
          "shadow-pop",
          "max-h-full w-full max-w-lg overflow-y-auto",
          closing ? "animate-fade-out" : "animate-pop",
          className,
        )}
      >
        {children}
      </div>
    </div>,
    overlayPanel ?? document.body,
  );
}
