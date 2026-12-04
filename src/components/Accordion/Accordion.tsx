import { ChevronDown } from "lucide-react";
import { type ReactNode, useState } from "react";

import { cn } from "../../styles/index.ts";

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
  className?: string;
}

/** Accordion: the DIVIDE_LIST hairline stack of disclosure rows — one row
 *  per item, the chevron turning, the panel sliding open (grid-rows
 *  transition, the family Collapse mechanics). One-of by default. */
export function Accordion({ items, value, defaultValue, onValueChange, multiple, className }: AccordionProps) {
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
    <div className={cn("divide-y divide-line/70 rounded-2xl border border-line bg-surface", className)}>
      {items.map((item) => {
        const on = isOpen(item.id);
        return (
          <div key={item.id}>
            <button
              aria-expanded={on}
              className={cn(
                "flex w-full items-center gap-3 px-5 py-4 text-left transition-colors hover:bg-surface-2",
                item.disabled && "pointer-events-none opacity-40",
              )}
              onClick={() => toggle(item.id)}
              type="button"
            >
              <span className="min-w-0 flex-1 text-sm font-medium text-ink">{item.title}</span>
              {item.extra}
              <ChevronDown
                aria-hidden="true"
                className={cn("size-4 shrink-0 text-ink-3 transition-transform", on && "rotate-180")}
              />
            </button>
            <div
              className={cn(
                "grid transition-[grid-template-rows] duration-200 ease-out",
                on ? "[grid-template-rows:1fr]" : "[grid-template-rows:0fr]",
              )}
            >
              <div className="overflow-hidden">
                <div className="px-5 pb-4 text-sm leading-relaxed text-ink-2">{item.content}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
