import { ChevronDown, Hand, Square } from "lucide-react";
import { type ReactNode, useEffect, useId, useRef, useState } from "react";

import { Button } from "../../atoms/Button/Button.tsx";
import { Collapse } from "../../elements/Collapse/Collapse.tsx";
import { Input } from "../../elements/Input/Input.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import { CHAT_DISCLOSURE_ROW, CHAT_TRAY, CHAT_TRAY_STACKED, SCROLLBAR_NONE } from "../../styles/fragments.ts";

export type ChatInterventionChoice = "approve" | "approve-remember" | "reject";

export interface ChatInterventionItem {
  id: string;
  toolCallId: string;
  title: string;
  subtitle?: string;
  accountLabel?: string;
  description?: string;
  batchKey?: string;
  /** True only for binary approvals with no custom parameter form */
  canBatchApprove?: boolean;
  hasStagedEdits?: boolean;
  warning?: ReactNode;
  argsSummary?: ReactNode;
  form?: ReactNode;
}

export interface ChatInterventionBarLabels {
  label?: string;
  approve?: string;
  approveRemember?: string;
  approveAll?: string;
  reject?: string;
  rejectPlaceholder?: string;
  stop?: string;
  submit?: string;
  parameters?: string;
  switchToAuto?: string;
}

export interface ChatInterventionBarProps {
  items: readonly ChatInterventionItem[];
  activeId?: string;
  defaultActiveId?: string;
  onActiveIdChange?: (id: string) => void;
  choice?: ChatInterventionChoice;
  onChoiceChange?: (choice: ChatInterventionChoice) => void;
  rejectReason?: string;
  onRejectReasonChange?: (reason: string) => void;
  rememberLabel?: string;
  showSwitchToAuto?: boolean;
  onSwitchToAuto?: (item: ChatInterventionItem) => void;
  readOnly?: boolean;
  busy?: boolean;
  onSubmit?: (payload: { item: ChatInterventionItem; choice: ChatInterventionChoice; reason?: string }) => void;
  onApproveBatch?: (itemIds: readonly string[]) => void;
  onStop?: () => void;
  labels?: ChatInterventionBarLabels;
  attachedTop?: boolean;
  className?: string;
}

/** Human-in-the-loop approval dock: an opaque paper tray that replaces the
 *  composer while a tool call waits for a decision. Batch approval is strictly
 *  gated on same-batch membership, binary eligibility and untouched args. */
export function ChatInterventionBar({
  items,
  activeId,
  defaultActiveId,
  onActiveIdChange,
  choice,
  onChoiceChange,
  rejectReason,
  onRejectReasonChange,
  rememberLabel,
  showSwitchToAuto = false,
  onSwitchToAuto,
  readOnly = false,
  busy = false,
  onSubmit,
  onApproveBatch,
  onStop,
  labels,
  attachedTop = false,
  className,
}: ChatInterventionBarProps) {
  const t = useZjT();
  const baseId = useId();
  const [internalActiveId, setInternalActiveId] = useState<string | undefined>(() => defaultActiveId ?? items[0]?.id);

  const requestedId = activeId ?? internalActiveId;
  const foundIndex = requestedId === undefined ? -1 : items.findIndex((item) => item.id === requestedId);
  const resolvedIndex = Math.max(foundIndex, 0);
  const activeItem = items[resolvedIndex];

  if (items.length === 0 || !activeItem) return null;

  const labelText = labels?.label ?? t("chat.interventionLabel");
  const batchItems = activeItem.batchKey ? items.filter((item) => item.batchKey === activeItem.batchKey) : [];
  const batchIds = batchItems.map((item) => item.id);
  const approveAllLabel =
    labels?.approveAll?.replaceAll("{count}", String(batchIds.length)) ??
    t("chat.approveAll", { count: batchIds.length });
  const canBatch =
    onApproveBatch !== undefined &&
    !busy &&
    !readOnly &&
    batchItems.length > 1 &&
    batchItems.every((item) => item.canBatchApprove === true && !item.hasStagedEdits && !item.form);

  const selectActive = (id: string) => {
    setInternalActiveId(id);
    onActiveIdChange?.(id);
  };

  const onTabListKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const isArrow = event.key === "ArrowRight" || event.key === "ArrowLeft";
    if (!isArrow && event.key !== "Home" && event.key !== "End") return;
    event.preventDefault();
    const nextIndex =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? items.length - 1
          : (resolvedIndex + (event.key === "ArrowRight" ? 1 : -1) + items.length) % items.length;
    const nextItem = items[nextIndex];
    if (!nextItem) return;
    selectActive(nextItem.id);
    event.currentTarget.querySelectorAll<HTMLElement>('[role="tab"]')[nextIndex]?.focus();
  };

  return (
    <div
      aria-label={labelText}
      className={cn(
        CHAT_TRAY,
        attachedTop && CHAT_TRAY_STACKED,
        "max-h-[50vh] overflow-y-auto overscroll-contain",
        className,
      )}
      role="group"
    >
      {items.length > 1 ? (
        <div className="flex items-center gap-2 border-b border-line px-2 py-1.5">
          <div
            aria-label={labelText}
            className={cn("flex min-w-0 flex-1 items-center gap-1 overflow-x-auto", SCROLLBAR_NONE)}
            onKeyDown={onTabListKeyDown}
            role="tablist"
          >
            {items.map((item, index) => {
              const selected = item.id === activeItem.id;
              return (
                <Button
                  aria-controls={`${baseId}-panel`}
                  aria-selected={selected}
                  className={cn(
                    "shrink-0 rounded-field px-2 py-1 text-control font-medium transition-colors dur-fast ease-standard",
                    selected ? "bg-accent-soft text-ink" : "text-ink-3 hover:bg-surface-2 hover:text-ink",
                  )}
                  id={`${baseId}-tab-${index}`}
                  key={item.id}
                  onClick={() => selectActive(item.id)}
                  role="tab"
                  tabIndex={selected ? 0 : -1}
                  variant="bare"
                >
                  {item.title}
                </Button>
              );
            })}
          </div>
          <span className="shrink-0 font-mono text-xs tabular-nums text-ink-3">
            {resolvedIndex + 1}/{items.length}
          </span>
          {canBatch ? (
            <Button
              className="h-7 shrink-0 px-2.5 text-control"
              onClick={() => onApproveBatch?.(batchIds)}
              size="xs"
              variant="outline"
            >
              {approveAllLabel}
            </Button>
          ) : null}
        </div>
      ) : null}

      <DecisionPanel
        activeItem={activeItem}
        activeTabId={items.length > 1 ? `${baseId}-tab-${resolvedIndex}` : undefined}
        baseId={baseId}
        busy={busy}
        choice={choice}
        hasMultiple={items.length > 1}
        key={activeItem.id}
        labels={labels}
        onChoiceChange={onChoiceChange}
        onRejectReasonChange={onRejectReasonChange}
        onStop={onStop}
        onSubmit={onSubmit}
        onSwitchToAuto={onSwitchToAuto}
        readOnly={readOnly}
        rejectReason={rejectReason}
        rememberLabel={rememberLabel}
        showSwitchToAuto={showSwitchToAuto}
      />
    </div>
  );
}

interface DecisionPanelProps {
  activeItem: ChatInterventionItem;
  activeTabId?: string | undefined;
  baseId: string;
  busy: boolean;
  choice?: ChatInterventionChoice | undefined;
  hasMultiple: boolean;
  labels?: ChatInterventionBarLabels | undefined;
  onChoiceChange?: ((choice: ChatInterventionChoice) => void) | undefined;
  onRejectReasonChange?: ((reason: string) => void) | undefined;
  onStop?: (() => void) | undefined;
  onSubmit?: ChatInterventionBarProps["onSubmit"];
  onSwitchToAuto?: ((item: ChatInterventionItem) => void) | undefined;
  readOnly: boolean;
  rejectReason?: string | undefined;
  rememberLabel?: string | undefined;
  showSwitchToAuto: boolean;
}

/** Per-item decision body keyed by `activeItem.id`: uncontrolled choice, reason
 *  and args disclosure initialize synchronously for the new item in the same
 *  commit (no post-effect flash of the previous item's draft or reason field).
 *  Controlled `choice` / `rejectReason` props still win from the host. */
function DecisionPanel({
  activeItem,
  activeTabId,
  baseId,
  busy,
  choice,
  hasMultiple,
  labels,
  onChoiceChange,
  onRejectReasonChange,
  onStop,
  onSubmit,
  onSwitchToAuto,
  readOnly,
  rejectReason,
  rememberLabel,
  showSwitchToAuto,
}: DecisionPanelProps) {
  const t = useZjT();
  const [internalChoice, setInternalChoice] = useState<ChatInterventionChoice>("approve");
  const [internalReason, setInternalReason] = useState("");
  const [argsOpen, setArgsOpen] = useState(false);
  const reasonInputRef = useRef<HTMLInputElement>(null);

  const choiceValue = choice ?? internalChoice;
  const reasonValue = rejectReason ?? internalReason;
  const showReasonInput = Boolean(activeItem && !activeItem.form && !readOnly && choiceValue === "reject");

  useEffect(() => {
    if (showReasonInput) reasonInputRef.current?.focus();
  }, [showReasonInput]);

  const approveLabel = labels?.approve ?? t("chat.approve");
  const rejectLabel = labels?.reject ?? t("chat.reject");
  const rememberText = rememberLabel ?? labels?.approveRemember;
  const stopLabel = labels?.stop ?? t("chat.interventionStop");

  const options: { value: ChatInterventionChoice; label: string }[] = [
    { value: "approve", label: approveLabel },
    ...(rememberText !== undefined ? [{ value: "approve-remember" as const, label: rememberText }] : []),
    { value: "reject", label: rejectLabel },
  ];

  const submitLabel =
    choiceValue === "reject"
      ? rejectLabel
      : choiceValue === "approve-remember"
        ? (rememberText ?? approveLabel)
        : approveLabel;

  const selectChoice = (next: ChatInterventionChoice) => {
    if (choice === undefined) setInternalChoice(next);
    onChoiceChange?.(next);
  };

  const submitDecision = () => {
    if (!onSubmit || busy) return;
    const payload: { item: ChatInterventionItem; choice: ChatInterventionChoice; reason?: string } = {
      item: activeItem,
      choice: choiceValue,
    };
    const trimmedReason = reasonValue.trim();
    if (choiceValue === "reject" && trimmedReason) payload.reason = trimmedReason;
    onSubmit(payload);
  };

  const onRadioGroupKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (!["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft"].includes(event.key)) return;
    event.preventDefault();
    const delta = event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : -1;
    const currentIndex = Math.max(
      0,
      options.findIndex((option) => option.value === choiceValue),
    );
    const nextOption = options[(currentIndex + delta + options.length) % options.length];
    if (!nextOption) return;
    selectChoice(nextOption.value);
    const radios = event.currentTarget.querySelectorAll<HTMLElement>('[role="radio"]');
    radios[(currentIndex + delta + options.length) % options.length]?.focus();
  };

  const stopButton = onStop ? (
    <Button disabled={busy} onClick={onStop} size="xs" variant="ghost">
      <Square aria-hidden="true" className="size-3 fill-current" />
      {stopLabel}
    </Button>
  ) : null;

  return (
    <div
      aria-labelledby={activeTabId}
      className="p-3"
      id={`${baseId}-panel`}
      role={hasMultiple ? "tabpanel" : undefined}
    >
      <div className="flex items-center gap-2">
        <Hand aria-hidden="true" className="size-4 shrink-0 text-accent" />
        <div className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span className="text-sm font-medium text-ink">{activeItem.title}</span>
          {activeItem.subtitle ? <span className="text-xs text-ink-3">{activeItem.subtitle}</span> : null}
        </div>
        {activeItem.accountLabel ? (
          <span className="shrink-0 rounded-full bg-surface-2 px-2 py-0.5 text-xs text-ink-2">
            {activeItem.accountLabel}
          </span>
        ) : null}
      </div>

      {activeItem.description ? (
        <p className="mt-2 text-xs leading-relaxed text-ink-2">{activeItem.description}</p>
      ) : null}

      {activeItem.warning ? (
        <div className="mt-2 rounded-field bg-warning-soft px-2.5 py-1.5 text-xs text-warning">
          {activeItem.warning}
        </div>
      ) : null}

      {activeItem.form ? <div className="mt-2">{activeItem.form}</div> : null}

      {activeItem.argsSummary ? (
        <div className="mt-2">
          <Button
            aria-controls={`${baseId}-args`}
            aria-expanded={argsOpen}
            className={CHAT_DISCLOSURE_ROW}
            onClick={() => setArgsOpen((prev) => !prev)}
            variant="bare"
          >
            <span>{labels?.parameters ?? t("chat.viewParameters")}</span>
            <ChevronDown
              aria-hidden="true"
              className={cn("size-3.5 transition-transform dur-base", argsOpen && "rotate-180")}
            />
          </Button>
          <Collapse id={`${baseId}-args`} open={argsOpen}>
            <div className="mt-1.5 rounded-field bg-surface-2 p-2.5 text-xs text-ink-2">{activeItem.argsSummary}</div>
          </Collapse>
        </div>
      ) : null}

      {!activeItem.form && !readOnly ? (
        <div className="mt-3">
          <div
            aria-label={activeItem.title}
            className="flex flex-col gap-1.5"
            onKeyDown={onRadioGroupKeyDown}
            role="radiogroup"
          >
            {options.map((option) => {
              const selected = choiceValue === option.value;
              return (
                <Button
                  aria-checked={selected}
                  className={cn(
                    "flex items-center gap-2.5 rounded-field border px-3 py-2 text-left text-control transition-colors dur-fast",
                    selected
                      ? "border-accent-strong/40 bg-accent-soft text-ink"
                      : "border-line bg-paper text-ink-2 hover:bg-surface-2",
                  )}
                  key={option.value}
                  onClick={() => selectChoice(option.value)}
                  role="radio"
                  tabIndex={selected ? 0 : -1}
                  variant="bare"
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "grid size-3.5 shrink-0 place-items-center rounded-full border transition-colors dur-fast ease-standard",
                      selected ? "border-accent-strong" : "border-line",
                    )}
                  >
                    <span
                      className={cn(
                        "size-1.5 liquid-choice-dot rounded-full transition-[opacity,scale] dur-base ease-spring",
                        selected ? "scale-100 opacity-100" : "scale-0 opacity-0",
                      )}
                    />
                  </span>
                  <span className="min-w-0 flex-1">{option.label}</span>
                </Button>
              );
            })}
          </div>
          {choiceValue === "reject" ? (
            <Input
              ref={reasonInputRef}
              aria-label={rejectLabel}
              className="mt-2 h-9 w-full text-control"
              disabled={busy}
              onChange={(event) => {
                const next = event.target.value;
                if (rejectReason === undefined) setInternalReason(next);
                onRejectReasonChange?.(next);
              }}
              onKeyDown={(event) => {
                if (event.key !== "Enter") return;
                if (event.nativeEvent.isComposing || event.nativeEvent.keyCode === 229) return;
                event.preventDefault();
                submitDecision();
              }}
              placeholder={labels?.rejectPlaceholder ?? t("chat.rejectReasonPlaceholder")}
              value={reasonValue}
            />
          ) : null}
        </div>
      ) : null}

      {activeItem.form ? (
        stopButton ? (
          <div className="mt-3 flex items-center justify-end border-t border-line pt-3">{stopButton}</div>
        ) : null
      ) : !readOnly && (stopButton || onSubmit || (showSwitchToAuto && onSwitchToAuto)) ? (
        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-line pt-3">
          {stopButton}
          <div className="ms-auto flex items-center gap-3">
            {showSwitchToAuto && onSwitchToAuto ? (
              <Button
                className="text-control text-ink-3 transition-colors dur-base hover:text-accent"
                onClick={() => onSwitchToAuto(activeItem)}
                variant="bare"
              >
                {labels?.switchToAuto ?? t("chat.switchToAuto")}
              </Button>
            ) : null}
            {onSubmit ? (
              <Button disabled={busy} onClick={submitDecision} size="xs" variant="primary">
                {submitLabel}
              </Button>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
