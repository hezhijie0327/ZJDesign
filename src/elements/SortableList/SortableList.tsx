import { ArrowDown, ArrowUp } from "lucide-react";
import { type ReactNode, useEffect, useState } from "react";

import { GripDots } from "../../atoms/GripDots/GripDots.tsx";
import { IconButton } from "../../atoms/IconButton/IconButton.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import { CARD_FLAT, DIVIDE_LIST } from "../../styles/fragments.ts";

export interface SortableItem {
  id: string;
  /** Row content */
  content: ReactNode;
}

export interface SortableListProps {
  items: readonly SortableItem[];
  onOrderChange?: (ids: readonly string[]) => void;
  className?: string;
  /** Accessible labels for keyboard move buttons (defaults: Move up / Move down
   *  from the catalog until dedicated sortable keys land) */
  labels?: { moveUp?: string; moveDown?: string };
}

/** SortableList: HTML5-drag reordering + keyboard/button move-up / move-down
 *  controls over DIVIDE_LIST rows. Internal order re-syncs whenever the
 *  `items` prop's id sequence changes (never goes stale on controlled
 *  updates). Drop/insert policy: remove the dragged row from `fromIdx` and
 *  insert at `toIdx` AFTER removal — the moved row lands in the target row's
 *  original slot deterministically in both directions. */
export function SortableList({ items, onOrderChange, className, labels }: SortableListProps) {
  const t = useZjT();
  const [order, setOrder] = useState<SortableItem[]>(() => [...items]);
  const [dragging, setDragging] = useState<string | null>(null);

  useEffect(() => {
    setOrder((prev) => {
      const sameIds = prev.length === items.length && prev.every((item, i) => item.id === items[i]?.id);
      return sameIds ? prev : [...items];
    });
  }, [items]);

  const reorder = (fromId: string, toId: string) => {
    if (fromId === toId) return;
    const next = order.slice();
    const fromIdx = next.findIndex((item) => item.id === fromId);
    const toIdx = next.findIndex((item) => item.id === toId);
    if (fromIdx < 0 || toIdx < 0 || fromIdx === toIdx) return;
    const [moved] = next.splice(fromIdx, 1);
    if (!moved) return;
    next.splice(toIdx, 0, moved);
    setOrder(next);
    onOrderChange?.(next.map((item) => item.id));
  };

  const moveUpLabel = labels?.moveUp ?? t("sortable.moveUp");
  const moveDownLabel = labels?.moveDown ?? t("sortable.moveDown");

  return (
    <div className={cn(CARD_FLAT, DIVIDE_LIST, className)}>
      {order.map((item, index) => (
        <div
          className={cn(
            "flex items-center gap-3 px-4 py-3 transition-opacity dur-base ease-standard",
            dragging === item.id && "opacity-40",
          )}
          key={item.id}
          onDragOver={(event) => {
            event.preventDefault();
          }}
          onDrop={(event) => {
            event.preventDefault();
            if (dragging) reorder(dragging, item.id);
            setDragging(null);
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
          <div className="flex shrink-0 items-center gap-0.5">
            <IconButton
              size="xs"
              variant="bare"
              label={moveUpLabel}
              disabled={index === 0}
              onClick={() => {
                const prev = order[index - 1];
                if (prev) reorder(item.id, prev.id);
              }}
            >
              <ArrowUp aria-hidden="true" className="size-3.5" />
            </IconButton>
            <IconButton
              size="xs"
              variant="bare"
              label={moveDownLabel}
              disabled={index === order.length - 1}
              onClick={() => {
                const nextItem = order[index + 1];
                if (nextItem) reorder(item.id, nextItem.id);
              }}
            >
              <ArrowDown aria-hidden="true" className="size-3.5" />
            </IconButton>
          </div>
        </div>
      ))}
    </div>
  );
}
