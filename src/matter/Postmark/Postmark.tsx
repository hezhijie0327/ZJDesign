import { cn } from "../../styles/cn.ts";

/** Seal state: accent = sealed (paid / accepted), warning = pending. */
export type PostmarkTone = "accent" | "warning";

const TONE: Record<PostmarkTone, string> = {
  accent: "border-accent text-accent",
  warning: "border-warning text-warning",
};

export interface PostmarkProps {
  /** The seal's text (mono caps, ≥10px text-micro floor) */
  label: string;
  /** Optional metadata line above the label (in document flow) */
  date?: string;
  /** Ring + ink colour; accent is the sealed default */
  tone?: PostmarkTone;
  /** Decorative stamps are aria-hidden + pointer-events-none (default true).
   *  Set false when carrying real date/status information. */
  decorative?: boolean;
  /** One-shot `animate-stamp` press on mount (respects reduced motion via CSS gate) */
  animate?: boolean;
  /** Container size classes (default size-28 = 112px, holds two text-micro lines) */
  className?: string;
}

/** Unified circular postmark (DESIGN.md §4, family §7): `.paper-postmark`
 *  double ring (dashed outer + solid inner via ::before) with static -12deg
 *  ink angle set via CSS `rotate` (composes cleanly with transform-based
 *  `animate-stamp`). Size override via className. */
export function Postmark({
  label,
  date,
  tone = "accent",
  decorative = true,
  animate = false,
  className,
}: PostmarkProps) {
  return (
    <span
      aria-hidden={decorative || undefined}
      className={cn("paper-postmark size-28 shrink-0 font-mono", animate && "animate-stamp", TONE[tone], className)}
      style={{ rotate: "-12deg" }}
    >
      <span className="relative z-10 flex max-w-[7.5rem] flex-col items-center justify-center gap-0.5 px-3 text-center font-mono text-micro font-semibold uppercase leading-tight tracking-wider">
        {date ? <span className="block tabular-nums">{date}</span> : null}
        <span className="block">{label}</span>
      </span>
    </span>
  );
}
