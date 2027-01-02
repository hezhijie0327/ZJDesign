import { Copy, Pencil, Trash2 } from "lucide-react";
import { lazy, memo, type ReactNode, Suspense, useState } from "react";

import { Button } from "../atoms/Button/Button.tsx";
import { LoadingDots } from "../atoms/LoadingDots/LoadingDots.tsx";
import { CopyButton } from "../elements/CopyButton/CopyButton.tsx";
import { Tooltip } from "../elements/Tooltip/Tooltip.tsx";
import { useZjT } from "../i18n/context.tsx";
import { ThinkBlock } from "../matter/run/ThinkBlock.tsx";
import { BranchPager } from "./BranchPager/BranchPager.tsx";
import type { BubbleTone } from "./Bubble.tsx";
import type { ChatAction } from "./ChatActions.tsx";
import { ChatActions } from "./ChatActions.tsx";
import { ChatAttachments } from "./ChatAttachments.tsx";
import { ChatMessage } from "./ChatMessage.tsx";
import { ChatMessageFooter } from "./ChatMessageFooter/ChatMessageFooter.tsx";
import { ChatProcessView } from "./ChatProcessView.tsx";
import type { ChatToolItem } from "./ChatToolList.tsx";
import { ChatToolList } from "./ChatToolList.tsx";
import { MessageEditDialog } from "./MessageEditDialog/MessageEditDialog.tsx";
import type { ChatConversationCitation, ChatConversationLabels, ChatConversationMessage } from "./types.ts";

/** Lazy InlineEdit (TipTap-backed) — static ./chat graph stays TipTap-free. */
const LazyInlineEdit = lazy(() =>
  import("../elements/InlineEdit/InlineEdit.tsx").then((m) => ({ default: m.InlineEdit })),
);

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
  /** Extra host menu items forwarded into assistant ChatMessageFooter's overflow menu */
  extraMenuItems?: readonly ChatAction[];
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
  extraMenuItems,
  onRegenerate,
  onRetry,
  onPrint,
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
    setEditing(true);
  };
  const stopEdit = () => setEditing(false);
  const saveDraft = (next: string) => {
    const trimmed = next.trim();
    if (!trimmed) return;
    if (onEdit) onEdit(message.id, trimmed);
    else onSaveCopy?.(message.id, trimmed);
    setEditing(false);
  };

  // In-place bubble editing: the Bubble frame (material, tone, px-4 py-2 and
  // text-sm leading-relaxed typography) stays mounted — editing happens directly
  // on the bubble's own line surface (no inner field box) with actions below.
  const editBlock = (
    <div className="w-full min-w-0" role="group" aria-label={editLabel}>
      <Suspense
        fallback={
          <div className="w-full whitespace-pre-wrap text-sm leading-relaxed text-ink-2" dir="auto">
            {editDraft}
          </div>
        }
      >
        <LazyInlineEdit
          autoGrow
          className="w-full text-sm leading-relaxed text-ink [&_.zjs-editor-line]:py-0"
          footer={(draft) => (
            <div className="flex flex-nowrap items-center justify-end gap-1.5">
              <Button className="shrink-0" onClick={stopEdit} size="xs" variant="ghost">
                {cancelLabel}
              </Button>
              <Button
                className="shrink-0"
                disabled={!draft.trim()}
                onClick={() => saveDraft(draft)}
                size="xs"
                variant={canForkEdit ? "outline" : "primary"}
              >
                {saveLabel}
              </Button>
              {canForkEdit ? (
                <Button
                  className="shrink-0"
                  disabled={!draft.trim()}
                  onClick={() => {
                    onEdit?.(message.id, draft.trim(), { fork: true });
                    setEditing(false);
                  }}
                  size="xs"
                  variant="primary"
                >
                  {t("chat.saveAndResend")}
                </Button>
              ) : null}
            </div>
          )}
          label={editLabel}
          onCancel={stopEdit}
          onSave={saveDraft}
          surface="line"
          value={editDraft}
        />
      </Suspense>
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
      toolbar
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
          bodyClassName={inlineEdit ? "w-[min(20rem,70vw)] px-4 py-2 leading-relaxed" : "px-4 py-2 leading-relaxed"}
          branch={inlineEdit ? undefined : branchNode}
          branchAlwaysVisible={false}
          editing={inlineEdit}
          edited={message.edited}
          placement="end"
          tone={userBubbleTone}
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
      extraMenuItems={extraMenuItems}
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
        regenerate: labels?.regenerate,
        saveAsCopy: labels?.saveAsCopy,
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
      onSaveCopy={actionsAllowed && onEdit && onSaveCopy ? () => onSaveCopy(message.id, message.content) : undefined}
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
                markdown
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
