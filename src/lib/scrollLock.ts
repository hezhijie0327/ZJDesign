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
    // Measure the REAL layout width change from hiding overflow, rather than
    // assuming it equals the pre-lock scrollbar width: with `scrollbar-gutter: stable`
    // the gutter stays reserved on lock (delta = 0, never double-compensate), and
    // overlay scrollbars / jsdom zero-layout also yield delta = 0.
    const beforeClientW = document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (beforeClientW > 0) {
      const freedWidth = document.documentElement.clientWidth - beforeClientW;
      if (freedWidth > 0) {
        const computedPr = Number.parseFloat(window.getComputedStyle(document.body).paddingRight) || 0;
        document.body.style.paddingRight = `${computedPr + freedWidth}px`;
      }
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
