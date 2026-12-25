// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { useZjT } from "../../i18n/index.ts";
import { CHIP_OUTLINE_SM, CHIP_OUTLINE_SM_IDLE, cn } from "../../styles/index.ts";

/**
 * The family "show more / show less" disclosure button for capped vertical
 * lists (DecisionsCard's recipe, shared by every rail card and tool-body
 * list): one outline pill below the list, paired with a `Collapse` tail.
 * Inline chip-count expansions (`+N` on engine/tag rows) stay on `CapChip`.
 */
export function CapMoreButton({
  expanded,
  hidden,
  onToggle,
  labels,
  className,
  title,
}: {
  expanded: boolean;
  /** how many entries the cap hides — renders nothing at 0 */
  hidden: number;
  onToggle: () => void;
  labels?: { showMore?: string; showLess?: string };
  className?: string;
  title?: string;
}) {
  const t = useZjT();
  if (hidden <= 0) {
    return null;
  }
  return (
    <button
      aria-expanded={expanded}
      className={cn(CHIP_OUTLINE_SM, CHIP_OUTLINE_SM_IDLE, className)}
      onClick={onToggle}
      title={title}
      type="button"
    >
      {expanded ? (labels?.showLess ?? t("ai.decision.showLess")) : (labels?.showMore ?? t("ai.decision.showMore"))}
    </button>
  );
}
