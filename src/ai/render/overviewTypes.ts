// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/** The overview card's presentation contract: the host app owns the run
 *  stream / persistence hook and hands the card this state. */

export type OverviewPhase = "idle" | "streaming" | "done" | "error";

export interface OverviewStep {
  id: number;
  tool: string;
  label: string;
  status: string;
}

export type OverviewSourceSeed = { n: number; url: string; title: string };

export interface OverviewState {
  phase: OverviewPhase;
  query: string;
  text: string;
  open: boolean;
  error: string | null;
  threadId: string;
  steps: OverviewStep[];
  start: (q: string, context: string, images?: string[], sources?: OverviewSourceSeed[]) => void;
  toggle: (q: string, context: string, images?: string[], sources?: OverviewSourceSeed[]) => void;
  regenerate: () => void;
  reset: () => void;
}
