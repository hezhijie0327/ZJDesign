import { X } from "lucide-react";
import { type ReactNode, useCallback, useState } from "react";
import { createPortal } from "react-dom";

import { IconButton } from "../../atoms/IconButton/IconButton.tsx";
import { useDialogFocus } from "../../hooks/useDialogFocus.ts";
import { useExitPresence } from "../../hooks/useExitPresence.ts";
import { useScrollLock } from "../../hooks/useScrollLock.ts";
import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import { MODAL_PANEL, MODAL_SCRIM, MODAL_SCRIM_PANEL } from "../../styles/fragments.ts";
import { OverlayMenuHostContext, useOverlayPanel } from "../Drawer/overlayPanel.ts";

export interface ModalProps {
  open: boolean;
  onClose?: () => void;
  /** blocking modals (connect gate) hide the close affordance and swallow Escape */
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
 *  (`bg-paper`, optical paper surface, `shadow-pop`), exit on `--dur-fast`.
 *  Escape rides the shared overlay stack: only the topmost dismissible layer
 *  closes; a non-dismissible gate swallows Escape rather than closing a sheet
 *  underneath. Portals into an enclosing Drawer overlay panel when present. */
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
  const escapeClose = dismissible && onClose ? () => onClose() : undefined;
  const panelRef = useDialogFocus<HTMLDivElement>(render && !closing, {
    onEscape: escapeClose,
    escapeEnabled: true,
  });
  const [panelNode, setPanelNode] = useState<HTMLDivElement | null>(null);
  const setDialogRef = useCallback(
    (node: HTMLDivElement | null) => {
      panelRef.current = node;
      setPanelNode(node);
    },
    [panelRef],
  );
  useScrollLock(render && !closing);

  if (!render) return null;

  return createPortal(
    // biome-ignore lint/a11y/noStaticElementInteractions: the scrim itself is the click-to-dismiss affordance (family modal language)
    <div
      className={cn(
        overlayPanel ? MODAL_SCRIM_PANEL : MODAL_SCRIM,
        "py-6",
        closing ? "pointer-events-none animate-fade-out" : "animate-fade-in",
      )}
      inert={closing || undefined}
      role="presentation"
      onMouseDown={(event) => {
        if (dismissible && onClose && !closing && event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={setDialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        className={cn(
          cn(MODAL_PANEL, "flex max-h-[calc(100dvh-3rem)] max-w-lg flex-col overflow-visible"),
          closing ? "pointer-events-none animate-paper-out" : "animate-paper-in",
          className,
        )}
      >
        {showClose && dismissible && onClose ? (
          <IconButton
            className="absolute end-3 top-3 z-10 bg-surface shadow-card"
            data-dialog-close=""
            label={closeLabel ?? t("misc.close")}
            onClick={onClose}
          >
            <X className="size-4.5" />
          </IconButton>
        ) : null}
        <div className="min-h-0 overflow-y-auto rounded-[inherit]">
          <OverlayMenuHostContext.Provider value={panelNode}>{children}</OverlayMenuHostContext.Provider>
        </div>
      </div>
    </div>,
    overlayPanel ?? document.body,
  );
}
