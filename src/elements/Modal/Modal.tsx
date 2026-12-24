import { X } from "lucide-react";
import { type ReactNode, useEffect } from "react";
import { createPortal } from "react-dom";

import { IconButton } from "../../atoms/IconButton/index.ts";
import { useDialogFocus, useExitPresence, useScrollLock } from "../../hooks/index.ts";
import { useZjT } from "../../i18n/index.ts";
import { cn, MODAL_SCRIM, MODAL_SCRIM_PANEL } from "../../styles/index.ts";
import { useOverlayPanel } from "../Drawer/overlayPanel.ts";

export interface ModalProps {
  open: boolean;
  onClose?: () => void;
  /** blocking modals (connect gate) hide the close affordance */
  dismissible?: boolean;
  /** render the top-end close IconButton outside the scroll box (default false) */
  showClose?: boolean;
  /** accessibility label for the dialog */
  label: string;
  closeLabel?: string;
  className?: string;
  children: ReactNode;
}

/** Family modal: warm veil scrim (`bg-scrim-modal`), lifted cotton-paper sheet
 *  (`bg-paper`, `shadow-pop`), exit on `--dur-fast` with useExitPresence default
 *  window. The outer dialog node keeps `overflow: visible` so shadow and close
 *  button are never clipped by the inner rounded scroll container. Opened from
 *  inside a Drawer, portals into the drawer panel. */
export function Modal({
  open,
  onClose,
  dismissible = true,
  showClose = false,
  label,
  closeLabel,
  className,
  children,
}: ModalProps) {
  const t = useZjT();
  const { render, closing } = useExitPresence(open);
  const overlayPanel = useOverlayPanel();
  const panelRef = useDialogFocus<HTMLDivElement>(render && !closing);
  useScrollLock(render && !closing);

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
        closing ? "pointer-events-none animate-fade-out" : "animate-fade-in",
      )}
      inert={closing}
      role="presentation"
      onMouseDown={(event) => {
        if (dismissible && onClose && !closing && event.target === event.currentTarget) {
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
          "relative flex max-h-[calc(100dvh-3rem)] w-full max-w-lg flex-col overflow-visible rounded-card bg-paper text-left text-ink shadow-pop",
          closing ? "pointer-events-none animate-paper-out" : "animate-paper-in",
          className,
        )}
      >
        {showClose && dismissible && onClose ? (
          <IconButton
            className="absolute end-3 top-3 z-10 bg-surface/80 shadow-card"
            data-dialog-close=""
            label={closeLabel ?? t("misc.close")}
            onClick={onClose}
          >
            <X className="size-4.5" />
          </IconButton>
        ) : null}
        <div className="min-h-0 overflow-y-auto rounded-[inherit]">{children}</div>
      </div>
    </div>,
    overlayPanel ?? document.body,
  );
}
