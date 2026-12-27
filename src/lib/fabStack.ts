// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/** Shared corner FAB stack offsets on the 4px grid so `BackToTop` and the
 *  `TableOfContents` collapse FAB never overlap:
 *  base disc = 24px from bottom + 40px size = top edge at 64px;
 *  second slot = 80px from bottom -> 16px clear air above the base disc. */
export const FAB_STACK = {
  baseBottom: "bottom-6",
  aboveBottom: "bottom-20",
} as const;
