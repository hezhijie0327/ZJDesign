import { createContext, type ReactNode, useContext, useId, useMemo, useState } from "react";

import { cn } from "../../styles/cn.ts";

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
  /** Controlled selected value (uncontrolled from `defaultValue` when omitted) */
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Form field name shared by every Radio (defaults to a generated id) */
  name?: string;
  /** Radios inside keep their own props; the group wires name/value */
  children: ReactNode;
  className?: string;
  /** Vertical stack (the default reads row) */
  vertical?: boolean;
  /** Accessible group label */
  label: string;
}

/** Radio group: wraps the family Radio in one `name` + one value callback
 *  with real controlled/uncontrolled state (`value` controls when passed;
 *  `defaultValue` seeds internal state and selections update it). */
export function RadioGroup({
  value,
  defaultValue,
  onValueChange,
  name: nameProp,
  children,
  className,
  vertical,
  label,
}: RadioGroupProps) {
  const generatedId = useId();
  const name = nameProp ?? `rg-${generatedId}`;
  const isControlled = value !== undefined;
  const [inner, setInner] = useState<string | undefined>(defaultValue);
  const current = isControlled ? value : inner;

  const contextValue = useMemo<RadioGroupContextValue>(
    () => ({
      name,
      value: current,
      onValueChange: (next) => {
        if (!isControlled) setInner(next);
        onValueChange?.(next);
      },
    }),
    [name, current, isControlled, onValueChange],
  );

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
      <RadioGroupContext.Provider value={contextValue}>{children}</RadioGroupContext.Provider>
    </div>
  );
}
