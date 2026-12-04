import { createContext, type ReactNode, useContext } from "react";

import { cn } from "../../styles/index.ts";

interface RadioGroupContextValue {
  name: string;
  value: string | undefined;
  onValueChange?: (value: string) => void;
}

const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

/** Context handed to the group's Radios: the shared `name` (one radio
 *  semantics) and the group-level change callback. */
export function useRadioGroup(): RadioGroupContextValue | null {
  return useContext(RadioGroupContext);
}

export interface RadioGroupProps {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Radios inside keep their own props; the group only wires name/value */
  children: ReactNode;
  className?: string;
  /** Vertical stack (the default reads row) */
  vertical?: boolean;
  /** Accessible group label */
  label: string;
}

/** Radio group: wraps the family Radio in one name + one value callback so
 *  callers never hand-manage the form plumbing. */
export function RadioGroup({
  value,
  defaultValue,
  onValueChange,
  children,
  className,
  vertical,
  label,
}: RadioGroupProps) {
  const name = `rg-${Math.random().toString(36).slice(2, 9)}`;
  return (
    <div
      className={cn(
        "flex",
        vertical ? "flex-col items-start gap-2.5" : "flex-wrap items-center gap-x-5 gap-y-2",
        className,
      )}
      role="radiogroup"
      aria-label={label}
    >
      <RadioGroupContext.Provider value={{ name, value: value ?? defaultValue, onValueChange }}>
        {children}
      </RadioGroupContext.Provider>
    </div>
  );
}
