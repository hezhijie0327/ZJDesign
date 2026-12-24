import { X } from "lucide-react";
import { type ReactNode, useEffect } from "react";
import { createPortal } from "react-dom";

import { IconButton } from "../../atoms/IconButton/index.ts";
import { Wordmark } from "../../brand/index.ts";
import { useDialogFocus, useExitPresence, useScrollLock } from "../../hooks/index.ts";
import { useZjT } from "../../i18n/index.ts";
import { BTN_PRIMARY, cn, MODAL_SCRIM } from "../../styles/index.ts";

export interface SignInNoteProps {
  open: boolean;
  /** The family wordmark's text (the host's product name) */
  brand: string;
  title: string;
  description?: string;
  /** The failed-attempt line (the host's localized message) */
  failedLabel?: string;
  /** The required-sign-in footnote */
  requiredLabel?: string;
  /**
   * Opt-in dismissal.  A sign-in GATE passes nothing -- the deployment has
   * no "later", so there is no X, no backdrop dismissal and no Escape.  A
   * host that merely offers sign-in (a demo, an optional account dialog)
   * passes a handler and gets all three.
   */
  onClose?: () => void;
  /** The close affordance's accessible label (defaults: the catalog's Close) */
  closeLabel?: string;
  className?: string;
  /** The action area (the SSO pill or the credential form) */
  children: ReactNode;
}

/** The family sign-in sheet's SHELL: a clean lifted paper card (`bg-paper`,
    `rounded-card`, `shadow-pop`) shared by every sign-in method — no tape
    near form fields. Exits ride `paper-out` over the default
    `useExitPresence` window (150 ms) with the shared body scroll lock.
    Internal: consumers mount SignInDialog or PasswordSignInDialog, never this. */
export function SignInNote({
  open,
  brand,
  title,
  description,
  failedLabel,
  requiredLabel,
  onClose,
  closeLabel,
  className,
  children,
}: SignInNoteProps) {
  const t = useZjT();
  const { render, closing } = useExitPresence(open);
  useScrollLock(render && !closing);
  // the gate owns focus while it lives (the dialog is the page's only
  // interactive surface)
  const ref = useDialogFocus<HTMLDivElement>(render && !closing);

  useEffect(() => {
    if (!render || closing || !onClose) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        onClose();
      }
    };
    document.addEventListener("keydown", onKey, true);
    return () => document.removeEventListener("keydown", onKey, true);
  }, [render, closing, onClose]);

  if (!render) return null;

  return createPortal(
    // biome-ignore lint/a11y/noStaticElementInteractions: the scrim is the opt-in click-to-dismiss affordance (only when the host passes onClose)
    <div
      inert={closing || undefined}
      className={cn(MODAL_SCRIM, "py-6", closing ? "pointer-events-none animate-fade-out" : "animate-fade-in")}
      onMouseDown={
        onClose
          ? (event) => {
              if (!closing && event.target === event.currentTarget) onClose();
            }
          : undefined
      }
      role="presentation"
    >
      <div
        aria-label={title}
        aria-modal="true"
        className={cn(
          "relative mx-auto w-full max-w-sm rounded-card bg-paper p-6 text-center shadow-pop",
          closing ? "pointer-events-none animate-paper-out" : "animate-paper-in",
          className,
        )}
        ref={ref}
        role="dialog"
        tabIndex={-1}
      >
        {onClose ? (
          <IconButton
            size="sm"
            label={closeLabel ?? t("misc.close")}
            className="absolute end-3 top-3"
            data-dialog-close=""
            onClick={onClose}
          >
            <X className="size-4" />
          </IconButton>
        ) : null}
        <div className="text-xl font-bold tracking-tight text-ink">
          <Wordmark>{brand}</Wordmark>
        </div>
        <h2 className="mt-4 text-base font-semibold text-ink">{title}</h2>
        {description ? <p className="mt-1.5 text-sm leading-relaxed text-ink-3">{description}</p> : null}
        {failedLabel ? <p className="mt-3 text-xs font-medium text-danger">{failedLabel}</p> : null}
        {children}
        {requiredLabel ? <p className="mt-3 text-xs text-ink-3">{requiredLabel}</p> : null}
      </div>
    </div>,
    document.body,
  );
}

/** The sign-in action button: the family's gold ink stamp (`BTN_PRIMARY` —
    `accent-strong` fill with `text-accent-contrast` label and PRESS physics). */
export const SIGN_IN_BUTTON = cn(BTN_PRIMARY, "mt-5 w-full justify-center");
