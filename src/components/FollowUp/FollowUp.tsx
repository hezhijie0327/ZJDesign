import { MessageCircleQuestion } from "lucide-react";

import { cn } from "../../styles/index.ts";

export interface FollowUpProps {
  /** The suggested follow-up questions */
  questions: readonly string[];
  onPick: (question: string) => void;
  className?: string;
}

/** FollowUp: the ask-next chip wall under a settled answer — one chip per
 *  suggested question, picking launches the follow-up. */
export function FollowUp({ questions, onPick, className }: FollowUpProps) {
  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {questions.map((question) => (
        <button
          className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-[13px] text-ink-2 transition-colors hover:border-accent hover:text-accent"
          key={question}
          onClick={() => onPick(question)}
          type="button"
        >
          <MessageCircleQuestion aria-hidden="true" className="size-3.5 text-ink-3" />
          {question}
        </button>
      ))}
    </div>
  );
}
