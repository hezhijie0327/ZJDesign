import { useId, useState } from "react";

import { Button } from "../../atoms/Button/Button.tsx";
import { Field } from "../Field/Field.tsx";
import { Input } from "../Input/Input.tsx";
import { SignInNote } from "./SignInNote.tsx";

export interface PasswordSignInDialogProps {
  /** Whether the gate is up (the host's auth state drives it) */
  open: boolean;
  /** The family wordmark's text (the host's product name) */
  brand: string;
  title: string;
  description?: string;
  usernameLabel: string;
  passwordLabel: string;
  submitLabel: string;
  /** The failed-attempt line (the host sets it from the round trip) */
  failedLabel?: string;
  /** The required-sign-in footnote */
  requiredLabel?: string;
  /** Opt-in dismissal (a gate passes nothing) */
  onClose?: () => void;
  closeLabel?: string;
  /**
   * The credential round trip.  The dialog owns the busy state: the form is
   * disabled while the promise settles, and a rejection leaves the typed
   * credentials in place so the visitor can retry.
   */
  onSubmit: (username: string, password: string) => Promise<void> | void;
  className?: string;
}

/** The family SIGN-IN GATE for credential (username / password) deployments
    -- the same undismissable pinned note as the SSO dialog, hosting the
    family's paper input pair.  The host owns the round trip and the
    localized failure line; this component owns only the form mechanics
    (busy lock, autocomplete hints, the enter-to-submit behaviour). */
export function PasswordSignInDialog({
  open,
  brand,
  title,
  description,
  usernameLabel,
  passwordLabel,
  submitLabel,
  failedLabel,
  requiredLabel,
  onClose,
  closeLabel,
  onSubmit,
  className,
}: PasswordSignInDialogProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const usernameId = useId();
  const passwordId = useId();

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
      <form
        className="mt-5 space-y-3 text-start"
        onSubmit={(event) => {
          event.preventDefault();
          if (busy) return;
          setBusy(true);
          void Promise.resolve(onSubmit(username, password)).finally(() => setBusy(false));
        }}
      >
        <Field label={usernameLabel} htmlFor={usernameId}>
          <Input
            autoComplete="username"
            className="w-full"
            id={usernameId}
            onChange={(event) => setUsername(event.target.value)}
            required
            type="text"
            value={username}
          />
        </Field>
        <Field label={passwordLabel} htmlFor={passwordId}>
          <Input
            autoComplete="current-password"
            className="w-full"
            id={passwordId}
            invalid={Boolean(failedLabel)}
            onChange={(event) => setPassword(event.target.value)}
            required
            type="password"
            value={password}
          />
        </Field>
        <Button variant="primary" className="mt-5 w-full justify-center" disabled={busy} type="submit">
          {submitLabel}
        </Button>
      </form>
    </SignInNote>
  );
}
