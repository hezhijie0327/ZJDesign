// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { Image } from "../../atoms/Image/Image.tsx";
import { Meter } from "../../atoms/Meter/Meter.tsx";
import type { Translator } from "../../i18n/context.tsx";
import { useZjT } from "../../i18n/context.tsx";
import type { ZjStringKey } from "../../i18n/en.ts";
import { formatScore } from "../../lib/format.ts";
import { DebugPane } from "../../matter/run/DebugPane.tsx";
import { cn } from "../../styles/cn.ts";

type T = Translator<ZjStringKey>;

const CHOICE_LABELS: Record<string, ZjStringKey> = {
  covered: "ai_dec_opt_covered",
  uncovered: "ai_dec_opt_uncovered",
};

export function asRecord(value: unknown): Record<string, unknown> | null {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as Record<string, unknown>) : null;
}

export function pctOf(v: number): string {
  return `${Math.round(v * 100)}%`;
}

export function clamp01(value: unknown): number {
  const n = Number(value);
  return Number.isFinite(n) ? Math.max(0, Math.min(1, n)) : 0;
}

export function trimScore(score: number): string {
  return Number.isInteger(score) ? String(score) : formatScore(score);
}

export function optionLabel(option: string, t: T): string {
  const key = CHOICE_LABELS[option];
  return key ? t(key) : option;
}

/** Compact probability track on the `Meter` atom (solid track fills, scaleX). */
function Bar({ pct, highlight = false }: { pct: number; highlight?: boolean }) {
  return (
    <Meter
      ariaLabel={`${pctOf(clamp01(pct))}`}
      fillClassName={cn(
        "transition-[transform,background-color] dur-base ease-standard",
        highlight ? "bg-accent-strong" : "bg-line",
      )}
      max={1}
      role="meter"
      trackClassName="h-1 w-14 shrink-0"
      value={clamp01(pct)}
    />
  );
}

export interface ProbRowProps {
  label: string;
  pct: number;
  highlight?: boolean;
  /** Optional leading mark inside the label (e.g. the chosen Check glyph) */
  leading?: ReactNode;
}

/** One distribution row: label (+ optional leading mark) + Meter track + %. */
export function ProbRow({ label, pct, highlight = false, leading }: ProbRowProps) {
  return (
    <div className="flex items-center gap-2 text-xs" title={label}>
      <span
        className={cn(
          "min-w-0 flex-1 truncate transition-colors dur-fast ease-standard",
          highlight ? "font-medium text-accent" : "text-ink-2",
        )}
        dir="auto"
      >
        {leading}
        {label}
      </span>
      <Bar highlight={highlight} pct={pct} />
      <span
        className={cn(
          "w-9 shrink-0 text-end font-mono text-xs tabular-nums transition-colors dur-fast ease-standard",
          highlight ? "text-accent" : "text-ink-3",
        )}
      >
        {pctOf(pct)}
      </span>
    </div>
  );
}

export interface DecisionImagesProps {
  images: string[];
  /** Localized alt prefix (meaningful alt, never hardcoded "image-1") */
  altPrefix: string;
}

export function DecisionImages({ images, altPrefix }: DecisionImagesProps) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {images.map((url, index) => (
        <Image
          alt={`${altPrefix} ${index + 1}`}
          className="size-16 rounded-lg border border-line"
          fallbackClassName="size-16 rounded-lg border border-line"
          key={url}
          src={url}
          title={`${altPrefix} ${index + 1}`}
        />
      ))}
    </div>
  );
}

/** The three-primitive answer renderer (choice / score / noul): shared
 *  `ProbRow` + `Meter` tracks and `DebugPane` for unknown raw JSON shapes. */
export function AnswerValue({ answer }: { answer: unknown }) {
  const t = useZjT();
  const record = asRecord(answer);
  if (!record) {
    return <DebugPane content={JSON.stringify(answer, null, 2)} label={t("ai.debug.raw")} maxH="max-h-40" />;
  }
  if (record.type === "noul" || "noul" in record) {
    const yes = clamp01(record.noul);
    const yesWins = yes >= 0.5;
    return (
      <div className="mt-1.5">
        <Meter
          ariaLabel={`${t("ai_dec_yes")} ${pctOf(yes)}`}
          fillClassName={yesWins ? "bg-accent-strong" : "bg-line"}
          max={1}
          role="meter"
          trackClassName="h-1.5 w-full"
          value={yes}
        />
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
            <ProbRow
              highlight={isChosen}
              key={option}
              label={optionLabel(option, t)}
              leading={
                <span className="relative me-1 inline-block size-3 align-[-2px]">
                  <Check
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-0 size-3 text-accent transition-[opacity,scale] dur-base ease-standard",
                      isChosen ? "scale-100 opacity-100" : "scale-50 opacity-0",
                    )}
                  />
                </span>
              }
              pct={Number(p) || 0}
            />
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
  return <DebugPane content={JSON.stringify(answer, null, 2)} label={t("ai.debug.raw")} maxH="max-h-40" />;
}
