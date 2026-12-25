import { forwardRef, type TextareaHTMLAttributes } from "react";

import { cn } from "../../styles/cn.ts";
import { INPUT, INPUT_IDLE, INPUT_INVALID } from "../../styles/fragments.ts";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  invalid?: boolean;
}

/** Paper textarea: fixed-height multiline field on the shared INPUT shell
 *  for plain form notes (chat/composer surfaces ride TipTap derivatives).
 *  Manual resize, hairline shell, accent focus ring. */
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
        invalid ? cn(INPUT_INVALID, "focus:border-danger focus:ring-2 focus:ring-danger/20") : INPUT_IDLE,
        className,
      )}
      {...props}
    />
  );
});
