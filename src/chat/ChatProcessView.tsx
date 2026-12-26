import { Waypoints } from "lucide-react";
import type { ReactNode } from "react";

import { useZjT } from "../i18n/context.tsx";
import { RunIntentRow } from "../matter/run/RunIntentRow.tsx";
import { RunProcess } from "../matter/run/RunProcess.tsx";
import { ThinkBlock } from "../matter/run/ThinkBlock.tsx";
import { ChatAttachments } from "./ChatAttachments.tsx";
import type { ChatToolItem } from "./ChatToolList.tsx";
import { ChatToolList } from "./ChatToolList.tsx";
import type { ChatBlock, ChatProcessSummary } from "./types.ts";

function isWorkBlock(block: ChatBlock): boolean {
  return block.kind === "reasoning" || block.kind === "tools";
}

export interface ProcessPartition {
  /** True only when tools ran, a final text answer exists, and no tool awaits approval */
  canFold: boolean;
  process: ChatBlock[];
  /** Non-process blocks in original relative order (deliverables + final answer) */
  rest: ChatBlock[];
  stepCount: number;
}

/** Partition an ordered block list into collapsible process steps and the
 *  always-visible rest (substantive prose, deliverables, final answer).
 *  Input order is never mutated; `rest` keeps the caller's relative order. */
export function partitionProcessBlocks(blocks: readonly ChatBlock[]): ProcessPartition {
  let lastWorkIdx = -1;
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    if (b && isWorkBlock(b)) lastWorkIdx = i;
  }
  if (lastWorkIdx < 0) {
    return { canFold: false, process: [], rest: [...blocks], stepCount: 0 };
  }

  const process: ChatBlock[] = [];
  const rest: ChatBlock[] = [];
  let stepCount = 0;
  let pendingApproval = false;

  blocks.forEach((block, index) => {
    if (index > lastWorkIdx) {
      rest.push(block);
      return;
    }
    if (block.kind === "reasoning") {
      process.push(block);
    } else if (block.kind === "tools") {
      process.push(block);
      stepCount += block.tools.length;
      if (block.tools.some((item) => item.status === "approval")) pendingApproval = true;
    } else if (block.kind === "text" && block.tone === "narration") {
      process.push(block);
    } else {
      rest.push(block);
    }
  });

  const hasTools = process.some((b) => b.kind === "tools");
  const hasFinalAnswer = rest.some((b) => b.kind === "text" && b.text.trim().length > 0);
  return {
    canFold: hasTools && hasFinalAnswer && !pendingApproval,
    process,
    rest,
    stepCount,
  };
}

export interface RenderBlockContext {
  renderMarkdownBlock: (
    text: string,
    ctx: { streaming: boolean; settled: boolean; key: string; tone?: "answer" | "narration" },
  ) => ReactNode;
  renderToolBody?: (item: ChatToolItem) => ReactNode;
  thinkStreamingDisplay?: "expanded" | "latest-line";
}

export interface ChatProcessViewProps {
  blocks: readonly ChatBlock[];
  messageStreaming: boolean;
  collapseOnSettle: boolean;
  summary?: ChatProcessSummary;
  blockContext: RenderBlockContext;
  /** Explicit per-block streaming flags (overrides the last-text-block heuristic) */
  streamingBlockIds?: Readonly<Record<string, boolean>>;
}

function renderStaticBlock(block: ChatBlock, ctx: RenderBlockContext): ReactNode {
  switch (block.kind) {
    case "tools":
      if (block.tools.length === 0) return null;
      // Flat CallRow steps inside RunProcess — no second nested Wrench group header.
      return <ChatToolList bare items={block.tools} renderBody={ctx.renderToolBody} variant="plain" />;
    case "images":
    case "files":
      return block.attachments.length > 0 ? <ChatAttachments items={block.attachments} /> : null;
    case "custom":
      return <div className="min-w-0">{block.node}</div>;
    default:
      return null;
  }
}

/** Ordered block renderer with ZJSearch-aligned process timeline (shared
 *  matter/run RunProcess shell owns the settle-fold state machine + Waypoints
 *  lead + RunIntentRow intent rows + flat bare CallRow tool rows + ThinkBlock
 *  on the shared ThinkPane). During a run process steps stay open; once settled
 *  (and a final answer exists, with no pending approvals) RunProcess folds them
 *  into one quiet "Ran N steps" summary with right-aligned duration unless the
 *  user toggled mid-run, leaving deliverables and the answer open. */
export function ChatProcessView({
  blocks,
  messageStreaming,
  collapseOnSettle,
  summary,
  blockContext,
  streamingBlockIds,
}: ChatProcessViewProps) {
  const t = useZjT();
  const part = partitionProcessBlocks(blocks);

  const lastNarrationId = [...blocks]
    .reverse()
    .find((b) => b.kind === "text" && b.tone === "narration" && b.text.trim())?.id;
  const lastAnswerId = [...blocks]
    .reverse()
    .find((b) => b.kind === "text" && b.tone !== "narration" && b.text.trim())?.id;
  const lastReasoningId = [...blocks].reverse().find((b) => b.kind === "reasoning" && b.text.trim())?.id;
  const hasVisibleAnswerText = blocks.some((b) => b.kind === "text" && b.tone !== "narration" && b.text.trim());

  const renderOne = (block: ChatBlock, inProcess: boolean): ReactNode => {
    if (block.kind === "text") {
      if (!block.text.trim()) return null;
      const tone = block.tone ?? "answer";
      if (tone === "narration") {
        // Live narration streams through Streamdown's jitter buffer even inside
        // the process fold (never settled:true full re-parse per delta).
        const isLive =
          block.streaming ??
          (streamingBlockIds ? Boolean(streamingBlockIds[block.id]) : messageStreaming && block.id === lastNarrationId);
        return (
          <RunIntentRow>
            {blockContext.renderMarkdownBlock(block.text, {
              streaming: isLive,
              settled: !isLive,
              key: block.id,
              tone: "narration",
            })}
          </RunIntentRow>
        );
      }
      const isLive = inProcess
        ? false
        : (block.streaming ??
          (streamingBlockIds ? Boolean(streamingBlockIds[block.id]) : messageStreaming && block.id === lastAnswerId));
      return (
        <div dir="auto">
          {blockContext.renderMarkdownBlock(block.text, {
            streaming: isLive,
            settled: !isLive,
            key: block.id,
            tone: "answer",
          })}
        </div>
      );
    }
    if (block.kind === "reasoning") {
      if (!block.text.trim()) return null;
      const isLive =
        block.streaming ??
        (inProcess ? messageStreaming : messageStreaming && !hasVisibleAnswerText && block.id === lastReasoningId);
      return (
        <ThinkBlock
          defaultOpen={isLive}
          duration={block.duration}
          endedAt={block.endedAt}
          followPhase={false}
          markdown
          startedAt={block.startedAt}
          streaming={isLive}
          streamingDisplay="expanded"
          text={block.text}
        />
      );
    }
    return renderStaticBlock(block, blockContext);
  };

  if (!part.canFold) {
    return (
      <div className="flex flex-col gap-2.5">
        {blocks.map((block) => {
          const out = renderOne(block, false);
          return out ? <div key={block.id}>{out}</div> : null;
        })}
      </div>
    );
  }

  const stepCount = summary?.stepCount ?? part.stepCount;
  const label = stepCount > 0 ? t("chat.processSummary", { count: stepCount }) : t("chat.processSummaryNoCount");

  return (
    <div className="flex min-w-0 flex-col gap-3">
      <RunProcess
        bodyClassName="flex flex-col gap-1.5"
        collapseOnSettle={collapseOnSettle}
        defaultOpen={messageStreaming || !collapseOnSettle}
        icon={
          <Waypoints
            aria-hidden="true"
            className={messageStreaming ? "size-4 shrink-0 text-accent" : "size-4 shrink-0 text-ink-3"}
          />
        }
        label={label}
        meta={
          !messageStreaming && summary?.duration ? (
            <span className="font-mono tabular-nums">{summary.duration}</span>
          ) : undefined
        }
        streaming={messageStreaming}
      >
        {part.process.map((block) => {
          const out = renderOne(block, true);
          return out ? (
            <div className="min-w-0" key={block.id}>
              {out}
            </div>
          ) : null;
        })}
        {messageStreaming && part.process.length === 0 ? (
          <p className="px-1 py-1 text-xs text-ink-3">{t("chat.thinking")}…</p>
        ) : null}
      </RunProcess>
      {part.rest.length > 0 ? (
        <div className="flex flex-col gap-3">
          {part.rest.map((block) => {
            const out = renderOne(block, false);
            return out ? <div key={block.id}>{out}</div> : null;
          })}
        </div>
      ) : null}
    </div>
  );
}
