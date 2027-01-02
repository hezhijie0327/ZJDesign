import { type SyntheticEvent, useId, useState } from "react";
import { Button } from "../../atoms/Button/Button.tsx";
import { IconButton } from "../../atoms/IconButton/IconButton.tsx";
import { Input } from "../../elements/Input/Input.tsx";
import { MorphIcon } from "../../elements/MorphIcon/MorphIcon.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { MORPH_GLYPHS } from "../../lib/morphGlyphs.ts";
import { cn } from "../../styles/cn.ts";
import { EYEBROW, PAPER_CARD } from "../../styles/fragments.ts";
import { Postmark } from "../Postmark/Postmark.tsx";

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

/** Sealed-letter lock screen: compact unruled cotton form paper (`PAPER_CARD`
 *  at 0° — no torn clip or tape on a form), a native password field on the
 *  shared `Input` FieldShell (`type` password/text — passwords never enter
 *  contenteditable per Q2) with an `IconButton` reveal suffix, an ink primary
 *  `Button`, and an in-flow `Postmark` seal beside the heading. */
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

  const revealToggle = (
    <IconButton
      active={reveal}
      className="size-6"
      label={reveal ? L.hide : L.show}
      onClick={() => setReveal((current) => !current)}
      size="xs"
      variant="bare"
    >
      <MorphIcon
        className={reveal ? "size-4 lucide-eye-off" : "size-4 lucide-eye"}
        icon={reveal ? MORPH_GLYPHS.eyeOff : MORPH_GLYPHS.eye}
      />
    </IconButton>
  );

  return (
    <div className={cn("mx-auto mt-2 w-full max-w-md", className)}>
      <div className={cn(PAPER_CARD, "p-5 sm:p-6")}>
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className={EYEBROW}>{L.eyebrow}</p>
            <h2 className="mt-1 font-serif text-xl font-semibold tracking-tight text-ink">{L.title}</h2>
          </div>
          {/* In-flow letter seal beside the heading — never an absolute overlay
              and never a 140px-tall footer row under the form */}
          <Postmark className="pointer-events-none size-20 opacity-85" label={L.stamp} />
        </div>
        <p className="mt-3 text-xs leading-5 text-ink-2">{L.description}</p>

        <form className="mt-5" onSubmit={handleSubmit}>
          <label className={cn(EYEBROW, "block")} htmlFor={inputId}>
            {L.label}
          </label>
          <Input
            aria-describedby={failed ? errorId : undefined}
            autoComplete="off"
            className="mt-1.5 h-9 w-full [&_input]:font-mono [&_input]:tracking-[0.2em]"
            disabled={pending}
            id={inputId}
            invalid={failed}
            onChange={(event) => {
              setPassword(event.target.value);
              setFailed(false);
            }}
            placeholder={L.placeholder}
            suffix={revealToggle}
            type={reveal ? "text" : "password"}
            value={password}
          />
          <Button className="mt-4" disabled={pending || password === ""} type="submit" variant="primary">
            {pending ? L.pending : L.submit}
          </Button>
          {failed && (
            <p className="mt-3 text-xs text-danger" id={errorId} role="alert">
              {L.wrong}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
