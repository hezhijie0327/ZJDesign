import { ChevronDown, Circle, CircleArrowRight, CircleCheck } from "lucide-react";
import { useState } from "react";

import { Badge } from "../../atoms/Badge/Badge.tsx";
import { Button } from "../../atoms/Button/Button.tsx";
import { Collapse } from "../../elements/Collapse/Collapse.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import { CHAT_TRAY, CHAT_TRAY_STACKED } from "../../styles/fragments.ts";

export interface ChatTodoItem {
  id?: string;
  text: string;
  status: "todo" | "processing" | "completed";
}

export interface ChatTodoProgressLabels {
  allCompleted?: string;
  label?: string;
}

export interface ChatTodoProgressProps {
  items: readonly ChatTodoItem[];
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Generating hint state: breathes the progress ring only while tasks remain incomplete */
  generating?: boolean;
  attachedTop?: boolean;
  labels?: ChatTodoProgressLabels;
  className?: string;
}

/** Current-round Todo progress: a paper strip docked above the composer with
 *  ONE `done/total` mono count pill (no duplicate progress ring beside it).
 *  Collapsed header shows the active/next task; expanded header switches to the
 *  group label so the parent header never repeats a child row's label while all
 *  distinct tasks stay listed on dashed paper rules. */
export function ChatTodoProgress({
  items,
  open,
  defaultOpen = false,
  onOpenChange,
  generating = false,
  attachedTop = false,
  labels,
  className,
}: ChatTodoProgressProps) {
  const t = useZjT();
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const isOpen = open ?? internalOpen;

  if (items.length === 0) return null;

  const doneCount = items.filter((item) => item.status === "completed").length;
  const allDone = doneCount === items.length;
  const processingText = items.find((item) => item.status === "processing")?.text;
  const nextTodoText = items.find((item) => item.status === "todo")?.text;
  const currentText = processingText ?? nextTodoText ?? labels?.allCompleted ?? t("chat.todoAllDone");
  const groupLabel = labels?.label ?? t("chat.todoProgressLabel");
  const headerText = isOpen ? groupLabel : currentText;

  const toggleOpen = () => {
    const next = !isOpen;
    if (open === undefined) setInternalOpen(next);
    onOpenChange?.(next);
  };

  return (
    <div aria-label={groupLabel} className={cn(CHAT_TRAY, attachedTop && CHAT_TRAY_STACKED, className)} role="group">
      <Button
        aria-expanded={isOpen}
        className="flex w-full items-center gap-2 px-3 py-2 text-left"
        onClick={toggleOpen}
        variant="bare"
      >
        <span className="min-w-0 flex-1 truncate text-xs font-medium text-ink" title={headerText}>
          {headerText}
        </span>
        <Badge className={cn("px-2 font-mono tabular-nums", generating && !allDone && "text-accent")} mono size="xs">
          {doneCount}/{items.length}
        </Badge>
        <ChevronDown
          aria-hidden="true"
          className={cn(
            "size-3.5 shrink-0 text-ink-3 transition-transform dur-base ease-standard",
            isOpen && "rotate-180",
          )}
        />
      </Button>
      <Collapse open={isOpen}>
        <div className="max-h-72 overflow-y-auto overscroll-contain px-3 pb-2">
          <ul className="flex flex-col">
            {items.map((item, index) => (
              <li
                className="flex items-center gap-2 border-b border-dashed border-line/60 py-1.5 text-xs last:border-b-0"
                key={item.id ?? `${item.text}-${index}`}
              >
                <span className="relative block size-3.5 shrink-0">
                  <CircleCheck
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-0 size-3.5 text-ok transition-[opacity,scale] dur-base ease-standard",
                      item.status === "completed" ? "scale-100 opacity-100" : "scale-50 opacity-0",
                    )}
                  />
                  <CircleArrowRight
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-0 size-3.5 text-accent transition-[opacity,scale] dur-base ease-standard",
                      item.status === "processing" ? "scale-100 opacity-100" : "scale-50 opacity-0",
                    )}
                  />
                  <Circle
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-0 size-3.5 text-ink-3 transition-[opacity,scale] dur-base ease-standard",
                      item.status === "todo" ? "scale-100 opacity-100" : "scale-50 opacity-0",
                    )}
                  />
                </span>
                <span
                  className={cn(
                    "min-w-0 flex-1 transition-colors dur-base ease-standard",
                    item.status === "completed" ? "text-ink-3 line-through" : "text-ink-2",
                  )}
                >
                  {item.text}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Collapse>
    </div>
  );
}
