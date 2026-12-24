import { Check, Copy, ExternalLink, MessageSquare, Pencil, RotateCcw, ThumbsDown, ThumbsUp } from "lucide-react";
import { lazy, memo, type ReactNode, Suspense, useState } from "react";

import { Button } from "../atoms/Button/index.ts";
import { useCopy } from "../hooks/useCopy.ts";
import { useZjT } from "../i18n/index.ts";
import { CITE_CHIP, CITE_CHIP_HOVER, cn, ICON_TILE_SOFT, INPUT, INPUT_IDLE } from "../styles/index.ts";
import { type ChatAction, ChatActions } from "./ChatActions.tsx";
import { type ChatAttachment, ChatAttachments } from "./ChatAttachments.tsx";
import { ChatHeader } from "./ChatHeader.tsx";
import { ChatList } from "./ChatList.tsx";
import { ChatMessage } from "./ChatMessage.tsx";
import { type ChatToolItem, ChatToolList } from "./ChatToolList.tsx";
import { Composer } from "./Composer.tsx";
import { LoadingDots } from "./LoadingDots.tsx";
import { type PromptStarterItem, PromptStarters } from "./PromptStarters.tsx";
import { ThinkBlock } from "./ThinkBlock.tsx";

/** Lazily loaded so static `./chat` never pulls markdown/shiki code. */
const LazyStreamdown = lazy(() =>
  import("../markdown/Streamdown.tsx").then((module) => ({ default: module.Streamdown })),
);

export interface ChatConversationCitation {
  n?: number;
  title: string;
  url?: string;
}

export interface ChatConversationMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  reasoning?: string;
  reasoningDuration?: string;
  streaming?: boolean;
  /** present (even "") marks a partial / interrupted answer */
  error?: string;
  createdAt?: string | number;
  attachments?: ChatAttachment[];
  tools?: ChatToolItem[];
  citations?: ChatConversationCitation[];
  /** optional controlled feedback value (falls back to internal state) */
  feedback?: "up" | "down" | null;
}

export interface ChatConversationLabels {
  copy?: string;
  regenerate?: string;
  edit?: string;
  save?: string;
  cancelEdit?: string;
  like?: string;
  dislike?: string;
  retry?: string;
  partialError?: string;
  citations?: string;
  readOnly?: string;
}

export interface ChatConversationProps {
  messages: readonly ChatConversationMessage[];
  onSend?: (text: string) => void;
  onStop?: () => void;
  onRegenerate?: (messageId: string) => void;
  /** optional dedicated partial-retry handler (onRegenerate is preferred when both given) */
  onRetry?: (messageId: string) => void;
  onEdit?: (messageId: string, nextText: string) => void;
  onFeedback?: (messageId: string, value: "up" | "down" | null) => void;
  onCitationClick?: (citation: ChatConversationCitation) => void;
  /** run-level busy: composer morphs to Stop, follow-ups hide while streaming */
  streaming?: boolean;
  /** empty-state starter cards (falls back to suggestions when omitted) */
  starters?: Array<string | PromptStarterItem>;
  /** follow-up suggestion chips below the thread when idle */
  suggestions?: Array<string | PromptStarterItem>;
  /** transcript-only mode: no composer, edit/regenerate/feedback/retry hidden */
  readOnly?: boolean;
  title?: string;
  subtitle?: string;
  /** custom header node; false forces no header. Default renders ChatHeader
   *  only when title or subtitle is provided (clean chromeless embeds). */
  header?: ReactNode | false;
  labels?: ChatConversationLabels;
  /** controlled composer text pass-through (uncontrolled when omitted) */
  value?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  renderMarkdown?: (text: string, ctx: { streaming: boolean; settled: boolean; messageId: string }) => ReactNode;
  className?: string;
  /** tailwind max-w-* class for the centered reading column (default "max-w-3xl") */
  measureClassName?: string;
}

interface ConversationRowProps {
  message: ChatConversationMessage;
  isLastAssistant: boolean;
  runStreaming: boolean;
  readOnly: boolean;
  labels?: ChatConversationLabels;
  renderMarkdown?: ChatConversationProps["renderMarkdown"];
  onRegenerate?: (messageId: string) => void;
  onRetry?: (messageId: string) => void;
  onEdit?: (messageId: string, nextText: string) => void;
  onFeedback?: (messageId: string, value: "up" | "down" | null) => void;
  onCitationClick?: (citation: ChatConversationCitation) => void;
}

const ConversationMessageRow = memo(function ConversationMessageRow({
  message,
  isLastAssistant,
  runStreaming,
  readOnly,
  labels,
  renderMarkdown,
  onRegenerate,
  onRetry,
  onEdit,
  onFeedback,
  onCitationClick,
}: ConversationRowProps) {
  const t = useZjT();
  const { copied, copy } = useCopy();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(message.content);
  const [feedbackState, setFeedbackState] = useState<"up" | "down" | null | undefined>(undefined);

  const feedback = feedbackState !== undefined ? feedbackState : (message.feedback ?? null);
  const isAssistant = message.role === "assistant";
  const isMsgStreaming = message.streaming ?? (runStreaming && isLastAssistant && isAssistant);
  const retryHandler = onRegenerate ?? onRetry;

  if (message.role === "system") {
    return (
      <div className="py-1 text-center text-xs text-ink-3" dir="auto">
        {message.content}
      </div>
    );
  }

  const startEdit = () => {
    setDraft(message.content);
    setEditing(true);
  };
  const commitEdit = () => {
    const next = draft.trim();
    if (!next) return;
    onEdit?.(message.id, next);
    setEditing(false);
  };
  const chooseFeedback = (value: "up" | "down") => {
    const next = feedback === value ? null : value;
    setFeedbackState(next);
    onFeedback?.(message.id, next);
  };

  const editBlock = (
    <div className="flex w-full min-w-0 flex-col gap-2">
      <textarea
        aria-label={labels?.edit ?? t("chat.editMessage")}
        className={cn(INPUT, INPUT_IDLE, "min-h-20 w-full py-2 leading-relaxed text-control")}
        onChange={(event) => setDraft(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            setEditing(false);
          }
        }}
        rows={3}
        value={draft}
      />
      <div className="flex items-center justify-end gap-2">
        <Button className="h-8 px-3 text-control" variant="ghost" onClick={() => setEditing(false)}>
          {labels?.cancelEdit ?? t("chat.cancelEdit")}
        </Button>
        <Button className="h-8 px-3 text-control" disabled={!draft.trim()} variant="primary" onClick={commitEdit}>
          {labels?.save ?? t("chat.save")}
        </Button>
      </div>
    </div>
  );

  if (!isAssistant) {
    const userActions: ChatAction[] = [
      {
        key: "copy",
        label: copied ? t("copy.copied") : (labels?.copy ?? t("chat.copyMessage")),
        icon: copied ? (
          <Check aria-hidden="true" className="size-3.5" />
        ) : (
          <Copy aria-hidden="true" className="size-3.5" />
        ),
        onClick: () => {
          void copy(message.content);
        },
      },
    ];
    if (onEdit && !readOnly) {
      userActions.push({
        key: "edit",
        label: labels?.edit ?? t("chat.editMessage"),
        icon: <Pencil aria-hidden="true" className="size-3.5" />,
        onClick: startEdit,
      });
    }
    return (
      <ChatMessage
        actions={editing ? undefined : <ChatActions items={userActions} visibleCount={userActions.length} />}
        bodyClassName={editing ? "w-full max-w-lg" : undefined}
        placement="end"
        tone="accent"
        variant={editing ? "plain" : "bubble"}
      >
        {editing ? (
          editBlock
        ) : (
          <>
            {message.attachments && message.attachments.length > 0 ? (
              <ChatAttachments items={message.attachments} />
            ) : null}
            <div className="whitespace-pre-wrap" dir="auto">
              {message.content}
            </div>
          </>
        )}
      </ChatMessage>
    );
  }

  const assistantActions: ChatAction[] = [
    {
      key: "copy",
      label: copied ? t("copy.copied") : (labels?.copy ?? t("chat.copyMessage")),
      icon: copied ? (
        <Check aria-hidden="true" className="size-3.5" />
      ) : (
        <Copy aria-hidden="true" className="size-3.5" />
      ),
      onClick: () => {
        void copy(message.content);
      },
    },
  ];
  if (onRegenerate && !readOnly) {
    assistantActions.push({
      key: "regenerate",
      label: labels?.regenerate ?? t("chat.regenerate"),
      icon: <RotateCcw aria-hidden="true" className="size-3.5" />,
      onClick: () => onRegenerate(message.id),
    });
  }
  if (onFeedback && !readOnly) {
    assistantActions.push(
      {
        key: "like",
        label: labels?.like ?? t("chat.like"),
        icon: <ThumbsUp aria-hidden="true" className="size-3.5" />,
        active: feedback === "up",
        onClick: () => chooseFeedback("up"),
      },
      {
        key: "dislike",
        label: labels?.dislike ?? t("chat.dislike"),
        icon: <ThumbsDown aria-hidden="true" className="size-3.5" />,
        active: feedback === "down",
        onClick: () => chooseFeedback("down"),
      },
    );
  }
  if (onEdit && !readOnly) {
    assistantActions.push({
      key: "edit",
      label: labels?.edit ?? t("chat.editMessage"),
      icon: <Pencil aria-hidden="true" className="size-3.5" />,
      onClick: startEdit,
    });
  }

  const citationsLabel = labels?.citations ?? t("chat.citations");

  return (
    <ChatMessage
      actions={
        editing || assistantActions.length === 0 ? undefined : (
          <ChatActions items={assistantActions} visibleCount={assistantActions.length} />
        )
      }
      placement="start"
      variant="plain"
    >
      {message.reasoning ? (
        <ThinkBlock
          className="mb-2"
          duration={message.reasoningDuration}
          settled={!isMsgStreaming}
          streaming={isMsgStreaming}
          text={message.reasoning}
        />
      ) : null}
      {message.tools && message.tools.length > 0 ? <ChatToolList className="mb-2" items={message.tools} /> : null}
      {editing ? editBlock : null}
      {!editing && message.content ? (
        renderMarkdown ? (
          renderMarkdown(message.content, {
            streaming: isMsgStreaming,
            settled: !isMsgStreaming,
            messageId: message.id,
          })
        ) : (
          <Suspense fallback={<div className="whitespace-pre-wrap leading-relaxed">{message.content}</div>}>
            <LazyStreamdown
              className="prose text-base leading-relaxed text-ink"
              content={message.content}
              settled={!isMsgStreaming}
            />
          </Suspense>
        )
      ) : null}
      {!editing && isMsgStreaming && !message.content ? (
        <div className="py-1">
          <LoadingDots />
        </div>
      ) : null}
      {message.error !== undefined ? (
        <div
          className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-field bg-danger-soft px-3 py-2 text-xs text-danger"
          role="status"
        >
          <span className="min-w-0 flex-1" dir="auto">
            {message.error || (labels?.partialError ?? t("chat.partialError"))}
          </span>
          {!readOnly && retryHandler ? (
            <Button className="h-8 px-3 text-control" variant="outline" onClick={() => retryHandler(message.id)}>
              <RotateCcw aria-hidden="true" className="size-3.5" />
              {labels?.retry ?? t("chat.retry")}
            </Button>
          ) : null}
        </div>
      ) : null}
      {message.citations && message.citations.length > 0 ? (
        <div aria-label={citationsLabel} className="mt-3 flex flex-wrap items-center gap-1.5">
          <span className="me-1 text-xs text-ink-3">{citationsLabel}</span>
          {message.citations.map((citation) => {
            const pillClass = cn(CITE_CHIP, CITE_CHIP_HOVER, "mx-0 h-6 gap-1 rounded-full px-2.5 py-0.5");
            const inner = (
              <>
                {citation.n !== undefined ? <span className="font-mono">{citation.n}</span> : null}
                <span className="max-w-56 truncate">{citation.title}</span>
                {citation.url && !onCitationClick ? (
                  <ExternalLink aria-hidden="true" className="size-3 shrink-0" />
                ) : null}
              </>
            );
            if (onCitationClick) {
              return (
                <button
                  className={pillClass}
                  key={`${citation.n ?? "c"}-${citation.title}`}
                  type="button"
                  onClick={() => onCitationClick(citation)}
                >
                  {inner}
                </button>
              );
            }
            if (citation.url) {
              return (
                <a
                  className={pillClass}
                  href={citation.url}
                  key={`${citation.n ?? "c"}-${citation.title}`}
                  rel="noreferrer noopener"
                  target="_blank"
                >
                  {inner}
                </a>
              );
            }
            return (
              <span className={cn(pillClass, "cursor-default")} key={`${citation.n ?? "c"}-${citation.title}`}>
                {inner}
              </span>
            );
          })}
        </div>
      ) : null}
    </ChatMessage>
  );
});

/** Drop-in controlled ChatBot panel: optional ChatHeader, tail-following
 *  ChatList reading column (empty PromptStarters state or message rows with
 *  bubbles / plain assistant prose, ThinkBlock, ChatToolList, lazy
 *  Streamdown default renderer, partial-error retry, citations, message
 *  actions) + follow-up chips + Composer (or a read-only bar). Header
 *  renders when `header` node or `title`/`subtitle` is given (`header={false}`
 *  forces none). */
export function ChatConversation({
  messages,
  onSend,
  onStop,
  onRegenerate,
  onRetry,
  onEdit,
  onFeedback,
  onCitationClick,
  streaming = false,
  starters,
  suggestions,
  readOnly = false,
  title,
  subtitle,
  header,
  labels,
  value,
  onValueChange,
  placeholder,
  renderMarkdown,
  className,
  measureClassName = "max-w-3xl",
}: ChatConversationProps) {
  const t = useZjT();
  const [internalValue, setInternalValue] = useState("");
  const composerValue = value !== undefined ? value : internalValue;
  const lastAssistantId = messages.reduce<string | null>((acc, m) => (m.role === "assistant" ? m.id : acc), null);
  const byId = new Map(messages.map((message) => [message.id, message] as const));

  const handleValueChange = (next: string) => {
    if (value === undefined) setInternalValue(next);
    onValueChange?.(next);
  };
  const handleSendText = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || streaming || !onSend) return;
    onSend(trimmed);
  };
  const handleComposerSend = () => {
    const text = composerValue.trim();
    if (!text || streaming || !onSend) return;
    onSend(text);
    if (value === undefined) setInternalValue("");
    onValueChange?.("");
  };

  const starterItems = starters ?? suggestions;
  const emptyNode = (
    <div className="flex min-h-full flex-col items-center justify-center gap-5 py-8">
      <span aria-hidden="true" className={cn(ICON_TILE_SOFT, "size-12")}>
        <MessageSquare className="size-5" />
      </span>
      {starterItems && starterItems.length > 0 ? (
        <PromptStarters
          className="w-full"
          disabled={readOnly || streaming}
          items={starterItems}
          onSelect={(prompt) => handleSendText(prompt)}
        />
      ) : (
        <p className="text-center text-xs text-ink-3">{placeholder ?? t("chat.composerPlaceholder")}</p>
      )}
    </div>
  );

  const followUpNode =
    !streaming && !readOnly && suggestions && suggestions.length > 0 ? (
      <PromptStarters
        className="pt-1"
        items={suggestions}
        title={null}
        variant="chips"
        onSelect={(prompt) => handleSendText(prompt)}
      />
    ) : undefined;

  return (
    <div className={cn("flex h-full min-h-0 flex-col bg-bg text-ink", className)}>
      {header === false ? null : header !== undefined ? (
        header
      ) : title !== undefined || subtitle !== undefined ? (
        <ChatHeader subtitle={subtitle} title={title ?? t("chat.sessions")} />
      ) : null}
      <ChatList
        active={messages.length > 0}
        className="flex-1"
        contentClassName={cn("mx-auto w-full gap-5 px-4 py-5", measureClassName)}
        empty={emptyNode}
        entries={messages}
        footer={followUpNode}
        renderEntry={(entry) => {
          const message = byId.get(entry.id);
          if (!message) return null;
          return (
            <ConversationMessageRow
              key={message.id}
              isLastAssistant={message.id === lastAssistantId}
              labels={labels}
              message={message}
              onCitationClick={onCitationClick}
              onEdit={onEdit}
              onFeedback={onFeedback}
              onRegenerate={onRegenerate}
              onRetry={onRetry}
              readOnly={readOnly}
              renderMarkdown={renderMarkdown}
              runStreaming={streaming}
            />
          );
        }}
      />
      {readOnly ? (
        <div className="shrink-0 border-t border-line px-4 py-2.5 text-center text-xs text-ink-3">
          {labels?.readOnly ?? t("chat.readOnly")}
        </div>
      ) : (
        <div className="shrink-0 border-t border-line px-4 pt-3 pb-4">
          <div className={cn("mx-auto w-full", measureClassName)}>
            <Composer
              busy={streaming}
              onSend={handleComposerSend}
              onStop={onStop}
              onValueChange={handleValueChange}
              placeholder={placeholder ?? t("chat.composerPlaceholder")}
              sendDisabled={!composerValue.trim() || !onSend}
              value={composerValue}
            />
          </div>
        </div>
      )}
    </div>
  );
}
