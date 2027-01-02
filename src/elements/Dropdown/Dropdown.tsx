import { Check, ChevronDown } from "lucide-react";
import {
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { Button } from "../../atoms/Button/Button.tsx";
import { useExitPresence } from "../../hooks/useExitPresence.ts";
import { useScrollCue } from "../../hooks/useScrollCue.ts";
import {
  clampViewportX,
  FLOAT_MARGIN,
  fixedStyleInContainer,
  getClippingAncestors,
  isAnchorInView,
} from "../../lib/float.ts";
import { useOverlayLayer } from "../../lib/overlayStack.ts";
import { cn } from "../../styles/cn.ts";
import {
  CHIP_OUTLINE,
  CHIP_OUTLINE_IDLE,
  INPUT,
  INPUT_IDLE,
  INPUT_INVALID,
  MENU,
  MENU_ROW,
  SCROLLBAR_NONE,
} from "../../styles/fragments.ts";
import { useOverlayMenuHost, useOverlayPanel } from "../Drawer/overlayPanel.ts";

export interface DropdownOption {
  value: string;
  label: ReactNode;
  /** The option cannot be picked (dimmed, skipped by keyboard & pick) */
  disabled?: boolean;
  /** Optional icon rendered before the label in the menu */
  icon?: ReactNode;
  /** Optional muted second line under the label in the menu */
  hint?: string;
}

export interface DropdownProps {
  /** Accessibility label (the trigger's aria-label / menu name) */
  label?: string;
  ariaLabel?: string;
  value: string;
  options: readonly DropdownOption[];
  onChange: (value: string) => void;
  /** Called once when the menu opens */
  onOpen?: () => void;
  /** Which edge of the trigger the menu aligns to */
  align?: "start" | "end";
  /** bare: light text trigger; boxed: h-9 recessed INPUT field-optics control;
   *  chip: 13px pill chip (CHIP_OUTLINE, not a field); field: h-10 form-control
   *  face (Select rides it) */
  variant?: "bare" | "boxed" | "chip" | "field";
  /** Field trigger only: the danger edge */
  invalid?: boolean;
  /** Show this on the trigger instead of the selected option label */
  triggerLabel?: ReactNode;
  /** Field trigger only: muted text when nothing is selected yet */
  placeholder?: string;
  /** Extra classes on the trigger (applied in BOTH open and closed states) */
  triggerClassName?: string;
  /** Multi-select menu: picking toggles and keeps menu open */
  multiple?: boolean;
  /** Bare trigger only: render the tab-style active underline */
  underline?: boolean;
  /** Multi-select membership predicate */
  isSelected?: (value: string) => boolean;
  /** Optional icon before the trigger label */
  icon?: ReactNode;
  className?: string;
  menuClassName?: string;
  disabled?: boolean;
  id?: string;
  /** Portal host (defaults to enclosing Drawer panel, else document.body) */
  container?: HTMLElement | null;
  /** Minimum menu width in px (default: max(trigger width, 176)) */
  minWidth?: number;
  /** Non-option chrome rendered above the options inside the menu panel */
  headerExtra?: ReactNode;
  /** Non-option chrome rendered below the options inside the menu panel */
  footer?: ReactNode;
}

/** Fixed menu placement measured from a live trigger rect. Shared by open and
 *  anchor-tracking reposition so scroll/anchor sync never drifts from open math. */
function measureMenuPlacement(
  rect: DOMRect,
  options: readonly DropdownOption[],
  minWidth: number | undefined,
  align: "start" | "end",
): { style: CSSProperties; openUp: boolean } {
  const menuMinWidth = Math.max(rect.width, minWidth ?? 176);
  const left = clampViewportX(rect.left, menuMinWidth, FLOAT_MARGIN);
  const menuHeight = Math.min(options.reduce((height, option) => height + (option.hint ? 54 : 36), 0) + 12, 320);
  const roomBelow = window.innerHeight - FLOAT_MARGIN - rect.bottom;
  const openUp = roomBelow < menuHeight + 6;
  const style: CSSProperties = {
    position: "fixed",
    minWidth: menuMinWidth,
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
  return { style, openUp };
}

/** Viewport-clamped Wave 1 placement converted into the portal host's local
 *  coordinate space when the host (or an ancestor) is a transformed/other fixed
 *  containing block. Identity viewport offsets when fixed CB is the window. */
function computeMenuPlacement(
  rect: DOMRect,
  options: readonly DropdownOption[],
  minWidth: number | undefined,
  align: "start" | "end",
  host: HTMLElement | null,
): { style: CSSProperties; openUp: boolean } {
  const base = measureMenuPlacement(rect, options, minWidth, align);
  return { style: fixedStyleInContainer(base.style, host), openUp: base.openUp };
}

/** Custom listbox select on the `Button` atom: portaled `MENU` surface,
 *  aria-activedescendant keyboard model (focus stays on trigger), disabled
 *  skipping, Escape owned by the shared overlay stack (never closes a parent
 *  modal along with this menu), closes on outside pointer/focus and genuine
 *  outside wheel/touch pan. Inner list scroll stays open; programmatic/smooth
 *  scroll repositions to follow the trigger and closes only if it leaves view. */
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
  container,
  minWidth,
  headerExtra,
  footer,
}: DropdownProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const rootRef = useRef<HTMLDivElement>(null);
  const accessibleName = ariaLabel ?? label;
  const current = options.find((option) => option.value === value);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const overlayPanel = useOverlayPanel();
  const overlayMenuHost = useOverlayMenuHost();
  const portalHost =
    container ?? overlayMenuHost ?? overlayPanel ?? (typeof document !== "undefined" ? document.body : null);
  const portalHostRef = useRef<HTMLElement | null>(portalHost);
  portalHostRef.current = portalHost;
  const [menuStyle, setMenuStyle] = useState<CSSProperties | null>(null);
  const [openUp, setOpenUp] = useState(false);
  const { render: renderMenu, closing: menuClosing } = useExitPresence(open);
  const menuCue = useScrollCue(menuRef, renderMenu && !menuClosing);

  useOverlayLayer({
    active: Boolean(open && renderMenu && !menuClosing),
    getNode: () => menuRef.current,
    trapFocus: false,
    onEscape: () => {
      setOpen(false);
      triggerRef.current?.focus({ preventScroll: true });
    },
    escapeEnabled: true,
  });

  const menuStyleKeyRef = useRef<string>("");
  const syncRafRef = useRef<number | null>(null);
  const clippingAncestorsRef = useRef<HTMLElement[]>([]);
  const optionsRef = useRef(options);
  optionsRef.current = options;
  const minWidthRef = useRef(minWidth);
  minWidthRef.current = minWidth;
  const alignRef = useRef(align);
  alignRef.current = align;

  const cancelPendingSync = useCallback(() => {
    if (syncRafRef.current !== null) {
      window.cancelAnimationFrame(syncRafRef.current);
      syncRafRef.current = null;
    }
  }, []);

  /** Follow the anchor on programmatic/smooth scrolls instead of detaching or closing.
   *  Returns false (caller closes) only when the anchor is detached, hidden, fully out
   *  of the window viewport or outside its cached clipping ancestors' visible clip
   *  rects. Clipping styles cached on open (rect reads only for clippers); rAF
   *  scheduled only on outside scroll and deduped by placement key. */
  const syncMenuToAnchor = useCallback((hostOverride?: HTMLElement | null) => {
    const trigger = triggerRef.current;
    if (!trigger?.isConnected) return false;
    const rect = trigger.getBoundingClientRect();
    if (!isAnchorInView(rect, clippingAncestorsRef.current)) {
      return false;
    }
    const host = hostOverride !== undefined ? hostOverride : portalHostRef.current;
    const next = computeMenuPlacement(rect, optionsRef.current, minWidthRef.current, alignRef.current, host);
    const key = JSON.stringify(next.style);
    if (key !== menuStyleKeyRef.current) {
      menuStyleKeyRef.current = key;
      setMenuStyle(next.style);
      setOpenUp(next.openUp);
    }
    return true;
  }, []);

  useEffect(() => cancelPendingSync, [cancelPendingSync]);

  // Re-sync once when menu mounts or portal host context resolves (e.g. Modal dialog
  // panel node arrives one commit after initial mount). Deduped by placement key.
  useLayoutEffect(() => {
    if (!open || !renderMenu) return;
    syncMenuToAnchor(portalHost);
  }, [open, renderMenu, portalHost, syncMenuToAnchor]);

  // If focus was inside menu chrome (headerExtra/footer) when menu closes, return it
  // to the trigger rather than dropping focus to body outside a parent dialog trap.
  const wasMenuOpenRef = useRef(false);
  useEffect(() => {
    if (open) {
      wasMenuOpenRef.current = true;
      return;
    }
    if (!wasMenuOpenRef.current) return;
    wasMenuOpenRef.current = false;
    const menu = menuRef.current;
    if (menu && document.activeElement && menu.contains(document.activeElement)) {
      triggerRef.current?.focus({ preventScroll: true });
    }
  }, [open]);

  // Intentional outside-interaction dismissal:
  // - outside pointerdown / focusin close; Escape stays owned by useOverlayLayer.
  // - menu-internal scroll/wheel/touchmove NEVER close the menu.
  // - programmatic/smooth document or outer scroll events never close on their own:
  //   they rAF-coalesce an anchor reposition (and close only if the trigger left view).
  // - genuine user outside wheel / touch pan close immediately (no timeout hacks).
  // - window resize closes (existing viewport contract).
  useEffect(() => {
    if (!open) {
      return;
    }
    clippingAncestorsRef.current = getClippingAncestors(triggerRef.current);
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!rootRef.current?.contains(target) && !menuRef.current?.contains(target)) {
        cancelPendingSync();
        setOpen(false);
      }
    };
    const onFocusIn = (event: FocusEvent) => {
      const target = event.target as Node | null;
      if (target && !rootRef.current?.contains(target) && !menuRef.current?.contains(target)) {
        setOpen(false);
      }
    };
    const scheduleAnchorSync = () => {
      if (syncRafRef.current !== null) return;
      syncRafRef.current = window.requestAnimationFrame(() => {
        syncRafRef.current = null;
        if (!syncMenuToAnchor()) setOpen(false);
      });
    };
    const onScroll = (event: Event) => {
      const target = event.target;
      if (target instanceof Node && menuRef.current?.contains(target)) {
        return; // menu/list scrolling is always allowed
      }
      scheduleAnchorSync();
    };
    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || (event.deltaX === 0 && event.deltaY === 0)) return; // pinch-zoom / zero-delta noise
      const target = event.target as Node | null;
      if (target && menuRef.current?.contains(target)) return; // scrolling inside list
      cancelPendingSync();
      setOpen(false);
    };
    const onTouchMove = (event: TouchEvent) => {
      const target = event.target as Node | null;
      if (target && menuRef.current?.contains(target)) return;
      cancelPendingSync();
      setOpen(false);
    };
    const onResize = () => {
      cancelPendingSync();
      setOpen(false);
    };
    window.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("focusin", onFocusIn);
    window.addEventListener("scroll", onScroll, { passive: true, capture: true });
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      cancelPendingSync();
      window.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("focusin", onFocusIn);
      window.removeEventListener("scroll", onScroll, { capture: true } as EventListenerOptions);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("resize", onResize);
    };
  }, [open, cancelPendingSync, syncMenuToAnchor]);

  const openMenu = () => {
    if (!open) {
      onOpen?.();
    }
    const selectedIdx = options.findIndex((option) => option.value === value);
    const selectedEnabled = selectedIdx >= 0 && !options[selectedIdx]?.disabled;
    setActive(selectedEnabled ? selectedIdx : options.findIndex((option) => !option.disabled));
    clippingAncestorsRef.current = getClippingAncestors(triggerRef.current);
    const rect = triggerRef.current?.getBoundingClientRect();
    if (rect) {
      const next = computeMenuPlacement(rect, options, minWidth, align, portalHostRef.current);
      menuStyleKeyRef.current = JSON.stringify(next.style);
      setOpenUp(next.openUp);
      setMenuStyle(next.style);
    }
    setOpen(true);
  };

  useEffect(() => {
    const menu = menuRef.current;
    if (!open || !menu || active < 0) {
      return;
    }
    // Keep keyboard active option visible by scrolling ONLY the menu container —
    // scrollIntoView would also scroll outer page containers and disturb anchor/page.
    const opt = document.getElementById(`${menuIdRef.current}-${active}`);
    if (!opt) return;
    const mRect = menu.getBoundingClientRect();
    const oRect = opt.getBoundingClientRect();
    if (oRect.top < mRect.top) {
      menu.scrollTop += oRect.top - mRect.top;
    } else if (oRect.bottom > mRect.bottom) {
      menu.scrollTop += oRect.bottom - mRect.bottom;
    }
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
  const menuIdRef = useRef(menuId);
  menuIdRef.current = menuId;

  const stepActive = (direction: 1 | -1, jumpToEdge?: "first" | "last") => {
    setActive((prev) => {
      const count = options.length;
      if (count === 0) return -1;
      if (jumpToEdge) {
        const start = jumpToEdge === "first" ? 0 : count - 1;
        for (let offset = 0; offset < count; offset++) {
          const idx = (start + offset * direction + count * count) % count;
          if (!options[idx]?.disabled) return idx;
        }
        return -1;
      }
      let idx = prev;
      for (let i = 0; i < count; i++) {
        idx = (idx + direction + count) % count;
        if (!options[idx]?.disabled) return idx;
      }
      return prev;
    });
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (!open) {
      if (event.key === "ArrowDown" || event.key === "ArrowUp" || event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openMenu();
      }
      return;
    }
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        stepActive(1);
        break;
      case "ArrowUp":
        event.preventDefault();
        stepActive(-1);
        break;
      case "Home":
        event.preventDefault();
        stepActive(1, "first");
        break;
      case "End":
        event.preventDefault();
        stepActive(-1, "last");
        break;
      case "Enter":
        event.preventDefault();
        if (active >= 0) {
          pick(active);
        }
        break;
    }
  };

  const chipTrigger = cn(
    "relative",
    CHIP_OUTLINE,
    open ? cn("bg-surface-2 text-ink", triggerClassName) : (triggerClassName ?? CHIP_OUTLINE_IDLE),
  );

  return (
    <div className={cn("relative", className)} ref={rootRef}>
      <Button
        aria-activedescendant={open && active >= 0 ? `${menuId}-${active}` : undefined}
        aria-controls={open ? menuId : undefined}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={accessibleName}
        role="combobox"
        variant={variant === "field" ? "field" : "bare"}
        className={
          variant === "field"
            ? cn(
                "w-full min-w-32 cursor-pointer text-left",
                invalid ? cn(INPUT_INVALID, "focus:border-danger focus:ring-2 focus:ring-danger/20") : INPUT_IDLE,
                open && !invalid && "border-accent ring-2 ring-accent/25",
                disabled && "opacity-40",
                triggerClassName,
              )
            : variant === "chip"
              ? chipTrigger
              : variant === "bare"
                ? cn(
                    "relative flex items-center gap-1.5 rounded-field px-4 py-2 text-control transition-colors",
                    open
                      ? cn("bg-surface-2 text-ink", triggerClassName)
                      : (triggerClassName ?? "text-ink-2 hover:bg-surface-2/70 hover:text-ink"),
                  )
                : cn(
                    INPUT,
                    "flex h-9 w-full cursor-pointer items-center justify-between gap-2 text-left text-control",
                    open ? "border-accent ring-2 ring-accent/25" : INPUT_IDLE,
                    disabled && "opacity-40",
                    triggerClassName,
                  )
        }
        disabled={disabled || (options.length === 0 && !headerExtra && !footer)}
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
      </Button>

      {renderMenu && menuStyle && portalHost
        ? createPortal(
            <div
              aria-label={accessibleName}
              className={cn(
                "fixed z-90 max-h-80 overflow-auto overscroll-contain",
                MENU,
                SCROLLBAR_NONE,
                align === "end"
                  ? openUp
                    ? "origin-bottom-right"
                    : "origin-top-right"
                  : openUp
                    ? "origin-bottom-left"
                    : "origin-top-left",
                menuClosing ? "pointer-events-none animate-glass-out" : "animate-glass-in",
                menuClassName,
              )}
              inert={menuClosing || undefined}
              id={menuId}
              ref={menuRef}
              role="listbox"
              aria-multiselectable={multiple || undefined}
              style={
                {
                  ...menuStyle,
                  "--glass-in-x": "0px",
                  "--glass-in-y": openUp ? "0.25rem" : "-0.25rem",
                } as CSSProperties
              }
            >
              {headerExtra ? <div role="presentation">{headerExtra}</div> : null}
              {options.map((option, index) => {
                const selected = multiple
                  ? (isSelected?.(option.value) ?? option.value === value)
                  : option.value === value;
                return (
                  <div key={option.value} role="presentation">
                    <Button
                      aria-selected={selected}
                      aria-disabled={option.disabled || undefined}
                      disabled={option.disabled}
                      id={`${menuId}-${index}`}
                      variant="bare"
                      className={cn(
                        MENU_ROW,
                        "justify-between gap-4",
                        index === active && "bg-surface-2/60",
                        option.disabled && "opacity-40",
                      )}
                      onClick={() => pick(index)}
                      onMouseDown={(event) => {
                        event.preventDefault();
                      }}
                      onMouseEnter={() => {
                        if (!option.disabled) setActive(index);
                      }}
                      role="option"
                      tabIndex={-1}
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
                      <Check
                        aria-hidden="true"
                        className={cn(
                          "size-4 shrink-0 text-accent transition-opacity dur-fast ease-standard",
                          selected ? "opacity-100" : "opacity-0",
                        )}
                      />
                    </Button>
                  </div>
                );
              })}
              {footer ? <div role="presentation">{footer}</div> : null}
              {menuCue ? (
                <span
                  aria-hidden="true"
                  className="sticky bottom-0 -mb-5 block h-5 bg-gradient-to-t from-glass-strong via-glass-strong/40 to-transparent"
                />
              ) : null}
            </div>,
            portalHost,
          )
        : null}
    </div>
  );
}
