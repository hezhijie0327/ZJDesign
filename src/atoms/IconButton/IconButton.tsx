import {
  type ButtonHTMLAttributes,
  forwardRef,
  type PointerEvent as ReactPointerEvent,
  useCallback,
  useEffect,
} from "react";

import { usePointerSheen } from "../../hooks/usePointerSheen.ts";
import { cn } from "../../styles/cn.ts";
import { GLASS_ICON_BTN, ICON_BTN, ICON_BTN_PRIMARY, ICON_BTN_SQUARE, PRESS } from "../../styles/fragments.ts";

/** Decorative status dot tones: accent = working/unread, ok = done, danger = attention. */
export type IconButtonDotTone = "accent" | "ok" | "danger";
export type IconButtonVariant = "ghost" | "primary" | "glass" | "bare";
export type IconButtonSize = "md" | "sm" | "xs";

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Accessibility label (aria-label + default title) */
  label: string;
  /** Toggle active state: explicit true/false both emit aria-pressed (omitted when not a toggle). */
  active?: boolean;
  /** aria-expanded passthrough for triggers (popovers / drawers) */
  expanded?: boolean;
  /** A status dot on the icon's top-end corner */
  dot?: IconButtonDotTone;
  /** Pulse the dot: a job that is still running */
  dotPulse?: boolean;
  /** md = 36px chrome tier (default), sm = 28px compact in-row, xs = 24px inline */
  size?: IconButtonSize;
  /** round = circle (default), square = rounded-field fixed-frame chrome */
  shape?: "round" | "square";
  /** ghost = ICON_BTN (default), primary = gold ink stamp disc, glass = optical
   *  floating disc (GLASS_ICON_BTN), bare = minimal icon press target */
  variant?: IconButtonVariant;
}

const DOT_TONE: Record<IconButtonDotTone, string> = {
  accent: "bg-accent-strong",
  ok: "bg-ok",
  danger: "bg-danger",
};

/** Icon-only stamp/chrome control. `primary` (narrow amber satin) and `glass`
 *  (thin rim/reflection) track the observer via `usePointerSheen`; `ghost` and
 *  `bare` never track the pointer. */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  {
    label,
    active,
    expanded,
    dot,
    dotPulse = false,
    size = "md",
    shape = "round",
    variant = "ghost",
    className,
    type = "button",
    children,
    onPointerMove,
    onPointerLeave,
    disabled,
    ...props
  },
  ref,
) {
  const { onPointerMove: trackMove, onPointerLeave: stopSheen } = usePointerSheen<HTMLButtonElement>();
  const ariaDisabled = props["aria-disabled"];
  const tracksSheen =
    (variant === "primary" || variant === "glass") && !disabled && ariaDisabled !== true && ariaDisabled !== "true";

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

  const base =
    variant === "primary"
      ? cn(ICON_BTN_PRIMARY, size === "md" ? "size-9" : size === "sm" ? "size-7" : "size-6")
      : variant === "glass"
        ? cn(
            GLASS_ICON_BTN,
            "glass-disc-sheen relative shrink-0",
            size === "sm" && "size-7",
            size === "xs" && "size-6",
            shape === "square" && "rounded-field",
          )
        : variant === "bare"
          ? cn(
              "grid shrink-0 place-items-center rounded-full text-ink-3 hover:text-ink disabled:pointer-events-none disabled:opacity-40",
              PRESS,
              size === "md" ? "size-9" : size === "sm" ? "size-7" : "size-6",
            )
          : cn(
              shape === "square" ? ICON_BTN_SQUARE : ICON_BTN,
              "relative",
              size === "sm" && "size-7",
              size === "xs" && "size-6",
            );

  const activeClass =
    active && variant !== "primary" ? "bg-accent-soft text-accent hover:bg-accent-soft hover:text-accent" : undefined;

  const pointerHandlers = tracksSheen
    ? { onPointerMove: handlePointerMove, onPointerLeave: handlePointerLeave }
    : { onPointerMove, onPointerLeave };

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled}
      aria-label={label}
      title={label}
      aria-pressed={expanded === undefined ? active : undefined}
      aria-expanded={expanded}
      className={cn(base, activeClass, className)}
      {...pointerHandlers}
      {...props}
    >
      {children}
      {dot ? (
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute end-1 top-1 size-2 rounded-full ring-2 ring-surface",
            DOT_TONE[dot],
            dotPulse && "animate-pulse",
          )}
        />
      ) : null}
    </button>
  );
});
