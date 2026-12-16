import { X } from "lucide-react";
import { type ReactNode, useEffect } from "react";
import { createPortal } from "react-dom";

import { Wordmark } from "../../brand/index.ts";
import { useDialogFocus, useExitPresence } from "../../hooks/index.ts";
import { useZjT } from "../../i18n/index.ts";
import { Tape } from "../../paper/index.ts";
import { cn, ICON_BTN, MODAL_SCRIM } from "../../styles/index.ts";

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

/** The family sign-in note's SHELL: the pinned card shared by every
    sign-in method.  The tape is a SIBLING of the note (a child would be
    clipped by the rounded shell) and uses the `center` composition, which
    centers itself -- never stack a caller `-translate-x-1/2` on top of the
    tape's own transform.  Internal: consumers mount SignInDialog or
    PasswordSignInDialog, never this. */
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
  const { render, closing } = useExitPresence(open, 240);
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
      className={cn(MODAL_SCRIM, "py-6", closing ? "animate-fade-out" : "animate-fade-in")}
      onMouseDown={
        onClose
          ? (event) => {
              if (event.target === event.currentTarget) onClose();
            }
          : undefined
      }
      role="presentation"
    >
      <div className="relative w-full max-w-sm">
        <Tape className="w-20 bg-accent-soft/70" corner="center" seed="sign-in" />
        <div
          aria-label={title}
          aria-modal="true"
          className={cn(
            "relative rounded-2xl border border-line bg-surface p-7 text-center shadow-card",
            closing ? "animate-fade-out" : "animate-pop",
            className,
          )}
          data-dialog-close
          ref={ref}
          role="dialog"
          tabIndex={-1}
        >
          {onClose ? (
            <button
              aria-label={closeLabel ?? t("misc.close")}
              className={cn(ICON_BTN, "absolute end-2 top-2")}
              onClick={onClose}
              type="button"
            >
              <X className="size-4" />
            </button>
          ) : null}
          <div className="text-xl font-bold tracking-tight text-ink">
            <Wordmark>{brand}</Wordmark>
          </div>
          <h2 className="mt-4 text-[15px] font-semibold text-ink">{title}</h2>
          {description ? <p className="mt-1.5 text-[13px] leading-relaxed text-ink-3">{description}</p> : null}
          {failedLabel ? <p className="mt-3 text-xs font-medium text-danger">{failedLabel}</p> : null}
          {children}
          {requiredLabel ? <p className="mt-3 text-xs text-ink-3">{requiredLabel}</p> : null}
        </div>
      </div>
    </div>,
    document.body,
  );
}

/** The sign-in action pill: the family's amber-gold FILL (`accent-strong`,
    never the `accent` text token) with the always-dark `accent-contrast`
    label -- the contrast rule every filled control follows. */
export const SIGN_IN_BUTTON =
  "mt-5 flex w-full items-center justify-center rounded-xl bg-accent-strong px-4 py-2.5 text-[13px] font-semibold text-accent-contrast shadow-card transition-colors hover:bg-accent-strong-hover disabled:pointer-events-none disabled:opacity-60";
