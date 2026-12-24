import { forwardRef, type TextareaHTMLAttributes } from "react";

import { cn, INPUT, INPUT_IDLE, INPUT_INVALID } from "../../styles/index.ts";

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
      aria-invalid={invalid || undefined}
      rows={rows}
      className={cn(
        INPUT,
        "w-full resize-y px-3 py-2 leading-relaxed",
        invalid ? INPUT_INVALID : INPUT_IDLE,
        className,
      )}
      {...props}
    />
  );
});
