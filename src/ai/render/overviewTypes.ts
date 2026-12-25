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

/** One numbered source of the overview's context feed: the SAME [n] the
    model cites, carrying the source card fields and the store's snippet
    body so a persisted/replayed overview run renders and stores its
    sources like a researched run. */
export type OverviewSourceSeed = {
  n: number;
  url: string;
  title: string;
  netloc?: string;
  favicon?: string;
  content?: string;
  kind?: "infobox" | "answer";
  slot?: number;
  engines?: string[];
  history?: boolean;
};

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
