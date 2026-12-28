// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { cn } from "../../styles/cn.ts";

/** Inner field well (`--bg` recessed paper): reserved for paired input panels
 *  (unit converter twin fields) and external callers; single-readout leaves
 *  sit directly on the card paper. Never override its padding per leaf. */
export const ANSWER_CELL = "rounded-field border border-line/80 bg-bg px-3 py-2";

/** Legacy public shell fragment (kept for `./results` export compatibility).
 *  Internal answer shells use `answerShellClass` for fixed tier geometry. */
export const ANSWER_HIGHLIGHT = "rounded-card border border-accent-strong/35 bg-surface px-4 py-3 text-ink";

/** Answer size tiers: fixed rectangles (`sm`/`md`/`lg` — `w-full` + exact
 *  `height`) for structured widgets, plus `auto` (natural content height at
 *  `p-3`) for general text prose so short text answers hug content like
 *  compact result rows instead of stretching over an empty 224px frame. */
export type AnswerSizeTier = "sm" | "md" | "lg" | "auto";

/** Padding-free outer card base: shell geometry comes only from `answerShellClass`. */
export const ANSWER_CARD = "rounded-card border border-accent-strong/35 bg-surface text-ink";

/** Fixed tier templates on Tailwind's 4px spacing grid (`h-44`=176, `h-56`=224, `h-108`=432). */
export const ANSWER_SIZE_SPECS = {
  /** 176px compact summary: all `compact` answers + classic single-value readouts. */
  sm: {
    width: "w-full",
    height: "h-44",
    frame: "p-3",
    hero: "text-2xl",
    heroMono: "text-xl",
    unitValue: "text-lg",
    section: "mt-3",
    body: "flex min-h-0 flex-1 flex-col overflow-hidden",
  },
  /** 224px standard body: general text, translation/dictionary, full unit converter. */
  md: {
    width: "w-full",
    height: "h-56",
    frame: "p-4",
    hero: "text-3xl",
    heroMono: "text-xl",
    unitValue: "text-xl",
    section: "mt-3",
    body: "flex min-h-0 flex-1 flex-col overflow-hidden",
  },
  /** 432px rich body: weather with trend/daily, stock chart, calculator keypad. */
  lg: {
    width: "w-full",
    height: "h-108",
    frame: "p-4",
    hero: "text-4xl",
    heroMono: "text-2xl",
    unitValue: "text-2xl",
    section: "mt-4",
    body: "flex min-h-0 flex-1 flex-col overflow-hidden",
  },
  /** Natural-height general prose: hugs content at p-3 like compact result cards. */
  auto: {
    width: "w-full",
    height: "",
    frame: "p-3",
    hero: "text-2xl",
    heroMono: "text-xl",
    unitValue: "text-lg",
    section: "mt-2",
    body: "flex flex-col",
  },
} as const;

/** The ONE kind -> tier mapping, mirroring `AnswerSurface` leaf dispatch (any
 *  kind that falls back to `GeneralAnswer` gets `auto`). `compact` always maps
 *  to `sm` (176px). */
export function answerSizeTier(kind: string, compact = false): AnswerSizeTier {
  if (compact) {
    return "sm";
  }
  switch (kind) {
    case "time":
    case "value":
    case "hash":
    case "stats":
    case "tor_check":
    case "self":
      return "sm";
    case "weather":
    case "stock":
    case "calculator":
      return "lg";
    case "translations":
    case "unit_conversion":
      return "md";
    default:
      return "auto";
  }
}

/** Compose the single fixed-size outer card frame (shell owners only). */
export function answerShellClass(tier: AnswerSizeTier, className?: string): string {
  const spec = ANSWER_SIZE_SPECS[tier];
  return cn(ANSWER_CARD, "flex flex-col overflow-hidden", spec.width, spec.height, spec.frame, className);
}

/** Fixed inner body slot class: `flex-1 min-h-0` fills exactly what header/padding leave. */
export function answerBodyClass(tier: AnswerSizeTier): string {
  return ANSWER_SIZE_SPECS[tier].body;
}

/** Shared 2-column key–value stat grid (weather meta + stock stats — never fork). */
export const ANSWER_META_GRID = "grid grid-cols-2 gap-x-6 gap-y-2";
export const ANSWER_META_ITEM = "flex min-w-0 items-baseline justify-between gap-x-3";
export const ANSWER_META_LABEL = "shrink-0 text-xs text-ink-3";
export const ANSWER_META_VALUE = "min-w-0 text-end text-sm font-medium text-ink tabular-nums";
export const ANSWER_META_VALUE_SM = "min-w-0 text-end text-xs font-medium text-ink tabular-nums";

/** Shared footer / source chip row rhythm. */
export const ANSWER_FOOT = "mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-3";
