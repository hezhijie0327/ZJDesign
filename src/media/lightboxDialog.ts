import {
  type KeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type SyntheticEvent,
  useCallback,
  useEffect,
  useRef,
} from "react";

export interface NativeDialogControllerOptions {
  /** Whether the dialog node is currently mounted (exit-presence render flag). */
  render: boolean;
  /** Desired modal-open state while mounted (false during the exit fade). */
  open: boolean;
  /** Close request from user dismissal (cancel, Escape, backdrop, native close). */
  onClose: () => void;
  /** Focus the dialog frame itself on open (default true). */
  focusOnOpen?: boolean;
  /** Backdrop click policy: "self" (target === currentTarget), "outside-rect" (client coords outside rect), or "none". */
  backdrop?: "self" | "outside-rect" | "none";
}

export interface NativeDialogController {
  dialogRef: React.RefObject<HTMLDialogElement | null>;
  attachDialog: (el: HTMLDialogElement | null) => void;
  onCancel: (event: SyntheticEvent<HTMLDialogElement>) => void;
  onClick: (event: ReactMouseEvent<HTMLDialogElement>) => void;
  onEscapeKeyDown: (event: KeyboardEvent<HTMLDialogElement>) => void;
}

/** ONE native-<dialog> lifecycle controller shared by media Lightbox,
 *  LightboxViewer and the results image Lightbox: tracks dialogRef across
 *  exit windows, calls `showModal()` once per mount/open, closes natively on
 *  detach, suppresses synthetic close events from programmatic `close()`,
 *  and handles `cancel` / Escape / backdrop dismissal without double firing.
 *  Escape preventDefault on keydown also suppresses the browser's subsequent
 *  native `cancel` event, so Escape never requests close twice. */
export function useNativeDialog({
  render,
  open,
  onClose,
  focusOnOpen = true,
  backdrop = "self",
}: NativeDialogControllerOptions): NativeDialogController {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const lastDialogRef = useRef<HTMLDialogElement | null>(null);
  const programmaticClose = useRef<WeakSet<HTMLDialogElement>>(new WeakSet());
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const openRef = useRef(open);
  openRef.current = open;
  const closingRef = useRef(!open);
  closingRef.current = !open;

  // Capture previously focused trigger BEFORE showModal() moves focus; restore on unmount.
  useEffect(() => {
    if (!render || typeof document === "undefined") return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    return () => {
      if (previouslyFocused?.isConnected) {
        previouslyFocused.focus({ preventScroll: true });
      }
    };
  }, [render]);

  const attachDialog = useCallback((el: HTMLDialogElement | null) => {
    if (el) {
      lastDialogRef.current = el;
      dialogRef.current = el;
      return;
    }
    const previous = lastDialogRef.current;
    if (previous?.open) {
      programmaticClose.current.add(previous);
      try {
        previous.close();
      } catch {
        // already closed or stub without close
      }
    }
    dialogRef.current = null;
  }, []);

  useEffect(() => {
    if (!render) return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (openRef.current && !dialog.open) {
      try {
        dialog.showModal();
      } catch {
        // already showing modally
      }
    }
    if (focusOnOpen && openRef.current) {
      try {
        dialog.focus({ preventScroll: true });
      } catch {
        // non-focusable stub
      }
    }
    const onNativeClose = () => {
      if (programmaticClose.current.has(dialog)) return;
      if (!openRef.current) return;
      onCloseRef.current();
    };
    dialog.addEventListener("close", onNativeClose);
    return () => dialog.removeEventListener("close", onNativeClose);
  }, [render, focusOnOpen]);

  useEffect(() => {
    if (!render || !open) return;
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      try {
        dialog.showModal();
      } catch {
        // already open in the top layer
      }
    }
  }, [render, open]);

  const onCancel = useCallback((event: SyntheticEvent<HTMLDialogElement>) => {
    event.preventDefault();
    if (!openRef.current) return;
    onCloseRef.current();
  }, []);

  const onEscapeKeyDown = useCallback((event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key !== "Escape") return;
    event.preventDefault();
    event.stopPropagation();
    if (!openRef.current) return;
    onCloseRef.current();
  }, []);

  const onClick = useCallback(
    (event: ReactMouseEvent<HTMLDialogElement>) => {
      if (closingRef.current || backdrop === "none") return;
      if (backdrop === "self") {
        if (event.target === event.currentTarget) {
          onCloseRef.current();
        }
        return;
      }
      if (event.clientX === 0 && event.clientY === 0) return;
      const rect = dialogRef.current?.getBoundingClientRect();
      if (!rect) return;
      if (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      ) {
        onCloseRef.current();
      }
    },
    [backdrop],
  );

  return { dialogRef, attachDialog, onCancel, onClick, onEscapeKeyDown };
}
