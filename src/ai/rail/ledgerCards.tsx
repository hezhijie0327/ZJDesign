// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Check, CircleAlert, CircleHelp, NotebookPen, Swords } from "lucide-react";
import type { KeyboardEvent as ReactKeyboardEvent } from "react";
import { CAP_CHIP_CLASS, CapChip, Collapse, RunHeader, Snippet } from "../../components/index.ts";
import { asAiTranslate, useZjT } from "../../i18n/index.ts";
import { inlineMdHtml } from "../../markdown/index.ts";
import { CARD, CHIP_ACCENT, CHIP_TOUCH, CITE_CHIP, CITE_CHIP_HOVER, cn, PRESS } from "../../styles/index.ts";
import type { AiTranslate, LedgerFact, LedgerGap } from "../types.ts";

/** Collapsed run-title preview: three lines of text-3xl/leading-tight
    (30px × 1.25 ≈ 37.5px).  Matches the boot ghost's `line-clamp-3` and the
    static skeleton's `.zjs-boot-ai-title` clamp so the handover never
    shifts; deep-research briefs pasted as prompts read as a preview +
    expand chip instead of wall-to-wall 30px text. */

function factHtml(text: string, t: AiTranslate): string {
  return inlineMdHtml(text).replace(/\[(\d{1,3})\]/g, (_mark: string, n: string) => {
    const num = Number(n);
    if (!(num > 0)) {
      return `[${n}]`;
    }
    return (
      `<button type="button" data-cite-n="${num}" title="${t("source")}"` +
      ` class="${cn(CITE_CHIP, CITE_CHIP_HOVER)}">[${num}]</button>`
    );
  });
}

/** One fact's meta tail: a retracted/superseded fact's status label, an
    active fact's CONFLICT FLAG as a warning chip with visible text (the
    old icon-only badge hid its meaning behind a hover tooltip), then the
    fact's concept tags (the findings tool's tags field) — one wrapping
    meta row at the 12px chip tier, identical in both list partitions. */
function FactMeta({ fact }: { fact: LedgerFact }) {
  const t = useZjT();
  const conflict = fact.status === "active" && fact.conflict_with != null;
  return (
    <>
      {fact.status !== "active" ? (
        <span className="ms-1.5 whitespace-nowrap text-xs text-ink-3">
          {fact.status === "retracted" ? t("ai_finding_retracted") : t("ai_finding_superseded")}
        </span>
      ) : null}
      {conflict || fact.tags?.length ? (
        <span className="mt-1 flex flex-wrap items-center gap-1 text-xs text-ink-3">
          {conflict ? (
            <span className={cn(CHIP_TOUCH, "bg-warning-soft font-medium text-warning")}>
              <Swords aria-hidden="true" className="size-3" />
              {t("ai_finding_conflict")}
            </span>
          ) : null}
          {fact.tags?.map((tag) => (
            <span className={CHIP_TOUCH} key={tag}>
              {tag}
            </span>
          ))}
        </span>
      ) : null}
    </>
  );
}

/** One gap's snippet html: the question, and a CLOSED gap's settlement as
    a muted tail -- both with the same [n] chip rendering as a fact. */
function gapHtml(gap: LedgerGap, t: AiTranslate): string {
  const tail =
    gap.status === "closed" && gap.close_as ? ` <span class="text-ink-3">${factHtml(gap.close_as, t)}</span>` : "";
  return factHtml(gap.q, t) + tail;
}

/** The [n]-chip click delegation shared by every ledger row (the chips
    live INSIDE the snippet html, so the wrapper catches them). */
function citeHandlers(onCiteN: (n: number) => void) {
  const locate = (event: { target: EventTarget | null }) => {
    const chip = (event.target as HTMLElement).closest("[data-cite-n]");
    if (chip) {
      onCiteN(Number(chip.getAttribute("data-cite-n")));
    }
  };
  return {
    onClick: locate,
    onKeyDown: (event: ReactKeyboardEvent) => {
      if (event.key === "Enter") {
        locate(event);
      }
    },
  };
}

/** The BELIEF LEDGER card (Findings): what the sources ESTABLISHED --
    active facts carry the accent dot, superseded stay struck, retracted
    ones drop their claim; each fact renders through the SAME measured
    clamp-and-reveal with inline [n] chip buttons, NEWEST-FIRST, capped
    at four. */
export function FindingsCard({
  findings,
  expanded,
  onToggleExpanded,
  onCiteN,
}: {
  findings: LedgerFact[];
  /** CONTROLLED cap state (a [n] click expands it; the chip may fold) */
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
  // the newest four lead; the OLDER tail sits inside a Collapse so the
  // +N reveal (and the collapse) plays as a height animation
  const factView = [...findings.slice(-4)].reverse();
  const factExtra = [...findings.slice(0, Math.max(0, findings.length - 4))].reverse();
  return (
    <section aria-label={t("ai_findings_card")} className={cn(CARD, "mb-5 p-3")}>
      <RunHeader count={active.length} icon={NotebookPen} title={t("ai_findings_card")} />
      <ul className="mt-3 divide-y divide-line/70">
        {factView.map((fact) => (
          <li className="flex items-start gap-2 py-2 first:pt-1 last:pb-0" key={fact.id}>
            {fact.status === "active" ? (
              <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent-strong" />
            ) : fact.status === "retracted" ? (
              <CircleAlert aria-hidden="true" className="mt-0.5 size-3 shrink-0 text-warning" />
            ) : (
              <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-ink-3/40" />
            )}
            <div className="min-w-0 flex-1">
              <div {...citeHandlers(onCiteN)}>
                <Snippet
                  className={fact.status === "active" ? "" : "text-ink-3 line-through decoration-ink-3/60"}
                  contentHtml={factHtml(fact.text, asAiTranslate(t))}
                  textClass="text-control leading-relaxed text-ink-2"
                />
              </div>
              <FactMeta fact={fact} />
            </div>
          </li>
        ))}
      </ul>
      <Collapse className={expanded && factExtra.length > 0 ? "mt-2" : ""} open={expanded && factExtra.length > 0}>
        <ul className="divide-y divide-line/70 border-t border-line/70 pt-2">
          {factExtra.map((fact) => (
            <li className="flex items-start gap-2 py-2 first:pt-1 last:pb-0" key={fact.id}>
              {fact.status === "active" ? (
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent-strong" />
              ) : fact.status === "retracted" ? (
                <CircleAlert aria-hidden="true" className="mt-0.5 size-3 shrink-0 text-warning" />
              ) : (
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-ink-3/40" />
              )}
              <div className="min-w-0 flex-1">
                <div {...citeHandlers(onCiteN)}>
                  <Snippet
                    className={fact.status === "active" ? "" : "text-ink-3 line-through decoration-ink-3/60"}
                    contentHtml={factHtml(fact.text, asAiTranslate(t))}
                    textClass="text-control leading-relaxed text-ink-2"
                  />
                </div>
                <FactMeta fact={fact} />
              </div>
            </li>
          ))}
        </ul>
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

/** The OPEN QUESTIONS card (open gaps): the ledger's gap partition as its
    own section beside the findings -- an open gap is a colored dot (an
    owed question, not an achievement), a closed one settles as a check
    with its answer as a muted tail.  The SAME row machinery as a fact:
    [n] chip buttons + the measured clamp-and-reveal, newest first,
    capped at four; the header counts the CARD'S rows (the per-row dot /
    check already tells open from settled). */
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
  /** the gap-driven follow-up: launch a research run on the open gaps
      (the host composes the message; absent on surfaces without a
      composer) */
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
  return (
    <section aria-label={t("ai_findings_gaps")} className={cn(CARD, "mb-5 p-3")}>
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
      <ul className="mt-3 divide-y divide-line/70">
        {gapView.map((gap) => (
          <li className="flex items-start gap-2 py-2 first:pt-1 last:pb-0" key={gap.id}>
            {gap.status === "open" ? (
              <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent-strong" />
            ) : (
              <Check aria-hidden="true" className="mt-0.5 size-3 shrink-0 text-ok" />
            )}
            <div className="min-w-0 flex-1" {...citeHandlers(onCiteN)}>
              <Snippet
                contentHtml={gapHtml(gap, asAiTranslate(t))}
                textClass={`text-control leading-relaxed ${gap.status === "open" ? "text-ink" : "text-ink-3"}`}
              />
            </div>
          </li>
        ))}
      </ul>
      <Collapse className={expanded && gapExtra.length > 0 ? "mt-2" : ""} open={expanded && gapExtra.length > 0}>
        <ul className="divide-y divide-line/70 border-t border-line/70 pt-2">
          {gapExtra.map((gap) => (
            <li className="flex items-start gap-2 py-2 first:pt-1 last:pb-0" key={gap.id}>
              {gap.status === "open" ? (
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent-strong" />
              ) : (
                <Check aria-hidden="true" className="mt-0.5 size-3 shrink-0 text-ok" />
              )}
              <div className="min-w-0 flex-1" {...citeHandlers(onCiteN)}>
                <Snippet
                  contentHtml={gapHtml(gap, asAiTranslate(t))}
                  textClass={`text-control leading-relaxed ${gap.status === "open" ? "text-ink" : "text-ink-3"}`}
                />
              </div>
            </li>
          ))}
        </ul>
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
