import {
  ArrowUp,
  Copy,
  CopyPlus,
  CornerDownRight,
  Pencil,
  Printer,
  RotateCcw,
  ThumbsDown,
  ThumbsUp,
  Trash2,
} from "lucide-react";
import type { ReactNode } from "react";
import { type KeyboardEvent, useRef, useState } from "react";
import { IconButton } from "../../atoms/IconButton/IconButton.tsx";
import { CopyButton } from "../../elements/CopyButton/CopyButton.tsx";
import { Tooltip } from "../../elements/Tooltip/Tooltip.tsx";
import type { CopyValue } from "../../hooks/useCopy.ts";
import { useZjT } from "../../i18n/context.tsx";
import { buildTokenUsageView, UsageFooter } from "../../matter/UsageFooter/UsageFooter.tsx";
import { cn } from "../../styles/cn.ts";
import { INPUT, INPUT_FOCUS_WITHIN, MESSAGE_ACTIONS_REVEAL } from "../../styles/fragments.ts";
import { BranchPager } from "../BranchPager/BranchPager.tsx";
import type { ChatAction } from "../ChatActions.tsx";
import { ChatActions } from "../ChatActions.tsx";
import { ChatFieldEditor } from "../ChatFieldEditor.tsx";
import { ChatSources } from "../ChatSources/ChatSources.tsx";
import { buildRegenerateOverflowItems } from "../regenerateItems.tsx";
import type { ChatBranchInfo, ChatConversationCitation, ChatMessageUsage } from "../types.ts";

export interface ChatMessageFooterLabels {
  copy?: string;
  print?: string;
  retry?: string;
  more?: string;
  like?: string;
  dislike?: string;
  edit?: string;
  delete?: string;
  continue?: string;
  regenerate?: string;
  regenerateMenu?: string;
  citations?: string;
  saveAsCopy?: string;
  suggestPlaceholder?: string;
  submitSuggestion?: string;
  detailInstruction?: string;
  conciseInstruction?: string;
}

export interface ChatMessageFooterProps {
  /** Copy payload (string or lazy getter, forwarded to family CopyButton) */
  copyValue?: CopyValue;
  /** Model label shown in UsageFooter (and on bar only when usage is absent) */
  model?: string;
  /** Settled usage shown once streaming is false */
  usage?: ChatMessageUsage;
  streaming?: boolean;
  readOnly?: boolean;
  interrupted?: boolean;
  hasError?: boolean;
  /** Branch cursor + callback (< 1/2 > pager on the bar) */
  branch?: ChatBranchInfo;
  onBranchChange?: (nextIndex: number) => void;
  branchSwitchDisabled?: boolean;
  /** Retry callback (label from labels.retry / chat.retry) */
  onRetry?: () => void;
  retryPlacement?: "bar" | "menu";
  /** Print callback (default shown as a Printer icon button on the bar) */
  onPrint?: () => void;
  printPlacement?: "bar" | "menu";
  onFeedback?: (value: "up" | "down" | null) => void;
  feedback?: "up" | "down" | null;
  onEdit?: () => void;
  /** Explicit "Save as copy" item in the overflow menu (wired when onEdit is also present) */
  onSaveCopy?: () => void;
  onDelete?: () => void;
  onContinue?: () => void;
  /** Regenerate callback with optional instruction (adds regenerate + preset submenu + suggestion header) */
  onRegenerate?: (instruction?: string) => void;
  /** Extra host menu items appended to the "..." menu (before delete) */
  extraMenuItems?: readonly ChatAction[];
  citations?: readonly ChatConversationCitation[];
  onCitationClick?: (citation: ChatConversationCitation) => void;
  footerMeta?: ReactNode;
  /** Default "always" for standalone answer footers (e.g. ZJSearch); ChatConversation wires per-row policy */
  actionsReveal?: "always" | "hover";
  labels?: ChatMessageFooterLabels;
  className?: string;
}

function RegenerateSuggestionHeader({
  placeholder,
  submitLabel,
  onSubmit,
}: {
  placeholder: string;
  submitLabel: string;
  onSubmit: (instruction: string) => void;
}) {
  const [draft, setDraft] = useState("");
  const composingRef = useRef(false);

  const submit = () => {
    const instruction = draft.trim();
    if (!instruction) return;
    setDraft("");
    onSubmit(instruction);
  };

  const onKeyDownCapture = (event: KeyboardEvent<HTMLElement>) => {
    if (
      event.key === "Enter" &&
      !event.shiftKey &&
      !composingRef.current &&
      !event.nativeEvent.isComposing &&
      event.nativeEvent.keyCode !== 229
    ) {
      event.preventDefault();
      event.stopPropagation();
      submit();
    }
  };

  return (
    <div className={cn(INPUT, INPUT_FOCUS_WITHIN, "flex h-8 items-center gap-1.5 px-2 py-0")}>
      <ChatFieldEditor
        autoFocus
        className="min-w-0 flex-1 [&_.zjs-editor]:p-0 [&_.zjs-editor]:text-xs"
        compact
        fallbackClassName="px-0 py-0 text-xs"
        label={placeholder}
        onChange={setDraft}
        onCompositionEnd={() => {
          composingRef.current = false;
        }}
        onCompositionStart={() => {
          composingRef.current = true;
        }}
        onKeyDownCapture={onKeyDownCapture}
        placeholder={placeholder}
        singleLine
        value={draft}
      />
      <IconButton disabled={!draft.trim()} label={submitLabel} onClick={submit} size="xs" variant="bare">
        <ArrowUp aria-hidden="true" className="size-3" />
      </IconButton>
    </div>
  );
}

/** ONE reusable assistant-turn footer — action bar + settled UsageFooter.
 *  Shared by ChatConversation rows and hosts (such as ZJSearch) that render
 *  their own answer surface and want the exact chat action design for
 *  retry / copy / print (Retry / CopyButton / Printer), feedback, grouped
 *  "..." ChatMenu (with regenerate presets + custom-instruction suggestion
 *  header), compact ChatSources and token/speed/price usage. */
export function ChatMessageFooter({
  copyValue,
  model,
  usage,
  streaming = false,
  readOnly = false,
  interrupted = false,
  hasError = false,
  branch,
  onBranchChange,
  branchSwitchDisabled = false,
  onRetry,
  retryPlacement = "menu",
  onPrint,
  printPlacement = "bar",
  onFeedback,
  feedback,
  onEdit,
  onSaveCopy,
  onDelete,
  onContinue,
  onRegenerate,
  extraMenuItems,
  citations,
  onCitationClick,
  footerMeta,
  actionsReveal = "always",
  labels,
  className,
}: ChatMessageFooterProps) {
  const t = useZjT();
  const chatSourcesAnchorRef = useRef<HTMLSpanElement | null>(null);
  const [internalFeedback, setInternalFeedback] = useState<"up" | "down" | null>(feedback ?? null);
  const activeFeedback = feedback !== undefined ? feedback : internalFeedback;

  const actionsAllowed = !readOnly && !streaming;
  const copyLabel = labels?.copy ?? t("chat.copyMessage");
  const printLabel = labels?.print ?? t("chat.printMessage");
  const retryLabel = labels?.retry ?? t("chat.retry");
  const likeLabel = labels?.like ?? t("chat.like");
  const dislikeLabel = labels?.dislike ?? t("chat.dislike");
  const editLabel = labels?.edit ?? t("chat.editMessage");
  const deleteLabel = labels?.delete ?? t("chat.deleteMessage");
  const continueLabel = labels?.continue ?? t("chat.continueResponse");
  const regenerateLabel = labels?.regenerate ?? t("chat.regenerate");

  const chooseFeedback = (value: "up" | "down") => {
    const next = activeFeedback === value ? null : value;
    if (feedback === undefined) setInternalFeedback(next);
    onFeedback?.(next);
  };

  const barItems: ChatAction[] = [];
  if (copyValue !== undefined) {
    barItems.push({
      key: "copy",
      label: copyLabel,
      icon: <Copy aria-hidden="true" className="size-3.5" />,
      render: () => (
        <Tooltip content={copyLabel}>
          <CopyButton className="size-7" label={copyLabel} size="sm" title="" value={copyValue} />
        </Tooltip>
      ),
    });
  }
  if (actionsAllowed && onFeedback) {
    barItems.push(
      {
        key: "like",
        label: likeLabel,
        icon: <ThumbsUp aria-hidden="true" className="size-3.5" />,
        active: activeFeedback === "up",
        onClick: () => chooseFeedback("up"),
      },
      {
        key: "dislike",
        label: dislikeLabel,
        icon: <ThumbsDown aria-hidden="true" className="size-3.5" />,
        active: activeFeedback === "down",
        onClick: () => chooseFeedback("down"),
      },
    );
  }
  if (actionsAllowed && onPrint && printPlacement === "bar") {
    barItems.push({
      key: "print",
      label: printLabel,
      icon: <Printer aria-hidden="true" className="size-3.5" />,
      onClick: onPrint,
    });
  }
  if (actionsAllowed && onRetry && retryPlacement === "bar") {
    barItems.push({
      key: "retry",
      label: retryLabel,
      icon: <RotateCcw aria-hidden="true" className="size-3.5" />,
      onClick: onRetry,
    });
  }

  const editGroup: ChatAction[] = [];
  if (actionsAllowed && onEdit) {
    editGroup.push({
      key: "edit",
      label: editLabel,
      icon: <Pencil aria-hidden="true" className="size-3.5" />,
      onClick: onEdit,
    });
  }
  if (actionsAllowed && onEdit && onSaveCopy) {
    editGroup.push({
      key: "save-copy",
      label: labels?.saveAsCopy ?? t("chat.saveAsCopy"),
      icon: <CopyPlus aria-hidden="true" className="size-3.5" />,
      onClick: onSaveCopy,
    });
  }
  if (actionsAllowed && onContinue) {
    editGroup.push({
      key: "continue",
      label: continueLabel,
      icon: <CornerDownRight aria-hidden="true" className="size-3.5" />,
      onClick: onContinue,
    });
  }

  const runGroup: ChatAction[] = [];
  if (actionsAllowed && onRetry && retryPlacement === "menu") {
    runGroup.push({
      key: "retry",
      label: retryLabel,
      icon: <RotateCcw aria-hidden="true" className="size-3.5" />,
      onClick: onRetry,
    });
  }
  if (actionsAllowed && onPrint && printPlacement === "menu") {
    runGroup.push({
      key: "print",
      label: printLabel,
      icon: <Printer aria-hidden="true" className="size-3.5" />,
      onClick: onPrint,
    });
  }
  if (actionsAllowed && onRegenerate) {
    runGroup.push(
      ...buildRegenerateOverflowItems({
        t,
        onRegenerate,
        regenerateLabel,
        regenerateMenuLabel: labels?.regenerateMenu,
        presetLabels: {
          detailInstruction: labels?.detailInstruction,
          conciseInstruction: labels?.conciseInstruction,
        },
      }),
    );
  }

  const menuItems: ChatAction[] = [];
  const groups = [editGroup, runGroup, extraMenuItems && extraMenuItems.length > 0 ? [...extraMenuItems] : []].filter(
    (g) => g.length > 0,
  );
  groups.forEach((group, gi) => {
    if (gi > 0) menuItems.push({ key: `footer-div-${gi}`, label: "", type: "divider" });
    menuItems.push(...group);
  });
  if (actionsAllowed && onDelete) {
    if (menuItems.length > 0) menuItems.push({ key: "footer-div-delete", label: "", type: "divider" });
    menuItems.push({
      key: "delete",
      label: deleteLabel,
      icon: <Trash2 aria-hidden="true" className="size-3.5" />,
      danger: true,
      onClick: onDelete,
    });
  }

  const showBar =
    barItems.length > 0 ||
    menuItems.length > 0 ||
    Boolean(branch && branch.count > 1 && onBranchChange) ||
    Boolean(citations && citations.length > 0) ||
    Boolean(footerMeta);

  const suggestionHeader =
    actionsAllowed && onRegenerate && menuItems.length > 0
      ? (closeMenu: () => void) => (
          <RegenerateSuggestionHeader
            onSubmit={(instruction) => {
              closeMenu();
              onRegenerate(instruction);
            }}
            placeholder={labels?.suggestPlaceholder ?? t("chat.regenerateSuggestPlaceholder")}
            submitLabel={labels?.submitSuggestion ?? t("chat.regenerateSubmit")}
          />
        )
      : undefined;

  return (
    <div className={cn("flex w-full min-w-0 flex-col gap-1.5", className)}>
      {showBar ? (
        <div
          className={cn(
            "flex w-full min-w-0 flex-wrap items-center gap-1",
            actionsReveal === "hover" && MESSAGE_ACTIONS_REVEAL,
          )}
        >
          {branch && branch.count > 1 && onBranchChange ? (
            <BranchPager
              count={branch.count}
              disabled={branchSwitchDisabled}
              index={branch.index}
              onChange={onBranchChange}
            />
          ) : null}
          <ChatActions
            items={barItems}
            overflowHeader={suggestionHeader}
            overflowItems={menuItems}
            visibleCount={barItems.length}
            {...(labels?.more !== undefined ? { moreLabel: labels.more } : {})}
          />
          {citations && citations.length > 0 ? (
            <span ref={chatSourcesAnchorRef} className="inline-flex">
              <ChatSources
                align="start"
                anchorRef={chatSourcesAnchorRef}
                compact
                citations={citations}
                labels={labels?.citations ? { label: labels.citations } : undefined}
                onOpen={onCitationClick ? (citation) => onCitationClick(citation) : undefined}
              />
            </span>
          ) : null}
          {footerMeta || (model && !usage) ? (
            <span className="ml-2 flex items-center gap-2 font-mono text-xs tabular-nums text-ink-3">
              {model && !usage ? <span className="font-sans">{model}</span> : null}
              {footerMeta}
            </span>
          ) : null}
        </div>
      ) : null}
      {!streaming && usage ? (
        <UsageFooter
          className="pt-0.5"
          {...buildTokenUsageView(
            { model, status: hasError ? "error" : interrupted ? "interrupted" : "done", ...usage },
            t,
          )}
        />
      ) : null}
    </div>
  );
}
