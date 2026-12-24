import { ChevronDown, Wrench } from "lucide-react";
import type { ReactNode } from "react";
import { useState } from "react";

import { Spinner } from "../atoms/Spinner/index.ts";
import { Collapse } from "../elements/Collapse/index.ts";
import { useZjT } from "../i18n/index.ts";
import { CallRow, type CallRowLabels, type CallRowProps, type CallRowStatus } from "../matter/run/CallRow.tsx";
import { cn } from "../styles/index.ts";

/** CallRow status plus ergonomic "running" / "done" aliases. */
export type ChatToolStatus = CallRowStatus | "running" | "done";

export interface ChatToolItem {
  id: string;
  /** row label (falls back to name, then empty string) */
  label?: ReactNode;
  /** tool name fallback when label is omitted */
  name?: string;
  /** CallRow status (default "ok"); "running" maps to "pending", "done" to "ok" */
  status?: ChatToolStatus;
  /** tool glyph (defaults to a wrench icon) */
  icon?: ReactNode;
  metric?: string;
  ms?: number;
  /** expanded body rendered inside CallRow's fold */
  children?: ReactNode;
  /** controlled per-row fold state (uncontrolled by default) */
  open?: boolean;
  onToggle?: () => void;
  debuggable?: boolean;
  debugOpen?: boolean;
  onToggleDebug?: () => void;
  debugContent?: ReactNode;
  labels?: CallRowLabels;
}

export interface ChatToolListLabels {
  running?: string;
  summary?: string;
}

export interface ChatToolListProps {
  /** tool rows to render (primary prop) */
  items?: readonly ChatToolItem[];
  /** alias for items (convenience when binding call arrays) */
  calls?: readonly ChatToolItem[];
  /** custom header label (overrides running/count text) */
  title?: string;
  /** initial group fold state (default true so rows are immediately visible) */
  defaultOpen?: boolean;
  labels?: ChatToolListLabels;
  className?: string;
}

function mapStatus(status: ChatToolStatus | undefined): CallRowStatus {
  if (status === "running") return "pending";
  if (status === "done") return "ok";
  return status ?? "ok";
}

/** CallRow-backed tool activity group: a collapsible surface header
 *  showing t("chat.toolRunning") + Spinner while any tool is pending,
 *  otherwise t("chat.toolsUsed", { count }), over shared CallRow rows with
 *  built-in per-row expand state (item.open/onToggle override). */
export function ChatToolList({ items, calls, title, defaultOpen = true, labels, className }: ChatToolListProps) {
  const t = useZjT();
  const [groupOpen, setGroupOpen] = useState(defaultOpen);
  const [rowOpen, setRowOpen] = useState<Record<string, boolean>>({});
  const list = items ?? calls ?? [];
  if (list.length === 0) return null;

  const anyRunning = list.some((item) => {
    const mapped = mapStatus(item.status);
    return mapped === "pending" || item.status === "running";
  });
  const headerText =
    title ??
    labels?.summary ??
    (anyRunning ? (labels?.running ?? t("chat.toolRunning")) : t("chat.toolsUsed", { count: list.length }));

  const toggleRow = (item: ChatToolItem) => {
    if (item.onToggle) {
      item.onToggle();
      return;
    }
    const current = item.open ?? rowOpen[item.id] ?? false;
    setRowOpen((prev) => ({ ...prev, [item.id]: !current }));
  };

  return (
    <div className={cn("rounded-card border border-line bg-surface px-3 py-2", className)}>
      <button
        aria-expanded={groupOpen}
        className="flex w-full items-center gap-2 py-0.5 text-left text-xs text-ink-2 transition-colors dur-base hover:text-ink"
        type="button"
        onClick={() => setGroupOpen((open) => !open)}
      >
        {anyRunning ? <Spinner size={3} /> : null}
        <span className="min-w-0 flex-1 truncate">{headerText}</span>
        <ChevronDown
          aria-hidden="true"
          className={cn("size-3.5 shrink-0 text-ink-3 transition-transform dur-base", groupOpen && "rotate-180")}
        />
      </button>
      <Collapse className={groupOpen ? "mt-1" : ""} open={groupOpen} unmountAfterHide={false}>
        <div className="flex flex-col gap-0.5">
          {list.map((item) => {
            const status = mapStatus(item.status);
            const isOpen = item.open ?? rowOpen[item.id] ?? false;
            const callRowProps: CallRowProps = {
              status,
              icon: item.icon ?? <Wrench aria-hidden="true" className="size-3 shrink-0" />,
              label: item.label ?? item.name ?? "",
              metric: item.metric,
              ms: item.ms,
              open: isOpen,
              onToggle: () => toggleRow(item),
              debuggable: item.debuggable,
              debugOpen: item.debugOpen,
              onToggleDebug: item.onToggleDebug,
              debugContent: item.debugContent,
              labels: item.labels,
            };
            return (
              <div key={item.id}>
                <CallRow {...callRowProps}>{item.children}</CallRow>
              </div>
            );
          })}
        </div>
      </Collapse>
    </div>
  );
}
