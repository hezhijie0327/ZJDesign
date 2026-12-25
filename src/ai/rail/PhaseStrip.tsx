// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { useZjT } from "../../i18n/index.ts";
import { PhaseStrip as PackagePhaseStrip, type PhaseStripState } from "../../matter/run/PhaseStrip.tsx";
import type { AiSearchStage } from "../types.ts";

export type { PhaseStripState };

export interface PhaseStripProps {
  stage?: AiSearchStage;
  state?: PhaseStripState;
  className?: string;
}

const LABELS: Record<AiSearchStage, "ai_phase_ideate" | "ai_phase_plan" | "ai_phase_research" | "ai_phase_write"> = {
  ideate: "ai_phase_ideate",
  plan: "ai_phase_plan",
  research: "ai_phase_research",
  write: "ai_phase_write",
};

/** The run's macro-stage spine (plan → research → write), riding the
    package PhaseStrip: the wire stage enum maps onto the generic segments
    (the ideate run is ITS OWN single segment -- rendering the
    three-segment research spine with two dead segments would read as a
    search that never searched). */
export function PhaseStrip({ stage, state = "streaming", className }: PhaseStripProps) {
  const t = useZjT();
  if (!stage) {
    return null;
  }
  const order: readonly AiSearchStage[] = stage === "ideate" ? ["ideate"] : ["plan", "research", "write"];
  return (
    <PackagePhaseStrip
      className={className}
      current={stage}
      segments={order.map((name) => ({ key: name, label: t(LABELS[name]) }))}
      state={state}
    />
  );
}
