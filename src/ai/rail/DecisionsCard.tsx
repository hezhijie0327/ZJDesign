// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { ChevronDown, CircleHelp, ImageOff, Scale } from "lucide-react";
import { useState } from "react";
import { CapList, Collapse, Meter, RunHeader } from "../../components/index.ts";
import { useImgFallback } from "../../hooks/index.ts";
import { useZjT } from "../../i18n/index.ts";
import { formatMs, formatScore } from "../../lib/format.ts";
import type { AiDecision } from "../types.ts";

const PURPOSE_LABELS: Record<string, string> = {
  read_gate: "ai_dec_read_gate",
  plan_review: "ai_dec_plan_review",
  evaluate: "ai_dec_judge",
  evidence: "ai_dec_evidence_check",
  citation_gate: "ai_dec_citation_gate",
  coverage: "ai_dec_coverage",
  depth_probe: "ai_dec_depth_probe",
  entity_coverage: "ai_dec_entity_coverage",
  outline: "ai_dec_outline",
  clarify_gate: "ai_dec_clarify_gate",
};

/** Probability bar: label + track fill + percentage (the chosen/majority
    option takes the accent). */
function ProbBar({ label, pct, highlight = false }: { label: string; pct: number; highlight?: boolean }) {
  return (
    <div className="flex items-center gap-1.5">
      <span className={`min-w-0 flex-1 truncate ${highlight ? "font-medium text-ink" : "text-ink-2"}`} dir="auto">
        {label}
      </span>
      <span aria-hidden="true" className="w-16 shrink-0">
        <Meter
          fillClassName={highlight ? "bg-accent" : "bg-ink-3/50"}
          max={1}
          trackClassName="h-1.5 w-16 bg-ink-3/20"
          value={pct}
        />
      </span>
      <span className={`w-9 shrink-0 text-end font-mono tabular-nums ${highlight ? "text-accent" : "text-ink-3"}`}>
        {Math.round(pct * 100)}%
      </span>
    </div>
  );
}

/** The three-primitive answer renderer (the decision model returns only
    choice / score / noul):
    choice = option distribution bars + chosen highlight;score = level
    distribution + weighted value;
    noul = yes/no probability bars;unknown shapes fall back to raw JSON. */
export function AnswerValue({ answer }: { answer: unknown }) {
  const t = useZjT();
  if (!answer || typeof answer !== "object") {
    return (
      <pre className="mt-1 overflow-x-auto text-xs text-ink-2" dir="ltr">
        {JSON.stringify(answer)}
      </pre>
    );
  }
  const record = answer as Record<string, unknown>;
  if (record.type === "noul" || "noul" in record) {
    const yes = Number(record.noul) || 0;
    return (
      <div className="mt-0.5 space-y-0.5">
        <ProbBar highlight={yes >= 0.5} label={t("ai_dec_yes")} pct={yes} />
        <ProbBar highlight={yes < 0.5} label={t("ai_dec_no")} pct={1 - yes} />
      </div>
    );
  }
  if (record.type === "choice") {
    const probabilities = (record.probabilities ?? {}) as Record<string, unknown>;
    const chosen = String(record.choice ?? "");
    return (
      <div className="mt-0.5 space-y-0.5">
        {Object.entries(probabilities).map(([option, p]) => (
          <ProbBar highlight={option === chosen} key={option} label={option} pct={Number(p) || 0} />
        ))}
        {record.confidence !== undefined ? (
          <p className="text-xs text-ink-3">
            {t("ai_dec_confidence")}: {pctOf(Number(record.confidence))}
          </p>
        ) : null}
      </div>
    );
  }
  if (record.type === "score") {
    const probabilities = (record.probabilities ?? {}) as Record<string, unknown>;
    const legend = (record.legend ?? {}) as Record<string, string>;
    return (
      <div className="mt-0.5 space-y-0.5">
        {Object.entries(probabilities).map(([level, p]) => (
          <ProbBar
            highlight={Number(level) === Math.round(Number(record.score) || 0)}
            key={level}
            label={legend[level] ?? level}
            pct={Number(p) || 0}
          />
        ))}
        <p className="text-xs text-ink-3">
          {t("ai_dec_score")}: {formatScore(Number(record.score ?? 0))}
          {record.confidence !== undefined ? ` · ${t("ai_dec_confidence")}: ${pctOf(Number(record.confidence))}` : ""}
        </p>
      </div>
    );
  }
  return (
    <pre className="mt-1 overflow-x-auto text-xs text-ink-2" dir="ltr">
      {JSON.stringify(answer)}
    </pre>
  );
}

function pctOf(v: number): string {
  return `${Math.round(v * 100)}%`;
}

/** A decision entry's expansion: the NAMED-VERDICT-MAP shape (evaluate /
    plan_review / coverage /
    read_gate / evidence / citation_gate ... -- any decision whose answer
    is {name: primitive verdict})
    all ride the ONE generic per-row renderer; labels resolve through
    record_questions question text → target
    title chain → key name, and the card's question line only appears as a
    fallback when a row's label degraded to its bare key (the protocol
    text is machine noise to the user); a single-answer primitive renders
    directly; only a truly unknown shape falls back to raw
    JSON.  New decision purposes get structured rendering for free as long
    as the answer obeys the {name: choice|score|noul}
    protocol -- zero branches.*/
/** A single-answer primitive: one of noul / choice / score (the
    top-level-rendered shapes). */
function isPrimitiveAnswer(value: Record<string, unknown>): boolean {
  return "noul" in value || value.type === "noul" || value.type === "choice" || value.type === "score";
}

/** The judgment's visual evidence row: the call's image URLs (shared +
    per-question) as small square thumbnails -- a visual verdict shows
    WHAT was judged.  Dead URLs swap to the failed glyph (the MdImage
    way); no lightbox here (a rail card, not a reading surface -- the
    thumbnail's title carries the ref name). */
function DecisionImages({ images }: { images: string[] }) {
  return (
    <div className="mt-1.5 flex flex-wrap gap-1.5">
      {images.map((url, index) => (
        <DecisionImage alt={`image-${index + 1}`} key={url} src={url} />
      ))}
    </div>
  );
}

function DecisionImage({ alt, src }: { alt: string; src: string }) {
  const [failed, markFailed] = useImgFallback(src);
  return failed ? (
    <span
      className="flex size-16 items-center justify-center rounded-md border border-line bg-surface-2/60 text-ink-3"
      title={alt}
    >
      <ImageOff aria-hidden="true" className="size-4" />
    </span>
  ) : (
    <img
      alt={alt}
      className="size-16 rounded-md border border-line object-cover"
      loading="lazy"
      onError={markFailed}
      src={src}
      title={alt}
    />
  );
}

function DecisionBody({ decision }: { decision: AiDecision }) {
  const asObject =
    decision.answer && typeof decision.answer === "object" ? (decision.answer as Record<string, unknown>) : null;
  // The question line (the card's context): only a fallback for expanded
  // content that carries no labeling of its own --
  // when a map shape's row labels are already resolved (question text /
  // title) the protocol text is machine noise and does not render;
  // primitives and raw JSON have no row labels, the question line always
  // renders.
  const questionLine =
    decision.question && asObject && !isPrimitiveAnswer(asObject) ? null : decision.question ? (
      <div className="flex items-start gap-1.5">
        <CircleHelp aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-accent" />
        <p className="min-w-0 flex-1 break-words text-ink-2" dir="auto">
          {decision.question}
        </p>
      </div>
    ) : null;
  const images = decision.images?.length ? <DecisionImages images={decision.images} /> : null;

  // ── The named verdict map (the universal shape): evaluate / plan_review /
  //    coverage /
  //    read_gate answers all share ONE shape -- {name: choice|score|noul
  //    verdict}.
  //    ONE renderer covers every present and future decision of this
  //    family: per-row "label + probability bar",
  //    labels resolved from the BEST AVAILABLE SOURCE -- the
  //    record_questions question-text map, the target's
  //    " / " title chain (the task_N convention), falling back to the key
  //    itself; bare-key rows hide while the question line is present
  //    (the question is already context, the key is only noise).  Bare
  //    numbers normalize to noul. ──
  if (asObject && !isPrimitiveAnswer(asObject)) {
    const questions = Array.isArray(decision.record_questions) ? decision.record_questions : [];
    const titles = typeof decision.target === "string" && decision.target ? decision.target.split(" / ") : [];
    const rows = Object.entries(asObject).map(([key, value]) => {
      const byQuestion = questions.find((q) => String(q.name ?? "") === key);
      const idx = Number(key.replace("task_", ""));
      const label = byQuestion?.instructions ? String(byQuestion.instructions) : (titles[idx] ?? key);
      const value2 = typeof value === "object" && value ? value : { type: "noul", noul: Number(value) || 0 };
      return { key, label, value: value2 };
    });
    const bareKeys = rows.some((row) => row.label === row.key);
    return (
      <div className="rounded-lg bg-surface-2/50 px-2.5 py-2 text-control leading-relaxed">
        {bareKeys ? questionLine : null}
        {images}
        <div className="mt-1.5 space-y-2">
          {rows.map((row) => (
            <div key={row.key}>
              {row.label === row.key && bareKeys ? null : (
                <p className="break-words font-medium text-ink" dir="auto">
                  {row.label}
                </p>
              )}
              {/* the verdict sits under its label, indented one step -- no
                  pointer glyph: an arrow beside the label read as pointing
                  at the QUESTION (the user-reported misread) */}
              <div className="mt-0.5 ps-4">
                <AnswerValue answer={row.value} />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  // ── Single-answer primitives (noul / choice / score) render directly ──
  if (asObject && isPrimitiveAnswer(asObject)) {
    return (
      <div className="rounded-lg bg-surface-2/50 px-2.5 py-2 text-control leading-relaxed">
        {questionLine}
        {images}
        <AnswerValue answer={asObject} />
      </div>
    );
  }
  // ── fallback: raw JSON ──
  if (decision.answer !== undefined) {
    return (
      <div className="rounded-lg bg-surface-2/50 px-2.5 py-2 text-control leading-relaxed">
        {questionLine}
        {images}
        <pre
          className="mt-1 max-h-40 overflow-y-auto overscroll-contain whitespace-pre-wrap break-words text-xs text-ink-2"
          dir="ltr"
        >
          {JSON.stringify(decision.answer, null, 2)}
        </pre>
      </div>
    );
  }
  return null;
}

/**
 * The run's DECISION RESULTS card: EVERY decision-model call --
 * loop gates (depth probe / plan review / coverage referee / read gate /
 * pre-write evidence) and the model's own evaluate tool -- one row each.
 * A row shows purpose + target + ms; CLICK expands the structured result
 * (per-question nouls with probabilities / verdict counts), unknown shapes
 * fall back to the raw JSON -- both question and result stay traceable.  The list reads
 * NEWEST-FIRST and caps at four rows (cap-and-expand), so a long run's
 * latest verdicts lead and the history stays one click away.
 */
/** ONE decision row (the shared row language: purpose chip + target +
    the 11px mono timing on the same token the tool rows use): the open
    state is the decision's index in the ORIGINAL array -- new verdicts
    append at the end, so an open row keeps its identity while the list
    streams (the reversed VIEW only changes order). */
function DecisionRow({ decision, open, onToggle }: { decision: AiDecision; open: boolean; onToggle: () => void }) {
  const t = useZjT();
  const label = PURPOSE_LABELS[decision.purpose] ?? "ai_decisions_card";
  // the depth probe's tier auto-sizing verdict (the wire entry rides
  // verbatim in `record`): a lookup graded 0 downgrades to the speed
  // product, a research-project grade upgrades one step -- the row says
  // so beside the purpose chip
  const shift =
    typeof decision.record?.downgrade === "string"
      ? { label: "ai_dec_downgrade" as const, mode: decision.record.downgrade }
      : typeof decision.record?.upgrade === "string"
        ? { label: "ai_dec_upgrade" as const, mode: decision.record.upgrade }
        : null;
  return (
    <li>
      {/* the rail's plain list-row language (the findings/gaps rows):
          leading accent dot, one wrapping text-control line, muted meta
          line (purpose label · optional shift · timing), trailing chevron
          for the expandable body — no chip-backed button rows */}
      <button
        aria-expanded={open}
        className="group flex w-full items-start gap-2 py-1 text-start"
        onClick={onToggle}
        type="button"
      >
        <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent/70" />
        <span className="min-w-0 flex-1">
          <span
            className="line-clamp-2 block text-control leading-relaxed text-ink-2 transition-colors group-hover:text-ink"
            dir="auto"
          >
            {decision.target || decision.question || decision.purpose}
          </span>
          <span className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-ink-3">
            <span>{t(label as "ai_dec_judge")}</span>
            {shift && (shift.mode === "speed" || shift.mode === "balanced" || shift.mode === "deep") ? (
              <span className="text-accent">{t(shift.label, { mode: t(`mode_${shift.mode}` as "mode_speed") })}</span>
            ) : null}
            {decision.ms ? <span className="shrink-0 font-mono tabular-nums">{formatMs(decision.ms)}</span> : null}
          </span>
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`mt-0.5 size-3.5 shrink-0 text-ink-3 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      <Collapse className={open ? "mt-1" : ""} open={open}>
        <DecisionBody decision={decision} />
      </Collapse>
    </li>
  );
}

export function DecisionsCard({ decisions }: { decisions: AiDecision[] }) {
  const t = useZjT();
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  if (decisions.length === 0) {
    return null;
  }
  return (
    <div className="mb-5">
      <RunHeader count={decisions.length} icon={Scale} title={t("ai_decisions_card")} />
      {/* the cap-and-expand is CapList's (newest-first): openIdx keys on
          the ORIGINAL index, so an open row keeps its identity while the
          list streams (the reversed VIEW only changes order) */}
      <CapList
        cap={4}
        headClassName="mt-3 space-y-1.5"
        items={decisions}
        listRole
        renderItem={(decision) => {
          const idx = decisions.indexOf(decision);
          return (
            <DecisionRow
              decision={decision}
              key={idx}
              onToggle={() => {
                setOpenIdx(openIdx === idx ? null : idx);
              }}
              open={openIdx === idx}
            />
          );
        }}
        reverse
        tailClassName="mt-1 space-y-1.5"
      />
    </div>
  );
}
