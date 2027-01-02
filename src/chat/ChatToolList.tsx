import { ChevronDown, CircleAlert, ExternalLink, Hourglass, Wrench } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { BareLink } from "../atoms/BareLink/BareLink.tsx";
import { Button } from "../atoms/Button/Button.tsx";
import { Favicon } from "../atoms/Favicon/Favicon.tsx";
import { Citation } from "../elements/Citation/Citation.tsx";
import { Collapse } from "../elements/Collapse/Collapse.tsx";
import { useZjT } from "../i18n/context.tsx";
import { formatMs } from "../lib/format.ts";
import { safeHttpUrl } from "../lib/url.ts";
import type { CallRowLabels, CallRowStatus } from "../matter/run/CallRow.tsx";
import { CallRow } from "../matter/run/CallRow.tsx";
import { DebugPane } from "../matter/run/DebugPane.tsx";
import { cn } from "../styles/cn.ts";
import { CARD_FLAT, CITE_CHIP, READ_PANE } from "../styles/fragments.ts";

/** CallRow status plus ergonomic "running" / "done" aliases. */
export type ChatToolStatus = CallRowStatus | "running" | "done";

/** A structured result entry rendered by ChatToolList's built-in result list body. */
export interface ChatToolResultItem {
  title: string;
  url?: string;
  domain?: string;
  snippet?: string;
  favicon?: string;
  n?: number;
}

export interface ChatToolItem {
  id: string;
  /** row label (falls back to name, then empty string) */
  label?: ReactNode;
  /** tool name fallback when label is omitted */
  name?: string;
  /** tool type key (e.g. "search_web") — hosts can dispatch on it in renderBody */
  tool?: string;
  /** CallRow status (default "ok"); "running" maps to "pending", "done" to "ok" */
  status?: ChatToolStatus;
  /** tool glyph (defaults to a wrench icon) */
  icon?: ReactNode;
  metric?: string;
  ms?: number;
  /** expanded body rendered inside CallRow's fold (renderBody on the list wins, then children, then text/results) */
  children?: ReactNode;
  /** text/markdown tool output rendered in the built-in result pane */
  text?: string;
  /** structured tool result entries rendered in the built-in result list */
  results?: readonly ChatToolResultItem[];
  /** raw tool arguments object (serialized into the Debug arguments pane) */
  args?: Record<string, unknown>;
  /** alias for args (tool-call wire naming) */
  arguments?: Record<string, unknown>;
  /** pre-serialized raw arguments string override */
  rawArgs?: string;
  /** executor receipt / summary feed text (Debug result pane) */
  feed?: string;
  /** full raw executor response (Debug raw response pane; >1000 chars gets the tall scroll cap) */
  raw?: string;
  /** controlled per-row fold state (uncontrolled by default) */
  open?: boolean;
  onToggle?: () => void;
  /** notified with the next fold state on every row toggle click */
  onOpenChange?: (open: boolean) => void;
  /** explicit debug chip visibility (defaults to true when rawArgs/args/feed/raw is present) */
  debuggable?: boolean;
  debugOpen?: boolean;
  onToggleDebug?: () => void;
  onDebugOpenChange?: (open: boolean) => void;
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
  /** controlled group fold state (uncontrolled when omitted) */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** plain = borderless inline group on paper (default); card = boxed surface card */
  variant?: "card" | "plain";
  /** render only the CallRow list without the group header (ZJSearch flat process steps) */
  bare?: boolean;
  /** auto-collapse the group when the last running tool settles (unless the user toggled it) */
  autoCollapseOnSettle?: boolean;
  /** rich body slot per row (lets hosts inject tool views such as ./ai TOOL_VIEWS without static pulls) */
  renderBody?: (item: ChatToolItem) => ReactNode;
  labels?: ChatToolListLabels;
  className?: string;
}

function mapStatus(status: ChatToolStatus | undefined): CallRowStatus {
  if (status === "running") return "pending";
  if (status === "done") return "ok";
  return status ?? "ok";
}

function serializeArgs(args: Record<string, unknown> | undefined): string | undefined {
  if (!args || Object.keys(args).length === 0) return undefined;
  try {
    return JSON.stringify(args, null, 2);
  } catch {
    return String(args);
  }
}

function ToolFav({ item }: { item: ChatToolResultItem }) {
  return (
    <Favicon
      address={safeHttpUrl(item.url) ?? item.domain ?? item.title}
      className="size-3.5 shrink-0 rounded object-contain"
      fallbackClassName="size-3.5 shrink-0 rounded text-ink-3"
      iconSize={12}
      src={item.favicon}
    />
  );
}

function DefaultResultsList({ results }: { results: readonly ChatToolResultItem[] }) {
  return (
    <div className="divide-y divide-line/70 overflow-hidden rounded-field border border-line bg-surface">
      {results.map((r, index) => {
        const safeUrl = safeHttpUrl(r.url);
        const inner = (
          <>
            <Citation className={cn(CITE_CHIP, "mt-0.5 shrink-0")} n={r.n ?? index + 1} />
            <span className="min-w-0 flex-1">
              <span className="line-clamp-1 block font-medium text-ink" dir="auto">
                {r.title}
              </span>
              <span className="mt-0.5 flex min-w-0 items-center gap-1.5 text-ink-3">
                <ToolFav item={r} />
                <span className="truncate">{r.domain || r.url || ""}</span>
              </span>
              {r.snippet ? (
                <span className="mt-0.5 line-clamp-2 block leading-relaxed text-ink-2" dir="auto">
                  {r.snippet}
                </span>
              ) : null}
            </span>
            {safeUrl ? <ExternalLink aria-hidden="true" className="mt-0.5 size-3 shrink-0 text-ink-3" /> : null}
          </>
        );
        const cls = "flex items-start gap-2 px-2.5 py-2 text-xs";
        const key = `${r.n ?? index}-${r.title}`;
        return safeUrl ? (
          <BareLink
            className={cn(cls, "transition-colors dur-fast ease-standard hover:bg-surface-2/50 no-underline")}
            href={safeUrl}
            key={key}
            rel="noreferrer noopener"
            target="_blank"
          >
            {inner}
          </BareLink>
        ) : (
          <div className={cls} key={key}>
            {inner}
          </div>
        );
      })}
    </div>
  );
}

/** CallRow-backed tool activity group — the SAME matter/run CallRow row shell
 *  and DebugPane debug panes ZJSearch's tool rows wrap. Adds ZJSearch ToolRow's
 *  mutually-exclusive result vs debug folds, auto-built Arguments / Result /
 *  Raw debug panes from args/feed/raw, built-in text & results bodies and the
 *  `renderBody` slot for injecting ./ai TOOL_VIEWS settlement UIs. */
export function ChatToolList({
  items,
  calls,
  title,
  defaultOpen = true,
  open,
  onOpenChange,
  variant = "plain",
  autoCollapseOnSettle = false,
  bare = false,
  renderBody,
  labels,
  className,
}: ChatToolListProps) {
  const t = useZjT();
  const isGroupControlled = open !== undefined;
  const [internalGroupOpen, setInternalGroupOpen] = useState(defaultOpen);
  const [rowOpen, setRowOpen] = useState<Record<string, boolean>>({});
  const [rowDebug, setRowDebug] = useState<Record<string, boolean>>({});
  const userToggledRef = useRef(false);
  const prevRunningRef = useRef<boolean | null>(null);
  const list = items ?? calls ?? [];
  const groupOpen = open ?? internalGroupOpen;

  const anyRunning = list.some((item) => {
    const mapped = mapStatus(item.status);
    return mapped === "pending" || item.status === "running";
  });
  const errorCount = list.filter((item) => mapStatus(item.status) === "error").length;
  const approvalCount = list.filter((item) => mapStatus(item.status) === "approval").length;
  const hasTotalMs = list.some((item) => typeof item.ms === "number" && Number.isFinite(item.ms));
  const totalMs = list.reduce(
    (sum, item) => sum + (typeof item.ms === "number" && Number.isFinite(item.ms) ? item.ms : 0),
    0,
  );

  // Group settle auto-collapse keys on tool-item running status (not message
  // streaming), so standalone ChatToolList outside a message stream still folds.
  useEffect(() => {
    const wasRunning = prevRunningRef.current;
    prevRunningRef.current = anyRunning;
    if (!autoCollapseOnSettle || wasRunning === null) return;
    if (!wasRunning && anyRunning) {
      userToggledRef.current = false;
      return;
    }
    if (wasRunning && !anyRunning && !userToggledRef.current) {
      if (!isGroupControlled) setInternalGroupOpen(false);
      onOpenChange?.(false);
    }
  }, [anyRunning, autoCollapseOnSettle, isGroupControlled, onOpenChange]);

  if (list.length === 0) return null;

  const headerText =
    title ??
    labels?.summary ??
    (anyRunning ? (labels?.running ?? t("chat.toolRunning")) : t("chat.toolsUsed", { count: list.length }));

  const toggleGroup = () => {
    const next = !groupOpen;
    userToggledRef.current = true;
    if (!isGroupControlled) setInternalGroupOpen(next);
    onOpenChange?.(next);
  };

  const toggleRow = (item: ChatToolItem) => {
    const isControlled = item.open !== undefined;
    const isOpen = item.open ?? rowOpen[item.id] ?? false;
    const next = !isOpen;
    if (!isControlled) {
      setRowOpen((prev) => ({ ...prev, [item.id]: next }));
      if (next) {
        setRowDebug((prev) => (prev[item.id] ? { ...prev, [item.id]: false } : prev));
        if (item.debugOpen ?? rowDebug[item.id]) item.onDebugOpenChange?.(false);
      }
    }
    item.onOpenChange?.(next);
    item.onToggle?.();
  };

  const toggleDebugRow = (item: ChatToolItem) => {
    const isControlled = item.debugOpen !== undefined;
    const isDebugOpen = item.debugOpen ?? rowDebug[item.id] ?? false;
    const next = !isDebugOpen;
    if (!isControlled) {
      setRowDebug((prev) => ({ ...prev, [item.id]: next }));
      if (next) {
        setRowOpen((prev) => (prev[item.id] ? { ...prev, [item.id]: false } : prev));
        if (item.open ?? rowOpen[item.id]) item.onOpenChange?.(false);
      }
    }
    item.onDebugOpenChange?.(next);
    item.onToggleDebug?.();
  };

  const rowsNode = (
    <div className="flex flex-col gap-0.5">
      {list.map((item) => {
        const status = mapStatus(item.status);
        const isOpen = item.open ?? rowOpen[item.id] ?? false;
        const isDebugOpen = item.debugOpen ?? rowDebug[item.id] ?? false;

        const rawArgsText = item.rawArgs ?? serializeArgs(item.args ?? item.arguments);
        const feedIsRaw = item.raw !== undefined && item.raw !== null;
        const feedText = item.raw ?? item.feed;
        const feedError = status === "error";
        const autoDebugContent =
          rawArgsText || feedText ? (
            <div className="flex flex-col gap-1">
              {rawArgsText ? <DebugPane content={rawArgsText} label={t("ai.debug.args")} /> : null}
              {feedText ? (
                <DebugPane
                  content={feedText}
                  dir="auto"
                  error={feedError}
                  label={
                    feedError
                      ? t("ai.debug.error")
                      : feedIsRaw && feedText.length > 1000
                        ? t("ai.debug.raw")
                        : t("ai.debug.feed")
                  }
                  maxH={feedIsRaw && feedText.length > 1000 ? "max-h-96" : "max-h-40"}
                />
              ) : null}
            </div>
          ) : undefined;

        const body =
          renderBody !== undefined ? (
            renderBody(item)
          ) : item.children !== undefined ? (
            item.children
          ) : item.text ? (
            <div className={cn(READ_PANE, "max-h-60 overflow-y-auto overscroll-contain px-3")} dir="auto">
              {item.text}
            </div>
          ) : item.results && item.results.length > 0 ? (
            <DefaultResultsList results={item.results} />
          ) : undefined;

        const debuggable = item.debuggable ?? Boolean(rawArgsText || feedText);
        return (
          <div className="min-w-0" key={item.id}>
            <CallRow
              debugContent={item.debugContent ?? autoDebugContent}
              debugOpen={isDebugOpen}
              debuggable={debuggable}
              icon={item.icon ?? <Wrench aria-hidden="true" className="size-3 shrink-0" />}
              label={item.label ?? item.name ?? ""}
              metric={item.metric}
              ms={item.ms}
              open={isOpen}
              status={status}
              labels={item.labels}
              onToggle={() => toggleRow(item)}
              onToggleDebug={() => toggleDebugRow(item)}
            >
              {body}
            </CallRow>
          </div>
        );
      })}
    </div>
  );

  if (bare) {
    return <div className={cn("min-w-0", className)}>{rowsNode}</div>;
  }

  return (
    <div className={cn(variant === "card" ? cn(CARD_FLAT, "px-3 py-2") : "py-0.5", className)}>
      <Button
        aria-expanded={groupOpen}
        className={cn(
          "group/tools flex w-full items-center gap-2 py-0.5 text-left text-control transition-colors dur-fast ease-standard",
          variant === "card" ? "text-ink-2 hover:text-ink" : "text-ink-3 hover:text-ink",
        )}
        onClick={toggleGroup}
        variant="bare"
      >
        <Wrench
          aria-hidden="true"
          className={cn(
            "size-3.5 shrink-0 transition-colors dur-fast ease-standard",
            anyRunning ? "text-accent" : "text-ink-3",
          )}
        />
        <span className="min-w-0 flex-1 truncate">{headerText}</span>
        {hasTotalMs ? (
          <span className="shrink-0 font-mono text-xs tabular-nums text-ink-3">{formatMs(totalMs)}</span>
        ) : null}
        {errorCount > 0 ? (
          <span
            className="inline-flex shrink-0 items-center gap-0.5 text-danger"
            title={t("chat.toolFailedCount", { count: errorCount })}
          >
            <CircleAlert aria-hidden="true" className="size-3" />
            <span className="font-mono tabular-nums">{errorCount}</span>
          </span>
        ) : null}
        {approvalCount > 0 ? (
          <span
            className="inline-flex shrink-0 items-center gap-0.5 text-warning"
            title={t("chat.toolApprovalCount", { count: approvalCount })}
          >
            <Hourglass aria-hidden="true" className="size-3" />
            <span className="font-mono tabular-nums">{approvalCount}</span>
          </span>
        ) : null}
        <ChevronDown
          aria-hidden="true"
          className={cn(
            "size-3.5 shrink-0 text-ink-3 transition-transform dur-base ease-standard",
            groupOpen && "rotate-180",
          )}
        />
      </Button>
      <Collapse className={groupOpen ? "mt-1" : ""} open={groupOpen} unmountAfterHide={false}>
        {rowsNode}
      </Collapse>
    </div>
  );
}
