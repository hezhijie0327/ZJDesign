import { ChevronRight } from "lucide-react";
import { type KeyboardEvent, type ReactNode, useRef, useState } from "react";

import { Button } from "../../atoms/Button/Button.tsx";
import { cn } from "../../styles/cn.ts";

export interface TreeNode {
  id: string;
  label: ReactNode;
  icon?: ReactNode;
  children?: readonly TreeNode[];
  /** Leaf action (opens a file, selects a node — fires instead of toggling) */
  onSelect?: () => void;
  disabled?: boolean;
}

export interface TreeProps {
  nodes: readonly TreeNode[];
  /** Selected leaf/node id (gold face) */
  selectedId?: string;
  onSelect?: (id: string) => void;
  /** Expanded node ids (uncontrolled when omitted) */
  defaultExpanded?: readonly string[];
  className?: string;
  label: string;
}

interface FlatRow {
  node: TreeNode;
  depth: number;
  branch: boolean;
}

/** Tree: the indented file-tree rail — `role="tree"` → `role="treeitem"`
 *  (`aria-expanded` on branches, `aria-selected`, `disabled` attribute on
 *  disabled nodes) → `role="group"` children containers. Roving tabindex
 *  with ArrowUp/Down across visible rows, ArrowRight/ArrowLeft expanding or
 *  collapsing branches, Home/End jumping to the ends. */
export function Tree({ nodes, selectedId, onSelect, defaultExpanded, className, label }: TreeProps) {
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set(defaultExpanded ?? []));
  const treeRef = useRef<HTMLDivElement>(null);

  const toggle = (id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const setOpen = (id: string, open: boolean) => {
    setExpanded((prev) => {
      if (prev.has(id) === open) return prev;
      const next = new Set(prev);
      if (open) next.add(id);
      else next.delete(id);
      return next;
    });
  };

  const flat: FlatRow[] = [];
  const collect = (items: readonly TreeNode[], depth: number) => {
    for (const node of items) {
      const branch = Boolean(node.children && node.children.length > 0);
      flat.push({ node, depth, branch });
      if (branch && expanded.has(node.id)) collect(node.children ?? [], depth + 1);
    }
  };
  collect(nodes, 0);
  const hasSelected = flat.some((row) => row.node.id === selectedId && !row.node.disabled);
  const firstEnabledIndex = flat.findIndex((row) => !row.node.disabled);

  const focusRowAt = (index: number) => {
    const rows = treeRef.current?.querySelectorAll<HTMLButtonElement>('[role="treeitem"]');
    rows?.[index]?.focus();
  };

  const onRowKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const row = flat[index];
    if (!row || row.node.disabled) return;
    switch (event.key) {
      case "ArrowDown": {
        const next = flat.findIndex((item, i) => i > index && !item.node.disabled);
        if (next >= 0) {
          event.preventDefault();
          focusRowAt(next);
        }
        break;
      }
      case "ArrowUp": {
        for (let i = index - 1; i >= 0; i--) {
          if (!flat[i]?.node.disabled) {
            event.preventDefault();
            focusRowAt(i);
            break;
          }
        }
        break;
      }
      case "ArrowRight":
        if (row.branch) {
          event.preventDefault();
          setOpen(row.node.id, true);
        }
        break;
      case "ArrowLeft":
        if (row.branch) {
          event.preventDefault();
          setOpen(row.node.id, false);
        }
        break;
      case "Home":
        if (firstEnabledIndex >= 0) {
          event.preventDefault();
          focusRowAt(firstEnabledIndex);
        }
        break;
      case "End": {
        for (let i = flat.length - 1; i >= 0; i--) {
          if (!flat[i]?.node.disabled) {
            event.preventDefault();
            focusRowAt(i);
            break;
          }
        }
        break;
      }
      default:
        break;
    }
  };

  // Render treeitem + nested role="group" list recursively so DOM hierarchy
  // and ARIA hierarchy match (flat keyboard order uses `data-row-index`).
  const renderLevel = (items: readonly TreeNode[], depth: number): ReactNode =>
    items.map((node) => {
      const branch = Boolean(node.children && node.children.length > 0);
      const open = expanded.has(node.id);
      const selected = node.id === selectedId;
      const flatIndex = flat.findIndex((row) => row.node.id === node.id);
      const tabbable = !node.disabled && (selected || (!hasSelected && flatIndex === firstEnabledIndex));
      return (
        <div key={node.id} role="none">
          <Button
            variant="bare"
            role="treeitem"
            aria-expanded={branch ? open : undefined}
            aria-selected={selected}
            aria-disabled={node.disabled || undefined}
            disabled={node.disabled}
            tabIndex={tabbable ? 0 : -1}
            data-row-index={flatIndex}
            className={cn(
              "flex min-h-8 w-full items-center gap-1.5 rounded-lg px-2 text-left text-control transition-colors dur-fast ease-standard",
              selected ? "bg-accent-soft font-medium text-accent" : "text-ink-2 hover:bg-surface-2 hover:text-ink",
            )}
            style={{ paddingInlineStart: depth * 16 + 8 }}
            onClick={() => {
              if (node.disabled) return;
              if (branch) toggle(node.id);
              else {
                onSelect?.(node.id);
                node.onSelect?.();
              }
            }}
            onKeyDown={(event) => onRowKeyDown(event, flatIndex)}
            type="button"
          >
            {branch ? (
              <ChevronRight
                aria-hidden="true"
                className={cn(
                  "size-3.5 shrink-0 text-ink-3 transition-transform dur-base ease-standard rtl:-scale-x-100",
                  open && "rotate-90",
                )}
              />
            ) : (
              <span aria-hidden="true" className="size-3.5 shrink-0" />
            )}
            {node.icon}
            <span className="truncate">{node.label}</span>
          </Button>
          {branch && open ? (
            <div role="group" className="flex flex-col gap-0.5">
              {renderLevel(node.children ?? [], depth + 1)}
            </div>
          ) : null}
        </div>
      );
    });

  return (
    <div ref={treeRef} aria-label={label} className={cn("flex flex-col gap-0.5", className)} role="tree">
      {renderLevel(nodes, 0)}
    </div>
  );
}
