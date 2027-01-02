import type { KeyboardEvent, ReactNode, TouchEvent as ReactTouchEvent, RefObject } from "react";

import { useMediaFullscreen } from "../hooks/useMediaFullscreen.ts";
import { useScrollLock } from "../hooks/useScrollLock.ts";
import { cn } from "../styles/cn.ts";
import { useNativeDialog } from "./lightboxDialog.ts";

export type LightboxShellVariant = "stage" | "viewer" | "desk";

export interface LightboxShellContext {
  dialogRef: RefObject<HTMLDialogElement | null>;
  fullscreen: boolean;
  toggleFullscreen: () => void;
}

export interface LightboxDialogShellProps {
  /** Desired open state (false during exit fade — keeps the modal in top layer while fading). */
  open: boolean;
  /** Exit-presence closing phase (fade-out + inert + pointer-events-none). */
  closing?: boolean;
  /** Accessible label for the dialog. */
  label: string;
  /** Surface recipe:
   *  - "stage": transparent stage dialog (caller owns card skin), backdrop:bg-scrim
   *  - "viewer": opaque bg-surface paper dialog + bg-bg stage inside (hugs content size in normal mode, capped by min(92dvh,46rem); fills viewport in fullscreen)
   *  - "desk": full-viewport bg-bg warm paper desk (top/bottom bars owned by caller) */
  variant: LightboxShellVariant;
  className?: string;
  onClose: () => void;
  /** Non-Escape key handler (arrow/zoom keys — Escape is owned by the shell). */
  onKeyDown?: (event: KeyboardEvent<HTMLDialogElement>) => void;
  onTouchStart?: (event: ReactTouchEvent<HTMLDialogElement>) => void;
  onTouchEnd?: (event: ReactTouchEvent<HTMLDialogElement>) => void;
  children: ReactNode | ((ctx: LightboxShellContext) => ReactNode);
}

const VARIANT_CLASS: Record<LightboxShellVariant, string> = {
  stage: "lightbox z-100 m-auto max-h-[92dvh] max-w-[92vw] bg-transparent p-0 backdrop:bg-scrim",
  viewer:
    "lightbox fixed z-100 flex h-auto max-h-[min(92dvh,46rem)] w-fit min-w-[min(94vw,18rem)] max-w-[min(94vw,60rem)] flex-col overflow-hidden rounded-card border border-line bg-surface p-3 text-ink shadow-pop outline-none sm:p-4 backdrop:bg-scrim",
  desk: "lightbox fixed inset-0 z-100 m-0 flex h-dvh max-h-none w-screen max-w-none flex-col rounded-none border-0 bg-bg p-0 text-ink backdrop:bg-scrim",
};

/** Shared native-<dialog> shell for the lightbox family: one controller
 *  (`useNativeDialog`), `useScrollLock`, `useMediaFullscreen`, opacity-only
 *  `animate-fade-in` / `animate-fade-out` token voice (never inline animation
 *  or untransitioned scale snaps), physical `--scrim` backdrop and `role="dialog"`
 *  attribute alongside native `<dialog>` semantics. Rendered inline (no
 *  portal) so native top-layer `showModal()` handles stacking while DOM
 *  queries on the caller's container still find it. */
export function LightboxDialogShell({
  open,
  closing = false,
  label,
  variant,
  className,
  onClose,
  onKeyDown,
  onTouchStart,
  onTouchEnd,
  children,
}: LightboxDialogShellProps) {
  const activeOpen = open && !closing;
  const { dialogRef, attachDialog, onCancel, onClick, onEscapeKeyDown } = useNativeDialog({
    render: true,
    open: activeOpen,
    onClose,
    focusOnOpen: true,
    backdrop: variant === "stage" ? "self" : variant === "viewer" ? "outside-rect" : "none",
  });
  const { fullscreen, toggleFullscreen } = useMediaFullscreen(dialogRef);
  useScrollLock(true);

  const ctx: LightboxShellContext = { dialogRef, fullscreen, toggleFullscreen };

  return (
    <dialog
      aria-label={label}
      aria-modal="true"
      className={cn(
        VARIANT_CLASS[variant],
        variant === "viewer" && !fullscreen && "inset-x-0 top-1/2 bottom-auto mx-auto my-0 -translate-y-1/2",
        variant === "viewer" &&
          fullscreen &&
          "inset-0 top-0 m-0 h-dvh max-h-none w-screen max-w-none translate-y-0 rounded-none border-0",
        closing ? "pointer-events-none animate-fade-out" : "animate-fade-in",
        className,
      )}
      inert={closing || undefined}
      onCancel={onCancel}
      onClick={onClick}
      onKeyDown={(event) => {
        onEscapeKeyDown(event);
        if (event.key !== "Escape") {
          onKeyDown?.(event);
        }
      }}
      onTouchEnd={onTouchEnd}
      onTouchStart={onTouchStart}
      ref={attachDialog}
      tabIndex={-1}
      {...(variant === "desk" ? { role: "dialog" as const } : {})}
    >
      {typeof children === "function" ? children(ctx) : children}
    </dialog>
  );
}
