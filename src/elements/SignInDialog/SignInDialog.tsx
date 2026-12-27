import { BareLink } from "../../atoms/BareLink/BareLink.tsx";
import { SIGN_IN_BUTTON, SignInNote } from "./SignInNote.tsx";

export interface SignInDialogProps {
  /** Whether the gate is up (the host's auth state drives it) */
  open: boolean;
  /** The family wordmark's text (the host's product name) */
  brand: string;
  title: string;
  description?: string;
  /** The SSO button's target (the host's login round trip) */
  ctaHref: string;
  ctaLabel: string;
  /** The failed-attempt line (the host's localized message) */
  failedLabel?: string;
  /** The required-sign-in footnote */
  requiredLabel?: string;
  /** Opt-in dismissal (a gate passes nothing) */
  onClose?: () => void;
  closeLabel?: string;
  className?: string;
}

/** The family SIGN-IN GATE for SSO deployments: an UNDISMISSABLE pinned
 *  note -- a deployment that requires sign-in has no "later", so there is
 *  no X, no backdrop dismissal and no Escape (the data stays behind the
 *  API's 401s; this dialog is the page's whole content).  The button label
 *  is the host's call (a plain "Sign in" reads better than method jargon);
 *  data plumbing stays with the host -- this is the chrome and the
 *  focus/animation contract only. */
export function SignInDialog({
  open,
  brand,
  title,
  description,
  ctaHref,
  ctaLabel,
  failedLabel,
  requiredLabel,
  onClose,
  closeLabel,
  className,
}: SignInDialogProps) {
  return (
    <SignInNote
      brand={brand}
      className={className}
      description={description}
      failedLabel={failedLabel}
      onClose={onClose}
      closeLabel={closeLabel}
      open={open}
      requiredLabel={requiredLabel}
      title={title}
    >
      <BareLink className={SIGN_IN_BUTTON} href={ctaHref}>
        {ctaLabel}
      </BareLink>
    </SignInNote>
  );
}
