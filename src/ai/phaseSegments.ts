// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import type { AiSearchStage } from "./types.ts";

const PHASE_LABEL_KEYS = {
  ideate: "ai_phase_ideate",
  plan: "ai_phase_plan",
  research: "ai_phase_research",
  write: "ai_phase_write",
} as const;

type PhaseLabelKey = (typeof PHASE_LABEL_KEYS)[keyof typeof PHASE_LABEL_KEYS];

/** Pure segment builder for main `PhaseStrip` from an AI run stage:
 *  ideate is a single-stage strip; plan/research/write carry the 3-step spine. */
export function phaseSegmentsOf(stage?: string, t?: (key: PhaseLabelKey) => string): { key: string; label: string }[] {
  if (!stage || !(stage in PHASE_LABEL_KEYS)) return [];
  const order: readonly AiSearchStage[] = stage === "ideate" ? ["ideate"] : ["plan", "research", "write"];
  return order.map((name) => ({
    key: name,
    label: t
      ? t(PHASE_LABEL_KEYS[name as keyof typeof PHASE_LABEL_KEYS])
      : PHASE_LABEL_KEYS[name as keyof typeof PHASE_LABEL_KEYS],
  }));
}
