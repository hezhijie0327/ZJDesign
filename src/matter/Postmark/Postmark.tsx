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
 *  double ring (dashed outer + solid inner via ::before) with default -12deg
 *  ink angle via `-rotate-12` (overridable through className `rotate-*`, and
 *  composed with transform-based `animate-stamp`). Size override via className. */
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
      className={cn(
        "paper-postmark size-28 shrink-0 -rotate-12 font-mono",
        animate && "animate-stamp",
        TONE[tone],
        className,
      )}
    >
      <span className="relative z-10 flex w-[78%] flex-col items-center justify-center gap-0.5 text-center font-mono text-micro font-semibold uppercase leading-tight tracking-wider">
        {date ? <span className="block tabular-nums">{date}</span> : null}
        <span className="block">{label}</span>
      </span>
    </span>
  );
}
