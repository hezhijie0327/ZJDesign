import { Check, ChevronRight } from "lucide-react";
import { type CSSProperties, type KeyboardEvent, type ReactNode, type RefObject, useId, useRef, useState } from "react";

import { Button } from "../../atoms/Button/Button.tsx";
import { Divider } from "../../atoms/Divider/Divider.tsx";
import { Collapse } from "../../elements/Collapse/Collapse.tsx";
import { useOverlayPanel } from "../../elements/Drawer/overlayPanel.ts";
import { Popover } from "../../elements/Popover/Popover.tsx";
import { useLiquidSwitchThumb } from "../../elements/Switch/useLiquidSwitchThumb.ts";
import { cn } from "../../styles/cn.ts";
import { MENU_ROW, SWITCH_THUMB, SWITCH_TRACK } from "../../styles/fragments.ts";

export interface ChatMenuItem {
  key: string;
  label: string;
  /** Rich label override for menu rows (keycap chips etc.); wins over `label` when set. */
  labelNode?: ReactNode;
  icon?: ReactNode;
  onClick?: () => void;
  /** Selected toggle highlight on action rows */
  active?: boolean;
  /** Radio-style selected marker (renders menuitemradio + right check when boolean) */
  selected?: boolean;
  disabled?: boolean;
  danger?: boolean;
  /** "divider" renders a hairline group separator */
  type?: "action" | "divider";
  /** Switch row: renders one menuitemcheckbox row with a visual switch track and never closes the menu */
  checked?: boolean;
  onCheckedChange?: (next: boolean) => void;
  /** Inline toolbar custom renderer (used by ChatActions visible row; menu rows render icon+label) */
  render?: () => ReactNode;
  /** Submenu items (renders right arrow chevron + inline Collapse group) */
  children?: readonly ChatMenuItem[];
}

export interface ChatMenuProps {
  items: readonly ChatMenuItem[];
  open: boolean;
  onClose: () => void;
  anchorRef: RefObject<HTMLElement | null>;
  side?: "auto" | "top" | "bottom";
  align?: "start" | "center" | "end";
  className?: string;
  ariaLabel?: string;
  /** Optional id on the role=menu element (for trigger aria-controls) */
  id?: string;
  /** Optional portal host forwarded to Popover */
  container?: HTMLElement | null;
  /** Header block inside the menu above the items (e.g. suggestion input row) */
  header?: ReactNode;
  /** Footer block inside the menu below the items */
  footer?: ReactNode;
  /** Close menu after clicking an action item (default true; switch/submenu toggles never close it) */
  closeOnSelect?: boolean;
}

/** Clean action trees for menu display: trims leading/trailing dividers,
 *  collapses consecutive dividers into one, recursively cleans submenus and
 *  drops submenu groups whose children all resolve away. */
export function resolveChatMenuItems(items: readonly ChatMenuItem[]): ChatMenuItem[] {
  const result: ChatMenuItem[] = [];
  for (const item of items) {
    if (item.type === "divider") {
      if (result.length === 0 || result[result.length - 1]?.type === "divider") continue;
      result.push({ key: item.key, label: item.label, type: "divider" });
      continue;
    }
    if (item.children !== undefined) {
      const children = resolveChatMenuItems(item.children);
      if (children.length === 0) continue;
      result.push({ ...item, children });
    } else {
      result.push(item);
    }
  }
  while (result.length > 0 && result[result.length - 1]?.type === "divider") {
    result.pop();
  }
  return result;
}

function depthIndent(depth: number): string | undefined {
  if (depth === 1) return "ps-7";
  if (depth === 2) return "ps-10";
  if (depth >= 3) return "ps-14";
  return undefined;
}

/** Decorative switch visual for menuitemcheckbox rows (never a nested button
 *  or role="switch"); shares Switch track/thumb skins + liquid deformation. */
function MenuSwitchVisual({ checked, disabled }: { checked: boolean; disabled?: boolean }) {
  const thumbRef = useRef<HTMLSpanElement | null>(null);
  useLiquidSwitchThumb(thumbRef, checked);
  return (
    <span
      aria-hidden="true"
      data-checked={checked ? "true" : "false"}
      style={{ "--stamp-sheen": "0" } as CSSProperties}
      className={cn(
        SWITCH_TRACK,
        "switch-track pointer-events-none transition-[background-color,border-color,color,box-shadow] dur-base ease-standard",
        checked
          ? "ink-stamp bg-accent-strong shadow-card"
          : "bg-surface-2 shadow-keycap-held ring-1 ring-inset ring-line",
        disabled && "opacity-70",
      )}
    >
      <span
        ref={thumbRef}
        data-switch-thumb=""
        className={cn(SWITCH_THUMB, "switch-knob", checked ? "translate-x-5 rtl:-translate-x-5" : "translate-x-0")}
      />
    </span>
  );
}

function MenuItemRow({
  item,
  depth,
  iconColumn,
  onSelect,
}: {
  item: ChatMenuItem;
  depth: number;
  iconColumn: boolean;
  onSelect: (item: ChatMenuItem) => void;
}) {
  const [subOpen, setSubOpen] = useState(false);
  const subId = useId();
  const indent = depthIndent(depth);

  if (item.type === "divider") {
    return <Divider className="my-1" />;
  }

  const isSwitchRow = item.checked !== undefined && Boolean(item.onCheckedChange);
  if (isSwitchRow) {
    return (
      <Button
        aria-checked={item.checked}
        aria-label={item.label}
        className={cn(MENU_ROW, indent, "justify-between py-1.5")}
        disabled={item.disabled}
        onClick={() => item.onCheckedChange?.(!item.checked)}
        role="menuitemcheckbox"
        tabIndex={-1}
        variant="bare"
      >
        <span className="flex min-w-0 items-center gap-2">
          {iconColumn ? (
            <span aria-hidden="true" className="grid size-4 shrink-0 place-items-center">
              {item.icon ?? null}
            </span>
          ) : null}
          <span className="truncate">{item.labelNode ?? item.label}</span>
        </span>
        <MenuSwitchVisual checked={Boolean(item.checked)} disabled={item.disabled} />
      </Button>
    );
  }

  const subItems = item.children ? resolveChatMenuItems(item.children) : [];
  if (subItems.length > 0) {
    const childIconColumn = subItems.some((sub) => sub.icon != null);
    return (
      <div className="flex flex-col gap-0.5" role="none">
        <Button
          aria-controls={subId}
          aria-expanded={subOpen}
          aria-label={item.label}
          className={cn(MENU_ROW, indent, item.danger && "text-danger hover:bg-danger-soft")}
          disabled={item.disabled}
          onClick={() => setSubOpen((prev) => !prev)}
          role="menuitem"
          tabIndex={-1}
          variant="bare"
        >
          {iconColumn ? (
            <span aria-hidden="true" className="grid size-4 shrink-0 place-items-center">
              {item.icon ?? null}
            </span>
          ) : null}
          <span className="min-w-0 flex-1 truncate">{item.labelNode ?? item.label}</span>
          <ChevronRight
            aria-hidden="true"
            className={cn("size-3 shrink-0 text-ink-3 transition-transform dur-base", subOpen && "rotate-90")}
          />
        </Button>
        <Collapse id={subId} role="group" open={subOpen} unmountAfterHide={false}>
          <div className="flex flex-col gap-0.5">
            {subItems.map((sub) => (
              <MenuItemRow
                depth={depth + 1}
                iconColumn={childIconColumn}
                item={sub}
                key={sub.key}
                onSelect={onSelect}
              />
            ))}
          </div>
        </Collapse>
      </div>
    );
  }

  const isRadio = item.selected !== undefined;
  const highlighted = item.active || (isRadio && item.selected);
  return (
    <Button
      aria-checked={isRadio ? item.selected : undefined}
      aria-label={item.label}
      className={cn(
        MENU_ROW,
        indent,
        item.danger && "text-danger hover:bg-danger-soft",
        highlighted && "bg-accent-soft font-medium text-accent hover:bg-accent-soft",
      )}
      disabled={item.disabled}
      onClick={() => onSelect(item)}
      role={isRadio ? "menuitemradio" : "menuitem"}
      tabIndex={-1}
      variant="bare"
    >
      {iconColumn ? (
        <span aria-hidden="true" className="grid size-4 shrink-0 place-items-center">
          {item.icon ?? null}
        </span>
      ) : null}
      <span className="min-w-0 flex-1 truncate text-start">{item.labelNode ?? item.label}</span>
      {isRadio ? (
        <Check aria-hidden="true" className={cn("size-3.5 shrink-0 text-accent", !item.selected && "invisible")} />
      ) : null}
    </Button>
  );
}

/** ONE unified action dropdown menu shared by ChatActions ("..." overflow),
 *  Composer ("+" tools/skills menu with Switch rows), message regenerate presets
 *  and SendButton key-behavior radio menu. Switch rows are single
 *  menuitemcheckbox controls (never nested buttons), ArrowUp/Down/Home/End
 *  walk visible menu items, and Escape rides Popover's shared overlay stack. */
export function ChatMenu({
  items,
  open,
  onClose,
  anchorRef,
  side = "top",
  align = "start",
  className,
  ariaLabel,
  id,
  container,
  header,
  footer,
  closeOnSelect = true,
}: ChatMenuProps) {
  const resolved = resolveChatMenuItems(items);
  const hasIconColumn = resolved.some((item) => item.icon != null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const overlayPanel = useOverlayPanel();

  const handleSelect = (item: ChatMenuItem) => {
    if (item.disabled) return;
    if (closeOnSelect) onClose();
    item.onClick?.();
  };

  const handleMenuKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.defaultPrevented) return;
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
    const menu = menuRef.current;
    if (!menu) return;
    const candidates = Array.from(
      menu.querySelectorAll<HTMLElement>('[role="menuitem"], [role="menuitemradio"], [role="menuitemcheckbox"]'),
    ).filter(
      (el) => !el.hasAttribute("disabled") && el.getAttribute("aria-disabled") !== "true" && !el.closest("[inert]"),
    );
    if (candidates.length === 0) return;
    event.preventDefault();
    const currentIdx = candidates.indexOf(document.activeElement as HTMLElement);
    let nextIdx = 0;
    if (event.key === "Home") nextIdx = 0;
    else if (event.key === "End") nextIdx = candidates.length - 1;
    else if (event.key === "ArrowDown") nextIdx = currentIdx < 0 ? 0 : (currentIdx + 1) % candidates.length;
    else nextIdx = currentIdx <= 0 ? candidates.length - 1 : currentIdx - 1;
    candidates[nextIdx]?.focus();
  };

  return (
    <Popover
      align={align}
      anchorRef={anchorRef}
      className={cn("w-60 p-1.5", className)}
      container={container ?? overlayPanel ?? undefined}
      focusOnOpen
      onClose={onClose}
      onKeyDown={handleMenuKeyDown}
      open={open}
      side={side}
    >
      {header ? <div className="mb-1">{header}</div> : null}
      {header && resolved.length > 0 ? <Divider className="my-1" /> : null}
      <div
        aria-label={ariaLabel}
        className="flex flex-col gap-0.5"
        id={id}
        onKeyDown={handleMenuKeyDown}
        ref={menuRef}
        role="menu"
        tabIndex={-1}
      >
        {resolved.map((item) => (
          <MenuItemRow depth={0} iconColumn={hasIconColumn} item={item} key={item.key} onSelect={handleSelect} />
        ))}
      </div>
      {footer ? (
        <>
          <Divider className="my-1" />
          {footer}
        </>
      ) : null}
    </Popover>
  );
}
