import { X } from "lucide-react";
import { type ReactNode, type RefObject, useState } from "react";

import { useScrollLock } from "../../hooks/index.ts";
import { useZjT } from "../../i18n/index.ts";
import { cn, ICON_BTN } from "../../styles/index.ts";
import { OverlayPanelContext } from "./overlayPanel.ts";

export interface DrawerProps {
  /** The slide-in panel's title (rendered in the header row) */
  title: string;
  onClose: () => void;
  /** True while the exit animation plays — switches the slide/fade classes */
  closing?: boolean;
  /** Ref for the panel element */
  ref?: RefObject<HTMLDivElement | null>;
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
 *  `slide-out-inline`), `bg-scrim-modal` veil, z-60 tier. */
export function Drawer({ title, onClose, closing = false, ref, className, label, closeLabel, children }: DrawerProps) {
  const t = useZjT();
  const closeText = closeLabel ?? t("misc.close");
  const [panel, setPanel] = useState<HTMLElement | null>(null);
  useScrollLock(!closing);
  return (
    <div
      aria-label={label ?? title}
      aria-modal="true"
      className={cn("fixed inset-0 z-60", closing && "pointer-events-none")}
      inert={closing}
      ref={ref}
      role="dialog"
      tabIndex={-1}
    >
      <button
        aria-label={closeText}
        className={cn(
          "absolute inset-0 cursor-default bg-scrim-modal backdrop-blur-scrim",
          closing ? "animate-fade-out" : "animate-fade-in",
        )}
        onClick={onClose}
        tabIndex={-1}
        type="button"
      />
      <OverlayPanelContext.Provider value={panel}>
        <div
          className={cn(
            "absolute inset-y-0 end-0 flex w-full max-w-3xl flex-col border-s border-line bg-bg shadow-pop",
            closing ? "animate-slide-out-inline" : "animate-slide-in-inline",
            className,
          )}
          data-zjs-overlay-panel=""
          ref={setPanel}
        >
          <div className="flex items-center justify-between border-b border-line px-5 py-3">
            <h2 className="font-serif text-lg font-semibold tracking-editorial text-ink">{title}</h2>
            <button aria-label={closeText} className={ICON_BTN} data-dialog-close="" onClick={onClose} type="button">
              <X className="size-4.5" />
            </button>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto px-5 pt-4 pb-5">{children}</div>
        </div>
      </OverlayPanelContext.Provider>
    </div>
  );
}
