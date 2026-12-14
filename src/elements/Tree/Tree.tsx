import { ChevronDown, ChevronRight } from "lucide-react";
import { type ReactNode, useState } from "react";

import { cn } from "../../styles/index.ts";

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

/** Tree: the indented file-tree rail — chevron discs toggle branches, the
 *  selected row wears the gold face, leaves indent one step per depth.
 *  Branches toggle on click; leaves fire onSelect. */
export function Tree({ nodes, selectedId, onSelect, defaultExpanded, className, label }: TreeProps) {
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set(defaultExpanded ?? []));
  const toggle = (id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };
  const render = (items: readonly TreeNode[], depth: number): ReactNode =>
    items.map((node) => {
      const branch = node.children && node.children.length > 0;
      const open = expanded.has(node.id);
      const selected = node.id === selectedId;
      return (
        <div key={node.id}>
          <button
            aria-expanded={branch ? open : undefined}
            className={cn(
              "flex min-h-8 w-full items-center gap-1.5 rounded-lg px-2 text-left text-control transition-colors",
              selected ? "bg-accent-soft font-medium text-accent" : "text-ink-2 hover:bg-surface-2 hover:text-ink",
              node.disabled && "pointer-events-none opacity-40",
            )}
            style={{ paddingInlineStart: depth * 16 + 8 }}
            onClick={() => {
              if (branch) toggle(node.id);
              else {
                onSelect?.(node.id);
                node.onSelect?.();
              }
            }}
            type="button"
          >
            {branch ? (
              open ? (
                <ChevronDown aria-hidden="true" className="size-3.5 shrink-0 text-ink-3" />
              ) : (
                <ChevronRight aria-hidden="true" className="size-3.5 shrink-0 text-ink-3" />
              )
            ) : (
              <span aria-hidden="true" className="size-3.5 shrink-0" />
            )}
            {node.icon}
            <span className="truncate">{node.label}</span>
          </button>
          {branch && open ? render(node.children ?? [], depth + 1) : null}
        </div>
      );
    });
  return (
    <div aria-label={label} className={cn("flex flex-col gap-0.5", className)} role="tree">
      {render(nodes, 0)}
    </div>
  );
}
