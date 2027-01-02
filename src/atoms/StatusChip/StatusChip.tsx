import { cn } from "../../styles/cn.ts";
import { PANEL_STATE_CHIP, STATUS_CHIP } from "../../styles/fragments.ts";

/** How one status readout reads right now (link state, device state). */
export type StatusTone = "ok" | "pending" | "demo" | "idle" | "danger";

const CHIP_TONE: Record<StatusTone, string> = {
  ok: "border-ok/60 text-ok",
  demo: "border-accent/60 text-accent",
  pending: "text-ink-3",
  idle: "text-ink-3",
  danger: "border-danger/60 text-danger",
};

const DOT_TONE: Record<StatusTone, string> = {
  ok: "bg-ok",
  demo: "bg-accent-strong",
  pending: "bg-warning",
  idle: "bg-line",
  danger: "bg-danger",
};

/** The status chip: a dot + text readout of one state, assembled from the
 *  family fragments once instead of per row. `compact` drops to the 11px
 *  mono STATUS_CHIP tier for dense readouts (status strips, card footers)
 *  while keeping the same dot language. */
export interface StatusChipProps {
  tone: StatusTone;
  text: string;
  size?: "default" | "compact";
  /** Optional native tooltip on the readout */
  title?: string;
  /** Accessible name override (defaults to `text`) */
  ariaLabel?: string;
  /** Extra layout classes merged via cn (default face stays non-interactive — no hover/active) */
  className?: string;
}

export function StatusChip({ tone, text, size = "default", title, ariaLabel, className }: StatusChipProps) {
  return (
    <span
      role="img"
      aria-label={ariaLabel ?? text}
      title={title}
      className={cn(
        size === "compact" ? STATUS_CHIP : PANEL_STATE_CHIP,
        "transition-colors dur-fast ease-standard",
        CHIP_TONE[tone],
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn("size-1.5 rounded-full transition-colors dur-fast ease-standard", DOT_TONE[tone])}
      />
      {text}
    </span>
  );
}
