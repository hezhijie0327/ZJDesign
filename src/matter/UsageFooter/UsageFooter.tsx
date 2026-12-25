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
  Flag,
  Gauge,
} from "lucide-react";
import type { ReactNode } from "react";

import { Badge } from "../../atoms/Badge/Badge.tsx";
import { Tooltip } from "../../elements/Tooltip/Tooltip.tsx";
import type { ZjStringKey } from "../../i18n/en.ts";
import { formatTokens, round1 } from "../../lib/format.ts";
import { cn } from "../../styles/cn.ts";
import { SCROLLBAR_NONE } from "../../styles/fragments.ts";

export { formatTokens };

/** One icon + tooltip + figure cluster of the usage row. */
export interface UsageSegment {
  /** Stable key (falls back to label/title + index so keys never collide) */
  key?: string;
  icon?: ReactNode;
  /** The localized tooltip label (numbers only inline) */
  title?: string;
  /** Alternative tooltip label field */
  label?: string;
  /** The pre-formatted figure (or custom node) */
  value?: ReactNode;
}

/** The run's visible outcome stamp — every finish state gets one (truncation
 *  and friends are warnings the user must see, never silently swallowed). */
export interface UsageOutcome {
  tone: "ok" | "warn" | "danger" | "neutral";
  text: string;
  /** The glyph beside the outcome label */
  icon?: ReactNode;
}

export interface UsageFooterProps {
  /** The model the API response reported (the left pill); the host names
   *  the glyph (lucide brand/brain marks) — BrainCircuit falls back */
  model?: { name: string; title?: string; icon?: ReactNode } | null;
  /** The token / spend clusters next to the pill */
  segments?: UsageSegment[];
  /** A guard-caused early end (the short label inline, the full sentence in
   *  a Tooltip — a guard note must not stretch the meta row) */
  halt?: { label: string; detail?: string; icon?: ReactNode } | null;
  outcome?: UsageOutcome | null;
  className?: string;
}

const OUTCOME_TONE_CLASS: Record<UsageOutcome["tone"], string> = {
  ok: "text-ok",
  warn: "text-warning",
  danger: "text-danger",
  neutral: "text-ink-3",
};

function withTip(label: string | undefined, node: ReactNode) {
  if (!label) return node;
  return (
    <Tooltip className="shrink-0" content={label}>
      {node}
    </Tooltip>
  );
}

/** The ONE settled usage/run footer row (shared by `UsageFooter` segment
 *  callers and `buildTokenUsageView` token adapters): soft model pill +
 *  mono icon-prefixed metric clusters with glass `<Tooltip>` labels in a
 *  non-wrapping horizontal scroller, halt note and pinned outcome stamp on
 *  the trailing edge. `.zjs-print-hide` keeps the row off the paper. */
export function UsageFooter({ model, segments, halt, outcome, className }: UsageFooterProps) {
  const modelPill = model?.name ? (
    <Badge className="min-h-6 max-w-56 shrink-0 gap-1.5 px-2.5 font-medium" tone="neutral" variant="soft">
      {model.icon ?? <BrainCircuit aria-hidden="true" className="size-3.5 shrink-0 text-ink-3" />}
      <span className="truncate" dir="auto">
        {model.name}
      </span>
    </Badge>
  ) : null;

  const haltTip = halt?.detail && halt.detail !== halt.label ? halt.detail : undefined;
  const haltContent = halt ? (
    <span className="inline-flex min-h-6 items-center gap-1 text-warning">
      {halt.icon ?? <Flag aria-hidden="true" className="size-3.5 shrink-0" />}
      <span>{halt.label}</span>
    </span>
  ) : null;

  return (
    <div
      className={cn(
        "zjs-print-hide flex w-full min-w-0 flex-nowrap items-center justify-between gap-3 text-xs text-ink-3",
        className,
      )}
    >
      <div
        className={cn(
          "flex min-w-0 flex-1 basis-0 flex-nowrap items-center gap-x-3 overflow-x-auto overscroll-contain whitespace-nowrap",
          SCROLLBAR_NONE,
        )}
      >
        {modelPill ? withTip(model?.title, <span className="inline-flex shrink-0">{modelPill}</span>) : null}
        {segments?.map((seg, i) => {
          const node = (
            <span className="inline-flex min-h-6 shrink-0 items-center gap-1 font-mono tabular-nums text-ink-2">
              {seg.icon}
              {seg.value !== undefined && seg.value !== null ? <span>{seg.value}</span> : null}
            </span>
          );
          return (
            <span className="inline-flex shrink-0" key={seg.key ?? `${seg.title ?? seg.label ?? "seg"}-${i}`}>
              {withTip(seg.title ?? seg.label, node)}
            </span>
          );
        })}
        {haltContent ? withTip(haltTip, <span className="inline-flex shrink-0">{haltContent}</span>) : null}
      </div>
      {outcome ? (
        <span className={cn("inline-flex min-h-6 shrink-0 items-center gap-1", OUTCOME_TONE_CLASS[outcome.tone])}>
          {outcome.icon}
          <span>{outcome.text}</span>
        </span>
      ) : null}
    </div>
  );
}

export interface RunUsageExtraMetric {
  key: string;
  icon?: ReactNode;
  value: ReactNode;
  /** Accessible tooltip label explaining the metric */
  label?: string;
}

export interface TokenUsageLabels {
  completed?: string;
  interrupted?: string;
  input?: string;
  output?: string;
  speed?: string;
  cache?: string;
  reasoning?: string;
  cost?: string;
}

export interface TokenUsageInput {
  model?: string;
  icon?: ReactNode;
  inputTokens?: number;
  outputTokens?: number;
  tokensPerSecond?: number;
  cachedTokens?: number;
  cacheHitPercent?: number;
  reasoningTokens?: number;
  costLabel?: string;
  extraMetrics?: readonly RunUsageExtraMetric[];
  status?: "done" | "interrupted" | "error";
  formatTokens?: (n: number) => string;
  labels?: TokenUsageLabels;
}

type UsageLabelTranslator = (key: ZjStringKey) => string;

/** Pure mapper from fixed token-usage fields to `UsageFooter` props (pass
 *  `useZjT()` or `translateZj(locale)` from the calling component — ONE row
 *  renderer, no parallel usage-row component). */
export function buildTokenUsageView(
  input: TokenUsageInput,
  t: UsageLabelTranslator,
): Pick<UsageFooterProps, "model" | "segments" | "outcome"> {
  const fmt = input.formatTokens ?? formatTokens;
  const labels = input.labels;
  const cachePct =
    input.cacheHitPercent !== undefined
      ? Math.round(input.cacheHitPercent)
      : input.cachedTokens !== undefined && input.inputTokens && input.inputTokens > 0
        ? Math.round((input.cachedTokens / input.inputTokens) * 100)
        : undefined;

  const segments: UsageSegment[] = [];
  if (input.inputTokens !== undefined) {
    segments.push({
      key: "input",
      icon: <ArrowUp aria-hidden="true" className="size-3.5 text-ink-3" />,
      title: labels?.input ?? t("chat.usageInput"),
      value: fmt(input.inputTokens),
    });
  }
  if (input.outputTokens !== undefined) {
    segments.push({
      key: "output",
      icon: <ArrowDown aria-hidden="true" className="size-3.5 text-ink-3" />,
      title: labels?.output ?? t("chat.usageOutput"),
      value: fmt(input.outputTokens),
    });
  }
  if (input.tokensPerSecond !== undefined) {
    segments.push({
      key: "speed",
      icon: <Gauge aria-hidden="true" className="size-3.5 text-ink-3" />,
      title: labels?.speed ?? t("chat.usageSpeed"),
      value: `${round1(input.tokensPerSecond)} tok/s`,
    });
  }
  if (input.costLabel) {
    segments.push({
      key: "cost",
      icon: <Coins aria-hidden="true" className="size-3.5 text-ink-3" />,
      title: labels?.cost ?? t("chat.usageCost"),
      value: input.costLabel,
    });
  }
  if (input.cachedTokens !== undefined) {
    segments.push({
      key: "cache",
      icon: <Database aria-hidden="true" className="size-3.5 text-ink-3" />,
      title: labels?.cache ?? t("chat.usageCache"),
      value: `${fmt(input.cachedTokens)}${cachePct !== undefined ? ` (${cachePct}%)` : ""}`,
    });
  }
  if (input.reasoningTokens !== undefined) {
    segments.push({
      key: "reasoning",
      icon: <Brain aria-hidden="true" className="size-3.5 text-ink-3" />,
      title: labels?.reasoning ?? t("chat.usageReasoning"),
      value: fmt(input.reasoningTokens),
    });
  }
  for (const metric of input.extraMetrics ?? []) {
    segments.push({ key: `extra-${metric.key}`, icon: metric.icon, title: metric.label, value: metric.value });
  }

  const hasMetrics = segments.length > 0;
  const status = input.status ?? "done";
  const outcome: UsageOutcome | null =
    !hasMetrics && !input.model
      ? null
      : status === "error"
        ? {
            tone: "danger",
            icon: <CircleAlert aria-hidden="true" className="size-3.5" />,
            text: t("run.settled.failed"),
          }
        : status === "interrupted"
          ? {
              tone: "neutral",
              icon: <CircleStop aria-hidden="true" className="size-3.5" />,
              text: labels?.interrupted ?? t("chat.interrupted"),
            }
          : {
              tone: "ok",
              icon: <CircleCheck aria-hidden="true" className="size-3.5" />,
              text: labels?.completed ?? t("chat.runCompleted"),
            };

  return {
    model: input.model ? { name: input.model, icon: input.icon } : null,
    outcome,
    segments,
  };
}
