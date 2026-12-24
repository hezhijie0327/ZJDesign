// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/** Reference-counted body scroll lock shared by every overlay surface
 *  (Modal, Drawer, Lightbox, mobile sheets): nested dialogs never unlock
 *  the page while an outer dialog is still open, and unmounting restores
 *  the exact inline `overflow` value that was there before the first lock. */

let lockCount = 0;
let savedOverflow = "";

export function lockBodyScroll(): void {
  if (typeof document === "undefined") return;
  if (lockCount === 0) {
    savedOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
  }
  lockCount += 1;
}

export function unlockBodyScroll(): void {
  if (typeof document === "undefined" || lockCount === 0) return;
  lockCount -= 1;
  if (lockCount === 0) {
    document.body.style.overflow = savedOverflow;
  }
}

/** Test/diagnostic helper: current active lock depth. */
export function bodyScrollLockCount(): number {
  return lockCount;
}
