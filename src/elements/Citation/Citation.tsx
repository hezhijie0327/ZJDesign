import type { FocusEventHandler, MouseEventHandler, MouseEvent as ReactMouseEvent } from "react";

import { useZjT } from "../../i18n/index.ts";
import { CITE_CHIP, CITE_CHIP_HOVER, CITE_CHIP_PHANTOM, cn } from "../../styles/index.ts";

export interface CitationProps {
  /** The [n] source number */
  n: number;
  /** Click (locate the source rail row); absent renders the phantom chip */
  onClick?: (event: ReactMouseEvent<HTMLButtonElement>) => void;
  className?: string;
  /** Optional hover/focus passthroughs for preview-popover composition */
  onMouseEnter?: MouseEventHandler<HTMLElement>;
  onMouseLeave?: MouseEventHandler<HTMLElement>;
  onFocus?: FocusEventHandler<HTMLElement>;
  onBlur?: FocusEventHandler<HTMLElement>;
}

/** Citation: the [n] source chip (CITE_CHIP language) — clickable when the
 *  source exists, phantom-muted otherwise. */
export function Citation({ n, onClick, className, onMouseEnter, onMouseLeave, onFocus, onBlur }: CitationProps) {
  const t = useZjT();
  const hoverProps = { onBlur, onFocus, onMouseEnter, onMouseLeave };
  if (!onClick) {
    return (
      <span aria-label={t("source")} className={cn(CITE_CHIP_PHANTOM, className)} {...hoverProps}>
        {n}
      </span>
    );
  }
  return (
    <button
      aria-label={t("citation.goto_source", { n })}
      className={cn(CITE_CHIP, CITE_CHIP_HOVER, className)}
      onClick={onClick}
      type="button"
      {...hoverProps}
    >
      {n}
    </button>
  );
}
