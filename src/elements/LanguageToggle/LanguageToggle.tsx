import { Check, Languages } from "lucide-react";
import type { KeyboardEvent as ReactKeyboardEvent } from "react";
import { useId, useRef, useState } from "react";
import { Button } from "../../atoms/Button/Button.tsx";
import { IconButton } from "../../atoms/IconButton/IconButton.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import { MENU_ROW } from "../../styles/fragments.ts";
import { Popover } from "../Popover/Popover.tsx";

export interface LanguageToggleProps {
  label?: string;
  /** Direct click handler (cycle mode — default when `options` is omitted) */
  onClick?: () => void;
  /** Optional explicit language choices: renders a glass `MENU`/`MENU_ROW` popover */
  options?: readonly { value: string; label: string }[];
  value?: string;
  onValueChange?: (value: string) => void;
  className?: string;
}

/** The family language toggle: a Languages `IconButton`. With `onClick`
 *  (and no `options`) it cycles locales on click; with `options` it opens a
 *  strong-glass `Popover` (`MENU`/`MENU_ROW`) of language choices. */
export function LanguageToggle({ label, onClick, options, value, onValueChange, className }: LanguageToggleProps) {
  const t = useZjT();
  const text = label ?? t("nav.language");
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  if (options && options.length > 0) {
    const onMenuKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
      const nodes = Array.from(
        event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="menuitemradio"]:not([disabled])'),
      );
      if (nodes.length === 0) return;
      event.preventDefault();
      const idx = nodes.indexOf(document.activeElement as HTMLButtonElement);
      const next =
        event.key === "ArrowDown"
          ? idx < 0
            ? 0
            : (idx + 1) % nodes.length
          : event.key === "ArrowUp"
            ? idx <= 0
              ? nodes.length - 1
              : idx - 1
            : event.key === "Home"
              ? 0
              : nodes.length - 1;
      nodes[next]?.focus();
    };

    return (
      <>
        <IconButton
          ref={triggerRef}
          label={text}
          expanded={open}
          aria-controls={open ? menuId : undefined}
          aria-haspopup="menu"
          className={className}
          onClick={() => setOpen((v) => !v)}
        >
          <Languages aria-hidden="true" className="size-4" />
        </IconButton>
        <Popover
          align="end"
          anchorRef={triggerRef}
          focusOnOpen
          onClose={() => setOpen(false)}
          onKeyDown={onMenuKeyDown}
          open={open}
          variant="strong"
        >
          <div id={menuId} role="menu" aria-label={text} className="w-40">
            {options.map((option) => (
              <Button
                variant="bare"
                key={option.value}
                type="button"
                role="menuitemradio"
                tabIndex={-1}
                aria-checked={option.value === value}
                className={cn(MENU_ROW, "justify-between gap-2")}
                onClick={() => {
                  onValueChange?.(option.value);
                  setOpen(false);
                }}
              >
                <span className="truncate">{option.label}</span>
                <Check
                  aria-hidden="true"
                  className={cn(
                    "size-4 shrink-0 text-accent transition-opacity dur-fast ease-standard",
                    option.value === value ? "opacity-100" : "opacity-0",
                  )}
                />
              </Button>
            ))}
          </div>
        </Popover>
      </>
    );
  }

  return (
    <IconButton label={text} className={className} onClick={onClick}>
      <Languages aria-hidden="true" className="size-4" />
    </IconButton>
  );
}
