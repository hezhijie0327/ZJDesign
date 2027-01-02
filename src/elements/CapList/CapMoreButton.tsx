// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Button } from "../../atoms/Button/Button.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import { CHIP_OUTLINE_SM, CHIP_OUTLINE_SM_IDLE, PRESS } from "../../styles/fragments.ts";

export interface CapMoreButtonProps {
  expanded: boolean;
  /** how many entries the cap hides — renders nothing at 0 */
  hidden: number;
  onToggle: () => void;
  labels?: { showMore?: string; showLess?: string };
  className?: string;
  title?: string;
}

/**
 * The family "show more / show less" disclosure button for capped vertical
 * lists (DecisionsCard's recipe, shared by every rail card and tool-body
 * list): one outline pill below the list, paired with a `Collapse` tail.
 * Inline chip-count expansions (`+N` on engine/tag rows) stay on `CapChip`.
 * Rides `<Button>` (no raw `<button>`).
 */
export function CapMoreButton({ expanded, hidden, onToggle, labels, className, title }: CapMoreButtonProps) {
  const t = useZjT();
  if (hidden <= 0) {
    return null;
  }
  return (
    <Button
      variant="bare"
      aria-expanded={expanded}
      className={cn(CHIP_OUTLINE_SM, CHIP_OUTLINE_SM_IDLE, PRESS, className)}
      onClick={onToggle}
      title={title}
      type="button"
    >
      {expanded ? (labels?.showLess ?? t("ai.decision.showLess")) : (labels?.showMore ?? t("ai.decision.showMore"))}
    </Button>
  );
}
