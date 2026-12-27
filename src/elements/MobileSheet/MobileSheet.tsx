import { X } from "lucide-react";
import { type ReactNode, useRef } from "react";
import { createPortal } from "react-dom";

import { IconButton } from "../../atoms/IconButton/IconButton.tsx";
import { useDialogFocus } from "../../hooks/useDialogFocus.ts";
import { useExitPresence } from "../../hooks/useExitPresence.ts";
import { useScrollLock } from "../../hooks/useScrollLock.ts";
import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import { SCRIM, SHEET } from "../../styles/fragments.ts";
import { useOverlayPanel } from "../Drawer/overlayPanel.ts";
import { PanelHeader } from "../PanelHeader/PanelHeader.tsx";

export interface MobileSheetProps {
  open: boolean;
  onClose: () => void;
  /** Accessible label of the bottom sheet dialog */
  label: string;
  /** Optional visible PanelHeader title at the top of the sheet (sticky,
   *  with a `data-dialog-close` close button); replaces the `showClose` row. */
  title?: ReactNode;
  children: ReactNode;
  /** "menu" = strong-glass chrome SHEET (default); "content" = paper reading sheet */
  variant?: "menu" | "content";
  /** Render the top-end close IconButton (default false) */
  showClose?: boolean;
  /** Close button label (defaults to the catalog's close label) */
  closeLabel?: string;
  /** Optional portal host override (default `overlayPanel ?? document.body`).
   *  Pass an enclosing modal dialog element so the sheet and its scrim share
   *  that dialog's stacking context (both ride `fixed` viewport geometry). */
  container?: HTMLElement | null;
  className?: string;
}

/** Mobile bottom sheet (DESIGN.md §6 / §10): menu sheets ride the strong-glass
 *  `SHEET` fragment on `z-90` with `glass-in`/`glass-out` over a `SCRIM` scrim,
 *  content sheets ride cotton paper (`bg-paper rounded-t-sheet`) with the
 *  `paper-in`/`paper-out` voice. Outer dialog is `overflow-visible` so the
 *  shadow is never clipped; an inner `rounded-t-sheet` scroller owns scroll.
 *  Escape rides `useDialogFocus` over the shared overlay stack (topmost layer
 *  only — nested sheets never close the dialog behind them). */
export function MobileSheet({
  open,
  onClose,
  label,
  title,
  children,
  variant = "menu",
  showClose = false,
  closeLabel,
  container,
  className,
}: MobileSheetProps) {
  const t = useZjT();
  const { render, closing } = useExitPresence(open);
  const overlayPanel = useOverlayPanel();
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const closingRef = useRef(closing);
  closingRef.current = closing;
  const panelRef = useDialogFocus<HTMLDivElement>(render && !closing, {
    onEscape: () => {
      if (!closingRef.current) onCloseRef.current();
    },
    escapeEnabled: true,
  });
  useScrollLock(render && !closing);

  if (!render) return null;

  const contentVariant = variant === "content";

  return createPortal(
    <>
      {/* Scrim sits one named tier below the sheet (`z-60` < `z-90`) */}
      <div
        aria-hidden="true"
        className={cn(
          SCRIM,
          container || !overlayPanel ? "fixed" : "absolute",
          "inset-0 z-60",
          closing ? "pointer-events-none animate-fade-out" : "animate-fade-in",
        )}
        onMouseDown={() => {
          if (!closing) onClose();
        }}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        inert={closing || undefined}
        className={cn(
          contentVariant
            ? "fixed inset-x-0 bottom-0 z-90 flex max-h-[85dvh] flex-col overflow-visible rounded-t-sheet bg-paper text-ink shadow-pop"
            : cn(SHEET, "flex max-h-[85dvh] flex-col overflow-visible"),
          closing
            ? cn("pointer-events-none", contentVariant ? "animate-paper-out" : "animate-glass-out")
            : contentVariant
              ? "animate-paper-in"
              : "animate-glass-in",
          className,
        )}
      >
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain rounded-t-sheet">
          {title ? (
            <PanelHeader
              className="sticky top-0 z-10"
              title={title}
              onClose={() => {
                if (!closing) onClose();
              }}
              closeLabel={closeLabel ?? t("misc.close")}
            />
          ) : showClose ? (
            <div className="flex items-center justify-end px-3 pt-2">
              <IconButton
                data-dialog-close=""
                label={closeLabel ?? t("misc.close")}
                onClick={() => {
                  if (!closing) onClose();
                }}
              >
                <X aria-hidden="true" className="size-4.5" />
              </IconButton>
            </div>
          ) : null}
          {children}
        </div>
      </div>
    </>,
    container ?? overlayPanel ?? document.body,
  );
}
