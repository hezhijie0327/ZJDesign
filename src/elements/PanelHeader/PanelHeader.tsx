import { X } from "lucide-react";
import type { ReactNode } from "react";

import { IconButton } from "../../atoms/IconButton/IconButton.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import { CARD_TITLE_SM, EYEBROW, PANEL_HEADER } from "../../styles/fragments.ts";

export interface PanelHeaderProps {
  /** Panel title (serif `CARD_TITLE_SM`). */
  title: ReactNode;
  /** Leading slot before the title block (avatar, back chevron, icon) */
  leading?: ReactNode;
  /** Optional mono eyebrow above the title. */
  eyebrow?: ReactNode;
  /** Optional muted line below the title */
  subtitle?: ReactNode;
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
export function PanelHeader({
  title,
  leading,
  eyebrow,
  subtitle,
  actions,
  onClose,
  closeLabel,
  className,
}: PanelHeaderProps) {
  const t = useZjT();
  return (
    <div className={cn(PANEL_HEADER, "flex-wrap", className)}>
      <div className="flex min-w-28 flex-1 items-center gap-3">
        {leading ? <div className="shrink-0">{leading}</div> : null}
        <div className="min-w-0 flex-1">
          {eyebrow ? <p className={cn(EYEBROW, "mb-0.5 truncate")}>{eyebrow}</p> : null}
          <h2 className={cn(CARD_TITLE_SM, "truncate")}>{title}</h2>
          {subtitle ? <p className="mt-0.5 truncate text-xs text-ink-3">{subtitle}</p> : null}
        </div>
      </div>
      {actions || onClose ? (
        <div className="ms-auto flex shrink-0 items-center gap-1">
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
