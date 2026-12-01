import { type ReactNode, useEffect, useRef } from "react";
import { createPortal } from "react-dom";

import { useExitPresence } from "../../hooks/index.ts";
import { CARD, cn, MODAL_SCRIM } from "../../styles/index.ts";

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
 *  animation with timeout fallback (DESIGN.md animation contract). */
export function Modal({ open, onClose, dismissible = true, label, className, children }: ModalProps) {
  const { render, closing } = useExitPresence(open, 240);
  const panelRef = useRef<HTMLDivElement>(null);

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
      className={cn(MODAL_SCRIM, "py-6", closing ? "animate-fade-out" : "animate-fade-in")}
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
        className={cn(
          CARD,
          "shadow-pop",
          "max-h-full w-full max-w-lg overflow-y-auto",
          closing ? "animate-fade-out" : "animate-fade-up",
          className,
        )}
      >
        {children}
      </div>
    </div>,
    document.body,
  );
}
