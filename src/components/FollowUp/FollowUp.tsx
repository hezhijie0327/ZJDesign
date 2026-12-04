import { MessageCircleQuestion } from "lucide-react";

import { cn, OUTLINE_PILL } from "../../styles/index.ts";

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
          className={cn(OUTLINE_PILL, "bg-transparent px-3 py-1.5 font-normal")}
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
