import { ChevronLeft } from "lucide-react";

import { useZjT } from "../../i18n/index.ts";
import { CHIP_OUTLINE_SM, CHIP_OUTLINE_SM_IDLE, cn } from "../../styles/index.ts";

/** The cap-chip recipe (the 12px meta-row toggle tier): the CHIP_OUTLINE_SM
 *  chip with its idle colors plus the meta-row placement — the fragment the
 *  callers pass back in, so the "+N ⇄ ‹ show less" toggle never drifts off
 *  the chip family again. */
export const CAP_CHIP_CLASS = cn(CHIP_OUTLINE_SM, CHIP_OUTLINE_SM_IDLE, "mt-2 ms-1 px-2 hover:text-ink");

/**
 * The one "+N ⇄ ‹ show less" chip for cap-and-expand rows (engines lines,
 * package/paper tags, weather sources) — pairs with `useCapExpand`, which
 * owns the visibility state machine while callers render their own chips.
 * Pass the chip classes; the expanded branch keeps them so the toggle never
 * changes shape mid-row.
 */
export function CapChip({
  className,
  expanded,
  hidden,
  onToggle,
  title,
}: {
  className: string;
  expanded: boolean;
  /** how many entries the cap hides — the chip renders nothing at 0 */
  hidden: number;
  onToggle: () => void;
  title?: string;
}) {
  const t = useZjT();
  if (hidden <= 0) {
    return null;
  }
  return (
    <button aria-expanded={expanded} className={className} onClick={onToggle} title={title} type="button">
      {expanded ? (
        <>
          <ChevronLeft className="size-3 shrink-0" />
          {t("misc.collapse")}
        </>
      ) : (
        `+${hidden}`
      )}
    </button>
  );
}
