import { Check, ChevronRight } from "lucide-react";
import { type ReactNode, type RefObject, useState } from "react";

import { Divider } from "../../atoms/Divider/index.ts";
import { Collapse } from "../../elements/Collapse/index.ts";
import { Popover } from "../../elements/Popover/index.ts";
import { Switch } from "../../elements/Switch/index.ts";
import { cn, MENU_ROW } from "../../styles/index.ts";

export interface ChatMenuItem {
  key: string;
  label: string;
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
  /** Switch row: renders a Switch on the right and toggles without closing the menu */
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

function MenuItemRow({
  item,
  depth,
  onSelect,
}: {
  item: ChatMenuItem;
  depth: number;
  onSelect: (item: ChatMenuItem) => void;
}) {
  const [subOpen, setSubOpen] = useState(false);

  if (item.type === "divider") {
    return <Divider className="my-1" />;
  }

  const isSwitchRow = item.checked !== undefined && Boolean(item.onCheckedChange);
  if (isSwitchRow) {
    return (
      <div className={cn(MENU_ROW, "justify-between py-1.5")} role="none">
        <button
          aria-checked={item.checked}
          className={cn(
            "flex min-w-0 flex-1 items-center gap-2 text-left disabled:pointer-events-none disabled:opacity-40",
          )}
          disabled={item.disabled}
          role="menuitemcheckbox"
          type="button"
          onClick={() => item.onCheckedChange?.(!item.checked)}
        >
          <span className="grid size-4 shrink-0 place-items-center">{item.icon ?? null}</span>
          <span className="truncate">{item.label}</span>
        </button>
        <Switch
          checked={Boolean(item.checked)}
          disabled={item.disabled}
          label={item.label}
          onChange={(next) => item.onCheckedChange?.(next)}
        />
      </div>
    );
  }

  const subItems = item.children ? resolveChatMenuItems(item.children) : [];
  if (subItems.length > 0) {
    return (
      <div className="flex flex-col gap-0.5" role="none">
        <button
          aria-expanded={subOpen}
          aria-haspopup="menu"
          className={cn(
            MENU_ROW,
            item.danger && "text-danger hover:bg-danger-soft",
            "disabled:pointer-events-none disabled:opacity-40",
          )}
          disabled={item.disabled}
          role="menuitem"
          type="button"
          onClick={() => setSubOpen((prev) => !prev)}
        >
          <span className="grid size-4 shrink-0 place-items-center">{item.icon ?? null}</span>
          <span className="min-w-0 flex-1 truncate">{item.label}</span>
          <ChevronRight
            aria-hidden="true"
            className={cn("size-3 shrink-0 text-ink-3 transition-transform dur-base", subOpen && "rotate-90")}
          />
        </button>
        <Collapse open={subOpen} unmountAfterHide={false}>
          <div className="flex flex-col gap-0.5" role="menu">
            {subItems.map((sub) => (
              <MenuItemRow depth={depth + 1} item={sub} key={sub.key} onSelect={onSelect} />
            ))}
          </div>
        </Collapse>
      </div>
    );
  }

  const isRadio = item.selected !== undefined;
  const highlighted = item.active || (isRadio && item.selected);
  return (
    <button
      aria-checked={isRadio ? item.selected : undefined}
      className={cn(
        MENU_ROW,
        depth > 0 && "pl-7",
        item.danger && "text-danger hover:bg-danger-soft",
        highlighted && "bg-accent-soft font-medium text-accent hover:bg-accent-soft",
        "disabled:pointer-events-none disabled:opacity-40",
      )}
      disabled={item.disabled}
      role={isRadio ? "menuitemradio" : "menuitem"}
      type="button"
      onClick={() => onSelect(item)}
    >
      <span className="grid size-4 shrink-0 place-items-center">{item.icon ?? null}</span>
      <span className="min-w-0 flex-1 truncate text-left">{item.label}</span>
      {isRadio ? (
        <Check aria-hidden="true" className={cn("size-3.5 shrink-0 text-accent", !item.selected && "invisible")} />
      ) : null}
    </button>
  );
}

/** ONE unified action dropdown menu shared by ChatActions ("..." overflow),
 *  Composer ("+" tools/skills menu with Switch rows), RegenerateMenu presets
 *  and SendButton key-behavior radio menu. Combines LobeHub's icon-aligned
 *  group-divided menu with Switch toggle rows, submenus and radio items. */
export function ChatMenu({
  items,
  open,
  onClose,
  anchorRef,
  side = "top",
  align = "start",
  className,
  ariaLabel,
  header,
  footer,
  closeOnSelect = true,
}: ChatMenuProps) {
  const resolved = resolveChatMenuItems(items);

  const handleSelect = (item: ChatMenuItem) => {
    if (item.disabled) return;
    if (closeOnSelect) onClose();
    item.onClick?.();
  };

  return (
    <Popover
      align={align}
      anchorRef={anchorRef}
      className={cn("w-60 p-1.5", className)}
      onClose={onClose}
      open={open}
      side={side}
    >
      {header ? <div className="mb-1">{header}</div> : null}
      {header && resolved.length > 0 ? <Divider className="my-1" /> : null}
      <div aria-label={ariaLabel} className="flex flex-col gap-0.5" role="menu">
        {resolved.map((item) => (
          <MenuItemRow depth={0} item={item} key={item.key} onSelect={handleSelect} />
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
