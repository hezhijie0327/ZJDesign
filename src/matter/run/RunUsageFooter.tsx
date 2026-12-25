import {
  ArrowDown,
  ArrowUp,
  Brain,
  BrainCircuit,
  CircleAlert,
  CircleCheck,
  CircleStop,
  Coins,
  Database,
  Gauge,
} from "lucide-react";
import type { ReactNode } from "react";

import { Tooltip } from "../../elements/Tooltip/index.ts";
import { useZjT } from "../../i18n/index.ts";
import { formatTokens, round1 } from "../../lib/format.ts";
import { cn, SCROLLBAR_NONE } from "../../styles/index.ts";

export interface RunUsageExtraMetric {
  key: string;
  icon?: ReactNode;
  value: ReactNode;
  /** Accessible tooltip label explaining the metric */
  label?: string;
}

export interface RunUsageFooterLabels {
  completed?: string;
  interrupted?: string;
  input?: string;
  output?: string;
  speed?: string;
  cache?: string;
  reasoning?: string;
  cost?: string;
}

export interface RunUsageFooterProps {
  /** Model name pill on the left (e.g. "qwen4-max") */
  model?: string;
  /** Leading icon inside the model pill (defaults to BrainCircuit) */
  icon?: ReactNode;
  /** Prompt / input tokens */
  inputTokens?: number;
  /** Completion / output tokens */
  outputTokens?: number;
  /** Output generation speed in tokens/s (rendered as e.g. "202.5 tok/s" after output) */
  tokensPerSecond?: number;
  /** Cached prompt tokens; percentage derived from inputTokens unless cacheHitPercent is given */
  cachedTokens?: number;
  cacheHitPercent?: number;
  /** Reasoning tokens (optional) */
  reasoningTokens?: number;
  /** Preformatted cost string (e.g. "$0.0042") */
  costLabel?: string;
  /** Extra host-specific metric items appended after the built-ins */
  extraMetrics?: readonly RunUsageExtraMetric[];
  /** Settled run state shown on the far right (default "done") */
  status?: "done" | "interrupted" | "error";
  formatTokens?: (n: number) => string;
  labels?: RunUsageFooterLabels;
  className?: string;
}

function withTip(label: string | undefined, node: ReactNode) {
  if (!label) return node;
  return <Tooltip content={label}>{node}</Tooltip>;
}

/** Settled run usage footer (general LLM footer grammar): soft model pill +
 *  compact mono icon-prefixed usage figures on the left (input ↑, output ↓,
 *  cache cylinder with hit %, optional reasoning/cost/extra metrics), and a
 *  completion state stamp on the right. Render after a run finishes, not mid-stream. */
export function RunUsageFooter({
  model,
  icon,
  inputTokens,
  outputTokens,
  tokensPerSecond,
  cachedTokens,
  cacheHitPercent,
  reasoningTokens,
  costLabel,
  extraMetrics,
  status = "done",
  formatTokens: fmtProp,
  labels,
  className,
}: RunUsageFooterProps) {
  const t = useZjT();
  const fmt = fmtProp ?? formatTokens;

  const cachePct =
    cacheHitPercent !== undefined
      ? Math.round(cacheHitPercent)
      : cachedTokens !== undefined && inputTokens && inputTokens > 0
        ? Math.round((cachedTokens / inputTokens) * 100)
        : undefined;

  const inputLabel = labels?.input ?? t("chat.usageInput");
  const outputLabel = labels?.output ?? t("chat.usageOutput");
  const speedLabel = labels?.speed ?? t("chat.usageSpeed");
  const cacheLabel = labels?.cache ?? t("chat.usageCache");
  const reasoningLabel = labels?.reasoning ?? t("chat.usageReasoning");
  const costTextLabel = labels?.cost ?? t("chat.usageCost");

  const statusNode =
    status === "error" ? (
      <span className="inline-flex items-center gap-1 text-danger">
        <CircleAlert aria-hidden="true" className="size-3.5 text-danger" />
        <span>{t("run.settled.failed")}</span>
      </span>
    ) : status === "interrupted" ? (
      <span className="inline-flex items-center gap-1 text-ink-3">
        <CircleStop aria-hidden="true" className="size-3.5 text-ink-3" />
        <span>{labels?.interrupted ?? t("chat.interrupted")}</span>
      </span>
    ) : (
      <span className="inline-flex items-center gap-1 text-ink-2">
        <CircleCheck aria-hidden="true" className="size-3.5 text-ok" />
        <span>{labels?.completed ?? t("chat.runCompleted")}</span>
      </span>
    );

  const hasMetrics =
    inputTokens !== undefined ||
    outputTokens !== undefined ||
    tokensPerSecond !== undefined ||
    cachedTokens !== undefined ||
    reasoningTokens !== undefined ||
    Boolean(costLabel) ||
    Boolean(extraMetrics && extraMetrics.length > 0);

  return (
    <div className={cn("flex w-full min-w-0 flex-nowrap items-center justify-between gap-3 text-xs", className)}>
      <div
        className={cn(
          "flex min-w-0 flex-1 basis-0 flex-nowrap items-center gap-x-3 overflow-x-auto [mask-image:linear-gradient(to_right,black_calc(100%-1.75rem),transparent)] overscroll-contain whitespace-nowrap",
          SCROLLBAR_NONE,
        )}
      >
        {model ? (
          <span className="inline-flex h-6 max-w-56 shrink-0 items-center gap-1 rounded-full bg-surface-2 px-2 text-xs font-medium text-ink-2">
            {icon ?? <BrainCircuit aria-hidden="true" className="size-3.5 shrink-0 text-ink-3" />}
            <span className="truncate" dir="auto">
              {model}
            </span>
          </span>
        ) : null}
        {inputTokens !== undefined
          ? withTip(
              inputLabel,
              <span className="inline-flex shrink-0 items-center gap-1 font-mono tabular-nums text-ink-2">
                <ArrowUp aria-hidden="true" className="size-3.5 text-ink-3" />
                <span>{fmt(inputTokens)}</span>
              </span>,
            )
          : null}
        {outputTokens !== undefined
          ? withTip(
              outputLabel,
              <span className="inline-flex shrink-0 items-center gap-1 font-mono tabular-nums text-ink-2">
                <ArrowDown aria-hidden="true" className="size-3.5 text-ink-3" />
                <span>{fmt(outputTokens)}</span>
              </span>,
            )
          : null}
        {tokensPerSecond !== undefined
          ? withTip(
              speedLabel,
              <span className="inline-flex shrink-0 items-center gap-1 font-mono tabular-nums text-ink-2">
                <Gauge aria-hidden="true" className="size-3.5 text-ink-3" />
                <span>{`${round1(tokensPerSecond)} tok/s`}</span>
              </span>,
            )
          : null}
        {costLabel
          ? withTip(
              costTextLabel,
              <span className="inline-flex shrink-0 items-center gap-1 font-mono tabular-nums text-ink-2">
                <Coins aria-hidden="true" className="size-3.5 text-ink-3" />
                <span>{costLabel}</span>
              </span>,
            )
          : null}
        {cachedTokens !== undefined
          ? withTip(
              cacheLabel,
              <span className="inline-flex shrink-0 items-center gap-1 font-mono tabular-nums text-ink-2">
                <Database aria-hidden="true" className="size-3.5 text-ink-3" />
                <span>
                  {fmt(cachedTokens)}
                  {cachePct !== undefined ? ` (${cachePct}%)` : ""}
                </span>
              </span>,
            )
          : null}
        {reasoningTokens !== undefined
          ? withTip(
              reasoningLabel,
              <span className="inline-flex shrink-0 items-center gap-1 font-mono tabular-nums text-ink-2">
                <Brain aria-hidden="true" className="size-3.5 text-ink-3" />
                <span>{fmt(reasoningTokens)}</span>
              </span>,
            )
          : null}
        {(extraMetrics ?? []).map((metric) => {
          const itemNode = (
            <span
              className="inline-flex shrink-0 items-center gap-1 font-mono tabular-nums text-ink-2"
              key={metric.key}
            >
              {metric.icon}
              <span>{metric.value}</span>
            </span>
          );
          return metric.label ? (
            <Tooltip key={metric.key} content={metric.label}>
              {itemNode}
            </Tooltip>
          ) : (
            itemNode
          );
        })}
      </div>
      {hasMetrics || model ? <span className="shrink-0">{statusNode}</span> : null}
    </div>
  );
}
