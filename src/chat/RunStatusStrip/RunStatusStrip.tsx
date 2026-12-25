import { CircleCheck } from "lucide-react";

import { Button } from "../../atoms/Button/Button.tsx";
import { ElapsedTime } from "../../atoms/ElapsedTime/ElapsedTime.tsx";
import { Spinner } from "../../atoms/Spinner/Spinner.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { round1 } from "../../lib/format.ts";
import { cn } from "../../styles/cn.ts";
import { CHAT_STATUS_LENS } from "../../styles/fragments.ts";

export interface RunStatusStripProps {
  /** Localized phase label supplied by the host (for example "Thinking deeply") */
  phaseLabel: string;
  /** Start timestamp in ms epoch; renders a live ElapsedTime clock */
  startedAt?: number;
  /** End timestamp in ms epoch; freezes the clock and stops the spinner when present */
  endedAt?: number;
  /** Explicit live flag overriding the endedAt-derived live state */
  live?: boolean;
  /** Model call step count */
  stepCount?: number;
  /** Total / context tokens (compact k/M formatting) */
  totalTokens?: number;
  /** Live output throughput in tokens/s (rendered as "85.2 tok/s") */
  tokensPerSecond?: number;
  /** Pre-formatted cost string from the host (for example "$0.0234") */
  costLabel?: string;
  /** Makes the lens an interactive button (for example opening run details) */
  onClick?: () => void;
  className?: string;
}

function formatCompactTokens(value: number): string {
  if (!Number.isFinite(value)) return "0";
  const abs = Math.abs(value);
  if (abs >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (abs >= 1000) return `${(value / 1000).toFixed(1)}k`;
  return String(Math.round(value));
}

/** Real-time run status lens: the ONE floating optical-glass pill above the
 *  composer's paper trays. Non-interactive by default (role=status with live
 *  updates muted so streaming ticks never interrupt screen readers). The
 *  spinner only runs while live — settled runs render a quiet check mark. */
export function RunStatusStrip({
  phaseLabel,
  startedAt,
  endedAt,
  live,
  stepCount,
  totalTokens,
  tokensPerSecond,
  costLabel,
  onClick,
  className,
}: RunStatusStripProps) {
  const t = useZjT();
  const isLive = live ?? endedAt === undefined;
  const hasMetrics =
    stepCount !== undefined || totalTokens !== undefined || tokensPerSecond !== undefined || costLabel !== undefined;
  const rootClassName = cn(
    CHAT_STATUS_LENS,
    "inline-flex max-w-full overflow-hidden",
    onClick && "transition-colors dur-base hover:text-ink",
    className,
  );

  const body = (
    <>
      {isLive ? (
        <Spinner className="shrink-0 text-accent" size={3.5} />
      ) : (
        <CircleCheck aria-hidden="true" className="size-3.5 shrink-0 text-ok" />
      )}
      <span className="min-w-0 truncate text-ink">{phaseLabel}</span>
      {startedAt !== undefined ? (
        <ElapsedTime className="shrink-0 font-mono text-xs text-ink-3" from={startedAt} running={isLive} to={endedAt} />
      ) : null}
      {hasMetrics ? (
        <span className="flex shrink-0 items-center gap-2 font-mono text-xs tabular-nums text-ink-3">
          {stepCount !== undefined ? <span title={t("chat.runSteps", { count: stepCount })}>{stepCount}</span> : null}
          {totalTokens !== undefined ? <span>{formatCompactTokens(totalTokens)}</span> : null}
          {tokensPerSecond !== undefined ? (
            <span title={t("chat.usageSpeed")}>{`${round1(tokensPerSecond)} tok/s`}</span>
          ) : null}
          {costLabel !== undefined ? (
            <span className="text-ink-2" title={t("chat.usageCost")}>
              {costLabel}
            </span>
          ) : null}
        </span>
      ) : null}
    </>
  );

  if (onClick) {
    return (
      <Button className={rootClassName} onClick={onClick} variant="bare">
        {body}
      </Button>
    );
  }

  return (
    <div aria-live="off" className={rootClassName} role="status">
      {body}
    </div>
  );
}
