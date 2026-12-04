import { type KeyboardEvent, type ReactNode, useRef } from "react";

export interface FocusScopeProps {
  children: ReactNode;
  /** Trap Tab navigation inside the scope (dialog content) */
  trap?: boolean;
  /** Loop focus from last back to first on Tab (default on with trap) */
  loop?: boolean;
  className?: string;
}

/** FocusScope: the Tab-boundary container — with `trap` (dialogs) Tab wraps
 *  inside; without it the scope just marks the focus region for tooling. */
export function FocusScope({ children, trap, loop = true, className }: FocusScopeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!trap || event.key !== "Tab") return;
    const focusables = ref.current?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
    );
    if (!focusables?.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (!loop && event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  };
  return (
    <div className={className} onKeyDown={onKeyDown} ref={ref}>
      {children}
    </div>
  );
}
