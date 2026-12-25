import { cn } from "../../styles/index.ts";

export interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  className?: string;
  disabled?: boolean;
}

/** Family switch: the track carries state (`bg-accent-strong` gold when on,
 *  recessed `bg-surface-2` when off) and the knob is always the physical
 *  ivory thumb (`bg-switch-thumb` + contact `shadow-switch-thumb`) — a
 *  ceramic/paper cap never turns ink-black on gold. No `dark:` classes;
 *  thumb travel rides the spring curve and moves logically in RTL. */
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
          "size-5 rounded-full bg-switch-thumb shadow-switch-thumb transition-transform dur-base ease-spring",
          checked ? "translate-x-5 rtl:-translate-x-5" : "translate-x-0",
        )}
      />
    </button>
  );
}
