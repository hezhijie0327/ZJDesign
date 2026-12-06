import { cn } from "../styles/index.ts";

/** Seal state: accent = sealed (paid / accepted), warning = pending. */
export type PostmarkTone = "accent" | "warning";

const TONE: Record<PostmarkTone, string> = {
  accent: "border-accent text-accent",
  warning: "border-warning text-warning",
};

export interface PostmarkProps {
  /** The seal's text (mono caps, tracked out) */
  label: string;
  /** Ring + ink colour; accent is the sealed default */
  tone?: PostmarkTone;
  className?: string;
}

/** Standard postmark (§7 paper language): a double ring of accent ink with
 *  tilted mono caps inside — one seal shape for every state, the tone carries
 *  the meaning. Token-coloured, so it rides the theme; a canvas that needs the
 *  same seal draws it by hand (CSS variables cannot reach a canvas). */
export function Postmark({ label, tone = "accent", className }: PostmarkProps) {
  return (
    <span aria-hidden="true" className={cn("inline-block -rotate-12 rounded-full border p-0.5", TONE[tone], className)}>
      <span
        className={cn(
          "block rounded-full border-2 px-3 py-1.5 text-center font-mono text-xs font-semibold leading-none tracking-widest",
          TONE[tone],
        )}
      >
        {label}
      </span>
    </span>
  );
}
