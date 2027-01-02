import { ChevronDown } from "lucide-react";
import { type ReactNode, useId, useState } from "react";

import { Button } from "../../atoms/Button/Button.tsx";
import { cn } from "../../styles/cn.ts";
import { CARD, DIVIDE_LIST } from "../../styles/fragments.ts";

import { Collapse } from "../Collapse/Collapse.tsx";

export interface AccordionItem {
  id: string;
  title: ReactNode;
  content: ReactNode;
  /** Extra trailing slot on the header row (meta, chips) */
  extra?: ReactNode;
  disabled?: boolean;
}

export interface AccordionProps {
  items: readonly AccordionItem[];
  /** Open item ids — single (one-of, the accordion contract) or array */
  value?: string | readonly string[];
  defaultValue?: string | readonly string[];
  onValueChange?: (value: string | readonly string[]) => void;
  /** Allow several panels open at once */
  multiple?: boolean;
  /** Unmount closed panels after their fold transition (default false) */
  unmountAfterHide?: boolean;
  className?: string;
}

/** Accordion: the DIVIDE_LIST hairline stack of disclosure rows — one row
 *  per item, the chevron turning, the panel sliding open (grid-rows
 *  transition, the family Collapse mechanics). One-of by default. */
export function Accordion({
  items,
  value,
  defaultValue,
  onValueChange,
  multiple,
  unmountAfterHide = false,
  className,
}: AccordionProps) {
  const baseId = useId();
  const [inner, setInner] = useState<string | readonly string[]>(
    defaultValue ?? (multiple ? [] : (items[0]?.id ?? "")),
  );
  const open = value ?? inner;
  const isOpen = (id: string) => (typeof open === "string" ? open === id : open.includes(id));
  const toggle = (id: string) => {
    if (typeof open === "string") {
      const next = open === id ? "" : id;
      if (value === undefined) setInner(next);
      onValueChange?.(next);
    } else {
      const next = open.includes(id) ? open.filter((v) => v !== id) : [...open, id];
      if (value === undefined) setInner(next);
      onValueChange?.(next);
    }
  };
  return (
    <div className={cn(CARD, "overflow-hidden", DIVIDE_LIST, className)}>
      {items.map((item) => {
        const on = isOpen(item.id);
        const headerId = `${baseId}-header-${item.id}`;
        const panelId = `${baseId}-panel-${item.id}`;
        return (
          <div key={item.id}>
            <Button
              variant="bare"
              id={headerId}
              aria-controls={panelId}
              aria-expanded={on}
              disabled={item.disabled}
              className={cn(
                "flex w-full items-center gap-3 px-5 py-4 text-left transition-colors hover:bg-surface-2",
                item.disabled && "opacity-40",
              )}
              onClick={() => {
                if (!item.disabled) toggle(item.id);
              }}
              type="button"
            >
              <span className="min-w-0 flex-1 text-sm font-medium text-ink">{item.title}</span>
              {item.extra}
              <ChevronDown
                aria-hidden="true"
                className={cn(
                  "size-4 shrink-0 text-ink-3 transition-transform dur-base ease-standard",
                  on && "rotate-180",
                )}
              />
            </Button>
            <Collapse
              id={panelId}
              open={on}
              unmountAfterHide={unmountAfterHide}
              role="region"
              aria-labelledby={headerId}
            >
              <div className="px-5 pb-4 text-sm leading-relaxed text-ink-2">{item.content}</div>
            </Collapse>
          </div>
        );
      })}
    </div>
  );
}
