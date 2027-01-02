import { type ButtonHTMLAttributes, type CSSProperties, useRef } from "react";

import { Button } from "../../atoms/Button/Button.tsx";
import { cn } from "../../styles/cn.ts";
import { SWITCH_THUMB, SWITCH_TRACK } from "../../styles/fragments.ts";
import { useLiquidSwitchThumb } from "./useLiquidSwitchThumb.ts";

export interface SwitchProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
}

/** Family switch: the track carries state (`bg-accent-strong` gold ink-stamp
 *  satin when on — with `--stamp-sheen` pinned to rest 0 so hover never glows the
 *  track; recessed `bg-surface-2` + token `shadow-keycap-held` contact/rim shadow
 *  when off) and the knob rides `--switch-thumb` + `shadow-switch-thumb`
 *  (per-tier literal knob color and top-rim/contact shadow: ivory `#fffefb` on
 *  light; warm stone `#857d6e` on `.dark`/`.black` so the knob sits LIGHTER than
 *  the off-track and DARKER than the amber on-track — raised knob, never a hole,
 *  never a glaring white cap). Enabled fine-pointer hover scales only the knob
 *  (`switch-knob`); touch, disabled and reduced motion stay static. Thumb travel
 *  rides `ease-spring` and moves logically in RTL. Rides `Button` `variant="bare"`. */
export function Switch({ checked, onChange, label, className, disabled, style, onClick, ...rest }: SwitchProps) {
  const thumbRef = useRef<HTMLSpanElement | null>(null);
  useLiquidSwitchThumb(thumbRef, checked);
  return (
    <Button
      {...rest}
      variant="bare"
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) onChange(!checked);
      }}
      data-checked={checked ? "true" : "false"}
      style={{ "--stamp-sheen": "0", ...style } as CSSProperties}
      className={cn(
        SWITCH_TRACK,
        "switch-track cursor-pointer transition-[background-color,border-color,color,box-shadow] dur-base ease-standard",
        checked
          ? "ink-stamp bg-accent-strong shadow-card"
          : "bg-surface-2 shadow-keycap-held ring-1 ring-inset ring-line",
        disabled && "disabled:cursor-default disabled:opacity-70",
        className,
      )}
    >
      <span
        ref={thumbRef}
        aria-hidden="true"
        data-switch-thumb=""
        className={cn(SWITCH_THUMB, "switch-knob", checked ? "translate-x-5 rtl:-translate-x-5" : "translate-x-0")}
      />
    </Button>
  );
}
