import { CornerDownRight, MessageCircleQuestion, Repeat2 } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "../../atoms/Button/Button.tsx";
import { cn } from "../../styles/cn.ts";
import { OUTLINE_PILL } from "../../styles/fragments.ts";

export interface FollowUpProps {
  /** The suggested follow-up questions (visible labels) */
  questions: readonly string[];
  onPick: (question: string, index: number) => void;
  /** chips = ask-next chip wall (default); list = open hairline related-questions list */
  variant?: "chips" | "list";
  /** Optional heading above the list (renders Repeat2 icon + title header like RunHeader) */
  title?: ReactNode;
  /** Custom header icon in list variant (defaults to Repeat2) */
  icon?: ReactNode;
  disabled?: boolean;
  className?: string;
}

/** FollowUp: the ask-next / related-questions surface under a settled answer.
 *  `chips` = outline chip wall; `list` = the shared research related-question
 *  design (Repeat2 heading + hairline-separated open rows with CornerDownRight
 *  hooks — research related questions and chat follow-ups share this visual grammar). */
export function FollowUp({
  questions,
  onPick,
  variant = "chips",
  title,
  icon,
  disabled = false,
  className,
}: FollowUpProps) {
  if (questions.length === 0) return null;

  if (variant === "list") {
    const hasTitle = title !== undefined && title !== null;
    return (
      <section className={cn("w-full min-w-0", className)} aria-label={typeof title === "string" ? title : undefined}>
        {hasTitle ? (
          <div className="flex items-center gap-2 px-1">
            {icon ?? <Repeat2 aria-hidden="true" className="size-4 shrink-0 text-ink-3" />}
            <h3 className="text-sm font-semibold text-ink">{title}</h3>
          </div>
        ) : null}
        <div className={cn(hasTitle && "mt-3")}>
          {questions.map((question, index) => (
            <div key={question}>
              <div className="h-px bg-line" />
              <Button
                variant="bare"
                className="group flex w-full items-center justify-between gap-3 py-2 text-left disabled:pointer-events-none disabled:opacity-50"
                disabled={disabled}
                onClick={() => onPick(question, index)}
                title={question}
                type="button"
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <CornerDownRight
                    aria-hidden="true"
                    className="size-3.5 shrink-0 text-ink-3 transition-colors group-hover:text-accent"
                  />
                  <span
                    className="min-w-0 truncate text-control leading-relaxed text-ink-2 transition-colors group-hover:text-accent"
                    dir="auto"
                  >
                    {question}
                  </span>
                </span>
              </Button>
            </div>
          ))}
          <div className="h-px bg-line" />
        </div>
      </section>
    );
  }

  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {questions.map((question, index) => (
        <Button
          variant="bare"
          className={cn(OUTLINE_PILL, "bg-transparent px-3 py-1.5 font-normal")}
          disabled={disabled}
          key={question}
          onClick={() => onPick(question, index)}
          type="button"
        >
          <MessageCircleQuestion aria-hidden="true" className="size-3.5 text-ink-3" />
          {question}
        </Button>
      ))}
    </div>
  );
}
