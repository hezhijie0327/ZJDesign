import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";

import { cn } from "../../styles/index.ts";
import { useRadioGroup } from "./RadioGroup.tsx";

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "children" | "onChange"> {
  onValueChange?: (value: string) => void;
  children?: ReactNode;
}

/** Paper radio: a round ink-outlined ring whose checked state seats a gold
 *  dot that scales in with a small bounce (the "stamped" feel). The native
 *  input stays visually hidden and carries all semantics. Inside a
 *  RadioGroup the name/checked/change wiring rides the group context. */
export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio(
  { children, className, disabled, onValueChange, checked, ...props },
  ref,
) {
  const group = useRadioGroup();
  const value = String(props.value ?? "");
  const resolvedChecked = group ? group.value !== undefined && group.value === value : checked;
  const emit = (next: string) => {
    (group?.onValueChange ?? onValueChange)?.(next);
  };
  const dot = (
    <span
      aria-hidden="true"
      className={cn(
        "relative inline-grid size-[18px] shrink-0 place-items-center rounded-full border transition-all",
        resolvedChecked ? "border-accent-strong" : "border-ink-3/50 bg-surface",
        "peer-focus-visible:ring-2 peer-focus-visible:ring-accent/30",
      )}
    >
      <span
        className={cn(
          "size-2.5 rounded-full bg-accent-strong transition-transform duration-150 ease-out",
          resolvedChecked ? "scale-100" : "scale-0",
        )}
      />
    </span>
  );
  const input = (
    <input
      ref={ref}
      checked={group ? resolvedChecked : checked}
      className="peer sr-only"
      disabled={disabled}
      name={group?.name ?? props.name}
      onChange={(event) => {
        if (event.target.checked) emit(value);
      }}
      type="radio"
      {...props}
    />
  );
  if (children === undefined) {
    return (
      <label
        className={cn("relative inline-flex cursor-pointer items-center", disabled && "cursor-not-allowed", className)}
      >
        {input}
        {dot}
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
      {input}
      {dot}
      <span className={cn("leading-6", disabled && "opacity-40")}>{children}</span>
    </label>
  );
});
