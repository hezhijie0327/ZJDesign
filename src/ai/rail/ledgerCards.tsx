// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Check, CircleAlert, CircleHelp, NotebookPen, Swords } from "lucide-react";
import { CAP_CHIP_CLASS, CapChip, Collapse, RunHeader } from "../../components/index.ts";
import { useZjT } from "../../i18n/index.ts";
import { CHIP_ACCENT, cn, PRESS } from "../../styles/index.ts";
import { InlineCiteText } from "../citeText.tsx";
import type { LedgerFact, LedgerGap } from "../types.ts";

/** Compact meta row hugging the fact text: status label, conflict chip and
    concept tags share ONE 11px (text-chip) line instead of stacked blocks. */
function FactMeta({ fact }: { fact: LedgerFact }) {
  const t = useZjT();
  const conflict = fact.status === "active" && fact.conflict_with != null;
  const hasStatus = fact.status !== "active";
  if (!hasStatus && !conflict && !fact.tags?.length) {
    return null;
  }
  return (
    <span className="mt-1 flex flex-wrap items-center gap-1">
      {hasStatus ? (
        <span className="whitespace-nowrap text-chip text-ink-3">
          {fact.status === "retracted" ? t("ai_finding_retracted") : t("ai_finding_superseded")}
        </span>
      ) : null}
      {conflict ? (
        <span className="inline-flex items-center gap-0.5 rounded-full bg-warning-soft px-1.5 text-chip leading-4 font-medium text-warning">
          <Swords aria-hidden="true" className="size-2.5" />
          {t("ai_finding_conflict")}
        </span>
      ) : null}
      {fact.tags?.map((tag) => (
        <span
          className="inline-flex items-center rounded-full bg-surface-2/80 px-1.5 text-chip leading-4 text-ink-3"
          key={tag}
        >
          {tag}
        </span>
      ))}
    </span>
  );
}

/** Right-rail module: transparent ground, no outer border or card fill —
    RunHeader over a hairline-separated list. Plain inline flow (no
    `Snippet`'s 3.25em min-height or toggle spacer) so short facts stay short. */
export function FindingsCard({
  findings,
  expanded,
  onToggleExpanded,
  onCiteN,
}: {
  findings: LedgerFact[];
  expanded: boolean;
  onToggleExpanded: (next: boolean) => void;
  onCiteN: (n: number) => void;
}) {
  const t = useZjT();
  if (findings.length === 0) {
    return null;
  }
  const active = findings.filter((fact) => fact.status === "active");
  const factsHidden = Math.max(0, findings.length - 4);
  const factView = [...findings.slice(-4)].reverse();
  const factExtra = [...findings.slice(0, Math.max(0, findings.length - 4))].reverse();

  const renderFact = (fact: LedgerFact) => (
    <li className="flex items-start gap-2 py-1.5 first:pt-1 last:pb-0" key={fact.id}>
      {fact.status === "active" ? (
        <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent-strong" />
      ) : fact.status === "retracted" ? (
        <CircleAlert aria-hidden="true" className="mt-0.5 size-3 shrink-0 text-warning" />
      ) : (
        <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-ink-3/40" />
      )}
      <div className="min-w-0 flex-1">
        <InlineCiteText
          className={cn(
            "text-xs leading-5",
            fact.status === "active" ? "text-ink-2" : "text-ink-3 line-through decoration-ink-3/50",
          )}
          onCiteN={onCiteN}
          text={fact.text}
        />
        <FactMeta fact={fact} />
      </div>
    </li>
  );

  return (
    <section aria-label={t("ai_findings_card")} className="mb-5">
      <RunHeader count={active.length} icon={NotebookPen} title={t("ai_findings_card")} />
      <ul className="mt-2 divide-y divide-line/50">{factView.map(renderFact)}</ul>
      <Collapse className={expanded && factExtra.length > 0 ? "mt-0" : ""} open={expanded && factExtra.length > 0}>
        <ul className="divide-y divide-line/50 border-t border-line/50">{factExtra.map(renderFact)}</ul>
      </Collapse>
      <CapChip
        className={CAP_CHIP_CLASS}
        expanded={expanded}
        hidden={factsHidden}
        onToggle={() => {
          onToggleExpanded(!expanded);
        }}
      />
    </section>
  );
}

/** Open-questions ledger module — same transparent, compact row grammar. */
export function GapsCard({
  gaps,
  expanded,
  onToggleExpanded,
  onCiteN,
  onFollowup,
}: {
  gaps: LedgerGap[];
  expanded: boolean;
  onToggleExpanded: (next: boolean) => void;
  onCiteN: (n: number) => void;
  onFollowup?: (gaps: { q: string }[]) => void;
}) {
  const t = useZjT();
  if (gaps.length === 0) {
    return null;
  }
  const openGaps = gaps.filter((gap) => gap.status === "open" && gap.q);
  const gapsHidden = Math.max(0, gaps.length - 4);
  const gapView = [...gaps.slice(-4)].reverse();
  const gapExtra = [...gaps.slice(0, Math.max(0, gaps.length - 4))].reverse();

  const renderGap = (gap: LedgerGap) => (
    <li className="flex items-start gap-2 py-1.5 first:pt-1 last:pb-0" key={gap.id}>
      {gap.status === "open" ? (
        <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent-strong" />
      ) : (
        <Check aria-hidden="true" className="mt-1 size-3 shrink-0 text-ok" />
      )}
      <div className="min-w-0 flex-1 text-xs leading-5">
        <span className={cn("break-words", gap.status === "open" ? "text-ink-2" : "text-ink-3")}>{gap.q}</span>
        {gap.status === "closed" && gap.close_as ? (
          <span className="text-ink-3">
            {" "}
            <InlineCiteText inline className="text-xs leading-5 text-ink-3" onCiteN={onCiteN} text={gap.close_as} />
          </span>
        ) : null}
      </div>
    </li>
  );

  return (
    <section aria-label={t("ai_findings_gaps")} className="mb-5">
      <div className="flex items-center gap-2">
        <div className="min-w-0 flex-1">
          <RunHeader count={gaps.length} icon={CircleHelp} title={t("ai_findings_gaps")} />
        </div>
        {onFollowup && openGaps.length > 0 ? (
          <button
            className={cn(CHIP_ACCENT, PRESS, "shrink-0")}
            onClick={() => {
              onFollowup(openGaps.slice(-5).map((gap) => ({ q: gap.q })));
            }}
            title={t("ai_gaps_followup")}
            type="button"
          >
            {t("ai_gaps_followup")}
          </button>
        ) : null}
      </div>
      <ul className="mt-2 divide-y divide-line/50">{gapView.map(renderGap)}</ul>
      <Collapse className={expanded && gapExtra.length > 0 ? "mt-0" : ""} open={expanded && gapExtra.length > 0}>
        <ul className="divide-y divide-line/50 border-t border-line/50">{gapExtra.map(renderGap)}</ul>
      </Collapse>
      <CapChip
        className={CAP_CHIP_CLASS}
        expanded={expanded}
        hidden={gapsHidden}
        onToggle={() => {
          onToggleExpanded(!expanded);
        }}
      />
    </section>
  );
}
