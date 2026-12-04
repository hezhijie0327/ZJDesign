import { forwardRef, type TextareaHTMLAttributes } from "react";

import { cn } from "../../styles/index.ts";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  invalid?: boolean;
}

/** Paper textarea: the fixed-height sibling of AutoGrowTextarea (composers
 *  use that one; forms use this). Manual resize, hairline shell, accent
 *  focus ring. */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { className, invalid, rows = 4, ...props },
  ref,
) {
  return (
    <textarea
      ref={ref}
      rows={rows}
      className={cn(
        "w-full resize-y rounded-lg border bg-surface px-3 py-2 text-sm leading-relaxed text-ink transition-colors outline-none placeholder:text-ink-3 focus:ring-2 focus:ring-accent/30 disabled:opacity-40",
        invalid ? "border-danger/60" : "border-line focus:border-ink-3/40",
        className,
      )}
      {...props}
    />
  );
});
