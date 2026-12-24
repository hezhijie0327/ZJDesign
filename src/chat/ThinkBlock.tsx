import { Brain, ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";

import { Collapse } from "../elements/Collapse/index.ts";
import { useZjT } from "../i18n/index.ts";
import { AGENT_CHIP, cn, META_TOGGLE, READ_PANE } from "../styles/index.ts";

export interface ThinkBlockLabels {
  thinking?: string;
  thought?: string;
}

export interface ThinkBlockProps {
  text: string;
  /** deltas are still landing — the block auto-expands */
  streaming?: boolean;
  /** the truncating replace arrived — auto-collapses to the duration */
  settled?: boolean;
  /** legacy runs (no append flag on the wire): stay folded, no live caret */
  legacy?: boolean;
  /** settled duration readout ("1m 20s", caller-formatted) */
  duration?: string;
  /** a delegated sub-agent's name ("" = the lead agent's own thinking) */
  agent?: string;
  labels?: ThinkBlockLabels;
  className?: string;
}

/** The reasoning fold on the conversation spine: a META_TOGGLE row (brain,
 *  optional agent chip, live/state word, mono duration) over the machine
 *  voice pane (READ_PANE on a surface-2 cell, capped at max-h-72 internal
 *  scroll). Auto-expands while deltas land, auto-collapses once the
 *  truncating replace arrives. */
export function ThinkBlock({
  text,
  streaming = false,
  settled = false,
  legacy = false,
  duration,
  agent,
  labels,
  className,
}: ThinkBlockProps) {
  const t = useZjT();
  const [open, setOpen] = useState(streaming && !legacy);
  useEffect(() => {
    if (settled) setOpen(false);
    else if (streaming && !legacy) setOpen(true);
  }, [streaming, settled, legacy]);
  return (
    <div className={className}>
      <button
        aria-expanded={open}
        className={cn(META_TOGGLE, "text-xs text-ink-3 hover:text-ink-2")}
        type="button"
        onClick={() => setOpen((v) => !v)}
      >
        <Brain aria-hidden="true" className="size-3.5 shrink-0" />
        {agent ? <span className={AGENT_CHIP}>{agent}</span> : null}
        {legacy || streaming ? (labels?.thinking ?? t("chat.thinking")) : (labels?.thought ?? t("chat.thought"))}
        {settled && duration ? (
          <span className="font-mono tabular-nums">{duration}</span>
        ) : streaming ? (
          <span className="animate-pulse">…</span>
        ) : null}
        <ChevronDown
          aria-hidden="true"
          className={cn("size-3.5 transition-transform dur-base", open && "rotate-180")}
        />
      </button>
      <Collapse className={open ? "mt-1.5" : ""} open={open} unmountAfterHide={false}>
        <div className={cn(READ_PANE, "max-h-72 overflow-y-auto overscroll-contain")} dir="auto">
          {text}
          {streaming && <span className="animate-pulse text-ink-3">▍</span>}
        </div>
      </Collapse>
    </div>
  );
}
