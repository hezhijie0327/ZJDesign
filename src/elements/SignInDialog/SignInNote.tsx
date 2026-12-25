import type { ReactNode } from "react";

import { cn } from "../../styles/cn.ts";
import { BRAND_DOT, BTN_PRIMARY } from "../../styles/fragments.ts";
import { Modal } from "../Modal/Modal.tsx";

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

/** The family sign-in sheet's shell: a clean lifted paper card (`bg-paper`,
 *  `rounded-card`, `shadow-pop`) shared by every sign-in method — composed
 *  directly over `<Modal>` (shared overlay stack Escape/focus ownership,
 *  exit presence and scroll lock — no Modal fork, no brand-domain import).
 *  Non-dismissible gates (`onClose` omitted) hide the X and swallow Escape
 *  through Modal's overlay layer. */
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
  const dismissible = Boolean(onClose);
  return (
    <Modal
      className={cn("max-w-sm p-6 text-center", className)}
      closeLabel={closeLabel}
      dismissible={dismissible}
      label={title}
      onClose={onClose}
      open={open}
      showClose={dismissible}
    >
      <div className="whitespace-nowrap font-serif text-xl font-semibold tracking-tight text-ink">
        {brand}
        <span aria-hidden="true" className={BRAND_DOT} />
      </div>
      <h2 className="mt-4 text-base font-semibold text-ink">{title}</h2>
      {description ? <p className="mt-1.5 text-sm leading-relaxed text-ink-3">{description}</p> : null}
      {failedLabel ? <p className="mt-3 text-xs font-medium text-danger">{failedLabel}</p> : null}
      {children}
      {requiredLabel ? <p className="mt-3 text-xs text-ink-3">{requiredLabel}</p> : null}
    </Modal>
  );
}

/** The sign-in action button: the family's gold ink stamp (`BTN_PRIMARY` —
    `accent-strong` fill with `text-accent-contrast` label and PRESS physics). */
export const SIGN_IN_BUTTON = cn(BTN_PRIMARY, "mt-5 w-full justify-center");
