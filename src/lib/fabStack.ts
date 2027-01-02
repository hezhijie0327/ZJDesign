// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/** Shared corner FAB stack offsets on the 4px grid:
 *  - `baseBottom` (`bottom-6`, 24px): standalone `BackToTop` disc slot (40px disc -> top at 64px).
 *  - `aboveBottom` (`bottom-20`, 80px): second disc above a STANDALONE `BackToTop` (16px clear air above 64px).
 *  - `abovePageNav` (`bottom-40`, 160px): floating FAB above the unified multi-button `PageNavDock`
 *    (`bottom-6` = 24px base, default 3-button capsule ~114px tall reaching ~138px from bottom -> ~22px clear air).
 *    Prefer putting host triggers inside `PageNavDock` `actions` over mounting extra fixed FABs. */
export const FAB_STACK = {
  baseBottom: "bottom-6",
  aboveBottom: "bottom-20",
  abovePageNav: "bottom-40",
} as const;
