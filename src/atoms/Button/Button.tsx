import {
  type ButtonHTMLAttributes,
  forwardRef,
  type PointerEvent as ReactPointerEvent,
  useCallback,
  useEffect,
} from "react";

import { usePointerSheen } from "../../hooks/usePointerSheen.ts";
import { cn } from "../../styles/cn.ts";
import { BTN_DANGER, BTN_GHOST, BTN_OUTLINE, BTN_PRIMARY, INPUT, INPUT_FOCUS_WITHIN } from "../../styles/fragments.ts";

export type ButtonVariant = "primary" | "outline" | "ghost" | "danger" | "bare" | "field";
export type ButtonSize = "md" | "sm" | "xs";

const VARIANTS: Record<Exclude<ButtonVariant, "bare">, string> = {
  primary: BTN_PRIMARY,
  outline: BTN_OUTLINE,
  ghost: BTN_GHOST,
  danger: BTN_DANGER,
  field: cn(
    INPUT,
    INPUT_FOCUS_WITHIN,
    "inline-flex h-10 items-center justify-between gap-2 text-control focus:border-accent focus:ring-2 focus:ring-accent/25",
  ),
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** primary = gold ink stamp, outline/ghost/danger = family stamps,
   *  field = INPUT field-trigger shell (select/date/time/color triggers),
   *  bare = semantic button root + disabled handling ONLY (no layout, size,
   *  motion, radius or color assumptions — pair with MENU_ROW for wash rows,
   *  CHIP/BTN stamp fragments which already carry PRESS, or card fragments). */
  variant?: ButtonVariant;
  /** Control size for stamp variants: "md" (h-10), "sm" (h-9, 13px), "xs" (h-8, 13px).
   *  Ignored for geometry on `bare` (its fragment/className owns size). */
  size?: ButtonSize;
}

/** The ONE button primitive: every element/domain `<button>` grows from here
 *  (raw `<button>` JSX belongs inside atoms and narrow role-locked grid cells).
 *  `primary` alone receives the observer-driven narrow satin response via
 *  `usePointerSheen` (`data-sheen`); other variants never track the pointer. */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "outline", size = "md", className, type = "button", onPointerMove, onPointerLeave, disabled, ...props },
  ref,
) {
  const { onPointerMove: trackMove, onPointerLeave: stopSheen } = usePointerSheen<HTMLButtonElement>();
  const ariaDisabled = props["aria-disabled"];
  const tracksSheen = variant === "primary" && !disabled && ariaDisabled !== true && ariaDisabled !== "true";

  // Stop any live session immediately when disabled or switched off primary.
  useEffect(() => {
    if (!tracksSheen) stopSheen();
  }, [tracksSheen, stopSheen]);

  const handlePointerMove = useCallback(
    (event: ReactPointerEvent<HTMLButtonElement>) => {
      if (tracksSheen && !event.currentTarget.disabled) trackMove(event);
      onPointerMove?.(event);
    },
    [onPointerMove, trackMove, tracksSheen],
  );

  const handlePointerLeave = useCallback(
    (event: ReactPointerEvent<HTMLButtonElement>) => {
      stopSheen();
      onPointerLeave?.(event);
    },
    [onPointerLeave, stopSheen],
  );

  if (variant === "bare") {
    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled}
        className={cn("disabled:pointer-events-none disabled:opacity-50", className)}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        {...props}
      />
    );
  }

  const pointerHandlers = tracksSheen
    ? { onPointerMove: handlePointerMove, onPointerLeave: handlePointerLeave }
    : { onPointerMove, onPointerLeave };

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled}
      className={cn(
        VARIANTS[variant],
        size === "sm" && (variant === "field" ? "h-9" : "h-9 px-4 text-control"),
        size === "xs" && (variant === "field" ? "h-8 text-control" : "h-8 px-3 text-control"),
        className,
      )}
      {...pointerHandlers}
      {...props}
    />
  );
});
