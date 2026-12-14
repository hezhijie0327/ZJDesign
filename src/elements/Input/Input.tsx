import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";

import { cn, INPUT, INPUT_IDLE, INPUT_INVALID } from "../../styles/index.ts";

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "prefix" | "suffix"> {
  /** Leading slot (icon / unit); muted, non-interactive */
  prefix?: ReactNode;
  /** Trailing slot (unit / action) */
  suffix?: ReactNode;
  /** Invalid state (danger border) */
  invalid?: boolean;
}

/** Paper input: the INPUT fragment shell wrapped around the native field —
 *  the shell hosts the prefix/suffix slots on one baseline and carries the
 *  focus treatment itself (focus-within), so slots read as part of the
 *  field. */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { prefix, suffix, invalid, className, ...props },
  ref,
) {
  return (
    <span
      className={cn(
        INPUT,
        "inline-flex h-10 items-center gap-2 px-3",
        invalid
          ? INPUT_INVALID
          : "border-line focus-within:border-ink-3/40 focus-within:ring-2 focus-within:ring-accent/30",
        className,
      )}
    >
      {prefix ? <span className="text-ink-3 [&>svg]:size-4">{prefix}</span> : null}
      <input ref={ref} className="min-w-0 flex-1 bg-transparent outline-none" {...props} />
      {suffix ? <span className="text-ink-3 [&>svg]:size-4">{suffix}</span> : null}
    </span>
  );
});
