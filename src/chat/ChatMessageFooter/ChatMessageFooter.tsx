import {
  AlignLeft,
  Copy,
  CornerDownRight,
  Minimize2,
  Pencil,
  Printer,
  RotateCcw,
  SlidersHorizontal,
  ThumbsDown,
  ThumbsUp,
  Trash2,
} from "lucide-react";
import type { ReactNode } from "react";
import { useRef, useState } from "react";

import { CopyButton } from "../../elements/CopyButton/index.ts";
import { Tooltip } from "../../elements/Tooltip/index.ts";
import type { CopyValue } from "../../hooks/useCopy.ts";
import { useZjT } from "../../i18n/index.ts";
import { RunUsageFooter } from "../../matter/run/RunUsageFooter.tsx";
import { cn, MESSAGE_ACTIONS_REVEAL } from "../../styles/index.ts";
import { BranchPager } from "../BranchPager/index.ts";
import { type ChatAction, ChatActions } from "../ChatActions.tsx";
import { ChatSources } from "../ChatSources/index.ts";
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
}

export interface ChatMessageFooterProps {
  /** Copy payload (string or lazy getter, forwarded to family CopyButton) */
  copyValue?: CopyValue;
  /** Model label shown in RunUsageFooter (and on bar only when usage is absent) */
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
  onDelete?: () => void;
  onContinue?: () => void;
  /** Regenerate callback with optional instruction (adds regenerate + preset submenu) */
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

/** ONE reusable assistant-turn footer — action bar + settled RunUsageFooter.
 *  Shared by ChatConversation rows and hosts (such as ZJSearch) that render
 *  their own answer surface and want the exact chat action design for
 *  retry / copy / print (Retry / CopyButton / Printer), feedback, grouped
 *  "..." ChatMenu, compact ChatSources and token/speed/price usage. */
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
  const barRowRef = useRef<HTMLDivElement | null>(null);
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
    const detailLabel = t("chat.regenerateMoreDetails");
    const conciseLabel = t("chat.regenerateMoreConcise");
    runGroup.push(
      {
        key: "regenerate",
        label: regenerateLabel,
        icon: <RotateCcw aria-hidden="true" className="size-3.5" />,
        onClick: () => onRegenerate(undefined),
      },
      {
        key: "regenerate-presets",
        label: labels?.regenerateMenu ?? t("chat.regenerateMenu"),
        icon: <SlidersHorizontal aria-hidden="true" className="size-3.5" />,
        children: [
          {
            key: "more-details",
            label: detailLabel,
            icon: <AlignLeft aria-hidden="true" className="size-3.5" />,
            onClick: () => onRegenerate(detailLabel),
          },
          {
            key: "more-concise",
            label: conciseLabel,
            icon: <Minimize2 aria-hidden="true" className="size-3.5" />,
            onClick: () => onRegenerate(conciseLabel),
          },
        ],
      },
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

  return (
    <div className={cn("flex w-full min-w-0 flex-col gap-1.5", className)}>
      {showBar ? (
        <div
          ref={barRowRef}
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
            overflowItems={menuItems}
            visibleCount={barItems.length}
            {...(labels?.more !== undefined ? { moreLabel: labels.more } : {})}
          />
          {citations && citations.length > 0 ? (
            <ChatSources
              align="start"
              anchorRef={barRowRef}
              compact
              citations={citations}
              labels={labels?.citations ? { label: labels.citations } : undefined}
              onOpen={onCitationClick ? (citation) => onCitationClick(citation) : undefined}
            />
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
        <RunUsageFooter
          className="pt-0.5"
          model={model}
          status={hasError ? "error" : interrupted ? "interrupted" : "done"}
          {...usage}
        />
      ) : null}
    </div>
  );
}
