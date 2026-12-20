// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import {
  Boxes,
  Check,
  ChevronDown,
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
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { CapList, Collapse, RunHeader } from "../../components/index.ts";
import { useImgFallback } from "../../hooks/index.ts";
import { type Translator, useZjT, type ZjStringKey } from "../../i18n/index.ts";
import { formatMs, formatScore } from "../../lib/format.ts";
import { cn, META_ROW_SWIPE, META_TOGGLE } from "../../styles/index.ts";
import type { AiDecision } from "../types.ts";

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

type Tone = "accent" | "warning" | "neutral";

interface Verdict {
  text: string;
  tone: Tone;
}

const VERDICT_TONE: Record<Tone, string> = {
  accent: "bg-accent-soft text-accent",
  warning: "bg-warning/10 text-warning",
  neutral: "bg-surface-2 text-ink-2",
};

const PILL = "inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium leading-4";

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
function decisionVerdicts(decision: AiDecision, payload: Record<string, unknown> | null, t: T): Verdict[] {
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
    } else if (["plan_review", "coverage", "evidence", "evaluate"].includes(purpose)) {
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
  if (failing > 0) {
    out.push({ text: t("ai_dec_flagged", { n: String(failing) }), tone: "warning" });
  }
  return out;
}

/** The compact probability track shared by the option and level rows. */
function Bar({ pct, highlight = false }: { pct: number; highlight?: boolean }) {
  return (
    <span aria-hidden="true" className="h-1 w-14 shrink-0 overflow-hidden rounded-full bg-ink-3/15">
      <span
        className={`block h-full rounded-full ${highlight ? "bg-accent" : "bg-ink-3/45"}`}
        style={{ width: `${clamp01(pct) * 100}%` }}
      />
    </span>
  );
}

/** One distribution row: label + track + percentage (the chosen/majority
    option takes the accent; long legend labels keep their full text in the
    title attribute). */
function ProbRow({ label, pct, highlight = false }: { label: string; pct: number; highlight?: boolean }) {
  return (
    <div className="flex items-center gap-2 text-xs" title={label}>
      <span className={`min-w-0 flex-1 truncate ${highlight ? "font-medium text-accent" : "text-ink-2"}`} dir="auto">
        {label}
      </span>
      <Bar highlight={highlight} pct={pct} />
      <span
        className={`w-9 shrink-0 text-end font-mono text-[11px] tabular-nums ${highlight ? "text-accent" : "text-ink-3"}`}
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
        <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-ink-3/15">
          <span
            className={`block h-full rounded-full ${yesWins ? "bg-accent" : "bg-ink-3/45"}`}
            style={{ width: `${yes * 100}%` }}
          />
        </div>
        <div className="mt-1 flex items-baseline justify-between text-[11px] tabular-nums">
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
                className={`w-9 shrink-0 text-end font-mono text-[11px] tabular-nums ${
                  isChosen ? "text-accent" : "text-ink-3"
                }`}
              >
                {pctOf(Number(p) || 0)}
              </span>
            </div>
          );
        })}
        {record.confidence !== undefined ? (
          <p className="text-[11px] text-ink-3">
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
          {max !== undefined ? <span className="font-mono text-[11px] tabular-nums text-ink-3">/ {max}</span> : null}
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
          <p className="text-[11px] text-ink-3">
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

/** A decision's expansion: the NAMED-VERDICT-MAP shape (evaluate /
    plan_review / coverage / evidence / claim_check ... -- any
    decision whose answer is {name: primitive verdict}) all ride the ONE
    generic per-row renderer; labels resolve through record_questions
    question text → target title chain → key name, and the card's question
    line only appears as a fallback when a row's label degraded to its bare
    key (the protocol text is machine noise to the user); a single-answer
    primitive renders directly; only a truly unknown shape falls back to
    raw JSON. */
function DecisionBody({ decision }: { decision: AiDecision }) {
  const asObject = asRecord(decision.answer);
  const questionLine = decision.question ? (
    <div className="flex items-start gap-1.5 text-xs leading-relaxed text-ink-3">
      <CircleHelp aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-ink-3/70" />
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
          className="max-h-40 overflow-y-auto overscroll-contain whitespace-pre-wrap break-words text-xs text-ink-2"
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

/**
 * The run's DECISION RESULTS card: EVERY decision-model call --
 * loop gates (depth probe / plan review / coverage referee / read gate /
 * pre-write evidence / claim check) and the model's own evaluate tool --
 * one compact verdict card each.  The collapsed card reads purpose + target
 * + the conclusion at a glance (verdict pills), CLICK expands the structured
 * result (per-question distributions), unknown shapes fall back to the raw
 * JSON -- both question and result stay traceable.  The list reads
 * NEWEST-FIRST and caps at four rows (cap-and-expand), so a long run's
 * latest verdicts lead and the history stays one click away.
 */
/** ONE decision verdict card: meta line (purpose glyph + label + timing +
    chevron), the target/question title, and the verdict pills.  The open
    state is the decision's index in the ORIGINAL array -- new verdicts
    append at the end, so an open row keeps its identity while the list
    streams (the reversed VIEW only changes order). */
function DecisionRow({ decision, open, onToggle }: { decision: AiDecision; open: boolean; onToggle: () => void }) {
  const t = useZjT();
  const isSub = decision.purpose.startsWith("sub:");
  const purpose = isSub ? decision.purpose.slice(4) : decision.purpose;
  const meta = PURPOSE_META[purpose] ?? DEFAULT_PURPOSE;
  const Icon = meta.icon;
  const payload = asRecord(decision.answer);
  const verdicts = decisionVerdicts(decision, payload, t);
  // the depth probe's tier auto-sizing verdict (the wire entry rides
  // verbatim in `record`): a lookup graded 0 downgrades to the speed
  // product, a research-project grade upgrades one step -- the row says
  // so beside the verdict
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
  // measure the collapsed clamp: the Show more affordance appears only
  // when the title actually overflows its two-line box (the open state
  // unclamps, so measure only while collapsed and keep the verdict then)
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
        className={`overflow-hidden rounded-xl border transition-colors ${
          open
            ? "border-accent/35 bg-surface-2/35"
            : "border-line/80 bg-surface-2/20 hover:border-line hover:bg-surface-2/40"
        }`}
      >
        <button
          aria-expanded={open}
          className="group flex w-full flex-col gap-1.5 px-2.5 py-2 text-start"
          onClick={onToggle}
          type="button"
        >
          <span className="flex w-full items-center gap-2">
            <span className="flex min-w-0 max-w-[55%] shrink-0 items-center gap-1.5 text-[11px] font-medium text-ink-3">
              <Icon aria-hidden="true" className="size-3.5 shrink-0 text-ink-3/80" />
              <span className="truncate">
                {isSub ? `${t("ai_dec_sub")} · ` : ""}
                {t(meta.label)}
              </span>
            </span>
            {verdicts.length > 0 || shiftValid ? (
              /* the verdict pills sit left of the latency, right-aligned;
                  too many pills scroll horizontally instead of wrapping */
              <span className={cn(META_ROW_SWIPE, "min-w-0 flex-1")}>
                <span className="ms-auto inline-flex items-center gap-1.5">
                  {verdicts.map((verdict, index) => (
                    <span className={`${PILL} ${VERDICT_TONE[verdict.tone]}`} key={index}>
                      {verdict.text}
                    </span>
                  ))}
                  {shiftValid && shift ? (
                    <span className={`${PILL} border border-accent/35 text-accent`}>
                      {t(shift.label, { mode: t(`mode_${shift.mode}` as ZjStringKey) })}
                    </span>
                  ) : null}
                </span>
              </span>
            ) : (
              <span className="min-w-0 flex-1" />
            )}
            {decision.ms ? (
              <span className="shrink-0 font-mono text-[11px] tabular-nums text-ink-3">{formatMs(decision.ms)}</span>
            ) : null}
            <ChevronDown
              aria-hidden="true"
              className={`size-3.5 shrink-0 text-ink-3 transition-transform ${open ? "rotate-180" : ""}`}
            />
          </span>
          <span
            className={`text-control leading-relaxed text-ink transition-colors group-hover:text-ink ${
              open ? "" : "line-clamp-2 min-h-[3.25em]"
            }`}
            dir="auto"
            ref={titleRef}
          >
            {titleText}
          </span>
          {/* the reserved toggle slot mirrors the plan rows' Snippet control:
              a left-aligned Show more / Show less under the clamped title, so
              every collapsed card keeps the same height */}
          <span className="flex min-h-6 items-center">
            {clipped ? (
              <span className={cn(META_TOGGLE, "text-xs text-ink-3 group-hover:text-ink")}>
                {open ? t("collapse") : t("expand")}
                <ChevronDown
                  aria-hidden="true"
                  className={cn("size-3 shrink-0 transition-transform", open ? "rotate-180" : "")}
                />
              </span>
            ) : null}
          </span>
        </button>
        <Collapse open={open}>
          <div className="border-t border-line/60 px-2.5 py-2.5">
            <DecisionBody decision={decision} />
          </div>
        </Collapse>
      </div>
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
        headClassName="mt-3 space-y-2"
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
        tailClassName="mt-2 space-y-2"
      />
    </div>
  );
}
