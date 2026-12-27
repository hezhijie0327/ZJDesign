import { MessageSquare } from "lucide-react";
import { lazy, type ReactNode, Suspense, useCallback, useMemo, useRef, useState } from "react";
import { Citation } from "../elements/Citation/Citation.tsx";
import { FollowUp } from "../elements/FollowUp/FollowUp.tsx";
import { useZjT } from "../i18n/context.tsx";
import { citationClaimContext } from "../lib/citations.ts";
import { isExternalHttpHref } from "../lib/url.ts";
import { cn } from "../styles/cn.ts";
import { CHAT_INLINE_LINK, ICON_TILE_SOFT } from "../styles/fragments.ts";
import type { BubbleTone } from "./Bubble.tsx";
import type { ChatAction } from "./ChatActions.tsx";
import type { ChatAttachment } from "./ChatAttachments.tsx";
import { ChatHeader } from "./ChatHeader.tsx";
import type { ChatInterventionChoice, ChatInterventionItem } from "./ChatInterventionBar/ChatInterventionBar.tsx";
import { ChatInterventionBar } from "./ChatInterventionBar/ChatInterventionBar.tsx";
import { ChatList } from "./ChatList.tsx";
import type { ChatQueueTrayItem } from "./ChatQueueTray/ChatQueueTray.tsx";
import { ChatQueueTray } from "./ChatQueueTray/ChatQueueTray.tsx";
import type { ChatTodoItem } from "./ChatTodoProgress/ChatTodoProgress.tsx";
import { ChatTodoProgress } from "./ChatTodoProgress/ChatTodoProgress.tsx";
import type { ChatToolItem } from "./ChatToolList.tsx";
import type { ComposerModelSelector, ComposerToolItem } from "./Composer.tsx";
import { Composer } from "./Composer.tsx";
import type { ContextMeterProps } from "./ContextMeter/ContextMeter.tsx";
import { ContextMeterButton } from "./ContextMeterButton/ContextMeterButton.tsx";
import { ConversationMessageRow } from "./ConversationMessageRow.tsx";
import { linkifyCitations } from "./linkifyCitations.ts";
import type { PromptStarterItem } from "./PromptStarters.tsx";
import { PromptStarters } from "./PromptStarters.tsx";
import type { RunStatusStripProps } from "./RunStatusStrip/RunStatusStrip.tsx";
import { RunStatusStrip } from "./RunStatusStrip/RunStatusStrip.tsx";
import type {
  ChatBlock,
  ChatBranchInfo,
  ChatConversationCitation,
  ChatConversationLabels,
  ChatConversationMessage,
  ChatProcessSummary,
} from "./types.ts";

export type {
  ChatBlock,
  ChatBranchInfo,
  ChatConversationCitation,
  ChatConversationLabels,
  ChatConversationMessage,
  ChatProcessSummary,
};

/** Lazily loaded so static `./chat` never pulls markdown/shiki code. */
const LazyStreamdown = lazy(() =>
  import("../markdown/Streamdown.tsx").then((module) => ({ default: module.Streamdown })),
);

export interface ChatConversationProps {
  messages: readonly ChatConversationMessage[];
  onSend?: (text: string, attachments?: readonly ChatAttachment[]) => void;
  onStop?: () => void;
  /** instruction carries optional regenerate guidance from ChatMessageFooter's regenerate menu */
  onRegenerate?: (messageId: string, instruction?: string) => void;
  /** dedicated partial-retry handler for the error banner (falls back to onRegenerate) */
  onRetry?: (messageId: string) => void;
  /** optional print action for assistant rows (renders Printer icon in ChatMessageFooter) */
  onPrint?: (messageId: string) => void;
  /** plain save calls (id, text); fork resend calls (id, text, { fork: true }) */
  onEdit?: (messageId: string, nextText: string, options?: { fork?: boolean }) => void;
  onSaveCopy?: (messageId: string, nextText: string) => void;
  onFeedback?: (messageId: string, value: "up" | "down" | null) => void;
  onCitationClick?: (citation: ChatConversationCitation, ctx?: { claim?: string }) => void;
  onBranchChange?: (messageId: string, nextIndex: number) => void;
  branchSwitchDisabled?: boolean;
  onContinue?: (messageId: string) => void;
  onDelete?: (messageId: string) => void;
  /** run-level busy: composer shows Stop, follow-ups hide while streaming */
  streaming?: boolean;
  /** user bubble face: "neutral" warm paper grey (default) or "accent" soft amber */
  userBubbleTone?: BubbleTone;
  /** composer behavior for starters and follow-ups (default "fill": fill into composer for review) */
  starterSelectBehavior?: "fill" | "send";
  followUpSelectBehavior?: "fill" | "send";
  followUpVariant?: "stack" | "chips";
  thinkStreamingDisplay?: "expanded" | "latest-line";
  collapseProcessOnSettle?: boolean;
  editMode?: "inline" | "dialog";
  /** allow Stop + Send side by side while busy (input non-empty); default true */
  allowSendWhileBusy?: boolean;
  onAlternateSend?: (text: string, attachments?: readonly ChatAttachment[]) => void;
  /** empty-state starter cards (falls back to suggestions when omitted) */
  starters?: Array<string | PromptStarterItem>;
  /** follow-up suggestions below the thread when idle */
  suggestions?: Array<string | PromptStarterItem>;
  /** custom welcome hero above empty-state starters */
  welcome?: ReactNode;
  /** transcript-only mode: no composer, edit/regenerate/feedback/retry hidden */
  readOnly?: boolean;
  title?: string;
  subtitle?: string;
  header?: ReactNode | false;
  labels?: ChatConversationLabels;
  value?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  renderMarkdown?: (text: string, ctx: { streaming: boolean; settled: boolean; messageId: string }) => ReactNode;
  renderToolBody?: (item: ChatToolItem) => ReactNode;
  renderRow?: (ctx: {
    message: ChatConversationMessage;
    defaultRow: ReactNode;
    streaming: boolean;
    readOnly: boolean;
  }) => ReactNode;
  renderDivider?: (message: ChatConversationMessage, prev: ChatConversationMessage | undefined) => ReactNode;
  /** composer attachment strip and picker bridge */
  attachments?: readonly ChatAttachment[];
  /** Required for remove X buttons to appear on controlled composer `attachments` (also bound to Backspace on empty draft) */
  onRemoveAttachment?: (item: ChatAttachment, index: number) => void;
  onAttach?: () => void;
  sendWhileUploading?: boolean;
  composerTopAddons?: ReactNode;
  /** queued follow-ups shown in a paper tray docked above the composer */
  queue?: readonly ChatQueueTrayItem[];
  onQueueSendNow?: (id: string) => void;
  onQueueEdit?: (id: string) => void;
  onQueueRemove?: (id: string) => void;
  queuePendingIds?: readonly string[];
  /** pending human-in-the-loop approvals; visually replaces (never unmounts) the composer */
  interventions?: readonly ChatInterventionItem[];
  onInterventionSubmit?: (payload: {
    item: ChatInterventionItem;
    choice: ChatInterventionChoice;
    reason?: string;
  }) => void;
  onInterventionApproveBatch?: (itemIds: readonly string[]) => void;
  onInterventionStop?: () => void;
  interventionBusy?: boolean;
  /** task list progress tray */
  todos?: readonly ChatTodoItem[];
  /** live run status optical-glass lens above the docked trays */
  runStatus?: RunStatusStripProps;
  /** context usage meter (rendered as a compact ring gauge trigger + list popover) */
  contextMeter?: ContextMeterProps | ReactNode;
  /** rich markdown composer on TipTap with top format toolbar (default true; lazy-loaded) */
  composerRichText?: boolean;
  /** show the top format toolbar when composerRichText is on (default true) */
  composerFormatToolbar?: boolean;
  /** bottom-left composer tool toggles (web search, thinking, etc.) */
  composerTools?: readonly ComposerToolItem[];
  /** bottom-left composer model selector */
  composerModel?: ComposerModelSelector;
  /** bottom-left "+" popover menu items */
  composerPlusMenuItems?: readonly ChatAction[];
  /** Extra host menu items appended to assistant overflow menus (before delete) */
  extraMenuItems?: readonly ChatAction[];
  className?: string;
  /** tailwind max-w-* class for the centered reading column (default "max-w-3xl") */
  measureClassName?: string;
}

/** Default lazy Streamdown renderer with inline [n] citation chips wired to citations. */
function ChatMarkdownView(props: {
  text: string;
  streaming: boolean;
  settled: boolean;
  tone?: "answer" | "narration";
  citations?: readonly ChatConversationCitation[];
  onCitationClick?: (citation: ChatConversationCitation, ctx?: { claim?: string }) => void;
}) {
  const markdownComponents = useMemo(() => {
    const byN = new Map<number, ChatConversationCitation>();
    (props.citations ?? []).forEach((citation, index) => {
      const key = citation.n ?? index + 1;
      if (!byN.has(key)) byN.set(key, citation);
    });
    const onOpen = props.onCitationClick;
    return {
      a: (anchorProps: Record<string, unknown>): ReactNode => {
        const href = typeof anchorProps.href === "string" ? anchorProps.href : undefined;
        if (href?.startsWith("#cite-")) {
          const n = Number(href.slice("#cite-".length));
          if (Number.isInteger(n) && n > 0) {
            const citation = byN.get(n);
            return (
              <Citation
                className={citation ? (onOpen ? "mx-0.5" : "mx-0.5 no-underline") : "mx-0.5"}
                href={!onOpen && citation ? citation.url : undefined}
                n={n}
                onClick={
                  onOpen && citation
                    ? (event) => {
                        onOpen(citation, { claim: citationClaimContext(event.currentTarget) });
                      }
                    : undefined
                }
                preview={
                  citation
                    ? {
                        title: citation.title,
                        url: citation.url,
                        domain: citation.domain,
                        favicon: citation.favicon,
                        snippet: citation.snippet,
                        page: citation.page,
                      }
                    : undefined
                }
              />
            );
          }
        }
        const isHttp = isExternalHttpHref(href);
        return (
          <a
            className={CHAT_INLINE_LINK}
            href={href}
            rel={isHttp ? "noreferrer noopener" : undefined}
            target={isHttp ? "_blank" : undefined}
          >
            {anchorProps.children as ReactNode}
          </a>
        );
      },
    };
  }, [props.citations, props.onCitationClick]);

  const linked = useMemo(() => linkifyCitations(props.text, props.citations ?? []), [props.text, props.citations]);

  return (
    <Suspense fallback={<div className="whitespace-pre-wrap leading-relaxed">{props.text}</div>}>
      <LazyStreamdown
        className={
          props.tone === "narration"
            ? "font-sans text-control leading-relaxed text-ink-2 [&_p]:my-1 [&_p]:text-control [&_p]:text-ink-2"
            : "font-sans text-base leading-relaxed text-ink"
        }
        components={markdownComponents}
        content={linked}
        settled={props.settled}
      />
    </Suspense>
  );
}

function isContextMeterProps(value: unknown): value is ContextMeterProps {
  return typeof value === "object" && value !== null && "used" in value && "max" in value;
}

/** Drop-in controlled ChatBot panel on paper/ink/glass tokens: optional
 *  ChatHeader, tail-following ChatList, ordered blocks with process folding or
 *  classic reasoning/tools/content fields, sibling BranchPager, ChatMessageFooter
 *  with regenerate presets & suggestion header, inline or modal editing, citations with hover previews, and a composer dock
 *  with queue / todo / intervention trays and run-status glass lens. */
export function ChatConversation({
  messages,
  onSend,
  onStop,
  onRegenerate,
  onRetry,
  onPrint,
  onEdit,
  onSaveCopy,
  onFeedback,
  onCitationClick,
  onBranchChange,
  branchSwitchDisabled = false,
  onContinue,
  onDelete,
  streaming = false,
  userBubbleTone = "neutral",
  starterSelectBehavior = "fill",
  followUpSelectBehavior = "fill",
  followUpVariant = "stack",
  thinkStreamingDisplay = "latest-line",
  collapseProcessOnSettle = true,
  editMode = "inline",
  allowSendWhileBusy = true,
  onAlternateSend,
  starters,
  suggestions,
  welcome,
  readOnly = false,
  title,
  subtitle,
  header,
  labels,
  value,
  onValueChange,
  placeholder,
  renderMarkdown,
  renderToolBody,
  renderRow,
  renderDivider,
  attachments,
  onRemoveAttachment,
  onAttach,
  sendWhileUploading = false,
  composerTopAddons,
  queue,
  onQueueSendNow,
  onQueueEdit,
  onQueueRemove,
  queuePendingIds,
  interventions,
  onInterventionSubmit,
  onInterventionApproveBatch,
  onInterventionStop,
  interventionBusy = false,
  todos,
  runStatus,
  contextMeter,
  composerRichText = true,
  composerFormatToolbar = true,
  composerTools,
  composerModel,
  composerPlusMenuItems,
  extraMenuItems,
  className,
  measureClassName = "max-w-3xl",
}: ChatConversationProps) {
  const t = useZjT();
  const [internalValue, setInternalValue] = useState("");
  const composerValue = value !== undefined ? value : internalValue;
  const composerInputRef = useRef<HTMLTextAreaElement | HTMLDivElement | null>(null);

  const lastAssistantId = messages.reduce<string | null>((acc, m) => (m.role === "assistant" ? m.id : acc), null);
  const lastUserId = messages.reduce<string | null>((acc, m) => (m.role === "user" ? m.id : acc), null);
  const byId = useMemo(() => new Map(messages.map((message) => [message.id, message] as const)), [messages]);

  const handleValueChange = (next: string) => {
    if (value === undefined) setInternalValue(next);
    onValueChange?.(next);
  };
  const focusComposer = () => {
    composerInputRef.current?.focus({ preventScroll: false });
  };
  const handleSendText = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || streaming || !onSend) return;
    onSend(trimmed);
  };
  const handleStarterPrompt = (prompt: string, behavior: "fill" | "send") => {
    if (readOnly || streaming) return;
    if (behavior === "send") {
      handleSendText(prompt);
      return;
    }
    handleValueChange(prompt);
    focusComposer();
  };

  const handleComposerSend = (alternate: boolean) => {
    const text = composerValue.trim();
    const files = attachments ?? [];
    if ((!text && files.length === 0) || !onSend) return;
    if (streaming && !allowSendWhileBusy) return;
    if (alternate && onAlternateSend) {
      if (files.length > 0) onAlternateSend(text, files);
      else onAlternateSend(text);
    } else if (files.length > 0) {
      onSend(text, files);
    } else {
      onSend(text);
    }
    if (value === undefined) setInternalValue("");
    onValueChange?.("");
  };

  const renderBody = useCallback(
    (
      text: string,
      ctx: {
        streaming: boolean;
        settled: boolean;
        key: string;
        tone?: "answer" | "narration";
        citations?: readonly ChatConversationCitation[];
      },
    ) => {
      if (renderMarkdown) {
        return renderMarkdown(text, { streaming: ctx.streaming, settled: ctx.settled, messageId: ctx.key });
      }
      return (
        <ChatMarkdownView
          citations={ctx.citations}
          onCitationClick={onCitationClick}
          settled={ctx.settled}
          streaming={ctx.streaming}
          text={text}
          tone={ctx.tone}
        />
      );
    },
    [renderMarkdown, onCitationClick],
  );

  const starterItems = starters ?? suggestions;
  const emptyNode = (
    <div className="flex min-h-full flex-col items-center justify-center gap-5 py-8">
      {welcome !== undefined ? (
        <div className="w-full">{welcome}</div>
      ) : (
        <span aria-hidden="true" className={cn(ICON_TILE_SOFT, "size-12")}>
          <MessageSquare className="size-5" />
        </span>
      )}
      {starterItems && starterItems.length > 0 ? (
        <PromptStarters
          className="w-full"
          disabled={readOnly || streaming}
          items={starterItems}
          onSelect={(prompt) => handleStarterPrompt(prompt, starterSelectBehavior)}
        />
      ) : welcome === undefined ? (
        <p className="text-center text-xs text-ink-3">{placeholder ?? t("chat.composerPlaceholder")}</p>
      ) : null}
    </div>
  );

  const pickFollowUp = (picked: string, ...rest: unknown[]) => {
    const list = suggestions ?? [];
    const rawIndex = typeof rest[0] === "number" ? rest[0] : undefined;
    const index =
      rawIndex !== undefined && rawIndex >= 0 && rawIndex < list.length
        ? rawIndex
        : list.findIndex((item) => (typeof item === "string" ? item : item.title) === picked);
    const original = index >= 0 ? list[index] : undefined;
    const prompt = original ? (typeof original === "string" ? original : (original.prompt ?? original.title)) : picked;
    handleStarterPrompt(prompt, followUpSelectBehavior);
  };
  const followUpNode =
    !streaming && !readOnly && suggestions && suggestions.length > 0 ? (
      <FollowUp
        className="pt-2"
        onPick={pickFollowUp}
        questions={suggestions.map((item) => (typeof item === "string" ? item : item.title))}
        title={followUpVariant === "stack" ? t("chat.followUpTitle") : undefined}
        variant={followUpVariant === "chips" ? "chips" : "list"}
      />
    ) : undefined;

  const pendingInterventions = !readOnly && interventions && interventions.length > 0;
  const hasQueue = Boolean(queue && queue.length > 0);
  const hasTodos = Boolean(todos && todos.length > 0);
  let paperTrayIdx = 0;
  const paperTrayStack =
    hasQueue || hasTodos ? (
      <div className="flex min-w-0 flex-col">
        {hasQueue ? (
          <ChatQueueTray
            attachedTop={paperTrayIdx++ > 0}
            items={queue ?? []}
            onEdit={onQueueEdit}
            onRemove={onQueueRemove}
            onSendNow={onQueueSendNow}
            pendingIds={queuePendingIds}
            readOnly={readOnly}
          />
        ) : null}
        {hasTodos ? (
          <ChatTodoProgress attachedTop={paperTrayIdx++ > 0} generating={streaming} items={todos ?? []} />
        ) : null}
      </div>
    ) : undefined;

  const contextMeterNode = contextMeter ? (
    isContextMeterProps(contextMeter) ? (
      <ContextMeterButton meter={contextMeter} />
    ) : (
      contextMeter
    )
  ) : undefined;

  return (
    <div className={cn("flex h-full min-h-0 flex-col bg-bg text-ink", className)}>
      {header === false ? null : header !== undefined ? (
        header
      ) : title !== undefined || subtitle !== undefined ? (
        <ChatHeader subtitle={subtitle} title={title} />
      ) : null}
      <ChatList
        active={streaming || messages.some((m) => m.streaming === true)}
        className="min-h-60 flex-1"
        contentClassName={cn("mx-auto w-full gap-6 px-4 py-5", measureClassName)}
        empty={emptyNode}
        entries={messages}
        footer={followUpNode}
        renderEntry={(entry, index) => {
          const message = byId.get(entry.id);
          if (!message) return null;
          const prev = index > 0 ? messages[index - 1] : undefined;
          const defaultRow = (
            <ConversationMessageRow
              branchSwitchDisabled={branchSwitchDisabled}
              collapseProcessOnSettle={collapseProcessOnSettle}
              editMode={editMode}
              extraMenuItems={extraMenuItems}
              isLastAssistant={message.id === lastAssistantId}
              isLastUser={message.id === lastUserId}
              labels={labels}
              message={message}
              onBranchChange={onBranchChange}
              onContinue={onContinue}
              onCitationClick={onCitationClick}
              onDelete={onDelete}
              onEdit={onEdit}
              onFeedback={onFeedback}
              onRegenerate={onRegenerate}
              onRetry={onRetry}
              onPrint={onPrint}
              onAttach={onAttach}
              onSaveCopy={onSaveCopy}
              readOnly={readOnly}
              renderBody={renderBody}
              renderToolBody={renderToolBody}
              runStreaming={streaming}
              thinkStreamingDisplay={thinkStreamingDisplay}
              userBubbleTone={userBubbleTone}
            />
          );
          return (
            <div className="min-w-0 motion-safe:animate-fade-up" key={message.id}>
              {renderDivider ? renderDivider(message, prev) : null}
              {renderRow
                ? renderRow({
                    defaultRow,
                    message,
                    readOnly,
                    streaming: message.streaming ?? (streaming && message.id === lastAssistantId),
                  })
                : defaultRow}
            </div>
          );
        }}
      />
      {readOnly ? (
        <div className="shrink-0 border-t border-line px-4 py-2.5 text-center text-xs text-ink-3">
          {labels?.readOnly ?? t("chat.readOnly")}
        </div>
      ) : (
        <div className="shrink-0 px-4 pt-2 pb-4">
          <div className={cn("mx-auto w-full", measureClassName)}>
            {runStatus ? (
              <div className="mb-2 flex justify-start">
                <RunStatusStrip {...runStatus} live={runStatus.live ?? streaming} />
              </div>
            ) : null}
            {pendingInterventions ? (
              <ChatInterventionBar
                busy={interventionBusy}
                className="max-h-60 rounded-card border-b shadow-card"
                items={interventions}
                onApproveBatch={onInterventionApproveBatch}
                onStop={onInterventionStop ?? onStop}
                onSubmit={onInterventionSubmit}
              />
            ) : null}
            <div className={pendingInterventions ? "hidden" : undefined}>
              <Composer
                above={paperTrayStack}
                allowSendWhileBusy={allowSendWhileBusy}
                attachments={attachments}
                busy={streaming}
                inputRef={composerInputRef}
                model={composerModel}
                plusMenuItems={composerPlusMenuItems}
                richText={composerRichText}
                toolbar={composerFormatToolbar}
                tools={composerTools}
                onAttach={onAttach}
                onRemoveAttachment={onRemoveAttachment}
                onSend={(options) => handleComposerSend(options?.alternate === true)}
                onStop={onStop}
                onValueChange={handleValueChange}
                placeholder={placeholder ?? t("chat.composerPlaceholder")}
                sendWhileUploading={sendWhileUploading}
                status={contextMeterNode}
                topAddons={composerTopAddons}
                value={composerValue}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
