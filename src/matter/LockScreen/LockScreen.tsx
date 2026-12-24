import { Eye, EyeOff } from "lucide-react";
import { type SyntheticEvent, useId, useRef, useState } from "react";

import { Button } from "../../atoms/Button/index.ts";
import { useZjT } from "../../i18n/index.ts";
import { Postmark } from "../../paper/Postmark.tsx";
import { cn, EYEBROW, PAPER_CARD } from "../../styles/index.ts";

export interface LockScreenLabels {
  eyebrow: string;
  title: string;
  description: string;
  label: string;
  placeholder: string;
  show: string;
  hide: string;
  submit: string;
  pending: string;
  wrong: string;
  /** Stamp word inside the decorative round postmark (defaults to "SEALED") */
  stamp?: string;
}

export interface LockScreenProps {
  /** Content identity seed (retained for host compatibility; the straight
   *  form paper carries no tape or tilt) */
  seed: string;
  /** Attempt unlock with the entered passphrase; return `false` to display the
   *  inline wrong-passphrase error and preserve the typed value. */
  onSubmit: (password: string) => Promise<boolean>;
  /** Localized labels (defaults to package i18n catalog) */
  labels?: Partial<LockScreenLabels>;
  className?: string;
}

/** Sealed-letter lock screen: straight unruled cotton form paper (`PAPER_CARD`
 *  at 0° — no torn clip or tape on a form), a passphrase input with reveal
 *  toggle, an ink primary `Button`, and a decorative `Postmark` in document
 *  flow at the foot (never absolute over form errors). Does not auto-focus on
 *  mount so inline embeds never scroll-jump or pop the touch keyboard. */
export function LockScreen({ onSubmit, labels, className }: LockScreenProps) {
  const t = useZjT();
  const L: LockScreenLabels & { stamp: string } = {
    eyebrow: labels?.eyebrow ?? t("lock.eyebrow"),
    title: labels?.title ?? t("lock.title"),
    description: labels?.description ?? t("lock.description"),
    label: labels?.label ?? t("lock.label"),
    placeholder: labels?.placeholder ?? t("lock.placeholder"),
    show: labels?.show ?? t("lock.show"),
    hide: labels?.hide ?? t("lock.hide"),
    submit: labels?.submit ?? t("lock.submit"),
    pending: labels?.pending ?? t("lock.pending"),
    wrong: labels?.wrong ?? t("lock.wrong"),
    stamp: labels?.stamp ?? t("lock.stamp"),
  };
  const inputId = useId();
  const errorId = `${inputId}-error`;
  const [password, setPassword] = useState("");
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);
  const [reveal, setReveal] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || password === "") {
      return;
    }
    setPending(true);
    setFailed(false);
    try {
      const ok = await onSubmit(password);
      if (!ok) {
        setFailed(true);
      }
    } finally {
      setPending(false);
    }
  }

  return (
    <div className={cn("mx-auto mt-2 max-w-lg", className)}>
      <div className={cn(PAPER_CARD, "p-6 sm:p-8")}>
        <p className={EYEBROW}>{L.eyebrow}</p>
        <h2 className="mt-3 font-serif text-2xl font-semibold tracking-tight text-ink">{L.title}</h2>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-2">{L.description}</p>

        <form className="mt-7 max-w-sm" onSubmit={handleSubmit}>
          <label className={cn(EYEBROW, "block")} htmlFor={inputId}>
            {L.label}
          </label>
          <div className="relative mt-2">
            <input
              aria-describedby={failed ? errorId : undefined}
              aria-invalid={failed || undefined}
              autoComplete="off"
              className={cn(
                "h-10 w-full border-b bg-transparent pr-10 font-mono text-sm tracking-[0.2em] text-ink outline-none transition-colors placeholder:text-ink-3",
                failed ? "border-danger" : "border-line focus-visible:border-accent",
              )}
              disabled={pending}
              id={inputId}
              onChange={(event) => {
                setPassword(event.target.value);
                setFailed(false);
              }}
              placeholder={L.placeholder}
              ref={inputRef}
              type={reveal ? "text" : "password"}
              value={password}
            />
            <button
              aria-label={reveal ? L.hide : L.show}
              aria-pressed={reveal}
              className="absolute inset-y-0 right-0 grid w-10 place-items-center text-ink-3 transition-colors hover:text-ink"
              onClick={() => setReveal((current) => !current)}
              title={reveal ? L.hide : L.show}
              type="button"
            >
              {reveal ? (
                <EyeOff aria-hidden="true" className="size-4" />
              ) : (
                <Eye aria-hidden="true" className="size-4" />
              )}
            </button>
          </div>
          <Button className="mt-6" disabled={pending || password === ""} type="submit" variant="primary">
            {pending ? L.pending : L.submit}
          </Button>
          {failed && (
            <p className="mt-4 text-sm text-danger" id={errorId} role="alert">
              {L.wrong}
            </p>
          )}
        </form>
        <div className="mt-8 flex justify-end">
          <Postmark className="pointer-events-none" label={L.stamp} />
        </div>
      </div>
    </div>
  );
}
