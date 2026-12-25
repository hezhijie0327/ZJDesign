import { ChevronDown, Circle, CircleArrowRight, CircleCheck } from "lucide-react";
import { useState } from "react";

import { RingProgress } from "../../atoms/RingProgress/index.ts";
import { Collapse } from "../../elements/Collapse/index.ts";
import { useZjT } from "../../i18n/index.ts";
import { CHAT_TRAY, CHAT_TRAY_STACKED, cn } from "../../styles/index.ts";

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
  /** Generating hint state: breathes the progress ring while a round is live */
  generating?: boolean;
  attachedTop?: boolean;
  labels?: ChatTodoProgressLabels;
  className?: string;
}

/** Current-round Todo progress: a paper strip docked above the composer with
 *  an ink-mono done/total pill, the active task line and an expandable
 *  read-only checklist on dashed paper rules. */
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

  const toggleOpen = () => {
    const next = !isOpen;
    if (open === undefined) setInternalOpen(next);
    onOpenChange?.(next);
  };

  return (
    <div
      aria-label={labels?.label ?? t("chat.todoProgressLabel")}
      className={cn(CHAT_TRAY, attachedTop && CHAT_TRAY_STACKED, className)}
      role="group"
    >
      <button
        aria-expanded={isOpen}
        className="flex w-full items-center gap-2 px-3 py-2 text-left"
        onClick={toggleOpen}
        type="button"
      >
        <RingProgress
          className={cn("size-3.5", generating && "animate-pulse")}
          fillClassName={allDone ? "stroke-ok" : "stroke-accent"}
          max={items.length}
          size={14}
          strokeWidth={2.2}
          value={doneCount}
        />
        <span className="min-w-0 flex-1 truncate text-xs font-medium text-ink" title={currentText}>
          {currentText}
        </span>
        <span className="shrink-0 rounded-full bg-surface-2 px-2 py-0.5 font-mono text-xs tabular-nums text-ink-2">
          {doneCount}/{items.length}
        </span>
        <ChevronDown
          aria-hidden="true"
          className={cn("size-3.5 shrink-0 text-ink-3 transition-transform dur-base", isOpen && "rotate-180")}
        />
      </button>
      <Collapse open={isOpen}>
        <div className="max-h-72 overflow-y-auto overscroll-contain px-3 pb-2">
          <ul className="flex flex-col">
            {items.map((item, index) => (
              <li
                className="flex items-center gap-2 border-b border-dashed border-line/60 py-1.5 text-xs last:border-b-0"
                key={item.id ?? `${item.text}-${index}`}
              >
                {item.status === "completed" ? (
                  <CircleCheck aria-hidden="true" className="size-3.5 shrink-0 text-ok" />
                ) : item.status === "processing" ? (
                  <CircleArrowRight aria-hidden="true" className="size-3.5 shrink-0 text-accent" />
                ) : (
                  <Circle aria-hidden="true" className="size-3.5 shrink-0 text-ink-3" />
                )}
                <span
                  className={cn(
                    "min-w-0 flex-1",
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
