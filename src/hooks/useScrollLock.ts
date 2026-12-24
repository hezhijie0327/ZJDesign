// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { useEffect } from "react";

import { lockBodyScroll, unlockBodyScroll } from "../lib/scrollLock.ts";

/** Hook binding over the shared reference-counted body scroll lock. */
export function useScrollLock(locked: boolean): void {
  useEffect(() => {
    if (!locked) return;
    lockBodyScroll();
    return () => unlockBodyScroll();
  }, [locked]);
}
