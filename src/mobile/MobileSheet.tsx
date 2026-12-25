import { X } from "lucide-react";
import { type ReactNode, useEffect } from "react";
import { createPortal } from "react-dom";

import { IconButton } from "../atoms/IconButton/index.ts";
import { useOverlayPanel } from "../elements/Drawer/overlayPanel.ts";
import { PanelHeader } from "../elements/PanelHeader/index.ts";
import { useDialogFocus, useExitPresence } from "../hooks/index.ts";
import { useScrollLock } from "../hooks/useScrollLock.ts";
import { useZjT } from "../i18n/index.ts";
import { cn, SHEET } from "../styles/index.ts";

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
 *  `SHEET` fragment on `z-90` over a `bg-scrim-modal` scrim (`z-60`, never
 *  `bg-ink/*`), content sheets ride cotton paper (`bg-paper rounded-t-sheet`).
 *  `useExitPresence(open)` runs the `dur-fast` `glass-out`/`fade-out` exit
 *  with `inert` + `pointer-events-none` (skipped immediately when motion is
 *  disallowed); `useScrollLock` and `useDialogFocus` guard modal focus and
 *  body scroll. Safe-area bottom inset rides `SHEET` / `pb-safe`. */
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
  const panelRef = useDialogFocus<HTMLDivElement>(render && !closing);
  useScrollLock(render && !closing);

  useEffect(() => {
    if (!render || closing) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        onClose();
      }
    };
    document.addEventListener("keydown", onKey, true);
    return () => document.removeEventListener("keydown", onKey, true);
  }, [render, closing, onClose]);

  if (!render) return null;

  const contentVariant = variant === "content";

  return createPortal(
    <>
      {/* Scrim sits one named tier below the sheet (`z-60` < `z-90`) */}
      <div
        aria-hidden="true"
        className={cn(
          container || !overlayPanel ? "fixed" : "absolute",
          "inset-0 z-60 bg-scrim-modal backdrop-blur-scrim",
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
        inert={closing}
        className={cn(
          contentVariant
            ? "fixed inset-x-0 bottom-0 z-90 max-h-[85dvh] overflow-y-auto rounded-t-sheet bg-paper pb-safe text-ink shadow-pop"
            : cn(SHEET, "max-h-[85dvh] overflow-y-auto"),
          closing
            ? cn("pointer-events-none", contentVariant ? "animate-fade-out" : "animate-glass-out")
            : contentVariant
              ? "animate-fade-in"
              : "animate-glass-in",
          className,
        )}
      >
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
    </>,
    container ?? overlayPanel ?? document.body,
  );
}
