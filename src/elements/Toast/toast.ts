/** Toast notifications: a tiny global bus so any code path (React or not) can
 *  push a toast; <Toaster /> subscribes and renders the stack. Queue caps at
 *  the last 4 items, auto-dismiss after 3 s.
 *  (Family provenance: same behavior as the ZJKVM pushToast, decoupled from
 *  jotai so the library stays dependency-free.) */

import type { ToastItem } from "./types.ts";

type Listener = (toasts: ToastItem[]) => void;

const listeners = new Set<Listener>();

let toasts: ToastItem[] = [];
let nextId = 1;

function emit() {
  for (const listener of listeners) {
    listener(toasts);
  }
}

/** Push a toast; `tone` picks the border/text treatment ("ok" default).
 *  Danger lingers longer — failure text that vanishes as fast as success
 *  text gets missed, and burst failures would otherwise replace each other
 *  unread. */
const OK_MS = 3000;
const DANGER_MS = 6000;
/** The exit window the Toaster plays (animate-glass-out, --dur-fast) before
    the item unmounts — toasts leave the way every family surface does,
    instead of snapping out of the DOM. */
const EXIT_MS = 150;

function dismiss(id: number): void {
  if (toasts.some((item) => item.id === id && item.leaving)) return;
  toasts = toasts.map((item) => (item.id === id ? { ...item, leaving: true } : item));
  emit();
  window.setTimeout(() => {
    toasts = toasts.filter((item) => item.id !== id);
    emit();
  }, EXIT_MS);
}

export function toast(text: string, tone: ToastItem["tone"] = "ok"): void {
  const id = nextId++;
  toasts = [...toasts.slice(-3), { id, text, tone }];
  emit();
  window.setTimeout(() => dismiss(id), tone === "danger" || tone === "warning" ? DANGER_MS : OK_MS);
}

export function subscribeToasts(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getToasts(): ToastItem[] {
  return toasts;
}
