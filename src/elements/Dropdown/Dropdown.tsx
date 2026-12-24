import { Check, ChevronDown } from "lucide-react";
import { type CSSProperties, type KeyboardEvent, type ReactNode, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useExitPresence, useScrollCue } from "../../hooks/index.ts";
import { clampViewportX, FLOAT_MARGIN } from "../../lib/float.ts";
import {
  CHIP_OUTLINE,
  CHIP_OUTLINE_IDLE,
  cn,
  INPUT,
  INPUT_IDLE,
  INPUT_INVALID,
  MENU,
  MENU_ROW,
  SCROLLBAR_NONE,
} from "../../styles/index.ts";

export interface DropdownOption {
  value: string;
  label: ReactNode;
  /** The option cannot be picked (dimmed, skipped by pick) */
  disabled?: boolean;
  /** Optional icon rendered before the label in the menu */
  icon?: ReactNode;
  /** Optional muted second line under the label in the menu (the tier
   *  identity under the tier name) — rows with a hint grow taller */
  hint?: string;
}

export interface DropdownProps {
  /** Accessibility label (the trigger's aria-label / menu name) */
  label?: string;
  ariaLabel?: string;
  value: string;
  options: DropdownOption[];
  onChange: (value: string) => void;
  /** Called once when the menu opens (e.g. to probe permissions / refresh
   *  the list) */
  onOpen?: () => void;
  /** Which edge of the trigger the menu aligns to */
  align?: "start" | "end";
  /** bare: light text trigger (search filters); boxed: bordered control
   *  (preferences); chip: the 13px pill chip (chip-row toolbars); field:
   *  the h-10 form-control face (the INPUT shell — Select rides it) */
  variant?: "bare" | "boxed" | "chip" | "field";
  /** Field trigger only: the danger edge */
  invalid?: boolean;
  /** Show this text on the trigger instead of the selected option label */
  triggerLabel?: ReactNode;
  /** Field trigger only: the muted text when nothing is selected yet */
  placeholder?: string;
  /** Extra classes for the trigger (active state styling etc.) */
  triggerClassName?: string;
  /** Multi-select menu: picking toggles the option and keeps the menu open;
   *  option checks come from `isSelected` instead of `value` */
  multiple?: boolean;
  /** Bare trigger only: render the tab-style active underline */
  underline?: boolean;
  /** Multi-select membership predicate */
  isSelected?: (value: string) => boolean;
  /** Optional icon shown before the label in the trigger; defaults to the
   *  selected option's icon */
  icon?: ReactNode;
  /** Extra classes on the wrapping container */
  className?: string;
  /** Extra classes on the menu panel */
  menuClassName?: string;
  disabled?: boolean;
  id?: string;
}

/** Custom select wearing the family skin (no native <select>): the
 *  Kagi-style panel with a check on the active option, full keyboard
 *  navigation and outside-click dismissal. The menu renders in a PORTAL
 *  (fixed positioning) so overflow-x-auto ancestors cannot clip it, the
 *  position is clamped to the viewport, and it OPENS UPWARD when there is
 *  no room below — a bottom-pinned trigger would otherwise push every
 *  option off-screen. */
export function Dropdown({
  label,
  ariaLabel,
  value,
  options,
  onChange,
  onOpen,
  align = "start",
  variant = "boxed",
  triggerLabel,
  placeholder,
  invalid,
  triggerClassName,
  multiple = false,
  underline = false,
  isSelected,
  icon,
  menuClassName,
  className,
  disabled,
  id,
}: DropdownProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const rootRef = useRef<HTMLDivElement>(null);
  const accessibleName = ariaLabel ?? label;
  const current = options.find((option) => option.value === value);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [menuStyle, setMenuStyle] = useState<CSSProperties | null>(null);
  const [openUp, setOpenUp] = useState(false);
  // the menu stays mounted through its fade-out window after a dismissal
  const { render: renderMenu, closing: menuClosing } = useExitPresence(open);
  // the panel scrolls with a hidden scrollbar — the bottom fade is the only
  // honest "there is more" cue (a last row clipped mid-glyph reads as broken)
  const menuCue = useScrollCue(menuRef, renderMenu && !menuClosing);

  // close on outside clicks (the portaled menu counts as inside)
  useEffect(() => {
    if (!open) {
      return;
    }
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!rootRef.current?.contains(target) && !menuRef.current?.contains(target)) {
        setOpen(false);
      }
    };
    // a fixed-position menu cannot follow its trigger — close on scroll/resize,
    // but let the menu itself scroll (touch users browsing long menus)
    const onMove = (event: Event) => {
      if (menuRef.current?.contains(event.target as Node)) {
        return;
      }
      setOpen(false);
    };
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("scroll", onMove, true);
    window.addEventListener("resize", onMove);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("scroll", onMove, true);
      window.removeEventListener("resize", onMove);
    };
  }, [open]);

  const openMenu = () => {
    if (!open) {
      onOpen?.();
    }
    setActive(options.findIndex((option) => option.value === value));
    const rect = triggerRef.current?.getBoundingClientRect();
    if (rect) {
      const minWidth = Math.max(rect.width, 176);
      const left = clampViewportX(rect.left, minWidth, FLOAT_MARGIN);
      // ~36px per plain option row (py-2 + 13px text), ~54px when the
      // option carries a hint's second line, + py-1.5 padding, capped
      // by the panel's own max-h-80
      const menuHeight = Math.min(options.reduce((height, option) => height + (option.hint ? 54 : 36), 0) + 12, 320);
      const roomBelow = window.innerHeight - FLOAT_MARGIN - rect.bottom;
      const openUp = roomBelow < menuHeight + 6;
      setOpenUp(openUp);
      const style: CSSProperties = {
        position: "fixed",
        minWidth,
        maxWidth: window.innerWidth - FLOAT_MARGIN * 2,
      };
      if (openUp) {
        style.bottom = window.innerHeight - rect.top + 6;
        style.maxHeight = Math.max(120, Math.min(320, rect.top - FLOAT_MARGIN - 6));
      } else {
        style.top = rect.bottom + 6;
        style.maxHeight = Math.max(120, Math.min(320, roomBelow - 6));
      }
      if (align === "end") {
        style.right = Math.max(FLOAT_MARGIN, window.innerWidth - rect.right);
      } else {
        style.left = left;
      }
      setMenuStyle(style);
    }
    setOpen(true);
  };

  // the highlighted row must stay inside a capped (scrolling) menu: arrow-key
  // navigation past the visible window would otherwise highlight rows the
  // user cannot see. Instant nearest-block scroll — motion doctrine bans
  // smooth scrolling in theme code.
  useEffect(() => {
    const menu = menuRef.current;
    if (!open || !menu || active < 0) {
      return;
    }
    (menu.children[active] as HTMLElement | undefined)?.scrollIntoView({ block: "nearest", behavior: "instant" });
  }, [active, open]);

  const pick = (index: number) => {
    const option = options[index];
    if (option && !option.disabled) {
      onChange(option.value);
    }
    if (!multiple) {
      setOpen(false);
    }
  };

  const menuId = useId();

  const onKeyDown = (event: KeyboardEvent) => {
    if (!open) {
      if (event.key === "ArrowDown" || event.key === "ArrowUp" || event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openMenu();
      }
      return;
    }
    switch (event.key) {
      case "Escape": {
        // an open menu owns Escape: the host surface's own handler (a stage
        // dropping its gestures, a page closing its overlay) must not also
        // fire off the same keypress
        event.stopPropagation();
        setOpen(false);
        break;
      }
      case "ArrowDown": {
        event.preventDefault();
        setActive((prev) => (prev + 1) % options.length);
        break;
      }
      case "ArrowUp": {
        event.preventDefault();
        setActive((prev) => (prev <= 0 ? options.length - 1 : prev - 1));
        break;
      }
      case "Home": {
        event.preventDefault();
        setActive(0);
        break;
      }
      case "End": {
        event.preventDefault();
        setActive(options.length - 1);
        break;
      }
      case "Enter": {
        event.preventDefault();
        if (active >= 0) {
          pick(active);
        }
        break;
      }
    }
  };

  // the chip-row toolbar trigger: the 13px pill chip (the design contract's
  // chip language) — shape stays put while open, only the colors raise
  const chipTrigger = cn(
    "relative",
    CHIP_OUTLINE,
    open ? "bg-surface-2 text-ink" : (triggerClassName ?? CHIP_OUTLINE_IDLE),
  );

  return (
    <div className={cn("relative", className)} ref={rootRef}>
      <button
        aria-activedescendant={open && active >= 0 ? `${menuId}-${active}` : undefined}
        aria-controls={open ? menuId : undefined}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={accessibleName}
        role="combobox"
        className={
          variant === "field"
            ? cn(
                INPUT,
                "inline-flex h-10 w-full min-w-32 cursor-pointer items-center justify-between gap-2 text-left",
                invalid ? INPUT_INVALID : INPUT_IDLE,
                disabled && "opacity-40",
                triggerClassName ?? "",
              )
            : variant === "chip"
              ? chipTrigger
              : variant === "bare"
                ? cn(
                    "relative flex items-center gap-1.5 rounded-field px-4 py-2 text-control transition-colors",
                    open
                      ? "bg-surface-2 text-ink"
                      : (triggerClassName ?? "text-ink-2 hover:bg-surface-2/70 hover:text-ink"),
                  )
                : cn(
                    "flex h-9 w-full cursor-pointer items-center justify-between gap-2 rounded-field border bg-surface px-3 text-control text-ink transition-colors",
                    open ? "border-accent ring-2 ring-accent/25" : "border-line hover:border-ink-3/50",
                    triggerClassName ?? "",
                  )
        }
        disabled={disabled || options.length === 0}
        id={id}
        onClick={() => {
          if (open) {
            setOpen(false);
          } else {
            openMenu();
          }
        }}
        onKeyDown={onKeyDown}
        ref={triggerRef}
        type="button"
      >
        {icon ?? (current?.icon ? <span className="shrink-0 text-ink-3">{current.icon}</span> : null)}
        <span className={cn("truncate", !current && variant === "field" && placeholder && "text-ink-3")}>
          {triggerLabel ?? current?.label ?? placeholder ?? value}
        </span>
        {underline ? (
          <span aria-hidden="true" className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-accent-strong" />
        ) : null}
        <ChevronDown
          aria-hidden="true"
          className={cn("size-3.5 shrink-0 opacity-70 transition-transform dur-base", open && "rotate-180")}
        />
      </button>

      {renderMenu && menuStyle
        ? createPortal(
            <div
              aria-label={accessibleName}
              className={cn(
                "fixed z-90 max-h-80 overflow-auto",
                MENU,
                SCROLLBAR_NONE,
                openUp ? "origin-bottom" : "origin-top",
                menuClosing ? "pointer-events-none animate-glass-out" : "animate-glass-in",
                menuClassName,
              )}
              inert={menuClosing || undefined}
              id={menuId}
              ref={menuRef}
              role="listbox"
              style={
                {
                  ...menuStyle,
                  "--glass-in-x": "0px",
                  "--glass-in-y": openUp ? "0.25rem" : "-0.25rem",
                } as CSSProperties
              }
            >
              {options.map((option, index) => {
                const selected = multiple ? (isSelected?.(option.value) ?? false) : option.value === value;
                return (
                  <li key={option.value} role="presentation">
                    {/* the option role sits on the button itself: role=option
                        must not nest interactive descendants */}
                    <button
                      aria-selected={selected}
                      aria-disabled={option.disabled || undefined}
                      id={`${menuId}-${index}`}
                      className={cn(
                        MENU_ROW,
                        "justify-between gap-4",
                        index === active && "bg-surface-2/60",
                        option.disabled && "pointer-events-none opacity-40",
                      )}
                      onClick={() => pick(index)}
                      onMouseDown={(event) => {
                        // the combobox owns focus (aria-activedescendant):
                        // clicking an option must not move focus into the
                        // listbox, or Tab would resume from there
                        event.preventDefault();
                      }}
                      onMouseEnter={() => {
                        setActive(index);
                      }}
                      role="option"
                      tabIndex={-1}
                      type="button"
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        {option.icon ? <span className="shrink-0 text-ink-3">{option.icon}</span> : null}
                        <span className="min-w-0">
                          <span className={cn("block truncate", selected ? "font-medium text-ink" : "text-ink-2")}>
                            {option.label}
                          </span>
                          {option.hint ? (
                            <span className="block truncate text-xs text-ink-3">{option.hint}</span>
                          ) : null}
                        </span>
                      </span>
                      {selected ? <Check className="size-4 shrink-0 text-accent" /> : null}
                    </button>
                  </li>
                );
              })}
              {menuCue ? (
                <span
                  aria-hidden="true"
                  className="sticky bottom-0 -mb-5 block h-5 bg-gradient-to-t from-glass-strong via-glass-strong/40 to-transparent"
                />
              ) : null}
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
