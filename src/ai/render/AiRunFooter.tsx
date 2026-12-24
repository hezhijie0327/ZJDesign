// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/** The AI run footer: zjsearch's semantics (the usage dialects, the halt
 *  vocabulary, the finish reasons) mapped onto the family UsageFooter +
 *  a `Collapse` telemetry-details disclosure (`ai.usage.details`) so the
 *  settled answer ends on one quiet line instead of a ten-pill swipe rail. */

import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Ban,
  Brain,
  BrainCircuit,
  ChevronDown,
  CircleCheck,
  Database,
  DatabaseZap,
  Flag,
  Network,
  Scale,
  ShieldAlert,
  Wrench,
} from "lucide-react";
import { type ReactNode, useId, useState } from "react";
import { Collapse } from "../../elements/Collapse/index.ts";
import { asAiTranslate, useZjT } from "../../i18n/index.ts";
import { formatTokens } from "../../lib/format.ts";
import { UsageFooter } from "../../matter/UsageFooter.tsx";
import { cn, META_TOGGLE } from "../../styles/index.ts";
import { haltLabelText, haltReasonText } from "./halts.ts";

/** The run's consolidated token usage -- the shape every dialect's usage
    capture produces (AI Search's finish wire event and the AI Overview's
    trailing meta sentinel both carry it). */
interface AiUsagePhase {
  input: number;
  output: number;
  thoughts?: number;
  cached?: number;
  cache_write?: number;
}

export interface AiUsage {
  input: number;
  output: number;
  thoughts: number | null;
  cached: number;
  cache_write: number;
  /** the PER-PHASE split (the loop's research turns vs the writer) and the
      gates' account (the small completions: research gate, clarify,
      standalone rewrite, related fallback, memory extraction) */
  research?: AiUsagePhase | null;
  write?: AiUsagePhase | null;
  gates?: (AiUsagePhase & { calls: number }) | null;
  /** the ranking cascade's endpoint spend (NOT LLM tokens) */
  rerank?: { calls: number; tokens: number };
  /** the decision model's judgments (input tokens; ``output`` carries the
      generated answers' tokens when the family reported them) */
  decision?: { calls: number; tokens: number; output?: number };
  /** the server-side embedding spend (input-only; ``chars`` rides for the
      character-billed gemini family) */
  embedding?: { calls: number; tokens: number; chars?: number };
}

/** Mount the package row once the run settles; every finish reason gets a
    visible state (truncation "length" and friends are warnings the user
    must see, never silently swallowed). Full token/cache/phase telemetry
    folds behind `ai.usage.details` via `Collapse`. */
export function AiRunFooter({
  finish,
  model,
  usage,
  haltReason,
  labels,
}: {
  finish?: string | null;
  model?: string | null;
  usage?: AiUsage | null;
  /** the settle's machine key for a guard-caused early end of the
      research (stalled / time_budget / round_budget / loop_detected) --
      an honest guard note the user must see, never silently swallowed */
  haltReason?: string | null;
  labels?: { usageDetails?: string };
}) {
  const t = useZjT();
  const [detailsOpen, setDetailsOpen] = useState(false);
  const detailsId = useId();
  if (!finish && !usage && !model && !haltReason) {
    return null;
  }
  const icon = (node: ReactNode) => <span className="inline-flex size-3 shrink-0">{node}</span>;
  let outcome: { tone: "ok" | "warn" | "danger" | "neutral"; text: string; icon?: ReactNode } | null = null;
  if (finish === "length") {
    outcome = {
      icon: icon(<AlertTriangle aria-hidden="true" className="size-3" />),
      text: t("ai_finish_length"),
      tone: "warn",
    };
  } else if (finish === "content_filter") {
    outcome = {
      icon: icon(<ShieldAlert aria-hidden="true" className="size-3" />),
      text: t("ai_finish_content_filter"),
      tone: "danger",
    };
  } else if (finish === "refusal") {
    outcome = {
      icon: icon(<Ban aria-hidden="true" className="size-3" />),
      text: t("ai_finish_refusal"),
      tone: "danger",
    };
  } else if (finish === "tool_calls") {
    outcome = {
      icon: icon(<Wrench aria-hidden="true" className="size-3" />),
      text: t("ai_finish_tool_calls"),
      tone: "neutral",
    };
  } else if (finish && finish !== "stop") {
    outcome = {
      icon: icon(<AlertTriangle aria-hidden="true" className="size-3" />),
      text: t("ai_finish_other", { reason: finish }),
      tone: "warn",
    };
  } else if (finish === "stop") {
    outcome = {
      icon: icon(<CircleCheck aria-hidden="true" className="size-3" />),
      text: t("ai_finish_stop"),
      tone: "ok",
    };
  }

  // Collapsed summary keeps only input + output beside the model chip.
  const summarySegments = usage
    ? [
        {
          icon: icon(<ArrowUp aria-hidden="true" className="size-3" />),
          title: t("ai_usage_input_title"),
          value: formatTokens(usage.input),
        },
        {
          icon: icon(<ArrowDown aria-hidden="true" className="size-3" />),
          title: t("ai_usage_output_title"),
          value: formatTokens(usage.output),
        },
      ]
    : [];

  // Full telemetry ledger inside Collapse: cached/reasoning tokens, phase
  // splits and non-generating endpoint spend on surface-2 soft chips.
  const details: Array<{ key: string; icon: ReactNode; label: string; title?: string; value: string }> = [];
  if (usage) {
    details.push(
      {
        key: "input",
        icon: icon(<ArrowUp aria-hidden="true" className="size-3" />),
        label: t("ai_usage_input_title"),
        value: formatTokens(usage.input),
      },
      {
        key: "output",
        icon: icon(<ArrowDown aria-hidden="true" className="size-3" />),
        label: t("ai_usage_output_title"),
        value: formatTokens(usage.output),
      },
    );
    if (usage.thoughts !== null && usage.thoughts !== undefined) {
      details.push({
        key: "thoughts",
        icon: icon(<Brain aria-hidden="true" className="size-3" />),
        label: t("ai_usage_thinking_title"),
        title: t("ai_usage_thinking_title"),
        value: formatTokens(usage.thoughts),
      });
    }
    details.push(
      {
        key: "cached",
        icon: icon(<Database aria-hidden="true" className="size-3" />),
        label: t("ai_usage_cached_title"),
        title: t("ai_usage_cached_title"),
        value: `${formatTokens(usage.cached)}${
          usage.input ? ` (${Math.min(100, Math.round((usage.cached / usage.input) * 100))}%)` : ""
        }`,
      },
      {
        key: "cache_write",
        icon: icon(<DatabaseZap aria-hidden="true" className="size-3" />),
        label: t("ai_usage_cache_write_title"),
        title: t("ai_usage_cache_write_title"),
        value: formatTokens(usage.cache_write),
      },
    );
    if (usage.rerank) {
      details.push({
        key: "rerank",
        icon: icon(<ArrowUpDown aria-hidden="true" className="size-3" />),
        label: t("ai_usage_rerank_title"),
        title: t("ai_usage_rerank_title"),
        value: formatTokens(usage.rerank.tokens),
      });
    }
    if (usage.decision) {
      details.push({
        key: "decision",
        icon: icon(<Scale aria-hidden="true" className="size-3" />),
        label: t("ai_usage_decision_title"),
        title: t("ai_usage_decision_title"),
        value: `${formatTokens(usage.decision.tokens)}${
          usage.decision.output ? ` +${formatTokens(usage.decision.output)}` : ""
        }`,
      });
    }
    if (usage.embedding) {
      details.push({
        key: "embedding",
        icon: icon(<Network aria-hidden="true" className="size-3" />),
        label: t("ai_usage_embedding_title"),
        title: t("ai_usage_embedding_title"),
        value: formatTokens(usage.embedding.tokens),
      });
    }
  }

  const halt = haltReason
    ? (() => {
        const label = haltLabelText(haltReason, asAiTranslate(t));
        const detail = haltReasonText(haltReason, asAiTranslate(t));
        return { label, detail, icon: icon(<Flag aria-hidden="true" className="size-3" />) };
      })()
    : null;

  return (
    <div className="zjs-print-hide">
      <UsageFooter
        className="text-xs"
        halt={halt}
        model={
          model
            ? {
                icon: icon(<BrainCircuit aria-hidden="true" className="size-3" />),
                name: model,
                title: t("ai_run_model_title"),
              }
            : null
        }
        outcome={outcome}
        segments={summarySegments}
      />
      {usage && details.length > 0 ? (
        <div className="mt-1">
          <button
            aria-controls={detailsId}
            aria-expanded={detailsOpen}
            className={cn(META_TOGGLE, "font-mono text-xs text-ink-2")}
            onClick={() => {
              setDetailsOpen((value) => !value);
            }}
            type="button"
          >
            {labels?.usageDetails ?? t("ai.usage.details")}
            <ChevronDown
              aria-hidden="true"
              className={cn("size-3 shrink-0 transition-transform dur-base", detailsOpen && "rotate-180")}
            />
          </button>
          <Collapse id={detailsId} open={detailsOpen} unmountAfterHide>
            <dl className="mt-2 flex flex-wrap items-center gap-1.5 font-mono text-xs text-ink-2">
              {details.map((item) => (
                <div
                  className="inline-flex min-h-6 items-center gap-1.5 rounded-full bg-surface-2 px-2.5 py-0.5 text-ink-2"
                  key={item.key}
                  title={item.title ?? item.label}
                >
                  {item.icon}
                  <dt className="text-ink-2">{item.label}</dt>
                  <dd className="font-mono tabular-nums text-ink-2">{item.value}</dd>
                </div>
              ))}
            </dl>
          </Collapse>
        </div>
      ) : null}
    </div>
  );
}
