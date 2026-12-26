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
    // Measure the REAL body layout box width change from hiding overflow (never
    // `documentElement.clientWidth`, which Blink reports WITHOUT subtracting a
    // reserved `scrollbar-gutter` track even though visual layout keeps it). With
    // `scrollbar-gutter: stable` or overlay scrollbars body width stays put
    // (delta = 0, never double-compensate); plain classic scrollbars free their
    // width (delta = +scrollbar width) and get exact body padding compensation.
    const beforeBodyW = document.body.getBoundingClientRect().width;
    document.body.style.overflow = "hidden";
    if (beforeBodyW > 0) {
      const freedWidth = document.body.getBoundingClientRect().width - beforeBodyW;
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
