import { useSyncExternalStore } from "react";

/** Apple-platform probe for modifier-glyph legends: ⌘ on macOS/iPhone/iPad,
 *  Ctrl elsewhere. Reads navigator.platform first and falls back to the user
 *  agent (iPadOS 13+ reports a desktop Mac UA; some browsers hide platform).
 *  The platform never changes at runtime, so the store subscription is a noop;
 *  useSyncExternalStore keeps SSR hydration safe — the server snapshot is
 *  `false` (Ctrl), and Apple clients switch to ⌘ right after hydration without
 *  a mismatch warning. */
function subscribe(): () => void {
  return () => {};
}

function snapshot(): boolean {
  if (typeof navigator === "undefined") return false;
  return /Mac|iPhone|iPad/i.test(navigator.platform || navigator.userAgent);
}

export function useIsMac(): boolean {
  return useSyncExternalStore(subscribe, snapshot, () => false);
}
