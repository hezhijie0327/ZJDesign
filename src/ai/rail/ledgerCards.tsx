// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { CircleHelp, NotebookPen } from "lucide-react";
import { Button } from "../../atoms/Button/Button.tsx";
import { CapMoreButton } from "../../elements/CapList/CapMoreButton.tsx";
import { Collapse } from "../../elements/Collapse/Collapse.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { RunHeader } from "../../matter/run/RunHeader.tsx";
import { cn } from "../../styles/cn.ts";
import { CHIP_ACCENT } from "../../styles/fragments.ts";
import { FactListItem, GapListItem, ledgerFactToItem, ledgerGapToItem } from "../ledgerItems.tsx";
import type { LedgerFact, LedgerGap } from "../types.ts";

export interface FindingsCardProps {
  findings: LedgerFact[];
  expanded: boolean;
  onToggleExpanded: (next: boolean) => void;
  onCiteN: (n: number) => void;
}

/** Right-rail findings module: transparent `RunHeader` (count = rendered
 *  findings) over shared flat `FactListItem` hairline cells (`SURFACE_CELL`,
 *  status/tag `Badge` chips carry revisions, dim without strike on superseded;
 *  line-through only on retracted text, never citation chips). */
export function FindingsCard({ findings, expanded, onToggleExpanded, onCiteN }: FindingsCardProps) {
  const t = useZjT();
  if (findings.length === 0) {
    return null;
  }
  const factsHidden = Math.max(0, findings.length - 4);
  const factView = [...findings.slice(-4)].reverse();
  const factExtra = [...findings.slice(0, Math.max(0, findings.length - 4))].reverse();
  const renderFact = (fact: LedgerFact) => (
    <FactListItem fact={ledgerFactToItem(fact)} key={fact.id} onCiteN={onCiteN} />
  );
  return (
    <section aria-label={t("ai_findings_card")} className="mb-5">
      <RunHeader count={findings.length} icon={NotebookPen} title={t("ai_findings_card")} />
      <ul className="mt-2.5 space-y-1.5 px-1">{factView.map(renderFact)}</ul>
      <Collapse
        className={expanded && factExtra.length > 0 ? "mt-1.5" : ""}
        open={expanded && factExtra.length > 0}
        unmountAfterHide
      >
        <ul className="space-y-1.5 px-1">{factExtra.map(renderFact)}</ul>
      </Collapse>
      {factsHidden > 0 ? (
        <div className="mt-2 flex justify-start px-1">
          <CapMoreButton expanded={expanded} hidden={factsHidden} onToggle={() => onToggleExpanded(!expanded)} />
        </div>
      ) : null}
    </section>
  );
}

export interface GapsCardProps {
  gaps: LedgerGap[];
  expanded: boolean;
  onToggleExpanded: (next: boolean) => void;
  onCiteN: (n: number) => void;
  onFollowup?: (gaps: { q: string }[]) => void;
}

/** Open-questions ledger module on shared `GapListItem` cards, with the
 *  follow-up action in `RunHeader`'s `trailing` slot (no wrapper flex hack). */
export function GapsCard({ gaps, expanded, onToggleExpanded, onCiteN, onFollowup }: GapsCardProps) {
  const t = useZjT();
  if (gaps.length === 0) {
    return null;
  }
  const openGaps = gaps.filter((gap) => gap.status === "open" && gap.q);
  const gapsHidden = Math.max(0, gaps.length - 4);
  const gapView = [...gaps.slice(-4)].reverse();
  const gapExtra = [...gaps.slice(0, Math.max(0, gaps.length - 4))].reverse();
  const renderGap = (gap: LedgerGap) => <GapListItem gap={ledgerGapToItem(gap)} key={gap.id} onCiteN={onCiteN} />;
  return (
    <section aria-label={t("ai_findings_gaps")} className="mb-5">
      <RunHeader
        count={gaps.length}
        icon={CircleHelp}
        title={t("ai_findings_gaps")}
        trailing={
          onFollowup && openGaps.length > 0 ? (
            <Button
              className={cn(CHIP_ACCENT, "ms-auto shrink-0")}
              onClick={() => onFollowup(openGaps.slice(-5).map((gap) => ({ q: gap.q })))}
              title={t("ai_gaps_followup")}
              variant="bare"
            >
              {t("ai_gaps_followup")}
            </Button>
          ) : undefined
        }
      />
      <ul className="mt-2.5 space-y-1.5 px-1">{gapView.map(renderGap)}</ul>
      <Collapse
        className={expanded && gapExtra.length > 0 ? "mt-1.5" : ""}
        open={expanded && gapExtra.length > 0}
        unmountAfterHide
      >
        <ul className="space-y-1.5 px-1">{gapExtra.map(renderGap)}</ul>
      </Collapse>
      {gapsHidden > 0 ? (
        <div className="mt-2 flex justify-start px-1">
          <CapMoreButton expanded={expanded} hidden={gapsHidden} onToggle={() => onToggleExpanded(!expanded)} />
        </div>
      ) : null}
    </section>
  );
}
