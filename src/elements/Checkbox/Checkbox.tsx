import { forwardRef, type InputHTMLAttributes, type ReactNode, useState } from "react";

import { cn } from "../../styles/index.ts";

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "onChange" | "children"> {
  /** Controlled checked state (uncontrolled when omitted — defaultChecked seeds it) */
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  /** The checkbox label (renders beside the box, clicking toggles) */
  children?: ReactNode;
}

/** Paper checkbox: a square ink-outlined box whose checked state fills with
 *  the accent gold and draws the tick (stroke-dashoffset animation — the
 *  physical "pen stroke" feel). The native input stays visually hidden and
 *  carries all semantics; focus/keyboard work unchanged. */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { checked, defaultChecked, onCheckedChange, children, className, disabled, ...props },
  ref,
) {
  const [inner, setInner] = useState(defaultChecked ?? false);
  const on = checked ?? inner;
  const toggle = (next: boolean) => {
    if (checked === undefined) setInner(next);
    onCheckedChange?.(next);
  };
  const box = (
    <span
      aria-hidden="true"
      className={cn(
        "relative inline-grid size-[18px] shrink-0 place-items-center rounded-[5px] border transition-all",
        on ? "border-accent-strong bg-accent-strong" : "border-ink-3/50 bg-surface",
        "peer-focus-visible:ring-2 peer-focus-visible:ring-accent/30",
      )}
    >
      <svg
        className={cn("text-accent-contrast transition-opacity", on ? "opacity-100" : "opacity-0")}
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2.5}
        viewBox="0 0 16 16"
        width={12}
      >
        <path
          d="M3 8.5 L6.5 12 L13 4.5"
          strokeDasharray="20"
          strokeDashoffset={on ? 0 : 20}
          style={{ transition: "stroke-dashoffset var(--dur-fast) var(--ease-enter)" }}
        />
      </svg>
    </span>
  );
  if (children === undefined) {
    return (
      <label
        className={cn("relative inline-flex cursor-pointer items-center", disabled && "cursor-not-allowed", className)}
      >
        <input
          ref={ref}
          checked={on}
          className="peer sr-only"
          disabled={disabled}
          onChange={(event) => toggle(event.target.checked)}
          type="checkbox"
          {...props}
        />
        {box}
      </label>
    );
  }
  return (
    <label
      className={cn(
        "relative inline-flex cursor-pointer items-start gap-2 text-sm text-ink",
        disabled && "cursor-not-allowed",
        className,
      )}
    >
      <input
        ref={ref}
        checked={on}
        className="peer sr-only"
        disabled={disabled}
        onChange={(event) => toggle(event.target.checked)}
        type="checkbox"
        {...props}
      />
      {box}
      <span className={cn("leading-6", disabled && "opacity-40")}>{children}</span>
    </label>
  );
});
