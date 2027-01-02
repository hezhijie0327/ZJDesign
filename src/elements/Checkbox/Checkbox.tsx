import { forwardRef, type InputHTMLAttributes, type ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { useMotionAllowed } from "../../hooks/motion.ts";
import { animateStampImprint } from "../../lib/signatureMotion.ts";

import { cn } from "../../styles/cn.ts";

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "onChange" | "children"> {
  /** Controlled checked state (uncontrolled when omitted — defaultChecked seeds it) */
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  /** Mixed/indeterminate DOM state on the native checkbox (parent toggles) */
  indeterminate?: boolean;
  /** The checkbox label (renders beside the box, clicking toggles) */
  children?: ReactNode;
}

/** Paper checkbox: a square ink-outlined box whose checked state fills with
 *  the accent gold while the SVG crossfades opacity and switches tick/dash `d`
 *  geometry immediately per family doc (no stroke-dashoffset draw animation).
 *  The native input stays visually hidden and carries all semantics;
 *  focus/keyboard work unchanged. */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { checked, defaultChecked, onCheckedChange, children, className, disabled, indeterminate, ...rest },
  ref,
) {
  const motionAllowed = useMotionAllowed();
  const [inner, setInner] = useState(defaultChecked ?? false);
  const on = checked ?? inner;
  const boxRef = useRef<HTMLSpanElement>(null);
  const activeMark = on || Boolean(indeterminate);
  const prevMarkRef = useRef(activeMark);
  useEffect(() => {
    const was = prevMarkRef.current;
    prevMarkRef.current = activeMark;
    if (was === activeMark || !motionAllowed) return;
    return animateStampImprint(boxRef.current, activeMark);
  }, [activeMark, motionAllowed]);
  const setInputRef = useCallback(
    (node: HTMLInputElement | null) => {
      if (node) node.indeterminate = Boolean(indeterminate);
      if (typeof ref === "function") ref(node);
      else if (ref) (ref as { current: HTMLInputElement | null }).current = node;
    },
    [indeterminate, ref],
  );

  const toggle = (next: boolean) => {
    if (checked === undefined) setInner(next);
    onCheckedChange?.(next);
  };
  const box = (
    <span
      ref={boxRef}
      aria-hidden="true"
      className={cn(
        "relative inline-grid size-4.5 shrink-0 place-items-center rounded-sm border transition-[background-color,border-color,scale] dur-base ease-standard peer-active:scale-95",
        on || indeterminate ? "border-accent-strong bg-accent-strong" : "border-ink-3/50 bg-surface",
        "peer-focus-visible:ring-2 peer-focus-visible:ring-accent/25",
        disabled && "opacity-50",
      )}
    >
      <svg
        className={cn(
          "text-accent-contrast transition-opacity dur-base ease-spring",
          on || indeterminate ? "opacity-100" : "opacity-0",
        )}
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2.5}
        viewBox="0 0 16 16"
        width={12}
      >
        <path
          d={indeterminate ? "M3.5 8 L12.5 8" : "M3 8.5 L6.5 12 L13 4.5"}
          strokeDasharray="20"
          strokeDashoffset={on || indeterminate ? 0 : 20}
        />
      </svg>
    </span>
  );
  return (
    <label
      className={cn(
        "relative",
        children === undefined
          ? "inline-flex cursor-pointer items-center"
          : "inline-flex cursor-pointer items-start gap-2 text-control text-ink",
        disabled && "cursor-not-allowed",
        className,
      )}
    >
      <input
        {...rest}
        ref={setInputRef}
        checked={on}
        className="peer sr-only"
        disabled={disabled}
        onChange={(event) => toggle(event.target.checked)}
        type="checkbox"
      />
      {box}
      {children !== undefined ? <span className={cn("leading-6", disabled && "opacity-40")}>{children}</span> : null}
    </label>
  );
});
