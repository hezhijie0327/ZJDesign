import { type ReactNode, useState } from "react";
import { cn } from "../../styles/index.ts";
import { GripDots } from "../GripDots/index.ts";

export interface SortableItem {
  id: string;
  /** Row content */
  content: ReactNode;
}

export interface SortableListProps {
  items: readonly SortableItem[];
  onOrderChange?: (ids: readonly string[]) => void;
  className?: string;
}

/** SortableList: HTML5-drag reordering over DIVIDE_LIST rows (the GripDots
 *  handle carries draggable) — zero dependency. Drop reorders in place and
 *  fires the new id order. */
export function SortableList({ items, onOrderChange, className }: SortableListProps) {
  const [order, setOrder] = useState(items);
  const [dragging, setDragging] = useState<string | null>(null);
  const reorder = (fromId: string, toId: string) => {
    if (fromId === toId) return;
    const next = order.slice();
    const from = next.findIndex((item) => item.id === fromId);
    const to = next.findIndex((item) => item.id === toId);
    next.splice(to, 0, ...next.splice(from, 1));
    setOrder(next);
    onOrderChange?.(next.map((item) => item.id));
  };
  return (
    <div className={cn("divide-y divide-line/70 rounded-2xl border border-line bg-surface", className)}>
      {order.map((item) => (
        <div
          className={cn("flex items-center gap-3 px-4 py-3 transition-opacity", dragging === item.id && "opacity-40")}
          key={item.id}
          onDragOver={(event) => {
            event.preventDefault();
          }}
          onDrop={(event) => {
            event.preventDefault();
            if (dragging) reorder(dragging, item.id);
          }}
        >
          <span
            className="cursor-grab active:cursor-grabbing"
            draggable
            onDragEnd={() => setDragging(null)}
            onDragStart={(event) => {
              setDragging(item.id);
              event.dataTransfer.effectAllowed = "move";
            }}
          >
            <GripDots />
          </span>
          <div className="min-w-0 flex-1 text-sm text-ink">{item.content}</div>
        </div>
      ))}
    </div>
  );
}
