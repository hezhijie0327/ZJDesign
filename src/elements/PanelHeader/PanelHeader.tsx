import { X } from "lucide-react";
import type { ReactNode } from "react";

import { IconButton } from "../../atoms/IconButton/index.ts";
import { useZjT } from "../../i18n/index.ts";
import { CARD_TITLE_SM, cn, EYEBROW, PANEL_HEADER } from "../../styles/index.ts";

export interface PanelHeaderProps {
  /** Panel title (serif `CARD_TITLE_SM`). */
  title: ReactNode;
  /** Optional mono eyebrow above the title. */
  eyebrow?: ReactNode;
  /** Optional trailing slot before the close button. */
  actions?: ReactNode;
  /** When given, renders the header close button (`data-dialog-close`). */
  onClose?: () => void;
  /** Accessible label for the close button (defaults to package i18n). */
  closeLabel?: string;
  className?: string;
}

/** The shared settings-panel / sheet header: serif title on an opaque
 *  `bg-surface` strip (safe for `sticky top-0` inside scrolling Popovers and
 *  MobileSheets), optional eyebrow and trailing actions, and one `IconButton`
 *  close affordance carrying `data-dialog-close` for `useDialogFocus`. */
export function PanelHeader({ title, eyebrow, actions, onClose, closeLabel, className }: PanelHeaderProps) {
  const t = useZjT();
  return (
    <div className={cn(PANEL_HEADER, className)}>
      <div className="min-w-0">
        {eyebrow ? <p className={cn(EYEBROW, "mb-0.5")}>{eyebrow}</p> : null}
        <h2 className={CARD_TITLE_SM}>{title}</h2>
      </div>
      {actions || onClose ? (
        <div className="flex shrink-0 items-center gap-1">
          {actions}
          {onClose ? (
            <IconButton label={closeLabel ?? t("misc.close")} data-dialog-close="" onClick={onClose}>
              <X aria-hidden="true" className="size-4" />
            </IconButton>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
