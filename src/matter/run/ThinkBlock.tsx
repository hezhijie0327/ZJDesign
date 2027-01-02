import { Brain, ChevronDown } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";

import { Button } from "../../atoms/Button/Button.tsx";
import { ElapsedTime } from "../../atoms/ElapsedTime/ElapsedTime.tsx";
import { LoadingDots } from "../../atoms/LoadingDots/LoadingDots.tsx";
import { Collapse } from "../../elements/Collapse/Collapse.tsx";
import { useMotionAllowed } from "../../hooks/motion.ts";
import { useShimmerRef, useStreamRollRef } from "../../hooks/useStreamEffects.ts";
import { useZjT } from "../../i18n/context.tsx";
import { getLatestReasoningLine } from "../../lib/thinkLine.ts";
import { cn } from "../../styles/cn.ts";
import { AGENT_CHIP, META_TOGGLE, SHIMMER_TEXT, STREAM_ROLL } from "../../styles/fragments.ts";
import { ThinkPane } from "./ThinkPane.tsx";

export { getLatestReasoningLine } from "../../lib/thinkLine.ts";

export interface ThinkBlockLabels {
  thinking?: string;
  thought?: string;
  /** optional template with a {duration} placeholder for settled blocks */
  thoughtFor?: string;
}

export type ThinkStreamingDisplay = "expanded" | "latest-line";

export interface ThinkBlockProps {
  text: string;
  /** deltas are still landing — the block auto-expands */
  streaming?: boolean;
  /** the truncating replace arrived — auto-collapses to the duration */
  settled?: boolean;
  /** legacy runs (no append flag on the wire): stay folded, no live caret */
  legacy?: boolean;
  /** settled duration readout ("1m 20s", caller-formatted; wins over startedAt/endedAt) */
  duration?: string;
  /** a delegated sub-agent's name ("" = the lead agent's own thinking) */
  agent?: string;
  labels?: ThinkBlockLabels;
  className?: string;
  /** controlled fold state (uncontrolled when omitted) */
  open?: boolean;
  /** initial uncontrolled fold state (defaults to latest-line folding or streaming) */
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** expanded = open while streaming; latest-line = stay folded and preview the newest complete sentence */
  streamingDisplay?: ThinkStreamingDisplay;
  /** followPhase=false never overrides a manual toggle within a run */
  followPhase?: boolean;
  /** epoch ms start for the built-in elapsed clock when duration is omitted */
  startedAt?: number;
  /** epoch ms end paired with startedAt once settled (never renders a fake zero clock) */
  endedAt?: number;
  /** explicit one-line preview override for latest-line mode */
  latestLine?: string;
  /** keep a streaming open pane pinned to the bottom unless the user scrolled up */
  autoScroll?: boolean;
  /** parse the reasoning text as markdown (the shared streaming markdown engine) */
  markdown?: boolean;
  /** custom body renderer (default: smooth-revealed text plus the slim live caret) */
  renderContent?: (text: string) => ReactNode;
}

/** The reasoning fold on the conversation spine: a quiet disclosure row over
 *  the machine-voice pane. While streaming, expanded text flows through the
 *  shared useStreamReveal jitter buffer (≤120ms lag, no network-burst pops)
 *  with a slim breathing amber caret; folded latest-line previews roll upward
 *  once per completed sentence. Settled text renders verbatim. */
export function ThinkBlock({
  text,
  streaming = false,
  settled = false,
  legacy = false,
  duration,
  agent,
  labels,
  className,
  open,
  defaultOpen,
  onOpenChange,
  streamingDisplay = "expanded",
  followPhase = true,
  startedAt,
  endedAt,
  latestLine,
  autoScroll = true,
  markdown = false,
  renderContent,
}: ThinkBlockProps) {
  const t = useZjT();
  const motionAllowed = useMotionAllowed();
  const isControlled = open !== undefined;
  const [uncontrolledOpen, setUncontrolledOpen] = useState(
    () => defaultOpen ?? (streamingDisplay === "latest-line" ? false : streaming && !legacy),
  );
  const isOpen = open ?? uncontrolledOpen;
  const manualToggledRef = useRef(false);
  const phaseRef = useRef<"idle" | "streaming" | "settled" | null>(null);

  const reasoningLive = streaming && !legacy;
  const shimmerRef = useShimmerRef(reasoningLive && motionAllowed);
  const rollRef = useStreamRollRef(motionAllowed);

  useEffect(() => {
    const phase = settled ? "settled" : reasoningLive ? "streaming" : "idle";
    const prev = phaseRef.current;
    phaseRef.current = phase;
    if (isControlled) return;
    if (phase === "streaming" && prev !== "streaming") {
      manualToggledRef.current = false;
    }
    if (phase === "settled") {
      if (followPhase || !manualToggledRef.current) setUncontrolledOpen(false);
    } else if (phase === "streaming") {
      if (followPhase || !manualToggledRef.current) setUncontrolledOpen(streamingDisplay !== "latest-line");
    }
  }, [reasoningLive, settled, followPhase, isControlled, streamingDisplay]);

  const handleToggle = () => {
    const next = !isOpen;
    manualToggledRef.current = true;
    if (!isControlled) setUncontrolledOpen(next);
    onOpenChange?.(next);
  };

  const preview = latestLine ?? (streamingDisplay === "latest-line" ? getLatestReasoningLine(text) : "");
  const showPreview = streamingDisplay === "latest-line" && !isOpen && reasoningLive && Boolean(preview);
  const thoughtForTemplate = labels?.thoughtFor && !legacy && !streaming && duration ? labels.thoughtFor : undefined;
  const titleText =
    thoughtForTemplate !== undefined
      ? thoughtForTemplate.replace("{duration}", duration ?? "")
      : legacy || streaming
        ? (labels?.thinking ?? t("chat.thinking"))
        : (labels?.thought ?? t("chat.thought"));
  const showPlainDuration = !thoughtForTemplate && !streaming && Boolean(duration);

  return (
    <div className={className}>
      <Button
        aria-expanded={isOpen}
        className={cn(META_TOGGLE, "text-ink-3 hover:text-ink")}
        onClick={handleToggle}
        variant="bare"
      >
        <Brain aria-hidden="true" className="size-3 shrink-0" />
        {agent ? <span className={AGENT_CHIP}>{agent}</span> : null}
        <span ref={shimmerRef} className={cn("shrink-0", reasoningLive && motionAllowed && SHIMMER_TEXT)}>
          {titleText}
        </span>
        {showPlainDuration ? <span className="font-mono tabular-nums">{duration}</span> : null}
        {!duration && startedAt !== undefined ? (
          reasoningLive && !settled ? (
            <ElapsedTime className="font-mono text-xs" from={startedAt} running />
          ) : endedAt !== undefined ? (
            <ElapsedTime className="font-mono text-xs" from={startedAt} running={false} to={endedAt} />
          ) : null
        ) : null}
        {streaming && !duration && startedAt === undefined ? <LoadingDots className="ms-1" /> : null}
        {showPreview ? (
          <span className="ml-1 flex h-4 min-w-0 flex-1 items-center overflow-hidden border-l border-line pl-2 text-xs text-ink-3">
            <span
              ref={rollRef}
              className={motionAllowed ? cn(STREAM_ROLL, "min-w-0 flex-1 truncate") : "min-w-0 flex-1 truncate"}
              dir="auto"
              key={preview}
            >
              {preview}
            </span>
          </span>
        ) : null}
        <ChevronDown
          aria-hidden="true"
          className={cn("size-3 shrink-0 text-ink-3 transition-transform dur-base", isOpen && "rotate-180")}
        />
      </Button>
      <Collapse className={isOpen ? "mt-1.5" : ""} open={isOpen} unmountAfterHide={false}>
        <ThinkPane
          active={reasoningLive}
          autoScroll={autoScroll}
          markdown={markdown}
          renderText={renderContent}
          text={text}
        />
      </Collapse>
    </div>
  );
}
