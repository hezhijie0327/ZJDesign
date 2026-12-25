import { useState } from "react";

import { Dropdown } from "../Dropdown/index.ts";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  options: readonly SelectOption[];
  placeholder?: string;
  disabled?: boolean;
  invalid?: boolean;
  className?: string;
  /** Menu panel class override (forwarded to Dropdown) — pass z-110 to float above a z-100 Modal scrim */
  menuClassName?: string;
  /** Accessible label */
  label: string;
}

/** Paper select: the form-control face of the Dropdown engine — the h-10
 *  INPUT field trigger with the portaled, clamped, keyboard-navigable
 *  option list (arrow keys, Home/End, Enter, Escape; it opens upward when
 *  there is no room below). Select is the single-pick contract; Dropdown
 *  bare/chip/boxed carry the other faces. */
export function Select({
  value,
  defaultValue,
  onValueChange,
  options,
  placeholder,
  disabled,
  invalid,
  className,
  menuClassName,
  label,
}: SelectProps) {
  const [inner, setInner] = useState(defaultValue);
  const current = value ?? inner;
  return (
    <Dropdown
      ariaLabel={label}
      className={className}
      disabled={disabled}
      invalid={invalid}
      label={label}
      menuClassName={menuClassName}
      onChange={(next) => {
        if (value === undefined) setInner(next);
        onValueChange?.(next);
      }}
      options={options.map((option) => ({ ...option }))}
      placeholder={placeholder}
      value={current ?? ""}
      variant="field"
    />
  );
}
