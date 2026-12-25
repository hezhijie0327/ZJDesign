// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import {
  Boxes,
  Check,
  ChevronDown,
  CircleAlert,
  CircleCheck,
  CircleHelp,
  ClipboardCheck,
  FileCheck2,
  Gauge,
  ImageOff,
  LayoutList,
  ListChecks,
  type LucideIcon,
  MessageCircleQuestion,
  Scale,
  ShieldCheck,
  Sparkles,
  TriangleAlert,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Badge } from "../../atoms/Badge/index.ts";
import { CapMoreButton } from "../../elements/CapList/index.ts";
import { Collapse } from "../../elements/Collapse/index.ts";
import { useImgFallback } from "../../hooks/index.ts";
import { useCapExpand } from "../../hooks/useCapExpand.ts";
import { asAiTranslate, type Translator, useZjT, type ZjStringKey } from "../../i18n/index.ts";
import { formatMs, formatScore } from "../../lib/format.ts";
import { RunHeader } from "../../matter/run/RunHeader.tsx";
import {
  BADGE,
  BADGE_SOFT_DANGER,
  BADGE_SOFT_NEUTRAL,
  BADGE_SOFT_OK,
  BADGE_SOFT_WARNING,
  cn,
  META_TOGGLE,
} from "../../styles/index.ts";
import { normalizeDecisionView } from "../decisionView.ts";
import type { AiDecision, AiDecisionViewItem } from "../types.ts";

type T = Translator<ZjStringKey>;

/** Purpose vocabulary: label key + leading glyph per decision family (the
    row's identity line).  Unknown / future purposes fall back to the card's
    own Scale glyph and title. */
const PURPOSE_META: Record<string, { label: ZjStringKey; icon: LucideIcon }> = {
  plan_review: { label: "ai_dec_plan_review", icon: ListChecks },
  evaluate: { label: "ai_dec_judge", icon: Sparkles },
  evidence: { label: "ai_dec_evidence_check", icon: ShieldCheck },
  claim_check: { label: "ai_dec_claim_check", icon: FileCheck2 },
  coverage: { label: "ai_dec_coverage", icon: ClipboardCheck },
  depth_probe: { label: "ai_dec_depth_probe", icon: Gauge },
  entity_coverage: { label: "ai_dec_entity_coverage", icon: Boxes },
  outline: { label: "ai_dec_outline", icon: LayoutList },
  clarify_gate: { label: "ai_dec_clarify_gate", icon: MessageCircleQuestion },
};
const DEFAULT_PURPOSE: { label: ZjStringKey; icon: LucideIcon } = { label: "ai_decisions_card", icon: Scale };

const CHOICE_LABELS: Record<string, ZjStringKey> = {
  covered: "ai_dec_opt_covered",
  uncovered: "ai_dec_opt_uncovered",
};

type Tone = "accent" | "warning" | "neutral" | "ok" | "danger";

interface Verdict {
  text: string;
  tone: Tone;
}

const VERDICT_TONE: Record<Tone, string> = {
  accent: "bg-accent-soft text-accent",
  warning: "bg-warning-soft text-warning",
  neutral: "bg-surface-2 text-ink-2",
  ok: "bg-ok-soft text-ok",
  danger: "bg-danger-soft text-danger",
};

const VERDICT_PILL = "inline-flex shrink-0 items-center rounded-full px-2 py-0.5 text-xs font-medium leading-4";

function asRecord(value: unknown): Record<string, unknown> | null {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as Record<string, unknown>) : null;
}

/** A single-answer primitive: one of noul / choice / score (the
    top-level-rendered shapes). */
function isPrimitiveAnswer(value: Record<string, unknown>): boolean {
  return "noul" in value || value.type === "noul" || value.type === "choice" || value.type === "score";
}

function pctOf(v: number): string {
  return `${Math.round(v * 100)}%`;
}

function clamp01(value: unknown): number {
  const n = Number(value);
  return Number.isFinite(n) ? Math.max(0, Math.min(1, n)) : 0;
}

function trimScore(score: number): string {
  return Number.isInteger(score) ? String(score) : formatScore(score);
}

function optionLabel(option: string, t: T): string {
  const key = CHOICE_LABELS[option];
  return key ? t(key) : option;
}

/** The named-verdict-map rows: labels resolved from the BEST AVAILABLE
    SOURCE -- the record_questions question-text map, the target's " / "
    title chain (the task_N convention), falling back to the key itself;
    bare numbers normalize to noul. */
function decisionRows(decision: AiDecision, payload: Record<string, unknown>) {
  const questions = Array.isArray(decision.record_questions) ? decision.record_questions : [];
  const titles = typeof decision.target === "string" && decision.target ? decision.target.split(" / ") : [];
  return Object.entries(payload).map(([key, value]) => {
    const byQuestion = questions.find((q) => String(q.name ?? "") === key);
    const idx = Number(key.replace("task_", ""));
    const label = byQuestion?.instructions ? String(byQuestion.instructions) : (titles[idx] ?? key);
    const verdict =
      typeof value === "object" && value
        ? (value as Record<string, unknown>)
        : { type: "noul", noul: Number(value) || 0 };
    return { key, label, value: verdict };
  });
}

/** The one-line verdict of a primitive answer (the collapsed row's pill). */
function primitiveVerdict(answer: Record<string, unknown>, t: T): Verdict | null {
  if (answer.type === "noul" || "noul" in answer) {
    const yes = clamp01(answer.noul);
    return yes >= 0.5
      ? { text: `${t("ai_dec_yes")} ${pctOf(yes)}`, tone: "accent" }
      : { text: `${t("ai_dec_no")} ${pctOf(1 - yes)}`, tone: "neutral" };
  }
  if (answer.type === "choice") {
    const chosen = String(answer.choice ?? "");
    if (!chosen) {
      return null;
    }
    const probabilities = asRecord(answer.probabilities) ?? {};
    const confidence = answer.confidence !== undefined ? clamp01(answer.confidence) : clamp01(probabilities[chosen]);
    return { text: `${optionLabel(chosen, t)} · ${pctOf(confidence)}`, tone: "accent" };
  }
  if (answer.type === "score") {
    const score = Number(answer.score ?? 0);
    const levels = Object.keys(asRecord(answer.probabilities) ?? {})
      .map(Number)
      .filter(Number.isFinite);
    const max = levels.length ? Math.max(...levels) : undefined;
    return {
      text:
        max !== undefined
          ? `${t("ai_dec_score")} ${trimScore(score)}/${max}`
          : `${t("ai_dec_score")} ${trimScore(score)}`,
      tone: "accent",
    };
  }
  return null;
}

/** The collapsed row's verdict pills: what this decision CONCLUDED, in the
    purpose's own vocabulary.  Unknown shapes yield no pill (the row still
    names the purpose + target). */
function decisionVerdicts(
  decision: AiDecision,
  payload: Record<string, unknown> | null,
  t: T,
  items: AiDecisionViewItem[] = [],
): Verdict[] {
  const out: Verdict[] = [];
  const purpose = decision.purpose.startsWith("sub:") ? decision.purpose.slice(4) : decision.purpose;
  const record = decision.record ?? {};
  const failing = Array.isArray(record.failing) ? record.failing.length : 0;
  if (purpose === "outline") {
    const sections = Number(record.sections) || 0;
    const entities = Number(record.entities) || 0;
    const uncovered = Number(record.uncovered) || 0;
    if (sections > 0) {
      out.push({ text: t("ai_dec_outline_sections", { n: String(sections) }), tone: "accent" });
    }
    if (entities > 0) {
      out.push({ text: t("ai_dec_outline_entities", { n: String(entities) }), tone: "neutral" });
    }
    if (uncovered > 0) {
      out.push({ text: t("ai_dec_outline_uncovered", { n: String(uncovered) }), tone: "warning" });
    }
    return out;
  }
  if (purpose === "clarify_gate") {
    out.push(
      record.worth_asking === true
        ? { text: t("ai_dec_clarify_ask"), tone: "accent" }
        : { text: t("ai_dec_clarify_clear"), tone: "neutral" },
    );
    return out;
  }
  if (payload && isPrimitiveAnswer(payload)) {
    const verdict = primitiveVerdict(payload, t);
    if (verdict) {
      out.push(verdict);
    }
  } else if (payload) {
    const rows = decisionRows(decision, payload);
    if (purpose === "entity_coverage") {
      const covered = rows.filter((row) => String(row.value.choice ?? "") === "covered").length;
      out.push({
        text: t("ai_dec_covered", { a: String(covered), b: String(rows.length) }),
        tone: covered === rows.length ? "accent" : "warning",
      });
    } else if (purpose === "claim_check") {
      // the claim check's noul asks the NEGATIVE ("contradicted?"), so its
      // pass count is the non-flagged rows -- the flagged chip below carries
      // the warning half
      const pass = Math.max(0, rows.length - failing);
      out.push({
        text: t("ai_dec_passed", { a: String(pass), b: String(rows.length) }),
        tone: failing === 0 ? "accent" : "neutral",
      });
    } else if (purpose === "evaluate") {
      // evaluate is an open-ended second opinion with NO pass/fail threshold:
      // never invent a "Passed a/b" verdict from a 0.5 cut.
      if (rows.length === 1 && rows[0]) {
        const verdict = primitiveVerdict(rows[0].value, t);
        if (verdict) {
          out.push(verdict);
        }
      }
    } else if (["plan_review", "coverage", "evidence"].includes(purpose)) {
      // Prefer the server's calibrated item statuses (computed with each
      // feature's real threshold config) over a hardcoded 0.5 cut.
      const judged = items.filter((item) => item.status === "pass" || item.status === "warn" || item.status === "fail");
      if (judged.length > 0) {
        const pass = judged.filter((item) => item.status === "pass").length;
        out.push({
          text: t("ai_dec_passed", { a: String(pass), b: String(judged.length) }),
          tone: pass === judged.length ? "ok" : pass === 0 ? "danger" : "warning",
        });
      } else {
        let pass = 0;
        let total = 0;
        for (const row of rows) {
          const value = row.value;
          if (!isPrimitiveAnswer(value)) {
            continue;
          }
          if (value.type === "noul" || "noul" in value) {
            total += 1;
            if (clamp01(value.noul) >= 0.5) {
              pass += 1;
            }
          } else if (value.type === "score") {
            const levels = Object.keys(asRecord(value.probabilities) ?? {})
              .map(Number)
              .filter(Number.isFinite);
            const max = levels.length ? Math.max(...levels) : 0;
            if (max > 0) {
              total += 1;
              if (Number(value.score ?? 0) >= max / 2) {
                pass += 1;
              }
            }
          }
        }
        if (total > 0) {
          out.push({
            text: t("ai_dec_passed", { a: String(pass), b: String(total) }),
            tone: pass === total ? "accent" : pass === 0 ? "warning" : "neutral",
          });
        } else if (rows.length === 1) {
          const verdict = primitiveVerdict(rows[0]?.value ?? {}, t);
          if (verdict) {
            out.push(verdict);
          }
        }
      }
    }
  }
  if (failing > 0) {
    out.push({ text: t("ai_dec_flagged", { n: String(failing) }), tone: "warning" });
  }
  return out;
}

/** The compact probability track shared by the option and level rows. */
function Bar({ pct, highlight = false }: { pct: number; highlight?: boolean }) {
  return (
    <span aria-hidden="true" className="h-1 w-14 shrink-0 overflow-hidden rounded-full bg-surface-2">
      <span
        className={cn(
          "block h-full rounded-full transition-[width] dur-base ease-enter",
          highlight ? "bg-accent-strong" : "bg-ink-3/35",
        )}
        style={{ width: `${clamp01(pct) * 100}%` }}
      />
    </span>
  );
}

/** One distribution row: label + track + percentage (the chosen/majority
    option takes the gold accent-strong fill; long legend labels keep their
    full text in the title attribute). */
function ProbRow({ label, pct, highlight = false }: { label: string; pct: number; highlight?: boolean }) {
  return (
    <div className="flex items-center gap-2 text-xs" title={label}>
      <span className={`min-w-0 flex-1 truncate ${highlight ? "font-medium text-accent" : "text-ink-2"}`} dir="auto">
        {label}
      </span>
      <Bar highlight={highlight} pct={pct} />
      <span
        className={`w-9 shrink-0 text-end font-mono text-xs tabular-nums ${highlight ? "text-accent" : "text-ink-3"}`}
      >
        {pctOf(pct)}
      </span>
    </div>
  );
}

/** The three-primitive answer renderer (the decision model returns only
    choice / score / noul):
    choice = option distribution bars + chosen highlight; score = prominent
    value + level distribution; noul = one split probability bar; unknown
    shapes fall back to raw JSON. */
export function AnswerValue({ answer }: { answer: unknown }) {
  const t = useZjT();
  const record = asRecord(answer);
  if (!record) {
    return (
      <pre className="mt-1 overflow-x-auto text-xs text-ink-2" dir="ltr">
        {JSON.stringify(answer)}
      </pre>
    );
  }
  if (record.type === "noul" || "noul" in record) {
    const yes = clamp01(record.noul);
    const yesWins = yes >= 0.5;
    return (
      <div className="mt-1.5">
        <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-surface-2">
          <span
            className={cn(
              "block h-full rounded-full transition-[width] dur-base ease-enter",
              yesWins ? "bg-accent-strong" : "bg-ink-3/35",
            )}
            style={{ width: `${yes * 100}%` }}
          />
        </div>
        <div className="mt-1 flex items-baseline justify-between font-mono text-xs tabular-nums">
          <span className={yesWins ? "font-medium text-accent" : "text-ink-3"}>
            {t("ai_dec_yes")} {pctOf(yes)}
          </span>
          <span className={yesWins ? "text-ink-3" : "font-medium text-ink-2"}>
            {t("ai_dec_no")} {pctOf(1 - yes)}
          </span>
        </div>
      </div>
    );
  }
  if (record.type === "choice") {
    const probabilities = asRecord(record.probabilities) ?? {};
    const chosen = String(record.choice ?? "");
    return (
      <div className="mt-1.5 space-y-1">
        {Object.entries(probabilities).map(([option, p]) => {
          const isChosen = option === chosen;
          return (
            <div className="flex items-center gap-2 text-xs" key={option}>
              <span
                className={`min-w-0 flex-1 truncate ${isChosen ? "font-medium text-accent" : "text-ink-2"}`}
                dir="auto"
              >
                {isChosen ? <Check aria-hidden="true" className="me-1 inline size-3 align-[-2px] text-accent" /> : null}
                {optionLabel(option, t)}
              </span>
              <Bar highlight={isChosen} pct={Number(p) || 0} />
              <span
                className={`w-9 shrink-0 text-end font-mono text-xs tabular-nums ${
                  isChosen ? "text-accent" : "text-ink-3"
                }`}
              >
                {pctOf(Number(p) || 0)}
              </span>
            </div>
          );
        })}
        {record.confidence !== undefined ? (
          <p className="font-mono text-xs text-ink-3">
            {t("ai_dec_confidence")} {pctOf(clamp01(record.confidence))}
          </p>
        ) : null}
      </div>
    );
  }
  if (record.type === "score") {
    const probabilities = asRecord(record.probabilities) ?? {};
    const legend = asRecord(record.legend) ?? {};
    const score = Number(record.score ?? 0);
    const levels = Object.keys(probabilities);
    const numeric = levels.map(Number).filter(Number.isFinite);
    const max = numeric.length ? Math.max(...numeric) : undefined;
    return (
      <div className="mt-1.5 space-y-1">
        <div className="flex items-baseline gap-1.5">
          <span className="text-base font-semibold leading-none tabular-nums text-accent">{trimScore(score)}</span>
          {max !== undefined ? <span className="font-mono text-xs tabular-nums text-ink-3">/ {max}</span> : null}
        </div>
        {levels.map((level) => (
          <ProbRow
            highlight={Number(level) === Math.round(score)}
            key={level}
            label={legend[level] !== undefined ? String(legend[level]) : level}
            pct={Number(probabilities[level]) || 0}
          />
        ))}
        {record.confidence !== undefined ? (
          <p className="font-mono text-xs text-ink-3">
            {t("ai_dec_confidence")} {pctOf(clamp01(record.confidence))}
          </p>
        ) : null}
      </div>
    );
  }
  return (
    <pre className="mt-1 overflow-x-auto text-xs text-ink-2" dir="ltr">
      {JSON.stringify(answer)}
    </pre>
  );
}

/** The judgment's visual evidence row: the call's image URLs (shared +
    per-question) as small square thumbnails -- a visual verdict shows
    WHAT was judged.  Dead URLs swap to the failed glyph (the MdImage
    way); no lightbox here (a rail card, not a reading surface -- the
    thumbnail's title carries the ref name). */
function DecisionImages({ images }: { images: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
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
      className="flex size-16 items-center justify-center rounded-lg border border-line bg-surface-2/60 text-ink-3"
      title={alt}
    >
      <ImageOff aria-hidden="true" className="size-4" />
    </span>
  ) : (
    <img
      alt={alt}
      className="size-16 rounded-lg border border-line object-cover"
      loading="lazy"
      onError={markFailed}
      src={src}
      title={alt}
    />
  );
}

/** A decision's expansion for unknown/raw shapes: the NAMED-VERDICT-MAP
    shape renders its per-question primitive distributions, a single
    primitive renders directly, and unknown shapes fall back to raw JSON. */
function DecisionBody({ decision }: { decision: AiDecision }) {
  const asObject = asRecord(decision.answer);
  const questionLine = decision.question ? (
    <div className="flex items-start gap-1.5 text-xs leading-relaxed text-ink-3">
      <CircleHelp aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-ink-3" />
      <p className="min-w-0 flex-1 break-words" dir="auto">
        {decision.question}
      </p>
    </div>
  ) : null;
  const images = decision.images?.length ? <DecisionImages images={decision.images} /> : null;

  if (asObject && !isPrimitiveAnswer(asObject)) {
    const rows = decisionRows(decision, asObject);
    const bareKeys = rows.some((row) => row.label === row.key);
    return (
      <div className="space-y-2.5">
        {bareKeys ? questionLine : null}
        {images}
        {rows.map((row) => (
          <div key={row.key}>
            {row.label === row.key && bareKeys ? null : (
              <p className="break-words text-xs font-medium leading-relaxed text-ink-2" dir="auto">
                {row.label}
              </p>
            )}
            <AnswerValue answer={row.value} />
          </div>
        ))}
      </div>
    );
  }
  if (asObject && isPrimitiveAnswer(asObject)) {
    return (
      <div className="space-y-2">
        {questionLine}
        {images}
        <AnswerValue answer={asObject} />
      </div>
    );
  }
  if (decision.answer !== undefined) {
    return (
      <div className="space-y-2">
        {questionLine}
        {images}
        <pre
          className="max-h-40 overflow-y-auto overscroll-contain whitespace-pre-wrap break-words font-mono text-xs text-ink-2"
          dir="ltr"
        >
          {JSON.stringify(decision.answer, null, 2)}
        </pre>
      </div>
    );
  }
  if (!questionLine && !images) {
    return null;
  }
  return (
    <div className="space-y-2">
      {questionLine}
      {images}
    </div>
  );
}

/** Calibrated 4px threshold gauge (paper hairline track, gold/status fill,
    ink hairline threshold tick). Span-based so it can ride inside the row's
    toggle button without invalid nested block markup. Renders NOTHING when
    neither a real numeric score nor a real threshold exists -- legacy rows
    never get a blank track outline or a fabricated 0% bar. */
function ScoreGauge({
  score,
  threshold,
  status,
  label,
}: {
  score?: number;
  threshold?: number;
  status?: AiDecisionViewItem["status"];
  label?: string;
}) {
  const t = useZjT();
  const score01 = typeof score === "number" && Number.isFinite(score) ? Math.max(0, Math.min(1, score)) : undefined;
  const threshold01 =
    typeof threshold === "number" && Number.isFinite(threshold) ? Math.max(0, Math.min(1, threshold)) : undefined;
  if (score01 === undefined && threshold01 === undefined) {
    return null;
  }
  const fillClass =
    status === "pass"
      ? "bg-ok"
      : status === "warn"
        ? "bg-warning"
        : status === "fail"
          ? "bg-danger"
          : "bg-accent-strong";
  const thresholdText = threshold01 !== undefined ? `${t("ai.decision.threshold")} ${pctOf(threshold01)}` : undefined;
  const trackInner = (
    <>
      {score01 !== undefined ? (
        <span
          className={cn("block h-full rounded-full transition-[width] dur-base ease-enter", fillClass)}
          style={{ width: `${score01 * 100}%` }}
        />
      ) : null}
      {threshold01 !== undefined ? (
        <span
          aria-hidden="true"
          className="absolute inset-y-0 w-0.5 bg-ink"
          data-threshold-marker=""
          style={{ left: `${threshold01 * 100}%` }}
        />
      ) : null}
    </>
  );
  return (
    <span className="mt-1.5 block w-full">
      {score01 !== undefined ? (
        <span
          aria-valuemax={100}
          aria-valuemin={0}
          aria-valuenow={Math.round(score01 * 100)}
          className="relative block h-1 w-full overflow-hidden rounded-full bg-surface-2"
          data-decision-gauge=""
          role="meter"
          title={thresholdText ?? label}
        >
          {trackInner}
        </span>
      ) : (
        <span
          className="relative block h-1 w-full overflow-hidden rounded-full bg-surface-2"
          data-decision-gauge=""
          title={thresholdText}
        >
          {trackInner}
        </span>
      )}
      {score01 !== undefined || thresholdText ? (
        <span className="mt-1 flex items-center justify-between gap-2 font-mono text-xs tabular-nums text-ink-3">
          {thresholdText ? <span>{thresholdText}</span> : null}
          {score01 !== undefined ? <span className="ms-auto">{pctOf(score01)}</span> : null}
        </span>
      ) : null}
    </span>
  );
}

function StatusGlyph({ status }: { status?: AiDecisionViewItem["status"] }) {
  if (status === "pass") {
    return <CircleCheck aria-hidden="true" className="size-3.5 shrink-0 text-ok" />;
  }
  if (status === "warn") {
    return <TriangleAlert aria-hidden="true" className="size-3.5 shrink-0 text-warning" />;
  }
  if (status === "fail") {
    return <CircleAlert aria-hidden="true" className="size-3.5 shrink-0 text-danger" />;
  }
  return null;
}

/** One normalized calibrated item: label → subject/note → polarity/status
    badges → threshold gauge (or count / choice distribution). Only real
    fields render; missing thresholds/scores produce no gauge box. */
function NormalizedItemView({ item, t, onCite }: { item: AiDecisionViewItem; t: T; onCite?: (n: number) => void }) {
  const polarity = item.polarity === "positive" ? "for" : item.polarity === "negative" ? "against" : item.polarity;
  const numericScore =
    item.score !== undefined
      ? clamp01(item.score)
      : item.kind === "noul" && typeof item.value === "number"
        ? clamp01(item.value)
        : undefined;
  const probabilities = item.probabilities;
  const maxLevel =
    item.scale_max ??
    (probabilities ? Math.max(...Object.keys(probabilities).map(Number).filter(Number.isFinite)) : undefined);

  return (
    <div className="space-y-1.5" data-decision-item={item.key ?? item.id}>
      <div className="flex items-start gap-1.5">
        {item.status && item.status !== "info" && item.status !== "neutral" ? (
          <StatusGlyph status={item.status} />
        ) : null}
        <p className="min-w-0 flex-1 break-words text-xs font-medium text-ink-2" dir="auto">
          {item.label}
        </p>
      </div>
      {item.subject && item.subject !== item.label ? (
        <p className="break-words text-control font-medium text-ink" dir="auto">
          {item.subject}
        </p>
      ) : null}
      {item.note ? (
        <p className="break-words text-xs leading-relaxed text-ink-3" dir="auto">
          {item.note}
        </p>
      ) : null}
      {item.detail ? (
        <p className="break-words text-sm leading-relaxed text-ink-2" dir="auto">
          {item.detail}
        </p>
      ) : null}
      {polarity ||
      item.status === "warn" ||
      item.confidence !== undefined ||
      item.ref !== undefined ||
      item.sources?.length ? (
        <div className="flex flex-wrap items-center gap-1.5">
          {polarity === "for" ? (
            <span
              className={cn(
                BADGE,
                item.status === "fail"
                  ? BADGE_SOFT_DANGER
                  : item.status === "warn"
                    ? BADGE_SOFT_WARNING
                    : BADGE_SOFT_OK,
              )}
            >
              {t("ai.decision.for")}
            </span>
          ) : polarity === "against" ? (
            /* polarity names which direction the probability measures
               (e.g. "contradicted?" measures against), NOT whether the gate
               failed -- only tint it as an alert when status flags it */
            <span
              className={cn(
                BADGE,
                item.status === "fail"
                  ? BADGE_SOFT_DANGER
                  : item.status === "warn"
                    ? BADGE_SOFT_WARNING
                    : BADGE_SOFT_NEUTRAL,
              )}
            >
              {t("ai.decision.against")}
            </span>
          ) : polarity === "neutral" ? (
            <span className={cn(BADGE, BADGE_SOFT_NEUTRAL)}>{t("ai.decision.evidence")}</span>
          ) : null}
          {item.status === "warn" ? (
            <span className={cn(BADGE, BADGE_SOFT_WARNING)}>{item.verdict ?? t("ai.decision.risks")}</span>
          ) : null}
          {item.confidence !== undefined ? (
            <span className="font-mono text-xs tabular-nums text-ink-3">
              {t("ai.decision.confidence")} {pctOf(clamp01(item.confidence))}
            </span>
          ) : null}
          {item.ref !== undefined ? (
            onCite ? (
              <button
                className="font-mono text-xs tabular-nums text-accent hover:underline"
                onClick={() => onCite(item.ref as number)}
                type="button"
              >
                #{item.ref}
              </button>
            ) : (
              <span className="font-mono text-xs tabular-nums text-ink-3">#{item.ref}</span>
            )
          ) : null}
          {item.sources
            ?.filter((n) => n !== item.ref)
            .map((n) =>
              onCite ? (
                <button
                  className="font-mono text-xs tabular-nums text-accent hover:underline"
                  key={`src-${n}`}
                  onClick={() => onCite(n)}
                  type="button"
                >
                  #{n}
                </button>
              ) : (
                <span className="font-mono text-xs tabular-nums text-accent" key={`src-${n}`}>
                  #{n}
                </span>
              ),
            )}
        </div>
      ) : null}
      {item.kind === "count" ? (
        <p className="font-mono text-lg font-semibold tabular-nums text-ink">{item.count ?? item.value}</p>
      ) : null}
      {item.kind === "choice" ? (
        <div className="space-y-1 pt-0.5">
          {probabilities ? (
            Object.entries(probabilities).map(([option, p]) => (
              <ProbRow highlight={option === item.chosen} key={option} label={optionLabel(option, t)} pct={p} />
            ))
          ) : item.chosen ? (
            <p className="text-control font-medium text-ink" dir="auto">
              {optionLabel(item.chosen, t)}
            </p>
          ) : null}
        </div>
      ) : null}
      {item.kind === "score" && item.value !== undefined ? (
        <div className="flex items-baseline gap-1.5">
          <span className="text-base font-semibold tabular-nums text-ink">{trimScore(Number(item.value))}</span>
          {maxLevel !== undefined && Number.isFinite(maxLevel) ? (
            <span className="font-mono text-xs tabular-nums text-ink-3">/ {maxLevel}</span>
          ) : null}
        </div>
      ) : null}
      {item.kind === "score" && probabilities
        ? Object.entries(probabilities).map(([level, p]) => (
            <ProbRow
              highlight={item.value !== undefined && Number(level) === Math.round(Number(item.value))}
              key={level}
              label={item.legend?.[level] ?? level}
              pct={p}
            />
          ))
        : null}
      {item.kind !== "choice" && item.kind !== "count" && item.kind !== "score" ? (
        <ScoreGauge label={item.label} score={numericScore} status={item.status} threshold={item.threshold} />
      ) : null}
    </div>
  );
}

function RawDecisionDetails({ decision }: { decision: AiDecision }) {
  const t = useZjT();
  const [open, setOpen] = useState(false);
  const raw = decision.answer ?? decision.record;
  if (raw === undefined) {
    return null;
  }
  return (
    <div>
      <button
        aria-expanded={open}
        className={cn(META_TOGGLE, "font-mono text-xs text-ink-3")}
        onClick={() => {
          setOpen((value) => !value);
        }}
        type="button"
      >
        {t("ai.debug.raw")}
        <ChevronDown
          aria-hidden="true"
          className={cn("size-3 shrink-0 transition-transform dur-base", open && "rotate-180")}
        />
      </button>
      <Collapse open={open}>
        <pre
          className="mt-1.5 max-h-48 overflow-auto overscroll-contain whitespace-pre-wrap break-words rounded-field bg-surface-2/50 p-2 font-mono text-xs text-ink-2"
          dir="ltr"
        >
          {JSON.stringify(raw, null, 2)}
        </pre>
      </Collapse>
    </div>
  );
}

function calibratedVerdictKey(verdict: string | undefined): ZjStringKey | undefined {
  if (verdict === "high") return "ai.decision.verdictHigh";
  if (verdict === "mixed") return "ai.decision.verdictMixed";
  if (verdict === "low") return "ai.decision.verdictLow";
  return undefined;
}

function calibratedVerdictTone(verdict: string | undefined): string {
  if (verdict === "high") return "bg-ok-soft text-ok";
  if (verdict === "mixed") return "bg-warning-soft text-warning";
  if (verdict === "low") return "bg-danger-soft text-danger";
  return "bg-accent-soft text-accent";
}

/** ONE decision verdict row: meta line (purpose glyph + label + pills +
    latency + chevron), the clamped target/question title (hugs content --
    no reserved min-height slot, 70af60f), and the calibrated summary gauge
    when a real numeric score/threshold exists. */
function DecisionRow({
  decision,
  open,
  onToggle,
  threshold,
  onCite,
}: {
  decision: AiDecision;
  open: boolean;
  onToggle: () => void;
  threshold?: number;
  onCite?: (n: number) => void;
}) {
  const t = useZjT();
  const isSub = decision.purpose.startsWith("sub:");
  const purpose = isSub ? decision.purpose.slice(4) : decision.purpose;
  const meta = PURPOSE_META[purpose] ?? DEFAULT_PURPOSE;
  const Icon = meta.icon;
  const payload = asRecord(decision.answer);
  const rowView = useMemo(
    () =>
      normalizeDecisionView(decision, {
        ...(threshold !== undefined ? { threshold } : {}),
        t: asAiTranslate(t),
      }),
    [decision, threshold, t],
  );
  const verdicts = decisionVerdicts(decision, payload, t, rowView.items);
  const primaryItem = rowView.items.find((item) => item.score !== undefined) ?? rowView.items[0];
  const primaryScore =
    primaryItem?.score ??
    (primaryItem?.kind === "noul" && typeof primaryItem.value === "number" ? clamp01(primaryItem.value) : undefined);
  const primaryThreshold = primaryItem?.threshold ?? rowView.threshold;
  const primaryPolarity =
    primaryItem?.polarity === "positive"
      ? "for"
      : primaryItem?.polarity === "negative"
        ? "against"
        : primaryItem?.polarity;
  const structuredItems = Boolean(decision.view?.items?.length) || rowView.items.some((item) => item.kind !== "text");
  // The in-card raw question line appears ONLY when item labels fell
  // back to raw keys (the documented rule) — never as a machine prompt echo.
  const showQuestionLine = rowView.items.some((item) => item.label === item.key);

  const shift =
    typeof decision.record?.downgrade === "string"
      ? { label: "ai_dec_downgrade" as const, mode: decision.record.downgrade }
      : typeof decision.record?.upgrade === "string"
        ? { label: "ai_dec_upgrade" as const, mode: decision.record.upgrade }
        : null;
  const shiftValid = shift && (shift.mode === "speed" || shift.mode === "balanced" || shift.mode === "deep");
  const titleText = decision.target || decision.question || decision.purpose;
  const titleRef = useRef<HTMLSpanElement>(null);
  const [clipped, setClipped] = useState(false);
  // measure the collapsed clamp: the toggle affordance appears only when
  // the title actually overflows two lines (70af60f hug-content contract)
  useEffect(() => {
    if (open) {
      return;
    }
    const el = titleRef.current;
    if (!el) {
      return;
    }
    const measure = () => {
      setClipped(el.scrollHeight > el.clientHeight + 1);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => {
      ro.disconnect();
    };
  }, [open]);

  return (
    <li className="list-none">
      <div
        className={cn(
          "rounded-field border bg-surface px-2.5 py-2 transition-colors dur-fast",
          open ? "border-accent-strong/40" : "border-line/80 hover:border-accent-strong/30",
        )}
      >
        <button
          aria-expanded={open}
          className="group flex w-full flex-col gap-1.5 text-start"
          onClick={onToggle}
          type="button"
        >
          <span className="flex w-full items-center gap-2">
            <span className="flex min-w-0 flex-1 items-center gap-1.5 text-xs font-medium text-ink-3">
              <Icon aria-hidden="true" className="size-3.5 shrink-0" />
              <span className="truncate" dir="auto">
                {isSub ? `${t("ai_dec_sub")} · ` : ""}
                {t(meta.label)}
              </span>
            </span>
            {/* Compact lead pills beside latency (the family two-line card
                form): at most the polarity pill + the lead verdict — both
                shrink-0 so the purpose label truncates first and a pill is
                NEVER sliced. The full pill set renders when expanded. */}
            <span className="flex shrink-0 items-center gap-1">
              {primaryPolarity === "for" ? (
                <span
                  className={cn(
                    VERDICT_PILL,
                    primaryItem?.status === "fail"
                      ? "bg-danger-soft text-danger"
                      : primaryItem?.status === "warn"
                        ? "bg-warning-soft text-warning"
                        : "bg-ok-soft text-ok",
                  )}
                >
                  {t("ai.decision.for")}
                </span>
              ) : primaryPolarity === "against" ? (
                <span
                  className={cn(
                    VERDICT_PILL,
                    primaryItem?.status === "fail"
                      ? "bg-danger-soft text-danger"
                      : primaryItem?.status === "warn"
                        ? "bg-warning-soft text-warning"
                        : "bg-surface-2 text-ink-3",
                  )}
                >
                  {t("ai.decision.against")}
                </span>
              ) : null}
              {verdicts[0] ? (
                <span className={cn(VERDICT_PILL, VERDICT_TONE[verdicts[0].tone])}>{verdicts[0].text}</span>
              ) : null}
            </span>
            {decision.ms ? (
              <span className="shrink-0 font-mono text-xs tabular-nums text-ink-3">{formatMs(decision.ms)}</span>
            ) : null}
            <ChevronDown
              aria-hidden="true"
              className={cn("size-3.5 shrink-0 text-ink-3 transition-transform dur-base", open && "rotate-180")}
            />
          </span>
          <span
            className={cn("text-control font-medium leading-5 text-ink", open ? "" : "line-clamp-2")}
            dir="auto"
            ref={titleRef}
          >
            {titleText}
          </span>
          {rowView.items.length <= 1 ? (
            <ScoreGauge
              label={titleText}
              score={primaryScore}
              status={primaryItem?.status}
              threshold={primaryThreshold}
            />
          ) : null}
          {clipped ? (
            <span className={cn(META_TOGGLE, "text-xs text-ink-3 group-hover:text-ink")}>
              {open ? t("collapse") : t("expand")}
              <ChevronDown
                aria-hidden="true"
                className={cn("size-3 shrink-0 transition-transform dur-base", open && "rotate-180")}
              />
            </span>
          ) : null}
        </button>
        <Collapse open={open}>
          <div className="mt-2 space-y-2 border-t border-line/60 pt-2">
            {verdicts.length > 1 || shiftValid ? (
              <div className="flex flex-wrap items-center gap-1">
                {verdicts.map((verdict, index) => (
                  <span className={cn(VERDICT_PILL, VERDICT_TONE[verdict.tone])} key={index}>
                    {verdict.text}
                  </span>
                ))}
                {shiftValid && shift ? (
                  <span className={cn(VERDICT_PILL, "border border-accent/40 text-accent")}>
                    {t(shift.label, { mode: t(`mode_${shift.mode}` as ZjStringKey) })}
                  </span>
                ) : null}
              </div>
            ) : null}
            {structuredItems ? (
              <>
                {showQuestionLine && decision.question ? (
                  <p className="break-words text-xs leading-relaxed text-ink-3" dir="auto">
                    {decision.question}
                  </p>
                ) : null}
                {decision.images?.length ? <DecisionImages images={decision.images} /> : null}
                <div className="divide-y divide-line/60">
                  {rowView.items.map((item, index) => (
                    <div className="py-2.5 first:pt-0 last:pb-0" key={item.id ?? item.key ?? index}>
                      <NormalizedItemView item={item} onCite={onCite} t={t} />
                    </div>
                  ))}
                </div>
                <div className="border-t border-line/60 pt-2">
                  <RawDecisionDetails decision={decision} />
                </div>
              </>
            ) : (
              <DecisionBody decision={decision} />
            )}
          </div>
        </Collapse>
      </div>
    </li>
  );
}

export interface DecisionsCardProps {
  decisions: AiDecision[];
  /** Optional explicit fallback gate threshold (0..1) from real config. */
  threshold?: number;
  labels?: { showMore?: string; showLess?: string };
  className?: string;
  /** Optional citation-locate handler: turns item `#n` source numbers into
   *  buttons that jump to the matching source card */
  onCite?: (n: number) => void;
}

/**
 * The run's DECISION RESULTS module on transparent rail ground: calibrated
 * threshold-gauge verdicts with real polarity/status from gate config,
 * legacy fallback without blank outlines. Newest-first, capped at four
 * rows with a `Collapse` tail and Show more / Show less below; decision
 * pills stay beside the latency row.
 */
export function DecisionsCard({ decisions, threshold, labels, className, onCite }: DecisionsCardProps) {
  const t = useZjT();
  const [openKey, setOpenKey] = useState<string | null>(null);
  const { expanded, toggle, hidden } = useCapExpand(decisions.length, 4);
  const ordered = useMemo(
    () => decisions.map((decision, originalIndex) => ({ decision, originalIndex })).reverse(),
    [decisions],
  );
  const view = useMemo(
    () =>
      normalizeDecisionView({ decisions }, { ...(threshold !== undefined ? { threshold } : {}), t: asAiTranslate(t) }),
    [decisions, threshold, t],
  );
  const summaryKey = calibratedVerdictKey(view.verdict);
  const judged = view.items.filter(
    (item) => item.status === "pass" || item.status === "warn" || item.status === "fail",
  );
  const passTotal = judged.filter((item) => item.status === "pass").length;
  const failCount = judged.filter((item) => item.status === "fail").length;
  const warnCount = judged.filter((item) => item.status === "warn").length;
  if (decisions.length === 0) {
    return null;
  }
  const head = ordered.slice(0, 4);
  const tail = ordered.slice(4);
  const rowKey = (entry: { decision: AiDecision; originalIndex: number }) =>
    entry.decision.id ?? `${entry.decision.purpose}-${entry.originalIndex}`;
  const renderEntry = (entry: { decision: AiDecision; originalIndex: number }) => {
    const key = rowKey(entry);
    return (
      <DecisionRow
        decision={entry.decision}
        key={key}
        onToggle={() => {
          setOpenKey(openKey === key ? null : key);
        }}
        onCite={onCite}
        open={openKey === key}
        threshold={threshold}
      />
    );
  };
  return (
    <section aria-label={t("ai_decisions_card")} className={cn("mb-5", className)}>
      <RunHeader
        count={decisions.length}
        icon={Scale}
        title={t("ai_decisions_card")}
        trailing={
          judged.length > 0 ? (
            <Badge
              className="ms-auto shrink-0 tabular-nums"
              tone={failCount > 0 ? "danger" : warnCount > 0 ? "warning" : "ok"}
              variant="soft"
            >
              {t("ai_dec_passed", { a: String(passTotal), b: String(judged.length) })}
            </Badge>
          ) : summaryKey ? (
            <span
              className={cn(
                "ms-auto inline-flex shrink-0 items-center rounded-full px-2 py-0.5 text-xs font-medium",
                calibratedVerdictTone(view.verdict),
              )}
            >
              {t(summaryKey)}
            </span>
          ) : undefined
        }
      />
      <div className="mt-2.5 space-y-2.5 px-1" role="list">
        {head.map(renderEntry)}
      </div>
      {tail.length > 0 ? (
        <Collapse className={expanded ? "mt-2.5" : ""} open={expanded} unmountAfterHide>
          <div className="space-y-2.5 px-1" role="list">
            {tail.map(renderEntry)}
          </div>
        </Collapse>
      ) : null}
      {hidden > 0 ? (
        <div className="mt-2 flex justify-start">
          <CapMoreButton expanded={expanded} hidden={hidden} labels={labels} onToggle={toggle} />
        </div>
      ) : null}
    </section>
  );
}
