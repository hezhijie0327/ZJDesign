// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Check, CircleHelp, NotebookPen, Swords } from "lucide-react";
import { CapMoreButton } from "../../elements/CapList/index.ts";
import { Collapse } from "../../elements/Collapse/Collapse.tsx";
import { useZjT } from "../../i18n/index.ts";
import { RunHeader } from "../../matter/run/RunHeader.tsx";
import { CHIP_ACCENT, cn, PRESS } from "../../styles/index.ts";
import { InlineCiteText } from "../citeText.tsx";
import type { LedgerFact, LedgerGap } from "../types.ts";

/** Compact meta row hugging the fact card: status label, conflict chip and
    concept tags share one 12px chip line. */
function FactMeta({ fact }: { fact: LedgerFact }) {
  const t = useZjT();
  const conflict = fact.status === "active" && fact.conflict_with != null;
  const hasStatus = fact.status !== "active";
  if (!hasStatus && !conflict && !fact.tags?.length) {
    return null;
  }
  return (
    <span className="mt-1.5 flex flex-wrap items-center gap-1.5">
      {hasStatus ? (
        <span className="whitespace-nowrap text-xs text-ink-3">
          {fact.status === "retracted" ? t("ai_finding_retracted") : t("ai_finding_superseded")}
        </span>
      ) : null}
      {conflict ? (
        <span className="inline-flex items-center gap-1 rounded-full bg-warning-soft px-2 py-0.5 text-xs leading-4 font-medium text-warning">
          <Swords aria-hidden="true" className="size-3" />
          {t("ai_finding_conflict")}
        </span>
      ) : null}
      {fact.tags?.map((tag) => (
        <span
          className="inline-flex items-center rounded-full bg-surface-2 px-1.5 py-0.5 text-xs leading-4 text-ink-3"
          key={tag}
        >
          {tag}
        </span>
      ))}
    </span>
  );
}

/** Right-rail findings module: transparent RunHeader over ledger fact cards
    (active facts wear a gold accent start bar instead of a floating dot,
    retracted facts warn and strike, superseded facts dim). Newest-first,
    capped at four with the family `CapMoreButton` over a Collapse tail. */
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
    <li
      className={cn(
        "rounded-field border border-line/70 py-1.5 ps-2.5 pe-2.5 transition-colors dur-fast",
        fact.status === "active"
          ? "border-s-2 border-s-accent-strong"
          : fact.status === "retracted"
            ? "border-s-2 border-s-warning"
            : "bg-surface/60 border-s-2 border-s-line",
        fact.status !== "superseded" && "bg-surface",
      )}
      key={fact.id}
    >
      <div className="min-w-0">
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
      <ul className="mt-2.5 space-y-1.5 px-1">{factView.map(renderFact)}</ul>
      <Collapse
        className={expanded && factExtra.length > 0 ? "mt-1.5" : ""}
        open={expanded && factExtra.length > 0}
        unmountAfterHide
      >
        <ul className="space-y-1.5 px-1">{factExtra.map(renderFact)}</ul>
      </Collapse>
      <div className="mt-2 flex justify-start px-1">
        <CapMoreButton
          expanded={expanded}
          hidden={factsHidden}
          onToggle={() => {
            onToggleExpanded(!expanded);
          }}
        />
      </div>
    </section>
  );
}

/** Open-questions ledger module — same gold start-bar card grammar as the
 *  record_findings tool body: open gap question over its rationale (`why`),
 *  settled gaps with a check and their close-out. */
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
    <li
      className={cn(
        "rounded-field border border-line/70 py-2 ps-2.5 pe-2.5 transition-colors dur-fast",
        gap.status === "open" ? "border-s-2 border-s-accent-strong bg-surface" : "bg-surface/70",
      )}
      key={gap.id}
    >
      {gap.status === "open" ? (
        <div className="min-w-0">
          <p className="break-words text-xs font-medium leading-5 text-ink" dir="auto">
            {gap.q}
          </p>
          {gap.why ? (
            <p className="mt-0.5 break-words text-xs leading-relaxed text-ink-3" dir="auto">
              {gap.why}
            </p>
          ) : null}
        </div>
      ) : (
        <div className="flex min-w-0 items-start gap-2">
          <Check aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-ok" />
          <div className="min-w-0 flex-1 text-xs leading-5">
            <span className="break-words text-ink-3" dir="auto">
              {gap.q}
            </span>
            {gap.close_as ? (
              <InlineCiteText inline className="text-xs leading-5 text-ink-3" onCiteN={onCiteN} text={gap.close_as} />
            ) : null}
          </div>
        </div>
      )}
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
      <ul className="mt-2.5 space-y-1.5 px-1">{gapView.map(renderGap)}</ul>
      <Collapse
        className={expanded && gapExtra.length > 0 ? "mt-1.5" : ""}
        open={expanded && gapExtra.length > 0}
        unmountAfterHide
      >
        <ul className="space-y-1.5 px-1">{gapExtra.map(renderGap)}</ul>
      </Collapse>
      <div className="mt-2 flex justify-start px-1">
        <CapMoreButton
          expanded={expanded}
          hidden={gapsHidden}
          onToggle={() => {
            onToggleExpanded(!expanded);
          }}
        />
      </div>
    </section>
  );
}
