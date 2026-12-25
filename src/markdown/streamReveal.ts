// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

export type { SmoothRevealStep } from "../hooks/useStreamReveal.ts";
// Back-compat re-export path: the anti-stutter reveal hook lives in
// src/hooks/useStreamReveal.ts so ./chat ThinkBlock can use it without
// statically importing ./markdown. Existing markdown/ai import paths stay intact.
export {
  computeRevealCount,
  computeSmoothRevealStep,
  STREAM_REVEAL,
  useStreamReveal,
} from "../hooks/useStreamReveal.ts";
export type { SmoothPreset } from "./smoothText.ts";
