// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/** The AI run footer: zjsearch's semantics (the usage dialects, the halt
 *  vocabulary, the finish reasons) mapped onto the package UsageFooter —
 *  the presentation lives family-wide, this file is the i18n + domain
 *  mapping only. */

import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Ban,
  Brain,
  BrainCircuit,
  CircleCheck,
  Database,
  DatabaseZap,
  Flag,
  Gauge,
  Network,
  Scale,
  ShieldAlert,
  Wrench,
} from "lucide-react";
import { type ReactNode, useMemo } from "react";
import { asAiTranslate, useZjT } from "../../i18n/context.tsx";
import { round1 } from "../../lib/format.ts";
import { formatTokens, UsageFooter } from "../../matter/UsageFooter/UsageFooter.tsx";
import type { AiUsage } from "../types.ts";
import { haltLabelText, haltReasonText } from "./halts.ts";

export type { AiUsage, AiUsagePhase } from "../types.ts";

export interface AiRunFooterProps {
  finish?: string | null;
  model?: string | null;
  usage?: AiUsage | null;
  /** pure-generation output throughput (output tokens / generation window
      seconds, from the closes' tok.out and gen_ms) -- rendered as `N tok/s` */
  tokensPerSecond?: number | null;
  /** the settle's machine key for a guard-caused early end of the
      research (stalled / time_budget / round_budget / loop_detected) --
      an honest guard note the user must see, never silently swallowed */
  haltReason?: string | null;
}

/** Mount the package row once the run settles; every finish reason gets a
    visible state (truncation "length" and friends are warnings the user
    must see, never silently swallowed). */
export function AiRunFooter({ finish, model, usage, haltReason, tokensPerSecond }: AiRunFooterProps) {
  const t = useZjT();
  const aiT = useMemo(() => asAiTranslate(t), [t]);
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
  const segments = usage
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
        ...(usage.thoughts
          ? [
              {
                icon: icon(<Brain aria-hidden="true" className="size-3" />),
                title: t("ai_usage_thinking_title"),
                value: formatTokens(usage.thoughts),
              },
            ]
          : []),
        ...(usage.cached
          ? [
              {
                icon: icon(<Database aria-hidden="true" className="size-3" />),
                title: t("ai_usage_cached_title"),
                // the HIT RATE rides the figure (zcode's formula: the cache
                // breakdown is part of the reported input, so the rate's
                // denominator is the total alone) -- the number a cost
                // review is actually about
                value: `${formatTokens(usage.cached)}${
                  usage.input ? ` (${Math.min(100, Math.round((usage.cached / usage.input) * 100))}%)` : ""
                }`,
              },
            ]
          : []),
        ...(usage.cache_write
          ? [
              {
                icon: icon(<DatabaseZap aria-hidden="true" className="size-3" />),
                title: t("ai_usage_cache_write_title"),
                value: formatTokens(usage.cache_write),
              },
            ]
          : []),
        // the non-generating endpoints' input-only buckets (each shows its
        // TOKENS; the tooltip names the model class)
        ...(usage.rerank
          ? [
              {
                icon: icon(<ArrowUpDown aria-hidden="true" className="size-3" />),
                title: t("ai_usage_rerank_title"),
                value: formatTokens(usage.rerank.tokens),
              },
            ]
          : []),
        ...(usage.decision
          ? [
              {
                icon: icon(<Scale aria-hidden="true" className="size-3" />),
                title: t("ai_usage_decision_title"),
                // the generated answers ride as the +suffix (the
                // judgments bill output tokens too)
                value: `${formatTokens(usage.decision.tokens)}${
                  usage.decision.output ? ` +${formatTokens(usage.decision.output)}` : ""
                }`,
              },
            ]
          : []),
        ...(usage.embedding
          ? [
              {
                icon: icon(<Network aria-hidden="true" className="size-3" />),
                title: t("ai_usage_embedding_title"),
                value: formatTokens(usage.embedding.tokens),
              },
            ]
          : []),
      ]
    : [];
  if (tokensPerSecond !== undefined && tokensPerSecond !== null && tokensPerSecond > 0) {
    segments.push({
      icon: icon(<Gauge aria-hidden="true" className="size-3" />),
      title: t("chat.usageSpeed"),
      value: `${round1(tokensPerSecond)} tok/s`,
    });
  }
  const halt = haltReason
    ? (() => {
        const label = haltLabelText(haltReason, aiT);
        const detail = haltReasonText(haltReason, aiT);
        return { label, detail, icon: icon(<Flag aria-hidden="true" className="size-3" />) };
      })()
    : null;
  return (
    <UsageFooter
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
      segments={segments}
    />
  );
}
