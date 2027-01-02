// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import {
  Boxes,
  ChevronDown,
  CircleAlert,
  CircleCheck,
  CircleHelp,
  ClipboardCheck,
  FileCheck2,
  Gauge,
  LayoutList,
  ListChecks,
  type LucideIcon,
  MessageCircleQuestion,
  Scale,
  ShieldCheck,
  Sparkles,
  TriangleAlert,
} from "lucide-react";
import { useMemo, useState } from "react";
import type { BadgeTone } from "../../atoms/Badge/Badge.tsx";
import { Badge } from "../../atoms/Badge/Badge.tsx";
import { Button } from "../../atoms/Button/Button.tsx";
import { CapMoreButton } from "../../elements/CapList/CapMoreButton.tsx";
import { Citation } from "../../elements/Citation/Citation.tsx";
import { Collapse } from "../../elements/Collapse/Collapse.tsx";
import { useCapExpand } from "../../hooks/useCapExpand.ts";
import type { Translator } from "../../i18n/context.tsx";
import { asAiTranslate, useZjT } from "../../i18n/context.tsx";
import type { ZjStringKey } from "../../i18n/en.ts";
import { formatMs } from "../../lib/format.ts";
import { DebugPane } from "../../matter/run/DebugPane.tsx";
import { RunHeader } from "../../matter/run/RunHeader.tsx";
import { cn } from "../../styles/cn.ts";
import { SURFACE_CELL } from "../../styles/fragments.ts";
import {
  AnswerValue as AnswerValueImpl,
  asRecord,
  clamp01,
  DecisionImages,
  optionLabel,
  ProbRow,
  pctOf,
  trimScore,
} from "../cards/AnswerValue.tsx";
import { normalizeDecisionView } from "../decisionView.ts";
import { InlineCiteText } from "../InlineCiteText.tsx";
import type { AiDecision, AiDecisionViewItem } from "../types.ts";

// Re-exported via `export ... from` so `./ai` barrel & host imports keep the

type T = Translator<ZjStringKey>;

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

interface Verdict {
  text: string;
  tone: BadgeTone;
}

function isPrimitiveAnswer(value: Record<string, unknown>): boolean {
  return "noul" in value || value.type === "noul" || value.type === "choice" || value.type === "score";
}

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

function primitiveVerdict(answer: Record<string, unknown>, t: T, includeScore = true): Verdict | null {
  if (answer.type === "noul" || "noul" in answer) {
    const yes = clamp01(answer.noul);
    return yes >= 0.5
      ? { text: includeScore ? `${t("ai_dec_yes")} ${pctOf(yes)}` : t("ai_dec_yes"), tone: "accent" }
      : { text: includeScore ? `${t("ai_dec_no")} ${pctOf(1 - yes)}` : t("ai_dec_no"), tone: "neutral" };
  }
  if (answer.type === "choice") {
    const chosen = String(answer.choice ?? "");
    if (!chosen) {
      return null;
    }
    const probabilities = asRecord(answer.probabilities) ?? {};
    const confidence = answer.confidence !== undefined ? clamp01(answer.confidence) : clamp01(probabilities[chosen]);
    return {
      text: includeScore ? `${optionLabel(chosen, t)} · ${pctOf(confidence)}` : optionLabel(chosen, t),
      tone: "accent",
    };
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

function decisionVerdicts(
  decision: AiDecision,
  payload: Record<string, unknown> | null,
  t: T,
  items: AiDecisionViewItem[] = [],
  includeScore = true,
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
    const verdict = primitiveVerdict(payload, t, includeScore);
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
      const pass = Math.max(0, rows.length - failing);
      out.push({
        text: t("ai_dec_passed", { a: String(pass), b: String(rows.length) }),
        tone: failing === 0 ? "accent" : "neutral",
      });
    } else if (purpose === "evaluate") {
      if (rows.length === 1 && rows[0]) {
        const verdict = primitiveVerdict(rows[0].value, t, includeScore);
        if (verdict) {
          out.push(verdict);
        }
      }
    } else if (["plan_review", "coverage", "evidence"].includes(purpose)) {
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
          const verdict = primitiveVerdict(rows[0]?.value ?? {}, t, includeScore);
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

/** A decision's expansion: named-verdict-map rows, primitive `AnswerValue`
 *  or `DebugPane` raw JSON with real prose/thumbnail lines above. */
function DecisionBody({ decision, onCite, t }: { decision: AiDecision; onCite?: (n: number) => void; t: T }) {
  const asObject = asRecord(decision.answer);
  const questionLine = decision.question ? (
    <div className="flex items-start gap-1.5 text-xs leading-relaxed text-ink-3">
      <CircleHelp aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-ink-3" />
      <p className="min-w-0 flex-1 wrap-anywhere" dir="auto">
        <InlineCiteText
          inline
          onCiteN={onCite}
          text={decision.question}
          textClassName="text-xs leading-relaxed text-ink-3"
        />
      </p>
    </div>
  ) : null;
  const images = decision.images?.length ? (
    <DecisionImages altPrefix={t("ai_gallery_image")} images={decision.images} />
  ) : null;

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
              <p className="wrap-anywhere text-xs font-medium leading-relaxed text-ink-2" dir="auto">
                <InlineCiteText
                  inline
                  onCiteN={onCite}
                  text={row.label}
                  textClassName="text-xs font-medium leading-relaxed text-ink-2"
                />
              </p>
            )}
            <AnswerValueImpl answer={row.value} />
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
        <AnswerValueImpl answer={asObject} />
      </div>
    );
  }
  if (decision.answer !== undefined) {
    return (
      <div className="space-y-2">
        {questionLine}
        {images}
        <DebugPane content={JSON.stringify(decision.answer, null, 2)} label={t("ai.debug.raw")} maxH="max-h-40" />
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

/** Calibrated 4px threshold gauge (track, fill and ink threshold tick).
 *  Rendered OUTSIDE the fold toggle button so `role="meter"` is never hidden
 *  inside a button's presentational descendants. */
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
  return (
    <span className="mt-1.5 block w-full">
      {score01 !== undefined ? (
        <span
          aria-valuemax={100}
          aria-valuemin={0}
          aria-valuenow={Math.round(score01 * 100)}
          aria-label={label}
          aria-valuetext={thresholdText ? `${pctOf(score01)} · ${thresholdText}` : pctOf(score01)}
          className="relative block h-1 w-full overflow-hidden rounded-full bg-surface-2"
          data-decision-gauge=""
          role="meter"
          title={thresholdText ?? label}
        >
          <span
            className={cn(
              "block h-full w-full origin-left rounded-full transition-[transform,background-color] dur-base ease-standard rtl:origin-right",
              fillClass,
            )}
            style={{ transform: `scaleX(${score01})` }}
          />
          {threshold01 !== undefined ? (
            <span
              aria-hidden="true"
              className="absolute inset-y-0 w-0.5 bg-ink"
              data-threshold-marker=""
              style={{ left: `${threshold01 * 100}%` }}
            />
          ) : null}
        </span>
      ) : (
        <span
          className="relative block h-1 w-full overflow-hidden rounded-full bg-surface-2"
          data-decision-gauge=""
          title={thresholdText}
        >
          {threshold01 !== undefined ? (
            <span
              aria-hidden="true"
              className="absolute inset-y-0 w-0.5 bg-ink"
              data-threshold-marker=""
              style={{ left: `${threshold01 * 100}%` }}
            />
          ) : null}
        </span>
      )}
      {score01 !== undefined ? (
        <span className="mt-1 flex items-center justify-end font-mono text-xs tabular-nums text-ink-3">
          <span>{pctOf(score01)}</span>
        </span>
      ) : thresholdText ? (
        <span className="mt-1 flex items-center font-mono text-xs tabular-nums text-ink-3">
          <span>{thresholdText}</span>
        </span>
      ) : null}
    </span>
  );
}

function StatusGlyph({ status }: { status?: AiDecisionViewItem["status"] }) {
  return (
    <span className="relative grid size-3.5 shrink-0">
      <CircleCheck
        aria-hidden="true"
        className={cn(
          "absolute inset-0 size-3.5 text-ok transition-[opacity,scale] dur-base ease-standard",
          status === "pass" ? "scale-100 opacity-100" : "scale-50 opacity-0",
        )}
      />
      <TriangleAlert
        aria-hidden="true"
        className={cn(
          "absolute inset-0 size-3.5 text-warning transition-[opacity,scale] dur-base ease-standard",
          status === "warn" ? "scale-100 opacity-100" : "scale-50 opacity-0",
        )}
      />
      <CircleAlert
        aria-hidden="true"
        className={cn(
          "absolute inset-0 size-3.5 text-danger transition-[opacity,scale] dur-base ease-standard",
          status === "fail" ? "scale-100 opacity-100" : "scale-50 opacity-0",
        )}
      />
    </span>
  );
}

function probabilitiesChosenOf(item: AiDecisionViewItem): number | undefined {
  const chosen = item.chosen;
  if (!chosen || !item.probabilities) return undefined;
  const p = item.probabilities[chosen];
  return typeof p === "number" && Number.isFinite(p) ? clamp01(p) : undefined;
}

function NormalizedItemView({
  item,
  t,
  onCite,
  showPolarityBadge = true,
}: {
  item: AiDecisionViewItem;
  t: T;
  onCite?: (n: number) => void;
  showPolarityBadge?: boolean;
}) {
  const polarity = item.polarity === "positive" ? "for" : item.polarity === "negative" ? "against" : item.polarity;
  const numericScore =
    item.score !== undefined
      ? clamp01(item.score)
      : item.kind === "noul" && typeof item.value === "number"
        ? clamp01(item.value)
        : undefined;
  const rendersGauge = item.kind !== "choice" && item.kind !== "count" && item.kind !== "score" && item.kind !== "noul";
  const alreadyRenderedPct =
    item.kind === "noul" && numericScore !== undefined
      ? numericScore
      : item.kind === "choice" && probabilitiesChosenOf(item) !== undefined
        ? probabilitiesChosenOf(item)
        : rendersGauge
          ? numericScore
          : undefined;
  const showConfidenceText =
    item.confidence !== undefined &&
    (alreadyRenderedPct === undefined ||
      Math.round(clamp01(item.confidence) * 100) !== Math.round(clamp01(alreadyRenderedPct) * 100));
  const probabilities = item.probabilities;
  const maxLevel =
    item.scale_max ??
    (probabilities ? Math.max(...Object.keys(probabilities).map(Number).filter(Number.isFinite)) : undefined);
  const refN = item.ref;

  return (
    <div className="space-y-1.5" data-decision-item={item.key ?? item.id}>
      <div className="flex items-start gap-1.5">
        {item.status && item.status !== "info" && item.status !== "neutral" ? (
          <StatusGlyph status={item.status} />
        ) : null}
        <p className="min-w-0 flex-1 wrap-anywhere text-xs font-medium text-ink-2" dir="auto">
          <InlineCiteText
            inline
            onCiteN={onCite}
            text={item.label ?? ""}
            textClassName="text-xs font-medium text-ink-2"
          />
        </p>
      </div>
      {item.subject && item.subject !== item.label ? (
        <p className="wrap-anywhere text-control font-medium text-ink" dir="auto">
          {item.subject}
        </p>
      ) : null}
      {item.note ? (
        <p className="wrap-anywhere text-xs leading-relaxed text-ink-3" dir="auto">
          {item.note}
        </p>
      ) : null}
      {item.detail ? (
        <p className="wrap-anywhere text-sm leading-relaxed text-ink-2" dir="auto">
          {item.detail}
        </p>
      ) : null}
      {(showPolarityBadge && polarity) ||
      item.status === "warn" ||
      showConfidenceText ||
      item.ref !== undefined ||
      item.sources?.length ? (
        <div className="flex flex-wrap items-center gap-1.5">
          {showPolarityBadge && polarity === "for" ? (
            <Badge
              size="xs"
              tone={item.status === "fail" ? "danger" : item.status === "warn" ? "warning" : "ok"}
              variant="soft"
            >
              {t("ai.decision.for")}
            </Badge>
          ) : showPolarityBadge && polarity === "against" ? (
            <Badge
              size="xs"
              tone={item.status === "fail" ? "danger" : item.status === "warn" ? "warning" : "neutral"}
              variant="soft"
            >
              {t("ai.decision.against")}
            </Badge>
          ) : showPolarityBadge && polarity === "neutral" ? (
            <Badge size="xs" tone="neutral" variant="soft">
              {t("ai.decision.evidence")}
            </Badge>
          ) : null}
          {item.status === "warn" ? (
            <Badge size="xs" tone="warning" variant="soft">
              {item.verdict ?? t("ai.decision.risks")}
            </Badge>
          ) : null}
          {showConfidenceText ? (
            <span className="font-mono text-xs tabular-nums text-ink-3">
              {t("ai.decision.confidence")} {pctOf(clamp01(item.confidence ?? 0))}
            </span>
          ) : null}
          {refN !== undefined ? <Citation n={refN} onClick={onCite ? () => onCite(refN) : undefined} /> : null}
          {item.sources
            ?.filter((n) => n !== refN)
            .map((n) => (
              <Citation key={`src-${n}`} n={n} onClick={onCite ? () => onCite(n) : undefined} />
            ))}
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
            <p className="wrap-anywhere text-control font-medium text-ink" dir="auto">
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
      {item.kind === "noul" && numericScore !== undefined ? (
        <div className="space-y-1 pt-0.5">
          <ProbRow highlight={numericScore >= 0.5} label={t("ai_dec_yes")} pct={numericScore} />
          <ProbRow highlight={numericScore < 0.5} label={t("ai_dec_no")} pct={1 - numericScore} />
        </div>
      ) : null}
      {item.kind !== "choice" && item.kind !== "count" && item.kind !== "score" && item.kind !== "noul" ? (
        <ScoreGauge label={item.label} score={numericScore} status={item.status} threshold={item.threshold} />
      ) : null}
    </div>
  );
}

function calibratedVerdictKey(verdict: string | undefined): ZjStringKey | undefined {
  if (verdict === "high") return "ai.decision.verdictHigh";
  if (verdict === "mixed") return "ai.decision.verdictMixed";
  if (verdict === "low") return "ai.decision.verdictLow";
  return undefined;
}

function calibratedVerdictTone(verdict: string | undefined): BadgeTone {
  if (verdict === "high") return "ok";
  if (verdict === "mixed") return "warning";
  if (verdict === "low") return "danger";
  return "accent";
}

function headerStatusTone(status: AiDecisionViewItem["status"] | undefined, fallback: BadgeTone): BadgeTone {
  if (status === "pass") return "ok";
  if (status === "warn") return "warning";
  if (status === "fail") return "danger";
  return fallback;
}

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
  const primaryIndex = primaryItem ? rowView.items.indexOf(primaryItem) : -1;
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
  const hasCollapsedScoreGauge = !open && rowView.items.length <= 1 && primaryScore !== undefined;
  const bareHeaderVerdict =
    hasCollapsedScoreGauge && verdicts[0]
      ? decisionVerdicts(decision, payload, t, rowView.items, false)[0]
      : verdicts[0];
  const headerVerdict = bareHeaderVerdict
    ? {
        ...bareHeaderVerdict,
        tone:
          primaryScore !== undefined
            ? headerStatusTone(primaryItem?.status, bareHeaderVerdict.tone)
            : bareHeaderVerdict.tone,
      }
    : undefined;
  const showHeaderVerdict =
    !open && headerVerdict !== undefined && (primaryPolarity === undefined || !hasCollapsedScoreGauge);
  const structuredItems = Boolean(decision.view?.items?.length) || rowView.items.some((item) => item.kind !== "text");
  const showQuestionLine = rowView.items.some((item) => item.label === item.key);

  const shift =
    typeof decision.record?.downgrade === "string"
      ? { label: "ai_dec_downgrade" as const, mode: decision.record.downgrade }
      : typeof decision.record?.upgrade === "string"
        ? { label: "ai_dec_upgrade" as const, mode: decision.record.upgrade }
        : null;
  const shiftValid = shift && (shift.mode === "speed" || shift.mode === "balanced" || shift.mode === "deep");
  const titleText = decision.target || decision.question || decision.purpose;

  return (
    <div
      className={cn(
        SURFACE_CELL,
        "px-2.5 py-2 transition-colors dur-fast ease-standard",
        open && "border-accent-strong/40",
      )}
    >
      {/* Fold toggle wraps ONLY header meta + title; meter and fold body sit
          outside so role="meter" is exposed in the accessibility tree. */}
      <Button
        aria-expanded={open}
        className="group flex w-full flex-col gap-1.5 text-left"
        onClick={onToggle}
        variant="bare"
      >
        <span className="flex w-full items-center gap-2">
          <span className="flex min-w-0 flex-1 items-center gap-1.5 text-xs font-medium text-ink-3">
            <Icon aria-hidden="true" className="size-3.5 shrink-0" />
            <span className="truncate" dir="auto">
              {isSub ? `${t("ai_dec_sub")} · ` : ""}
              {t(meta.label)}
            </span>
          </span>
          <span className="flex shrink-0 items-center gap-1">
            {primaryPolarity === "for" ? (
              <Badge
                className="shrink-0"
                size="xs"
                tone={primaryItem?.status === "fail" ? "danger" : primaryItem?.status === "warn" ? "warning" : "ok"}
              >
                {t("ai.decision.for")}
              </Badge>
            ) : primaryPolarity === "against" ? (
              <Badge
                className="shrink-0"
                size="xs"
                tone={
                  primaryItem?.status === "fail" ? "danger" : primaryItem?.status === "warn" ? "warning" : "neutral"
                }
              >
                {t("ai.decision.against")}
              </Badge>
            ) : null}
            {showHeaderVerdict && headerVerdict ? (
              <Badge className="shrink-0" size="xs" tone={headerVerdict.tone}>
                {headerVerdict.text}
              </Badge>
            ) : null}
          </span>
          {decision.ms ? (
            <span className="shrink-0 font-mono text-xs tabular-nums text-ink-3">{formatMs(decision.ms)}</span>
          ) : null}
          <ChevronDown
            aria-hidden="true"
            className={cn(
              "size-3.5 shrink-0 text-ink-3 transition-transform dur-base ease-standard",
              open && "rotate-180",
            )}
          />
        </span>
        <span
          className={cn("wrap-anywhere text-control font-medium leading-5 text-ink", open ? "" : "line-clamp-2")}
          dir="auto"
        >
          <InlineCiteText
            asLink
            inline
            onCiteN={onCite}
            text={titleText}
            textClassName="text-control font-medium leading-5 text-ink"
          />
        </span>
      </Button>
      {!open && rowView.items.length <= 1 ? (
        <ScoreGauge label={titleText} score={primaryScore} status={primaryItem?.status} threshold={primaryThreshold} />
      ) : null}
      <Collapse open={open} unmountAfterHide>
        <div className="mt-2 space-y-2 border-t border-line/60 pt-2">
          {(!structuredItems && verdicts.length > 1) || shiftValid ? (
            <div className="flex flex-wrap items-center gap-1">
              {!structuredItems
                ? verdicts.map((verdict, index) => (
                    <Badge key={index} size="xs" tone={verdict.tone}>
                      {verdict.text}
                    </Badge>
                  ))
                : null}
              {shiftValid && shift ? (
                <Badge size="xs" tone="accent" variant="outline">
                  {t(shift.label, { mode: t(`mode_${shift.mode}` as ZjStringKey) })}
                </Badge>
              ) : null}
            </div>
          ) : null}
          {structuredItems ? (
            <>
              {showQuestionLine && decision.question ? (
                <p className="wrap-anywhere text-xs leading-relaxed text-ink-3" dir="auto">
                  <InlineCiteText
                    inline
                    onCiteN={onCite}
                    text={decision.question}
                    textClassName="text-xs leading-relaxed text-ink-3"
                  />
                </p>
              ) : null}
              {decision.images?.length ? (
                <DecisionImages altPrefix={t("ai_gallery_image")} images={decision.images} />
              ) : null}
              <div className="divide-y divide-line/60">
                {rowView.items.map((item, index) => (
                  <div className="py-2.5 first:pt-0 last:pb-0" key={item.id ?? item.key ?? index}>
                    <NormalizedItemView
                      item={item}
                      onCite={onCite}
                      showPolarityBadge={index !== primaryIndex || primaryPolarity === undefined}
                      t={t}
                    />
                  </div>
                ))}
              </div>
            </>
          ) : (
            <DecisionBody decision={decision} onCite={onCite} t={t} />
          )}
        </div>
      </Collapse>
    </div>
  );
}

export interface DecisionsCardProps {
  decisions: AiDecision[];
  /** Optional explicit fallback gate threshold (0..1) from real config. */
  threshold?: number;
  labels?: { showMore?: string; showLess?: string };
  className?: string;
  /** Optional citation-locate handler: turns item source `Citation` chips
   *  into buttons that jump to the matching source card */
  onCite?: (n: number) => void;
}

/** The run's DECISION RESULTS module on transparent rail ground: `Badge`
 *  verdict matrix, threshold gauge outside the toggle button, `Citation`
 *  chips, newest-first cap-4 + guarded `CapMoreButton` (no invalid `<li>` in
 *  `<div role="list">` or duplicate fold rows). */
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
        onCite={onCite}
        onToggle={() => setOpenKey(openKey === key ? null : key)}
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
            <Badge className="ms-auto shrink-0" size="xs" tone={calibratedVerdictTone(view.verdict)}>
              {t(summaryKey)}
            </Badge>
          ) : undefined
        }
      />
      <div className="mt-2.5 space-y-2.5 px-1">{head.map(renderEntry)}</div>
      {tail.length > 0 ? (
        <Collapse className={expanded ? "mt-2.5" : ""} open={expanded} unmountAfterHide>
          <div className="space-y-2.5 px-1">{tail.map(renderEntry)}</div>
        </Collapse>
      ) : null}
      {hidden > 0 ? (
        <div className="mt-2 flex justify-start px-1">
          <CapMoreButton expanded={expanded} hidden={hidden} labels={labels} onToggle={toggle} />
        </div>
      ) : null}
    </section>
  );
}
