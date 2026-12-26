// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/** Reference-counted body scroll lock shared by every overlay surface
 *  (Modal, Drawer, Lightbox, mobile sheets): nested dialogs never unlock
 *  the page while an outer dialog is still open, and unmounting restores
 *  the exact inline `overflow` value that was there before the first lock. */

let lockCount = 0;
let savedOverflow = "";
let savedPaddingRight = "";

export function lockBodyScroll(): void {
  if (typeof document === "undefined") return;
  if (lockCount === 0) {
    savedOverflow = document.body.style.overflow;
    savedPaddingRight = document.body.style.paddingRight;
    // Classic scrollbar width (0 on overlay scrollbars / jsdom zero-layout):
    // compensate body padding so hiding overflow never shifts centered layout.
    const docClientW = document.documentElement.clientWidth;
    const scrollbarW = docClientW > 0 && docClientW < window.innerWidth ? window.innerWidth - docClientW : 0;
    document.body.style.overflow = "hidden";
    if (scrollbarW > 0) {
      const computedPr = Number.parseFloat(window.getComputedStyle(document.body).paddingRight) || 0;
      document.body.style.paddingRight = `${computedPr + scrollbarW}px`;
    }
  }
  lockCount += 1;
}

export function unlockBodyScroll(): void {
  if (typeof document === "undefined" || lockCount === 0) return;
  lockCount -= 1;
  if (lockCount === 0) {
    document.body.style.overflow = savedOverflow;
    document.body.style.paddingRight = savedPaddingRight;
  }
}

/** Test/diagnostic helper: current active lock depth. */
export function bodyScrollLockCount(): number {
  return lockCount;
}
