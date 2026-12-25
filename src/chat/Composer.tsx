import { ChevronDown, Paperclip, Plus, Send, Square } from "lucide-react";
import { type KeyboardEvent, lazy, type ReactNode, type RefObject, Suspense, useRef, useState } from "react";

import { AutoGrowTextarea } from "../atoms/AutoGrowTextarea/index.ts";
import { IconButton } from "../atoms/IconButton/index.ts";
import { Kbd } from "../atoms/Kbd/index.ts";
import { Tooltip } from "../elements/Tooltip/index.ts";
import { useZjT } from "../i18n/index.ts";
import { cn, PRESS, SEND_BTN_STOP } from "../styles/index.ts";
import type { ChatAction } from "./ChatActions.tsx";
import { type ChatAttachment, ChatAttachments } from "./ChatAttachments.tsx";
import { ChatMenu } from "./ChatMenu/index.ts";
import { ComposerShell } from "./ComposerShell.tsx";
import { ModelSelect, type ModelSelectOption, type ModelSelectProps } from "./ModelSelect/index.ts";

/** Lazily mounted rich surface on TipTapEditor — static ./chat stays free of TipTap. */
const LazyChatComposerEditor = lazy(() =>
  import("../editor/ChatComposerEditor.tsx").then((module) => ({ default: module.ChatComposerEditor })),
);

export interface ComposerLabels {
  send?: string;
  stop?: string;
  placeholder?: string;
  attach?: string;
  uploading?: string;
}

/** Which key commits the composer: plain Enter, Shift+Enter, or Cmd/Ctrl+Enter. */
export type SendKeyBehavior = "enter-send" | "shift-enter-send" | "mod-enter-send";

/** Structured placeholder hint segment (text or keycap chips). */
export interface ComposerHintPart {
  type: "text" | "keys";
  text?: string;
  keys?: readonly string[];
}

export interface ComposerToolItem {
  key: string;
  label: string;
  icon: ReactNode;
  active?: boolean;
  disabled?: boolean;
  onToggle: (nextActive: boolean) => void;
}

export type ComposerModelOption = ModelSelectOption;
export type ComposerModelSelector = ModelSelectProps;

export interface SendButtonProps {
  busy?: boolean;
  onSend?: () => void;
  onStop?: () => void;
  disabled?: boolean;
  labels?: ComposerLabels;
  /** split mode: a chevron rides the button and a menu toggles send-key behavior. */
  sendKey?: SendKeyBehavior;
  onSendKeyChange?: (behavior: SendKeyBehavior) => void;
  sendKeyLabels?: { enterSend?: string; shiftEnterSend?: string; modEnterSend?: string };
  sendKeyStorageKey?: string;
  /** false renders a single round Send stamp without the chevron segment. */
  split?: boolean;
  /** Stop stamp tone: solid ink (default, quiet run control) or legacy danger red. */
  stopTone?: "ink" | "danger";
  className?: string;
}

const SEND_KEY_STORAGE = "zj.chat.send-key";
const LEGACY_SEND_KEY_STORAGE = "zjs.send-key";

function isSendKeyBehavior(value: string | null): value is SendKeyBehavior {
  return value === "enter-send" || value === "shift-enter-send" || value === "mod-enter-send";
}

function readStoredSendKey(storageKey: string): SendKeyBehavior {
  try {
    const primary = localStorage.getItem(storageKey);
    if (isSendKeyBehavior(primary)) return primary;
    if (storageKey === SEND_KEY_STORAGE) {
      const legacy = localStorage.getItem(LEGACY_SEND_KEY_STORAGE);
      if (isSendKeyBehavior(legacy)) return legacy;
    }
  } catch {
    /* storage unavailable */
  }
  return "enter-send";
}

/** The send/stop stamps in the family language: an amber Send stamp (split
 *  capsule with the send-key menu by default, or a single round stamp in
 *  `split={false}`) and a solid ink Stop stamp while `busy`. */
export function SendButton({
  busy = false,
  onSend,
  onStop,
  disabled,
  labels,
  sendKey: controlledKey,
  onSendKeyChange,
  sendKeyLabels,
  sendKeyStorageKey = SEND_KEY_STORAGE,
  split = true,
  stopTone = "ink",
  className,
}: SendButtonProps) {
  const t = useZjT();
  const [menuOpen, setMenuOpen] = useState(false);
  const [internalKey, setInternalKey] = useState<SendKeyBehavior>(() => readStoredSendKey(sendKeyStorageKey));
  const chevronRef = useRef<HTMLButtonElement | null>(null);
  const behavior = controlledKey ?? internalKey;
  const setBehavior = (next: SendKeyBehavior) => {
    setMenuOpen(false);
    if (controlledKey === undefined) {
      setInternalKey(next);
      try {
        localStorage.setItem(sendKeyStorageKey, next);
      } catch {
        /* storage unavailable */
      }
    }
    onSendKeyChange?.(next);
  };

  if (busy) {
    const stopLabel = labels?.stop ?? t("chat.stop");
    return (
      <button
        aria-label={stopLabel}
        className={cn(
          stopTone === "ink"
            ? SEND_BTN_STOP
            : "grid size-9 shrink-0 place-items-center rounded-full bg-danger text-on-danger shadow-card hover:shadow-pop",
          PRESS,
          className,
        )}
        title={stopLabel}
        type="button"
        onClick={onStop}
      >
        <Square aria-hidden="true" className="size-3 fill-current" />
      </button>
    );
  }

  const sendLabel = labels?.send ?? t("chat.send");
  if (!split) {
    return (
      <button
        aria-label={sendLabel}
        className={cn(
          "grid size-9 shrink-0 place-items-center rounded-full bg-accent-strong text-accent-contrast shadow-card transition-colors dur-base hover:bg-accent-strong-hover disabled:pointer-events-none disabled:opacity-40",
          PRESS,
          className,
        )}
        disabled={disabled}
        title={sendLabel}
        type="button"
        onClick={onSend}
      >
        <Send aria-hidden="true" className="size-4" />
      </button>
    );
  }

  const options: Array<{ value: SendKeyBehavior; label: string }> = [
    { value: "enter-send", label: sendKeyLabels?.enterSend ?? t("chat.sendKey.enter") },
    { value: "shift-enter-send", label: sendKeyLabels?.shiftEnterSend ?? t("chat.sendKey.shiftEnter") },
    { value: "mod-enter-send", label: sendKeyLabels?.modEnterSend ?? t("chat.sendKey.cmdEnter") },
  ];

  return (
    <div
      className={cn(
        "flex h-9 shrink-0 items-stretch overflow-hidden rounded-full bg-accent-strong text-accent-contrast shadow-card transition-colors dur-base hover:bg-accent-strong-hover hover:shadow-pop",
        disabled && "opacity-50",
        className,
      )}
      data-popup-open={menuOpen ? "" : undefined}
    >
      <button
        aria-label={sendLabel}
        className="grid h-9 w-10 place-items-center bg-transparent text-accent-contrast disabled:pointer-events-none"
        disabled={disabled}
        title={sendLabel}
        type="button"
        onClick={onSend}
      >
        <Send aria-hidden="true" className="size-4" />
      </button>
      <span aria-hidden="true" className="my-2.5 w-px shrink-0 bg-accent-contrast/20" />
      <button
        ref={chevronRef}
        aria-expanded={menuOpen}
        aria-haspopup="menu"
        aria-label={t("chat.sendKey.title")}
        className="grid h-9 w-7 place-items-center bg-transparent text-accent-contrast transition-colors dur-fast hover:bg-accent-contrast/10"
        title={t("chat.sendKey.title")}
        type="button"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <ChevronDown aria-hidden="true" className="size-3.5" />
      </button>
      <ChatMenu
        align="end"
        anchorRef={chevronRef}
        ariaLabel={t("chat.sendKey.title")}
        className="w-52"
        items={options.map((option) => ({
          key: option.value,
          label: option.label,
          selected: behavior === option.value,
          onClick: () => setBehavior(option.value),
        }))}
        open={menuOpen}
        side="top"
        onClose={() => setMenuOpen(false)}
      />
    </div>
  );
}

export interface ComposerProps {
  value: string;
  onValueChange: (value: string) => void;
  /** `alternate` is true when committed via the busy alternate chord (e.g. Cmd/Ctrl+Enter) */
  onSend?: (options?: { alternate?: boolean }) => void;
  /** a run is live — the composer shows the ink Stop stamp */
  busy?: boolean;
  onStop?: () => void;
  /** allow sending (queue / steer) while a run is live; Stop stays pinned beside Send */
  allowSendWhileBusy?: boolean;
  placeholder?: string;
  /** rich keycap placeholder overlay rendered when value is empty (plain textarea mode) */
  placeholderParts?: readonly ComposerHintPart[];
  ariaLabel?: string;
  sendDisabled?: boolean;
  maxHeight?: number;
  /** maximum visible rows cap (plain textarea mode) */
  maxRows?: number;
  /** rich markdown editor on the TipTap engine (lazy-loaded; top format toolbar included) */
  richText?: boolean;
  /** show the top TipTap format toolbar in richText mode (default true) */
  toolbar?: boolean;
  /** focus the editor when it mounts (inline edit entry) */
  autoFocus?: boolean;
  /** bottom-left tool toggle buttons (web search, thinking, knowledge…) */
  tools?: readonly ComposerToolItem[];
  /** bottom-left model selector on elements/Dropdown */
  model?: ComposerModelSelector;
  /** items of the bottom-left "+" popover menu */
  plusMenuItems?: readonly ChatAction[];
  plusMenuLabel?: string;
  /** attachments rendered above the editor (upload meter / error faces included) */
  attachments?: readonly ChatAttachment[];
  onRemoveAttachment?: (item: ChatAttachment, index: number) => void;
  /** renders a leading paperclip button in the toolbar calling the host's picker */
  onAttach?: () => void;
  /** explicit flag that context/attachments exist outside the attachments prop */
  hasAttachments?: boolean;
  /** when false (default), sending waits until uploading attachments settle */
  sendWhileUploading?: boolean;
  /** the row above the input (skill chips, reply quote bars) */
  topAddons?: ReactNode;
  /** extra buttons on the bottom-left toolbar (after built-in tools and model) */
  startAddons?: ReactNode;
  /** compact status / context usage slot between toolbar and send stamps */
  status?: ReactNode;
  /** extra actions beside stop while busy */
  busyAddons?: ReactNode;
  /** tray content docked above the composer shell */
  above?: ReactNode;
  /** host / menu key handler runs BEFORE send logic; call preventDefault to consume */
  onKeyDown?: (event: KeyboardEvent<HTMLTextAreaElement>) => void;
  /** direct ref to the inner input surface (textarea in plain mode, contenteditable div in rich mode) */
  inputRef?: RefObject<HTMLTextAreaElement | HTMLDivElement | null>;
  labels?: ComposerLabels;
  sendKey?: SendKeyBehavior;
  onSendKeyChange?: (behavior: SendKeyBehavior) => void;
  sendKeyLabels?: { enterSend?: string; shiftEnterSend?: string; modEnterSend?: string };
  sendKeyStorageKey?: string;
  className?: string;
}

function isComposingKey(
  keyCode: number,
  nativeKeyCode: number | undefined,
  isComposing: boolean | undefined,
  ref: { current: boolean },
) {
  return Boolean(ref.current || isComposing || keyCode === 229 || nativeKeyCode === 229);
}

/** The chat composer on ComposerShell: ONE paper card hosting optional top
 *  TipTap format toolbar (richText mode), attachments/header strip, editor,
 *  full bottom toolbar (+ menu, paperclip, tool toggles with glass Tooltips,
 *  model Dropdown, startAddons), context status slot and the gold Send / ink
 *  Stop stamps. IME-safe, host-key-first, and never swallows Enter when sending
 *  is unavailable. */
export function Composer({
  value,
  onValueChange,
  onSend,
  busy = false,
  onStop,
  allowSendWhileBusy = false,
  placeholder,
  placeholderParts,
  ariaLabel,
  sendDisabled = false,
  maxHeight,
  maxRows,
  richText = false,
  toolbar = true,
  autoFocus = false,
  tools,
  model,
  plusMenuItems,
  plusMenuLabel,
  attachments,
  onRemoveAttachment,
  onAttach,
  hasAttachments,
  sendWhileUploading = false,
  topAddons,
  startAddons,
  status,
  busyAddons,
  above,
  onKeyDown,
  inputRef,
  labels,
  sendKey,
  onSendKeyChange,
  sendKeyLabels,
  sendKeyStorageKey,
  className,
}: ComposerProps) {
  const t = useZjT();
  const storageKey = sendKeyStorageKey ?? SEND_KEY_STORAGE;
  const [internalKey, setInternalKey] = useState<SendKeyBehavior>(() => readStoredSendKey(storageKey));
  const effectiveKey = sendKey ?? internalKey;
  const composingRef = useRef(false);
  const innerTextareaRef = useRef<HTMLTextAreaElement | null>(null);
  const [plusOpen, setPlusOpen] = useState(false);
  const plusAnchorRef = useRef<HTMLButtonElement | null>(null);

  const hasAttachmentContent = hasAttachments ?? Boolean(attachments && attachments.length > 0);
  const hasUploading = (attachments ?? []).some((item) => item.status === "uploading");
  const hasDraft = Boolean(value.trim()) || hasAttachmentContent;
  const canSendNow = !sendDisabled && hasDraft && (sendWhileUploading || !hasUploading);

  const placeholderText =
    placeholder ??
    labels?.placeholder ??
    (placeholderParts
      ? placeholderParts
          .map((part) => (part.type === "text" ? (part.text ?? "") : (part.keys ?? []).join("+")))
          .join("")
      : t("chat.composerPlaceholder"));

  const setTextareaRef = (el: HTMLTextAreaElement | null) => {
    innerTextareaRef.current = el;
    if (inputRef) inputRef.current = el;
  };

  const setRichEditableRef = (el: HTMLDivElement | null) => {
    if (inputRef) inputRef.current = el;
  };

  const trySend = (alternate = false) => {
    if (busy) {
      if (!allowSendWhileBusy || !canSendNow) return;
    } else if (!canSendNow) {
      return;
    }
    if (alternate) onSend?.({ alternate: true });
    else onSend?.();
  };

  const handleCommitKeys = (event: {
    key: string;
    shiftKey: boolean;
    metaKey: boolean;
    ctrlKey: boolean;
    keyCode: number;
    defaultPrevented: boolean;
    nativeEvent: { isComposing?: boolean; keyCode?: number };
    preventDefault: () => void;
  }) => {
    if (event.defaultPrevented) return;
    const composing = isComposingKey(
      event.keyCode,
      event.nativeEvent.keyCode,
      event.nativeEvent.isComposing,
      composingRef,
    );

    if (event.key === "Backspace" && value.length === 0 && !composing) {
      if (attachments && attachments.length > 0 && onRemoveAttachment) {
        const lastIndex = attachments.length - 1;
        const lastItem = attachments[lastIndex];
        if (lastItem) {
          event.preventDefault();
          onRemoveAttachment(lastItem, lastIndex);
        }
      }
      return;
    }

    if (event.key === "Escape" && busy && onStop && !composing) {
      event.preventDefault();
      onStop();
      return;
    }

    if (event.key !== "Enter" || composing) return;

    const modChord = event.metaKey || event.ctrlKey;
    if (busy) {
      if (allowSendWhileBusy && modChord) {
        event.preventDefault();
        trySend(true);
        return;
      }
      const sendsInBusy =
        effectiveKey === "shift-enter-send"
          ? event.shiftKey && !modChord
          : effectiveKey === "enter-send" && !event.shiftKey && !modChord;
      if (allowSendWhileBusy && sendsInBusy && canSendNow) {
        event.preventDefault();
        trySend(false);
      }
      return;
    }

    const sends =
      effectiveKey === "shift-enter-send"
        ? event.shiftKey && !modChord
        : effectiveKey === "mod-enter-send"
          ? modChord
          : !event.shiftKey && !modChord;
    if (!sends || !canSendNow) return;
    event.preventDefault();
    trySend(false);
  };

  const onTextareaKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    onKeyDown?.(event);
    handleCommitKeys(event);
  };

  const onRichKeyDownCapture = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event as unknown as KeyboardEvent<HTMLTextAreaElement>);
    handleCommitKeys(event);
    if (event.defaultPrevented && event.key === "Enter") {
      // consumed Enter must never reach ProseMirror's paragraph split
      event.stopPropagation();
    }
  };

  const resolvedPlusLabel = plusMenuLabel ?? t("chat.composerAddMenu");
  const toolSwitchEntries: ChatAction[] = (tools ?? []).map((tool) => ({
    key: `tool-${tool.key}`,
    label: tool.label,
    icon: tool.icon,
    checked: Boolean(tool.active),
    onCheckedChange: (next) => tool.onToggle(next),
    disabled: tool.disabled,
  }));
  const plusEntries: ChatAction[] = [
    ...(plusMenuItems ?? []),
    ...(plusMenuItems && plusMenuItems.length > 0 && toolSwitchEntries.length > 0
      ? [{ key: "__tools-divider", label: "", type: "divider" as const }]
      : []),
    ...toolSwitchEntries,
  ];
  const hasPlusMenu = plusEntries.length > 0;
  const plusMenuNode = hasPlusMenu ? (
    <>
      <Tooltip content={resolvedPlusLabel}>
        <IconButton
          ref={plusAnchorRef}
          expanded={plusOpen}
          label={resolvedPlusLabel}
          size="sm"
          title=""
          onClick={() => setPlusOpen((prev) => !prev)}
        >
          <Plus aria-hidden="true" className="size-4" />
        </IconButton>
      </Tooltip>
      <ChatMenu
        align="start"
        anchorRef={plusAnchorRef}
        ariaLabel={resolvedPlusLabel}
        className="w-60"
        items={plusEntries}
        open={plusOpen}
        onClose={() => setPlusOpen(false)}
      />
    </>
  ) : null;

  const modelNode = model ? (
    <ModelSelect
      className="shrink-0"
      label={model.label ?? t("chat.composerModel")}
      onChange={model.onChange}
      options={model.options}
      value={model.value}
    />
  ) : null;

  const toolbarGroups: Array<{ key: string; node: ReactNode }> = [];
  if (plusMenuNode) toolbarGroups.push({ key: "plus", node: plusMenuNode });
  if (modelNode) toolbarGroups.push({ key: "model", node: modelNode });
  if (startAddons) toolbarGroups.push({ key: "addons", node: startAddons });

  const toolbarNode =
    toolbarGroups.length > 0 ? (
      <div className="flex flex-wrap items-center gap-1.5" data-popup-open={plusOpen ? "" : undefined}>
        {toolbarGroups.map((group) => (
          <span className="inline-flex shrink-0 items-center" key={group.key}>
            {group.node}
          </span>
        ))}
      </div>
    ) : undefined;

  const paperclipButton = onAttach ? (
    <Tooltip content={labels?.attach ?? t("chat.attach")}>
      <IconButton label={labels?.attach ?? t("chat.attach")} size="sm" title="" onClick={onAttach}>
        <Paperclip aria-hidden="true" className="size-4" />
      </IconButton>
    </Tooltip>
  ) : null;

  const attachmentsNode =
    attachments && attachments.length > 0 ? (
      <ChatAttachments items={attachments} onRemove={onRemoveAttachment} />
    ) : null;
  const headerNode =
    attachmentsNode || topAddons ? (
      <>
        {attachmentsNode}
        {topAddons}
      </>
    ) : undefined;

  const showRichPlaceholder = value.length === 0 && Boolean(placeholderParts && placeholderParts.length > 0);
  const editorLabel = ariaLabel ?? placeholderText;

  return (
    <ComposerShell
      above={above}
      actions={
        <div className="flex items-center gap-1.5">
          {paperclipButton}
          {busy ? (
            <div className="flex items-center gap-1.5">
              {busyAddons}
              {allowSendWhileBusy && canSendNow ? (
                <SendButton disabled={!canSendNow} labels={labels} onSend={() => trySend(false)} split={false} />
              ) : null}
              <SendButton busy labels={labels} onStop={onStop} />
            </div>
          ) : (
            <SendButton
              disabled={!canSendNow}
              labels={labels}
              onSend={() => trySend(false)}
              onSendKeyChange={(next) => {
                if (sendKey === undefined) setInternalKey(next);
                onSendKeyChange?.(next);
              }}
              sendKey={effectiveKey}
              sendKeyLabels={sendKeyLabels}
              sendKeyStorageKey={storageKey}
            />
          )}
        </div>
      }
      className={className}
      header={headerNode}
      status={status}
      toolbar={toolbarNode}
    >
      {richText ? (
        <Suspense
          fallback={
            <div className="min-h-10 w-full py-1.5 text-base leading-relaxed text-ink-3">{placeholderText}</div>
          }
        >
          <LazyChatComposerEditor
            autoFocus={autoFocus}
            editableRef={setRichEditableRef}
            label={editorLabel}
            maxHeight={maxHeight ? `${maxHeight}px` : undefined}
            onChange={onValueChange}
            onKeyDownCapture={onRichKeyDownCapture}
            placeholder={placeholderText}
            toolbar={toolbar}
            value={value}
          />
        </Suspense>
      ) : (
        <div className="relative min-w-0 flex-1">
          <AutoGrowTextarea
            aria-label={editorLabel}
            className="min-h-10 w-full min-w-0 border-0 bg-transparent px-1 py-1.5 text-base leading-relaxed text-ink shadow-none outline-none placeholder:text-ink-3 focus:border-0 focus:ring-0"
            maxHeight={maxHeight ?? (maxRows ? undefined : 112)}
            maxRows={maxRows}
            onChange={(event) => onValueChange(event.target.value)}
            onCompositionEnd={() => {
              composingRef.current = false;
            }}
            onCompositionStart={() => {
              composingRef.current = true;
            }}
            onKeyDown={onTextareaKeyDown}
            placeholder={showRichPlaceholder ? "" : placeholderText}
            ref={setTextareaRef}
            value={value}
          />
          {showRichPlaceholder ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-1 top-1.5 flex flex-wrap items-center gap-1 text-base leading-relaxed text-ink-3"
            >
              {placeholderParts?.map((part, index) => {
                if (part.type === "text") return <span key={`t-${index}`}>{part.text}</span>;
                return (
                  <span className="inline-flex items-center gap-0.5" key={`k-${index}`}>
                    {part.keys?.map((key, ki) => (
                      <Kbd className="px-1 text-xs" key={`${key}-${ki}`}>
                        {key === "Mod" ? "⌘" : key}
                      </Kbd>
                    ))}
                  </span>
                );
              })}
            </div>
          ) : null}
        </div>
      )}
    </ComposerShell>
  );
}
