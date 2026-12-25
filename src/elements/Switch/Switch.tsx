import type { ButtonHTMLAttributes } from "react";

import { Button } from "../../atoms/Button/Button.tsx";
import { cn } from "../../styles/cn.ts";
import { SWITCH_THUMB, SWITCH_TRACK } from "../../styles/fragments.ts";

export interface SwitchProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
}

/** Family switch: the track carries state (`bg-accent-strong` gold when on,
 *  recessed `bg-surface-2` when off) and the knob rides `--switch-thumb`
 *  (`bg-switch-thumb` + `shadow-switch-thumb`) — ivory `#fffefb` on light,
 *  warm ink `#1f1d19` on `.dark` and warm charcoal `#2a261f` on `.black`
 *  (each tier owns its literal token so dark/OLED never render a white cap).
 *  Thumb travel rides the spring curve and moves logically in RTL. Rides the
 *  `Button` atom (`variant="bare"`). */
export function Switch({ checked, onChange, label, className, disabled, ...rest }: SwitchProps) {
  return (
    <Button
      variant="bare"
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      {...rest}
      className={cn(
        SWITCH_TRACK,
        "cursor-pointer",
        checked ? "bg-accent-strong shadow-card" : "bg-surface-2 ring-1 ring-inset ring-line",
        disabled && "cursor-default opacity-50",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(SWITCH_THUMB, checked ? "translate-x-5 rtl:-translate-x-5" : "translate-x-0")}
      />
    </Button>
  );
}
