import { forwardRef, type InputHTMLAttributes, type ReactNode, useEffect, useRef } from "react";
import { useMotionAllowed } from "../../hooks/motion.ts";
import { animateInkDrop } from "../../lib/signatureMotion.ts";

import { cn } from "../../styles/cn.ts";
import { useRadioGroup } from "./RadioGroup.tsx";

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "children" | "onChange"> {
  onValueChange?: (value: string) => void;
  children?: ReactNode;
}

/** Paper radio: a round ink-outlined ring whose checked state seats a gold
 *  dot that scales in with a small bounce (the "stamped" feel). The native
 *  input stays visually hidden and carries all semantics. Inside a
 *  RadioGroup the group `name`/`value`/`onChange` win over rest-spread props
 *  so native radio grouping and arrow-key behavior never break. */
export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio(
  { children, className, disabled, onValueChange, checked, name, value: valueProp, ...rest },
  ref,
) {
  const group = useRadioGroup();
  const value = String(valueProp ?? "");
  const motionAllowed = useMotionAllowed();
  const resolvedChecked = group ? group.value !== undefined && group.value === value : checked;
  const checkedBool = Boolean(resolvedChecked);
  const ringRef = useRef<HTMLSpanElement>(null);
  const dotInnerRef = useRef<HTMLSpanElement>(null);
  const prevCheckedRef = useRef(checkedBool);
  useEffect(() => {
    const was = prevCheckedRef.current;
    prevCheckedRef.current = checkedBool;
    if (!checkedBool || was || !motionAllowed) return;
    return animateInkDrop(dotInnerRef.current, ringRef.current);
  }, [checkedBool, motionAllowed]);
  const dot = (
    <span
      ref={ringRef}
      aria-hidden="true"
      className={cn(
        "relative inline-grid size-4.5 shrink-0 place-items-center rounded-full border transition-[background-color,border-color,scale] dur-base ease-standard peer-active:scale-95",
        resolvedChecked ? "border-accent-strong bg-surface" : "border-ink-3/50 bg-surface",
        "peer-focus-visible:ring-2 peer-focus-visible:ring-accent/25",
        disabled && "opacity-50",
      )}
    >
      <span
        ref={dotInnerRef}
        className={cn(
          "size-2.5 rounded-full bg-accent-strong transition-transform dur-base ease-spring",
          resolvedChecked ? "scale-100" : "scale-0",
        )}
      />
    </span>
  );
  const input = (
    <input
      {...rest}
      ref={ref}
      type="radio"
      className="peer sr-only"
      name={group?.name ?? name}
      value={valueProp}
      checked={group ? resolvedChecked : checked}
      disabled={disabled}
      onChange={(event) => {
        if (!event.target.checked) return;
        if (group?.onValueChange) {
          group.onValueChange(value);
        } else {
          onValueChange?.(value);
        }
      }}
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
        "relative inline-flex cursor-pointer items-start gap-2 text-control text-ink",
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
