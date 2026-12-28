import { X } from "lucide-react";
import { type ReactNode, type Ref, useCallback, useState } from "react";

import { IconButton } from "../../atoms/IconButton/IconButton.tsx";
import { useDialogFocus } from "../../hooks/useDialogFocus.ts";
import { useExitPresence } from "../../hooks/useExitPresence.ts";
import { useScrollLock } from "../../hooks/useScrollLock.ts";
import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import { OverlayPanelContext } from "./overlayPanel.ts";

export interface DrawerProps {
  /** The slide-in panel's title (rendered in the header row) */
  title: string;
  onClose: () => void;
  /** Controlled open state (drives internal exit presence); omit to keep the
   *  legacy host-mounted mode where the host keeps the drawer mounted through
   *  its exit window and passes `closing` */
  open?: boolean;
  /** True while the exit animation plays — switches the slide/fade classes */
  closing?: boolean;
  /** Opt-out dismissal (default true; false swallows Escape and disables scrim click) */
  dismissible?: boolean;
  /** Ref for the inner `role="dialog"` panel element */
  ref?: Ref<HTMLDivElement>;
  /** Panel width classes (default max-w-3xl full-width rail) */
  className?: string;
  /** Accessible label for the dialog (defaults to the title) */
  label?: string;
  /** The close buttons' accessible label */
  closeLabel?: string;
  children: ReactNode;
}

/** The family slide-in drawer: paper rail (`bg-bg`, `shadow-pop`) on the
 *  inline-end edge, `--drawer-shift` RTL-aware slide (`slide-in-inline` /
 *  `slide-out-inline`), `bg-scrim-modal` veil, z-60 tier. `role="dialog"`
 *  lives on the inner panel (never the full-screen scrim wrapper), Escape and
 *  Tab trapping ride `useDialogFocus` (the shared overlay stack), and dialogs
 *  rendered in its React tree portal into `data-zjs-overlay-panel`. */
export function Drawer({
  title,
  onClose,
  open,
  closing = false,
  dismissible = true,
  ref,
  className,
  label,
  closeLabel,
  children,
}: DrawerProps) {
  const t = useZjT();
  const closeText = closeLabel ?? t("misc.close");
  const presence = useExitPresence(open ?? true);
  const render = open !== undefined ? presence.render : true;
  const isClosing = Boolean(closing) || (open !== undefined && presence.closing);
  const active = render && !isClosing;
  const [panelNode, setPanelNode] = useState<HTMLDivElement | null>(null);
  const escapeClose = dismissible && onClose ? () => onClose() : undefined;
  const focusRef = useDialogFocus<HTMLDivElement>(active, {
    onEscape: escapeClose,
    escapeEnabled: true,
  });
  useScrollLock(active);

  const setPanelRef = useCallback(
    (node: HTMLDivElement | null) => {
      focusRef.current = node;
      setPanelNode(node);
      if (typeof ref === "function") {
        ref(node);
      } else if (ref) {
        (ref as { current: HTMLDivElement | null }).current = node;
      }
    },
    [focusRef, ref],
  );

  if (!render) return null;

  return (
    <div
      className={cn("fixed inset-0 z-60", isClosing && "pointer-events-none")}
      inert={isClosing || undefined}
      role="presentation"
    >
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0 bg-scrim-modal backdrop-blur-scrim",
          isClosing ? "animate-fade-out" : "animate-fade-in",
        )}
        onMouseDown={(event) => {
          if (dismissible && onClose && !isClosing && event.target === event.currentTarget) {
            onClose();
          }
        }}
        role="presentation"
      />
      <div
        aria-label={label ?? title}
        aria-modal="true"
        className={cn(
          "absolute inset-y-0 end-0 flex w-full max-w-3xl flex-col border-s border-line bg-bg shadow-pop outline-none",
          isClosing ? "animate-slide-out-inline" : "animate-slide-in-inline",
          className,
        )}
        data-zjs-overlay-panel=""
        ref={setPanelRef}
        role="dialog"
        tabIndex={-1}
      >
        <OverlayPanelContext.Provider value={panelNode}>
          <div className="flex items-center justify-between border-b border-line px-5 py-3">
            <h2 className="font-serif text-lg font-semibold tracking-editorial text-ink">{title}</h2>
            <IconButton label={closeText} data-dialog-close="" onClick={onClose}>
              <X aria-hidden="true" className="size-4.5" />
            </IconButton>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto px-5 pt-4 pb-5" data-zjs-scroller="">
            {children}
          </div>
        </OverlayPanelContext.Provider>
      </div>
    </div>
  );
}
