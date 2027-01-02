import { ChevronLeft } from "lucide-react";

import { Button } from "../../atoms/Button/Button.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import { CHIP_OUTLINE_SM, CHIP_OUTLINE_SM_IDLE, PRESS } from "../../styles/fragments.ts";

/** The cap-chip recipe (the 12px meta-row toggle tier): the CHIP_OUTLINE_SM
 *  chip with its idle colors plus the meta-row placement — the fragment the
 *  callers pass back in, so the "+N ⇄ ‹ show less" toggle never drifts off
 *  the chip family again. */
export const CAP_CHIP_CLASS = cn(CHIP_OUTLINE_SM, CHIP_OUTLINE_SM_IDLE, "mt-2 ms-1 px-2 hover:text-ink", PRESS);

export interface CapChipProps {
  className?: string;
  expanded: boolean;
  /** how many entries the cap hides — the chip renders nothing at 0 */
  hidden: number;
  onToggle: () => void;
  title?: string;
}

/**
 * The one "+N ⇄ ‹ show less" chip for cap-and-expand rows (engines lines,
 * package/paper tags, weather sources) — pairs with `useCapExpand`, which
 * owns the visibility state machine while callers render their own chips.
 * Pass the chip classes; the expanded branch keeps them so the toggle never
 * changes shape mid-row. Rides `<Button>` (no raw `<button>`).
 */
export function CapChip({ className, expanded, hidden, onToggle, title }: CapChipProps) {
  const t = useZjT();
  if (hidden <= 0) {
    return null;
  }
  return (
    <Button
      variant="bare"
      aria-expanded={expanded}
      className={className ?? CAP_CHIP_CLASS}
      onClick={onToggle}
      title={title}
      type="button"
    >
      {expanded ? (
        <>
          <ChevronLeft aria-hidden="true" className="size-3 shrink-0 rtl:-scale-x-100" />
          {t("misc.collapse")}
        </>
      ) : (
        `+${hidden}`
      )}
    </Button>
  );
}
