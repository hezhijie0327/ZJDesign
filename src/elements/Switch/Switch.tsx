import { cn } from "../../styles/index.ts";

export interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  className?: string;
  disabled?: boolean;
}

/** Family switch: the track carries state (`bg-accent-strong` gold when on,
 *  recessed `bg-surface-2` when off) and the knob rides `--switch-thumb`
 *  (`bg-switch-thumb` + `shadow-switch-thumb`) — ivory `#fffefb` on light,
 *  dark ink `#1f1d19` on `.dark` and warm charcoal `#2a261f` on `.black`
 *  (each tier owns its literal token so dark/OLED never render a white cap). No `dark:` classes; thumb travel rides the
 *  spring curve and moves logically in RTL. */
export function Switch({ checked, onChange, label, className, disabled }: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors dur-base",
        checked ? "bg-accent-strong shadow-card" : "bg-surface-2 ring-1 ring-inset ring-line",
        disabled && "cursor-default opacity-50",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "size-5 rounded-full bg-switch-thumb shadow-switch-thumb ring-1 ring-inset ring-line/60 transition-transform dur-base ease-spring",
          checked ? "translate-x-5 rtl:-translate-x-5" : "translate-x-0",
        )}
      />
    </button>
  );
}
