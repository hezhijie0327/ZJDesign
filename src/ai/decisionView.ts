// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import type { AiDecisionView, AiDecisionViewItem, AiTranslate, DecisionPolarity, DecisionStatus } from "./types.ts";

export interface NormalizeDecisionOptions {
  /** Explicit fallback threshold from real gate config (0..1). Never
      defaulted to 0.5 -- absent means no threshold marker. */
  threshold?: number;
  /** Optional translator for item `label_key` strings (package catalog). */
  t?: AiTranslate;
  translate?: AiTranslate;
}

const VERDICT_MARGIN = 0.1;

function asRecord(value: unknown): Record<string, unknown> | null {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as Record<string, unknown>) : null;
}

function textOf(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() ? value : undefined;
}

function numberOf(value: unknown): number | undefined {
  const n =
    typeof value === "number" ? value : typeof value === "string" && value.trim() !== "" ? Number(value) : Number.NaN;
  return Number.isFinite(n) ? n : undefined;
}

function ratioOf(value: unknown): number | undefined {
  const n = numberOf(value);
  return n === undefined ? undefined : Math.max(0, Math.min(1, n));
}

function numberList(value: unknown): number[] | undefined {
  if (!Array.isArray(value)) {
    return undefined;
  }
  const out = value.map(numberOf).filter((n): n is number => n !== undefined);
  return out.length > 0 ? out : undefined;
}

function numericMap(value: unknown): Record<string, number> | undefined {
  const rec = asRecord(value);
  if (!rec) {
    return undefined;
  }
  const out: Record<string, number> = {};
  for (const [key, raw] of Object.entries(rec)) {
    const n = numberOf(raw);
    if (n !== undefined) {
      out[key] = n;
    }
  }
  return Object.keys(out).length > 0 ? out : undefined;
}

function stringMap(value: unknown): Record<string, string> | undefined {
  const rec = asRecord(value);
  if (!rec) {
    return undefined;
  }
  const out: Record<string, string> = {};
  for (const [key, raw] of Object.entries(rec)) {
    if (raw !== undefined && raw !== null) {
      out[key] = String(raw);
    }
  }
  return Object.keys(out).length > 0 ? out : undefined;
}

function paramMap(value: unknown): Record<string, string | number> | undefined {
  const rec = asRecord(value);
  if (!rec) {
    return undefined;
  }
  const out: Record<string, string | number> = {};
  for (const [key, raw] of Object.entries(rec)) {
    if (typeof raw === "string" || typeof raw === "number") {
      out[key] = raw;
    }
  }
  return Object.keys(out).length > 0 ? out : undefined;
}

function normalizePolarity(value: unknown): DecisionPolarity | undefined {
  if (value === "for" || value === "positive") return "for";
  if (value === "against" || value === "negative") return "against";
  if (value === "neutral") return "neutral";
  return undefined;
}

function normalizeStatus(value: unknown): DecisionStatus | undefined {
  if (value === "pass" || value === "ok") return "pass";
  if (value === "warn" || value === "warning") return "warn";
  if (value === "fail" || value === "failed" || value === "error") return "fail";
  if (value === "pending") return "pending";
  return undefined;
}

function isPrimitiveAnswer(value: Record<string, unknown>): boolean {
  return (
    "noul" in value ||
    value.type === "noul" ||
    value.type === "choice" ||
    value.type === "score" ||
    value.kind === "noul" ||
    value.kind === "choice" ||
    value.kind === "score"
  );
}

function kindOf(rec: Record<string, unknown>): AiDecisionViewItem["kind"] {
  const raw = rec.kind ?? rec.type;
  if (raw === "noul" || raw === "choice" || raw === "score" || raw === "count" || raw === "text") {
    return raw;
  }
  if ("noul" in rec) return "noul";
  if (typeof rec.chosen === "string" || typeof rec.choice === "string" || rec.probabilities !== undefined) {
    return rec.score !== undefined || rec.value !== undefined ? "score" : "choice";
  }
  if (rec.score !== undefined && rec.probabilities === undefined && typeof rec.value !== "string") return "noul";
  return "text";
}

function maxLevelOf(
  probabilities: Record<string, number> | undefined,
  legend: Record<string, string> | undefined,
): number | undefined {
  const keys = [...Object.keys(probabilities ?? {}), ...Object.keys(legend ?? {})].map(Number).filter(Number.isFinite);
  return keys.length > 0 ? Math.max(...keys) : undefined;
}

interface ItemContext {
  threshold?: number;
  polarity?: DecisionPolarity;
  label?: string;
  translate?: AiTranslate;
  index: number;
}

function normalizeItem(raw: unknown, ctx: ItemContext): AiDecisionViewItem {
  const rec = asRecord(typeof raw === "number" ? { type: "noul", noul: raw } : raw) ?? {};
  const kind = kindOf(rec);
  const probabilities = numericMap(rec.probabilities);
  const legend = stringMap(rec.legend);
  const scaleMax = numberOf(rec.scale_max ?? rec.scaleMax) ?? maxLevelOf(probabilities, legend);
  const id = textOf(rec.id) ?? textOf(rec.key) ?? `item-${ctx.index + 1}`;
  const key = textOf(rec.key) ?? id;
  const labelKey = textOf(rec.label_key);
  const labelParams = paramMap(rec.label_params);
  const translated = labelKey && ctx.translate ? ctx.translate(labelKey, labelParams) : undefined;
  const label =
    textOf(rec.label) ?? textOf(rec.label_text) ?? textOf(translated) ?? textOf(rec.claim) ?? ctx.label ?? key;
  const threshold = ratioOf(rec.threshold) ?? ctx.threshold;
  const polarity = normalizePolarity(rec.polarity) ?? ctx.polarity;
  const status = normalizeStatus(rec.status);
  const confidence = ratioOf(rec.confidence);
  const ref = numberOf(rec.ref);

  const item: AiDecisionViewItem = { id, key, label, kind };
  if (ctx.label !== undefined || rec.label !== undefined || rec.label_text !== undefined || labelKey !== undefined) {
    item.label = label;
  }
  if (textOf(rec.subject)) item.subject = textOf(rec.subject);
  if (textOf(rec.note)) item.note = textOf(rec.note);
  if (textOf(rec.detail)) item.detail = textOf(rec.detail);
  if (textOf(rec.claim)) item.claim = textOf(rec.claim);
  if (labelKey) item.label_key = labelKey;
  if (labelParams) item.label_params = labelParams;
  if (textOf(rec.label_text)) item.label_text = textOf(rec.label_text);
  if (threshold !== undefined) item.threshold = threshold;
  if (polarity !== undefined) item.polarity = polarity;
  if (status !== undefined) item.status = status;
  if (confidence !== undefined) item.confidence = confidence;
  if (textOf(rec.verdict)) item.verdict = textOf(rec.verdict);
  if (probabilities) item.probabilities = probabilities;
  if (legend) item.legend = legend;
  if (scaleMax !== undefined) {
    item.scale_max = scaleMax;
    item.scaleMax = scaleMax;
  }
  if (ref !== undefined) item.ref = ref;
  const sources = numberList(rec.sources);
  const citations = numberList(rec.citations);
  if (sources) item.sources = sources;
  if (citations) item.citations = citations;

  if (kind === "noul") {
    const prob = ratioOf(rec.noul ?? rec.value ?? rec.score);
    if (prob !== undefined) {
      item.score = prob;
      item.value = numberOf(rec.value ?? rec.noul) ?? prob;
    }
  } else if (kind === "score") {
    const rawScore = numberOf(rec.value ?? rec.score);
    if (rawScore !== undefined) item.value = rawScore;
    if (rawScore !== undefined && scaleMax !== undefined && scaleMax > 0) {
      item.score = ratioOf(rawScore / scaleMax);
    } else {
      const direct = ratioOf(rec.score);
      if (direct !== undefined) item.score = direct;
    }
  } else if (kind === "choice") {
    const chosen = textOf(rec.chosen ?? rec.choice ?? (typeof rec.value === "string" ? rec.value : undefined));
    if (chosen) {
      item.chosen = chosen;
      item.value = chosen;
    }
    const directScore = ratioOf(rec.score);
    if (directScore !== undefined) item.score = directScore;
  } else if (kind === "count") {
    const count = numberOf(rec.count ?? rec.value);
    if (count !== undefined) {
      item.count = count;
      item.value = count;
    }
  } else if (rec.value !== undefined && (typeof rec.value === "number" || typeof rec.value === "string")) {
    item.value = rec.value;
  }
  return item;
}

function failingStatus(
  key: string,
  ref: number | undefined,
  failing: unknown[],
  purpose: string,
): DecisionStatus | undefined {
  const hit = failing.some(
    (entry) =>
      String(entry) === key ||
      (ref !== undefined && String(entry) === String(ref)) ||
      (key.startsWith("s_") && String(entry) === key.slice(2)),
  );
  if (hit) return purpose === "claim_check" ? "warn" : "fail";
  return "pass";
}

function itemsFromDecision(
  d: Record<string, unknown>,
  optThreshold: number | undefined,
  t?: AiTranslate,
): AiDecisionViewItem[] {
  const record = asRecord(d.record) ?? {};
  const view = asRecord(d.view);
  const fallbackThreshold =
    ratioOf(d.threshold) ?? ratioOf(record.threshold) ?? ratioOf(view?.threshold) ?? optThreshold;
  const fallbackPolarity = normalizePolarity(record.polarity);
  const purposeRaw = typeof d.purpose === "string" ? d.purpose : "";
  const purpose = purposeRaw.startsWith("sub:") ? purposeRaw.slice(4) : purposeRaw;

  if (view && Array.isArray(view.items) && view.items.length > 0) {
    return view.items.map((raw, index) =>
      normalizeItem(raw, {
        index,
        ...(fallbackThreshold !== undefined ? { threshold: fallbackThreshold } : {}),
        ...(fallbackPolarity !== undefined ? { polarity: fallbackPolarity } : {}),
        ...(t ? { translate: t } : {}),
      }),
    );
  }

  const answer = d.answer ?? record.answers ?? record.answer;
  // Partial gate payload carrying score/noul/threshold at the top level
  // without an `answer` wrapper (or a bare item handed to the normalizer).
  if (
    answer === undefined &&
    (d.noul !== undefined ||
      d.score !== undefined ||
      d.kind === "noul" ||
      d.kind === "score" ||
      d.kind === "count" ||
      d.kind === "choice")
  ) {
    const fallbackLabel = textOf(d.label) ?? textOf(d.question) ?? textOf(d.target) ?? textOf(d.purpose);
    const item = normalizeItem(d, {
      index: 0,
      ...(fallbackThreshold !== undefined ? { threshold: fallbackThreshold } : {}),
      ...(fallbackPolarity !== undefined ? { polarity: fallbackPolarity } : {}),
      ...(fallbackLabel ? { label: fallbackLabel } : {}),
      ...(t ? { translate: t } : {}),
    });
    if (item.subject === undefined && textOf(d.target)) item.subject = textOf(d.target);
    return [item];
  }
  if (answer !== undefined && answer !== null) {
    const primitive = typeof answer === "number" ? { type: "noul", noul: answer } : asRecord(answer);
    if (primitive && (isPrimitiveAnswer(primitive) || "noul" in primitive)) {
      const item = normalizeItem(primitive, {
        index: 0,
        ...(fallbackThreshold !== undefined ? { threshold: fallbackThreshold } : {}),
        ...(fallbackPolarity !== undefined ? { polarity: fallbackPolarity } : {}),
        ...(t ? { translate: t } : {}),
      });
      const singleLabel = textOf(d.question) ?? textOf(d.target);
      if (singleLabel) item.label = singleLabel;
      if (!item.subject && textOf(d.target)) item.subject = textOf(d.target);
      if (!item.status && Array.isArray(record.failing)) {
        item.status = failingStatus(item.key ?? "answer", item.ref, record.failing, purpose);
      }
      return [item];
    }
    const map = asRecord(answer);
    if (map && Object.keys(map).length > 0) {
      const questions = Array.isArray(d.record_questions)
        ? d.record_questions.map(asRecord).filter((q): q is Record<string, unknown> => q !== null)
        : [];
      const titles = typeof d.target === "string" && d.target ? d.target.split(" / ") : [];
      const failing = Array.isArray(record.failing) ? record.failing : null;
      return Object.entries(map).map(([entryKey, value], index) => {
        const q = questions.find((entry) => String(entry.name ?? "") === entryKey);
        const taskIdx = Number(entryKey.replace("task_", ""));
        const byPosition =
          entryKey.startsWith("task_") && Number.isInteger(taskIdx) && taskIdx >= 0
            ? textOf(titles[taskIdx])
            : undefined;
        const label = textOf(q?.label_text) ?? textOf(q?.instructions) ?? byPosition ?? entryKey;
        const item = normalizeItem(value, {
          index,
          label,
          ...(fallbackThreshold !== undefined ? { threshold: fallbackThreshold } : {}),
          ...(fallbackPolarity !== undefined ? { polarity: fallbackPolarity } : {}),
          ...(t ? { translate: t } : {}),
        });
        item.id = entryKey;
        item.key = entryKey;
        if (!item.note && textOf(q?.why)) item.note = textOf(q?.why);
        if (!item.status && failing) item.status = failingStatus(entryKey, item.ref, failing, purpose);
        return item;
      });
    }
  }

  // Legacy outline preflight carries record counts with no answer payload.
  if (
    purpose === "outline" ||
    (answer === undefined && (record.sections !== undefined || record.entities !== undefined))
  ) {
    const countDefs: Array<{ key: string; label: string; raw: unknown; warn?: boolean }> = [
      { key: "sections", label: "Sections", raw: record.sections },
      { key: "entities", label: "Entities", raw: record.entities },
      { key: "uncovered", label: "Uncovered", raw: record.uncovered, warn: true },
    ];
    const counts = countDefs.flatMap((def) => {
      const count = numberOf(def.raw);
      if (count === undefined) return [];
      const item: AiDecisionViewItem = {
        id: def.key,
        key: def.key,
        label: def.label,
        kind: "count",
        count,
        value: count,
      };
      if (def.warn && count > 0) {
        item.status = "warn";
        item.polarity = "against";
      }
      return [item];
    });
    if (counts.length > 0) return counts;
  }

  const label = textOf(d.target) ?? textOf(d.question) ?? (purposeRaw || textOf(d.id) || "decision");
  const hasRealField = Boolean(
    purposeRaw ||
      textOf(d.target) ||
      textOf(d.question) ||
      d.answer !== undefined ||
      textOf(d.id) ||
      textOf(d.verdict) ||
      textOf(record.verdict),
  );
  if (!hasRealField) {
    return [];
  }
  const item = normalizeItem(
    { kind: "text", label },
    {
      index: 0,
      ...(fallbackThreshold !== undefined ? { threshold: fallbackThreshold } : {}),
      ...(fallbackPolarity !== undefined ? { polarity: fallbackPolarity } : {}),
    },
  );
  if (textOf(d.question) && textOf(d.question) !== item.label) item.detail = textOf(d.question);
  else if (typeof answer === "string" && answer.trim()) item.detail = answer;
  const verdict = textOf(d.verdict) ?? textOf(record.verdict);
  if (verdict) item.verdict = verdict;
  const status = normalizeStatus(d.status ?? record.status);
  if (status) item.status = status;
  return [item];
}

function numericScoreOf(item: AiDecisionViewItem): number | undefined {
  if (item.score !== undefined) return ratioOf(item.score);
  if (item.kind === "noul" && typeof item.value === "number") return ratioOf(item.value);
  return undefined;
}

/** Calibrated "high" | "mixed" | "low" verdict ONLY when a real numeric
    score and a real threshold exist (or an explicit verdict string is given).
    `score` above threshold + margin = high, within ±margin = mixed, below
    threshold - margin = low (inverted for against polarity). */
function verdictFor(items: AiDecisionViewItem[], threshold: number | undefined, explicit?: string): string | undefined {
  if (explicit) return explicit;
  const candidate = items.find(
    (item) => numericScoreOf(item) !== undefined && (item.threshold ?? threshold) !== undefined,
  );
  const score = candidate ? numericScoreOf(candidate) : undefined;
  const cut = candidate ? (candidate.threshold ?? threshold) : undefined;
  if (score === undefined || cut === undefined) return undefined;
  const against = candidate?.polarity === "against";
  const delta = against ? cut - score : score - cut;
  if (delta >= VERDICT_MARGIN) return "high";
  if (delta <= -VERDICT_MARGIN) return "low";
  return "mixed";
}

function buildView(
  items: AiDecisionViewItem[],
  source: Record<string, unknown>,
  threshold: number | undefined,
  explicitVerdict: unknown,
): AiDecisionView {
  const view: AiDecisionView = { items };
  const viewThreshold =
    threshold ?? ratioOf(source.threshold) ?? items.find((i) => i.threshold !== undefined)?.threshold;
  if (viewThreshold !== undefined) view.threshold = viewThreshold;
  const verdict = verdictFor(items, viewThreshold, textOf(explicitVerdict));
  if (verdict) view.verdict = verdict;
  if (textOf(source.summary)) view.summary = textOf(source.summary);
  if (textOf(source.outcome)) view.outcome = textOf(source.outcome);
  const topScore = ratioOf(source.score);
  if (topScore !== undefined) view.score = topScore;
  return view;
}

/**
 * Pure defensive normalizer for calibrated decision view models.
 *
 * Accepts a legacy `AiDecision[]`, an `{ decisions: [...] }` batch payload, a
 * single `AiDecision` (with or without `view`), an already-shaped `AiDecisionView`
 * (`{ items: [...] }`), or a partial gate record (`{ answer, record, ... }`).
 * Never fabricates thresholds, polarity, or numeric scores that are absent:
 * missing `threshold` / `polarity` / `score` stay `undefined` so the UI omits
 * markers and blank tracks instead of inventing 0.5 gates or 0% bars.
 */
export function normalizeDecisionView(input: unknown, options?: NormalizeDecisionOptions): AiDecisionView {
  const optThreshold = ratioOf(options?.threshold);
  const translate = options?.t ?? options?.translate;
  if (Array.isArray(input)) {
    const items = input.flatMap(
      (entry) =>
        normalizeDecisionView(entry, {
          ...(optThreshold !== undefined ? { threshold: optThreshold } : {}),
          ...(translate ? { t: translate } : {}),
        }).items,
    );
    return buildView(items, {}, optThreshold, undefined);
  }
  const rec = asRecord(input);
  if (!rec) {
    return { items: [] };
  }
  if (Array.isArray(rec.decisions)) {
    const items = (rec.decisions as unknown[]).flatMap(
      (entry) =>
        normalizeDecisionView(entry, {
          ...(optThreshold !== undefined ? { threshold: optThreshold } : {}),
          ...(translate ? { t: translate } : {}),
        }).items,
    );
    return buildView(items, rec, optThreshold, rec.verdict);
  }
  if (Array.isArray(rec.items) && rec.purpose === undefined && rec.answer === undefined && rec.answers === undefined) {
    const fallbackThreshold = optThreshold ?? ratioOf(rec.threshold);
    const fallbackPolarity = normalizePolarity(rec.polarity);
    const items = rec.items.map((raw, index) =>
      normalizeItem(raw, {
        index,
        ...(fallbackThreshold !== undefined ? { threshold: fallbackThreshold } : {}),
        ...(fallbackPolarity !== undefined ? { polarity: fallbackPolarity } : {}),
        ...(translate ? { translate } : {}),
      }),
    );
    return buildView(items, rec, fallbackThreshold, rec.verdict);
  }
  // Single AiDecision (or partial gate payload). If a wrapper carries `view`
  // alongside `decisions`/`items`, items branch above already handled it.
  const view = asRecord(rec.view);
  const items = itemsFromDecision(rec, optThreshold, translate);
  return buildView(items, rec, optThreshold ?? ratioOf(view?.threshold), rec.verdict ?? view?.verdict);
}
