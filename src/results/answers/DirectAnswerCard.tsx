// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Zap } from "lucide-react";
import type { ReactNode } from "react";
import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import type { AnswerSurfaceData } from "./AnswerSurface.tsx";
import { AnswerSurface } from "./AnswerSurface.tsx";
import { ANSWER_HIGHLIGHT } from "./answerStyles.ts";

/** Strip the wire's internal `plugin:` prefix so the engine chip reads as a
    clean name ("time_zone"), never plumbing. */
function engineLabel(engine: string | undefined): string {
  return (engine ?? "").replace(/^plugin:\s*/i, "").trim();
}

/**
 * The AI surfaces' Direct Answer card: an ivory paper shell with a warm gold
 * hairline, the Direct Answer identity header and the plugin engine badge over
 * the compact AnswerSurface body (recessed `--bg` inner cells sit crisply on
 * the ivory ground). Shared by the search_web tool fold and the rail's answer
 * source card so a direct answer carries ONE visual identity everywhere.
 */
export function DirectAnswerCard({
  answer,
  compact = true,
  trailing,
  className,
}: {
  answer: AnswerSurfaceData;
  compact?: boolean;
  /** right-edge header slot (e.g. the rail source's `#n` badge) */
  trailing?: ReactNode;
  className?: string;
}) {
  const t = useZjT();
  const engine = engineLabel(answer.engine);
  return (
    <div className={cn(ANSWER_HIGHLIGHT, "p-3 text-ink", className)} data-direct-answer="">
      <div className="flex min-w-0 items-center gap-2">
        <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-accent">
          <Zap aria-hidden="true" className="size-3.5" />
          {t("ai_source_direct_answer")}
        </span>
        {engine ? (
          <span
            className="min-w-0 truncate rounded-full bg-surface px-2 py-0.5 font-mono text-xs text-ink-2"
            title={engine}
          >
            {engine}
          </span>
        ) : null}
        {trailing ? <span className="ms-auto flex shrink-0 items-center">{trailing}</span> : null}
      </div>
      <div className="mt-2.5">
        <AnswerSurface answer={answer} compact={compact} />
      </div>
    </div>
  );
}
