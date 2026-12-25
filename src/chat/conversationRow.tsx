import { Check, Copy, Pencil, Trash2, X } from "lucide-react";
import { lazy, memo, type ReactNode, Suspense, useEffect, useState } from "react";

import { Button } from "../atoms/Button/index.ts";
import { IconButton } from "../atoms/IconButton/index.ts";
import { CopyButton } from "../elements/CopyButton/index.ts";
import { Tooltip } from "../elements/Tooltip/index.ts";
import { useZjT } from "../i18n/index.ts";
import { BranchPager } from "./BranchPager/index.ts";
import type { BubbleTone } from "./Bubble.tsx";
import { type ChatAction, ChatActions } from "./ChatActions.tsx";
import { type ChatAttachment, ChatAttachments } from "./ChatAttachments.tsx";
import { ChatMessage } from "./ChatMessage.tsx";
import { ChatMessageFooter } from "./ChatMessageFooter/index.ts";
import { type ChatToolItem, ChatToolList } from "./ChatToolList.tsx";
import { Composer } from "./Composer.tsx";
import { ChatProcessView } from "./conversationBlocks.tsx";
import { LoadingDots } from "./LoadingDots.tsx";
import { MessageEditDialog } from "./MessageEditDialog/index.ts";
import { ThinkBlock } from "./ThinkBlock.tsx";
import type { ChatConversationCitation, ChatConversationLabels, ChatConversationMessage } from "./types.ts";

/** Lazily loaded TipTap markdown editor for dialog editing — static ./chat stays TipTap-free. */
const LazyChatComposerEditor = lazy(() =>
  import("../editor/ChatComposerEditor.tsx").then((m) => ({ default: m.ChatComposerEditor })),
);

function DialogEditorSlot(props: {
  value: string;
  onChange: (next: string) => void;
  onReady: (ready: boolean) => void;
  autoFocus: boolean;
  label: string;
}) {
  useEffect(() => {
    props.onReady(true);
    return () => props.onReady(false);
  }, [props.onReady]);

  return (
    <Suspense fallback={<div className="min-h-24 whitespace-pre-wrap text-sm text-ink-3">{props.value}</div>}>
      <LazyChatComposerEditor
        autoFocus={props.autoFocus}
        label={props.label}
        maxHeight="22rem"
        onChange={props.onChange}
        toolbar
        value={props.value}
      />
    </Suspense>
  );
}

export interface ConversationMessageRowProps {
  message: ChatConversationMessage;
  isLastAssistant: boolean;
  isLastUser?: boolean;
  runStreaming: boolean;
  readOnly: boolean;
  labels?: ChatConversationLabels;
  userBubbleTone?: BubbleTone;
  actionsReveal?: "hover" | "always";
  renderBody: (
    text: string,
    ctx: {
      streaming: boolean;
      settled: boolean;
      key: string;
      tone?: "answer" | "narration";
      citations?: readonly ChatConversationCitation[];
    },
  ) => ReactNode;
  renderToolBody?: (item: ChatToolItem) => ReactNode;
  thinkStreamingDisplay?: "expanded" | "latest-line";
  collapseProcessOnSettle?: boolean;
  branchSwitchDisabled?: boolean;
  editMode?: "inline" | "dialog";
  onRegenerate?: (messageId: string, instruction?: string) => void;
  onRetry?: (messageId: string) => void;
  onPrint?: (messageId: string) => void;
  /** Host attachment picker for inline message edit */
  onAttach?: () => void;
  onEdit?: (messageId: string, nextText: string, options?: { fork?: boolean }) => void;
  onSaveCopy?: (messageId: string, nextText: string) => void;
  onFeedback?: (messageId: string, value: "up" | "down" | null) => void;
  onCitationClick?: (citation: ChatConversationCitation, ctx?: { claim?: string }) => void;
  onBranchChange?: (messageId: string, nextIndex: number) => void;
  onContinue?: (messageId: string) => void;
  onDelete?: (messageId: string) => void;
}

function formatTimeLabel(value: string | number | undefined): string | undefined {
  if (value === undefined) return undefined;
  if (typeof value === "string") {
    const asNum = Number(value);
    if (!Number.isFinite(asNum) || value.trim() === "") return value;
    value = asNum;
  }
  try {
    return new Intl.DateTimeFormat(undefined, { hour: "2-digit", minute: "2-digit" }).format(new Date(value));
  } catch {
    return String(value);
  }
}

/** One conversation turn row. Content children hold ONLY prose/blocks; action
 *  bars ride ChatMessage's dedicated `actions` slot BELOW the bubble and
 *  auxiliary meta (citations, errors) rides `belowMessage` outside prose. */
export const ConversationMessageRow = memo(function ConversationMessageRow({
  message,
  isLastAssistant,
  isLastUser = false,
  runStreaming,
  readOnly,
  labels,
  userBubbleTone = "neutral",
  actionsReveal = "hover",
  renderBody,
  renderToolBody,
  thinkStreamingDisplay = "latest-line",
  collapseProcessOnSettle = true,
  branchSwitchDisabled = false,
  editMode = "inline",
  onRegenerate,
  onRetry,
  onPrint,
  onAttach,
  onEdit,
  onSaveCopy,
  onFeedback,
  onCitationClick,
  onBranchChange,
  onContinue,
  onDelete,
}: ConversationMessageRowProps) {
  const t = useZjT();
  const [editing, setEditing] = useState(false);
  const [editDraft, setEditDraft] = useState(message.content);
  const [editAttachments, setEditAttachments] = useState<ChatAttachment[]>(
    message.attachments ? [...message.attachments] : [],
  );

  const isAssistant = message.role === "assistant";
  const isMsgStreaming = message.streaming ?? (runStreaming && isLastAssistant && isAssistant);
  const inlineEdit = editing && editMode === "inline";
  const dialogEdit = editing && editMode === "dialog";

  if (message.role === "system") {
    return (
      <div className="py-1 text-center text-xs text-ink-3" dir="auto">
        {message.content}
      </div>
    );
  }

  const editLabel = labels?.edit ?? t("chat.editMessage");
  const saveLabel = labels?.save ?? t("chat.save");
  const cancelLabel = labels?.cancelEdit ?? t("chat.cancelEdit");
  const canForkEdit = !isAssistant && Boolean(onEdit) && isLastUser && !readOnly && !runStreaming;

  const startEdit = () => {
    setEditDraft(message.content);
    setEditAttachments(message.attachments ? [...message.attachments] : []);
    setEditing(true);
  };
  const stopEdit = () => setEditing(false);
  const saveDraft = (next: string) => {
    if (onEdit) onEdit(message.id, next);
    else onSaveCopy?.(message.id, next);
    setEditing(false);
  };

  const commitInline = (mode: "save" | "fork") => {
    const next = editDraft.trim();
    if (!next) return;
    if (mode === "fork" && canForkEdit) {
      onEdit?.(message.id, next, { fork: true });
      setEditing(false);
    } else {
      saveDraft(next);
    }
  };

  const editBlock = (
    <div className="w-full max-w-xl" role="group" aria-label={editLabel}>
      <Composer
        autoFocus
        ariaLabel={editLabel}
        attachments={editAttachments}
        richText
        startAddons={
          <div className="flex items-center gap-1">
            <Tooltip content={cancelLabel}>
              <IconButton label={cancelLabel} size="sm" title="" onClick={stopEdit}>
                <X aria-hidden="true" className="size-4" />
              </IconButton>
            </Tooltip>
            {canForkEdit ? (
              <Tooltip content={saveLabel}>
                <IconButton
                  disabled={!editDraft.trim() && editAttachments.length === 0}
                  label={saveLabel}
                  size="sm"
                  title=""
                  onClick={() => commitInline("save")}
                >
                  <Check aria-hidden="true" className="size-4 text-accent" />
                </IconButton>
              </Tooltip>
            ) : null}
          </div>
        }
        toolbar
        value={editDraft}
        onAttach={onAttach}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            stopEdit();
          }
        }}
        onRemoveAttachment={(_item, index) => setEditAttachments((prev) => prev.filter((_, i) => i !== index))}
        onSend={() => commitInline(canForkEdit ? "fork" : "save")}
        onValueChange={setEditDraft}
      />
    </div>
  );

  const copyLabel = labels?.copy ?? t("chat.copyMessage");
  const copyAction: ChatAction = {
    key: "copy",
    label: copyLabel,
    icon: <Copy aria-hidden="true" className="size-3.5" />,
    render: () => (
      <Tooltip content={copyLabel}>
        <CopyButton className="size-7" label={copyLabel} size="sm" title="" value={message.content} />
      </Tooltip>
    ),
  };

  const branchNode =
    message.branch && message.branch.count > 1 && onBranchChange ? (
      <BranchPager
        count={message.branch.count}
        disabled={branchSwitchDisabled}
        index={message.branch.index}
        onChange={(nextIndex) => onBranchChange(message.id, nextIndex)}
      />
    ) : undefined;

  const timeLabel = formatTimeLabel(message.createdAt);

  const editDialogNode = dialogEdit ? (
    <MessageEditDialog
      allowResend={canForkEdit}
      initialValue={message.content}
      labels={{ cancel: cancelLabel, resend: t("chat.saveAndResend"), save: saveLabel, title: editLabel }}
      onOpenChange={(open) => setEditing(open)}
      renderEditor={(ctx) => (
        <DialogEditorSlot
          autoFocus={ctx.autoFocus}
          label={editLabel}
          onChange={ctx.onChange}
          onReady={ctx.registerReady}
          value={ctx.value}
        />
      )}
      onSubmit={(next, mode) => {
        if (mode === "resend" && canForkEdit) onEdit?.(message.id, next, { fork: true });
        else if (onEdit) onEdit(message.id, next);
        else onSaveCopy?.(message.id, next);
      }}
      open={editing}
    />
  ) : null;

  if (!isAssistant) {
    const inlineItems: ChatAction[] = [copyAction];
    if (onEdit && !readOnly) {
      inlineItems.push({
        key: "edit",
        label: editLabel,
        icon: <Pencil aria-hidden="true" className="size-3.5" />,
        onClick: startEdit,
      });
    }
    const overflowItems: ChatAction[] = [];
    if (onDelete && !readOnly && !isMsgStreaming) {
      overflowItems.push({
        key: "delete",
        label: labels?.deleteMessage ?? t("chat.deleteMessage"),
        icon: <Trash2 aria-hidden="true" className="size-3.5" />,
        danger: true,
        onClick: () => onDelete(message.id),
      });
    }

    const userActionsNode = !inlineEdit ? (
      <div className="flex items-center gap-1">
        <ChatActions items={inlineItems} overflowItems={overflowItems} visibleCount={inlineItems.length} />
        {timeLabel ? (
          <span className="ml-1.5 whitespace-nowrap text-xs tabular-nums text-ink-3">{timeLabel}</span>
        ) : null}
      </div>
    ) : undefined;

    return (
      <>
        <ChatMessage
          actions={userActionsNode}
          actionsReveal={actionsReveal}
          aboveMessage={
            !inlineEdit && message.attachments && message.attachments.length > 0 ? (
              <div className="w-full max-w-[88%]">
                <ChatAttachments className="mb-0" items={message.attachments} />
              </div>
            ) : undefined
          }
          bodyClassName={inlineEdit ? "w-full max-w-lg" : "px-4 py-2 leading-relaxed"}
          branch={inlineEdit ? undefined : branchNode}
          branchAlwaysVisible={false}
          editing={inlineEdit}
          edited={message.edited}
          placement="end"
          tone={userBubbleTone}
          variant={inlineEdit ? "plain" : "bubble"}
        >
          {inlineEdit ? (
            editBlock
          ) : (
            <div className="whitespace-pre-wrap" dir="auto">
              {message.content}
            </div>
          )}
        </ChatMessage>
        {editDialogNode}
      </>
    );
  }

  const actionsAllowed = !readOnly && !isMsgStreaming;
  const turnFooterNode = !inlineEdit ? (
    <ChatMessageFooter
      key="footer"
      actionsReveal={isLastAssistant ? "always" : actionsReveal}
      branch={message.branch}
      branchSwitchDisabled={branchSwitchDisabled}
      citations={message.citations}
      copyValue={message.content}
      extraMenuItems={undefined}
      footerMeta={message.footerMeta}
      hasError={message.error !== undefined}
      interrupted={Boolean(message.interrupted)}
      labels={{
        copy: labels?.copy,
        print: labels?.print,
        like: labels?.like,
        dislike: labels?.dislike,
        edit: editLabel,
        delete: labels?.deleteMessage,
        continue: labels?.continueResponse,
        citations: labels?.citations,
        retry: labels?.retry,
      }}
      model={message.model}
      onBranchChange={onBranchChange ? (nextIndex) => onBranchChange(message.id, nextIndex) : undefined}
      onCitationClick={onCitationClick ? (citation) => onCitationClick(citation) : undefined}
      onContinue={actionsAllowed && onContinue && isLastAssistant ? () => onContinue(message.id) : undefined}
      onDelete={actionsAllowed && onDelete ? () => onDelete(message.id) : undefined}
      onEdit={actionsAllowed && onEdit ? startEdit : undefined}
      onFeedback={actionsAllowed && onFeedback ? (value) => onFeedback(message.id, value) : undefined}
      onPrint={actionsAllowed && onPrint ? () => onPrint(message.id) : undefined}
      onRegenerate={actionsAllowed && onRegenerate ? (instruction) => onRegenerate(message.id, instruction) : undefined}
      readOnly={readOnly}
      streaming={isMsgStreaming}
      usage={message.usage}
      {...(message.feedback !== undefined ? { feedback: message.feedback } : {})}
    />
  ) : null;

  const hasBodyText = Boolean(message.content.trim());
  const hasReasoningVisible = message.reasoning !== undefined;
  const hasTools = Boolean(message.tools && message.tools.length > 0);
  const hasTextBlockInBlocks = message.blocks?.some((b) => b.kind === "text" && b.text.trim().length > 0) ?? false;

  const blockContext = {
    renderMarkdownBlock: (
      text: string,
      ctx: { streaming: boolean; settled: boolean; key: string; tone?: "answer" | "narration" },
    ) => renderBody(text, { ...ctx, citations: message.citations }),
    renderToolBody,
    thinkStreamingDisplay,
  };

  const belowNodes: ReactNode[] = [];
  if (message.interrupted && message.error === undefined) {
    belowNodes.push(
      <div className="text-xs text-ink-3" key="interrupted" role="status">
        {labels?.interrupted ?? t("chat.interrupted")}
      </div>,
    );
  }
  if (message.error !== undefined) {
    const retryHandler = onRetry ?? onRegenerate;
    belowNodes.push(
      <div
        className="flex flex-wrap items-center justify-between gap-2 rounded-field border border-danger/20 bg-danger-soft px-3 py-2 text-xs text-danger"
        key="error"
        role="status"
      >
        <span className="min-w-0 flex-1" dir="auto">
          {message.error || (labels?.partialError ?? t("chat.partialError"))}
        </span>
        {!readOnly && retryHandler ? (
          <Button className="h-8 px-3 text-control" variant="outline" onClick={() => retryHandler(message.id)}>
            {labels?.retry ?? t("chat.retry")}
          </Button>
        ) : null}
      </div>,
    );
  }

  return (
    <>
      <ChatMessage
        belowMessage={
          turnFooterNode || belowNodes.length > 0
            ? [...(turnFooterNode ? [turnFooterNode] : []), ...belowNodes]
            : undefined
        }
        editing={inlineEdit}
        edited={message.edited}
        placement="start"
        variant="plain"
      >
        {message.blocks !== undefined ? (
          <ChatProcessView
            blockContext={blockContext}
            blocks={message.blocks}
            collapseOnSettle={collapseProcessOnSettle}
            messageStreaming={isMsgStreaming}
            summary={message.processSummary}
          />
        ) : (
          <>
            {message.reasoning !== undefined ? (
              <ThinkBlock
                className="mb-2"
                duration={message.reasoningDuration}
                endedAt={message.reasoningEndedAt}
                followPhase={false}
                settled={!(message.reasoningStreaming ?? (isMsgStreaming && !message.content && !hasTools))}
                startedAt={message.reasoningStartedAt}
                streaming={message.reasoningStreaming ?? (isMsgStreaming && !message.content && !hasTools)}
                streamingDisplay={thinkStreamingDisplay}
                text={message.reasoning}
              />
            ) : null}
            {hasTools ? (
              <ChatToolList
                autoCollapseOnSettle
                className="mb-2"
                items={message.tools ?? []}
                renderBody={renderToolBody}
                variant="plain"
              />
            ) : null}
            {!inlineEdit && hasBodyText
              ? renderBody(message.content, {
                  streaming: isMsgStreaming,
                  settled: !isMsgStreaming,
                  key: message.id,
                  citations: message.citations,
                })
              : null}
          </>
        )}

        {message.blocks !== undefined && !hasTextBlockInBlocks && !isMsgStreaming && hasBodyText ? (
          <div className="mt-2">
            {renderBody(message.content, {
              streaming: false,
              settled: true,
              key: `${message.id}-fallback`,
              citations: message.citations,
            })}
          </div>
        ) : null}

        {inlineEdit ? editBlock : null}

        {isMsgStreaming && !hasBodyText && !hasReasoningVisible && !hasTools && message.blocks === undefined ? (
          <div className="py-1">
            <LoadingDots />
          </div>
        ) : null}
      </ChatMessage>
      {editDialogNode}
    </>
  );
});
