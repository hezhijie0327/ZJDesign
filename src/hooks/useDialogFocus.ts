// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import type { RefObject } from "react";
import { useEffect, useRef } from "react";

import { useOverlayLayer } from "../lib/overlayStack.ts";

export interface DialogFocusOptions {
  /** Escape handler invoked by the shared overlay stack ONLY when this dialog
   *  is the topmost Escape-owning layer. Omit when the caller owns its own
   *  Escape handling (legacy Escape listeners then keep working untouched). */
  onEscape?: (event: KeyboardEvent) => void;
  /** Override stack Escape ownership (defaults to true when `onEscape` is
   *  provided — so a non-dismissible dialog with no `onEscape` can also pass
   *  `escapeEnabled: true` explicitly to swallow Escape without closing). */
  escapeEnabled?: boolean;
}

/**
 * Focus management for modal dialogs, backed by the ONE shared overlay stack
 * (`src/lib/overlayStack.ts`):
 * - Tab cycles inside this dialog INCLUDING `[contenteditable="true"]` (TipTap),
 *   and automatically stands down while focus lives inside a HIGHER portaled
 *   layer (e.g. a Popover opened above the modal) or another stacked dialog.
 * - Initial focus moves to `[data-dialog-close]` (or the dialog); on close
 *   focus returns to the previously focused trigger.
 * - When `onEscape` (or `escapeEnabled`) is supplied, Escape runs through the
 *   stack's top-layer-only dispatch — never closing stacked dialogs together.
 */
export function useDialogFocus<T extends HTMLElement>(
  active = true,
  options: DialogFocusOptions = {},
): RefObject<T | null> {
  const ref = useRef<T>(null);
  const { onEscape, escapeEnabled } = options;

  useOverlayLayer({
    active,
    getNode: () => ref.current,
    trapFocus: true,
    onEscape,
    escapeEnabled: escapeEnabled ?? Boolean(onEscape),
  });

  const returnFocusRef = useRef<HTMLElement | null>(null);

  // Track the opener WHILE closed: child autoFocus refs/effects run BEFORE a
  // parent's passive effect, so reading activeElement after open captures the
  // dialog's own autofocused child (which unmounts on close -> focus drops to body).
  useEffect(() => {
    if (active) return;
    if (document.activeElement instanceof HTMLElement) {
      returnFocusRef.current = document.activeElement;
    }
    const onFocusIn = (event: FocusEvent) => {
      if (event.target instanceof HTMLElement) returnFocusRef.current = event.target;
    };
    document.addEventListener("focusin", onFocusIn);
    return () => document.removeEventListener("focusin", onFocusIn);
  }, [active]);

  useEffect(() => {
    if (!active) {
      return;
    }
    const dialog = ref.current;
    const activeEl = document.activeElement;
    const previouslyFocused =
      returnFocusRef.current ?? (activeEl instanceof HTMLElement && !dialog?.contains(activeEl) ? activeEl : null);
    const close = dialog?.querySelector<HTMLElement>("[data-dialog-close]");
    const focusAlreadyInside = Boolean(dialog && activeEl instanceof HTMLElement && dialog.contains(activeEl));
    if (!focusAlreadyInside) (close ?? dialog)?.focus();
    return () => {
      // Restore focus only if nothing else has claimed it meanwhile (e.g. a
      // sibling/child overlay still open above must keep its own focus) and the
      // opener is still connected to the document.
      const current = document.activeElement;
      if (
        (current === null || current === document.body || dialog?.contains(current)) &&
        previouslyFocused &&
        previouslyFocused.isConnected
      ) {
        previouslyFocused.focus({ preventScroll: true });
      }
    };
  }, [active]);

  return ref;
}
