import { X } from "lucide-react";
import { type ReactNode, type RefObject, useState } from "react";

import { useZjT } from "../../i18n/index.ts";
import { cn, ICON_BTN } from "../../styles/index.ts";
import { OverlayPanelContext } from "./overlayPanel.ts";

export interface DrawerProps {
  /** The slide-in panel's title (rendered in the header row) */
  title: string;
  onClose: () => void;
  /** True while the exit animation plays — switches the slide/fade classes */
  closing?: boolean;
  /** Ref for the panel element: the host's focus trap (useDialogFocus) and
   *  Escape handling attach here. Give the host `[data-dialog-close]` on a
   *  child or let the drawer's own close button take it. */
  ref?: RefObject<HTMLDivElement | null>;
  /** Panel width classes (default max-w-3xl full-width rail) */
  className?: string;
  /** Accessible label for the dialog (defaults to the title) */
  label?: string;
  /** The close buttons' accessible label (defaults: the catalog's Close) */
  closeLabel?: string;
  children: ReactNode;
}

/** The family slide-in drawer (the ZJSearch overlay panel chrome,
 *  family-wide): right-side rail over a fading backdrop — header with the
 *  title and close affordance, scrollable content column. The panel rides
 *  `data-zjs-overlay-panel` so hosts can anchor floating feedback inside
 *  it. Data plumbing (fetch/route) stays with the host; this is the chrome
 *  and the enter/exit animation contract only. */
export function Drawer({ title, onClose, closing = false, ref, className, label, closeLabel, children }: DrawerProps) {
  const t = useZjT();
  const closeText = closeLabel ?? t("misc.close");
  // the panel element is the portal host for dialogs rendered inside the
  // drawer's tree (Modal reads it from the context): dialogs then cover and
  // center on the drawer instead of the viewport's far side
  const [panel, setPanel] = useState<HTMLElement | null>(null);
  return (
    <div
      aria-label={label ?? title}
      aria-modal="true"
      className="fixed inset-0 z-[60]"
      ref={ref}
      role="dialog"
      tabIndex={-1}
    >
      <button
        aria-label={closeText}
        className={cn("absolute inset-0 cursor-default bg-scrim/60", closing ? "animate-fade-out" : "animate-fade-in")}
        onClick={onClose}
        type="button"
      />
      {/* data-zjs-overlay-panel: hosts anchor floating feedback here so pills
          center in the drawer instead of the viewport (the entrance
          animation's residual transform contains `fixed`) */}
      <OverlayPanelContext.Provider value={panel}>
        <div
          className={cn(
            "absolute inset-y-0 end-0 flex w-full max-w-3xl flex-col bg-bg shadow-pop",
            closing ? "animate-slide-out-right" : "animate-slide-in-right",
            className,
          )}
          data-zjs-overlay-panel=""
          ref={setPanel}
        >
          <div className="flex items-center justify-between border-b border-line px-5 py-3">
            <h2 className="text-lg font-semibold text-ink">{title}</h2>
            <button aria-label={closeText} className={ICON_BTN} data-dialog-close="" onClick={onClose} type="button">
              <X className="size-4.5" />
            </button>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto pt-4">{children}</div>
        </div>
      </OverlayPanelContext.Provider>
    </div>
  );
}
