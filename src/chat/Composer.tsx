import { Paperclip, Plus } from "lucide-react";
import { type KeyboardEvent, type ReactNode, type RefObject, useCallback, useId, useRef, useState } from "react";

import { IconButton } from "../atoms/IconButton/IconButton.tsx";
import { Kbd } from "../atoms/Kbd/Kbd.tsx";
import { Tooltip } from "../elements/Tooltip/Tooltip.tsx";
import { useIsMac } from "../hooks/useIsMac.ts";
import { useZjT } from "../i18n/context.tsx";
import { cn } from "../styles/cn.ts";
import type { ChatAction } from "./ChatActions.tsx";
import type { ChatAttachment } from "./ChatAttachments.tsx";
import { ChatAttachments } from "./ChatAttachments.tsx";
import { ChatFieldEditor } from "./ChatFieldEditor.tsx";
import { ChatMenu } from "./ChatMenu/ChatMenu.tsx";
import { ComposerShell } from "./ComposerShell.tsx";
import type { ModelSelectOption, ModelSelectProps } from "./ModelSelect/ModelSelect.tsx";
import { ModelSelect } from "./ModelSelect/ModelSelect.tsx";
import type { SendKeyBehavior } from "./SendButton/SendButton.tsx";
import { readStoredSendKey, SEND_KEY_STORAGE, SendButton } from "./SendButton/SendButton.tsx";

/** Lazily mounted rich surface on TipTapEditor — static ./chat stays free of TipTap. */

function keyLabel(key: string, isMac: boolean): string {
  return key === "Mod" ? (isMac ? "⌘" : "Ctrl") : key;
}

export interface ComposerLabels {
  send?: string;
  stop?: string;
  placeholder?: string;
  attach?: string;
  uploading?: string;
}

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
  /** rich keycap placeholder overlay rendered when value is empty (plain text mode) */
  placeholderParts?: readonly ComposerHintPart[];
  ariaLabel?: string;
  sendDisabled?: boolean;
  maxHeight?: number;
  /** maximum visible rows cap (plain text mode) */
  maxRows?: number;
  /** rich markdown editor on the TipTap engine (lazy-loaded; top format toolbar included) */
  richText?: boolean;
  /** show the top TipTap format toolbar in richText mode (default true) */
  toolbar?: boolean;
  /** focus the editor when it mounts (inline edit entry) */
  autoFocus?: boolean;
  /** bottom-left tool toggle buttons (web search, thinking, knowledge…) */
  tools?: readonly ComposerToolItem[];
  /** bottom-left model selector (ModelSelect) */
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
  /** host / menu key handler runs BEFORE send logic (capture phase, before ProseMirror);
   *  call preventDefault to consume. Receives the key event from either the plain
   *  text surface or the rich contenteditable. */
  onKeyDown?: (event: KeyboardEvent<HTMLElement>) => void;
  /** direct ref to the inner input surface (textarea while loading, contenteditable div once mounted) */
  inputRef?: RefObject<HTMLTextAreaElement | HTMLDivElement | null>;
  labels?: ComposerLabels;
  sendKey?: SendKeyBehavior;
  onSendKeyChange?: (behavior: SendKeyBehavior) => void;
  sendKeyLabels?: { enterSend?: string; shiftEnterSend?: string; modEnterSend?: string };
  sendKeyStorageKey?: string;
  className?: string;
}

// editor.css renders the empty placeholder as `float:left; height:0`, which
// collapses the <p> to one line while a 2-line placeholder overflows the editor
// min-height scrollport and clips half a line. Pull placeholder text back into
// normal flow on chat fields (pure ::before layout, typed text untouched).
const PLACEHOLDER_FLOW_CLASSES =
  "[&_.zjs-editor_p.is-editor-empty:first-child::before]:float-none! [&_.zjs-editor_p.is-editor-empty:first-child::before]:h-auto!";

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
 *  ModelSelect, startAddons), context status slot and the gold Send / ink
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
  const isMac = useIsMac();
  const storageKey = sendKeyStorageKey ?? SEND_KEY_STORAGE;
  const [internalKey, setInternalKey] = useState<SendKeyBehavior>(() => readStoredSendKey(storageKey));
  const effectiveKey = sendKey ?? internalKey;
  const composingRef = useRef(false);
  const [plusOpen, setPlusOpen] = useState(false);
  const plusAnchorRef = useRef<HTMLButtonElement | null>(null);
  const plusMenuId = useId();

  const hasAttachmentContent = hasAttachments ?? Boolean(attachments && attachments.length > 0);
  const hasUploading = (attachments ?? []).some((item) => item.status === "uploading");
  const hasDraft = Boolean(value.trim()) || hasAttachmentContent;
  const canSendNow = !sendDisabled && hasDraft && (sendWhileUploading || !hasUploading);

  const placeholderText =
    placeholder ??
    labels?.placeholder ??
    (placeholderParts
      ? placeholderParts
          .map((part) =>
            part.type === "text" ? (part.text ?? "") : (part.keys ?? []).map((k) => keyLabel(k, isMac)).join("+"),
          )
          .join("")
      : t("chat.composerPlaceholder"));

  const setSurfaceRef = useCallback(
    (el: HTMLTextAreaElement | HTMLDivElement | null) => {
      if (inputRef) inputRef.current = el;
    },
    [inputRef],
  );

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

  const onSurfaceKeyDownCapture = (event: KeyboardEvent<HTMLElement>) => {
    onKeyDown?.(event);
    handleCommitKeys(event);
    if (event.defaultPrevented) {
      // consumed keys never reach ProseMirror's newline/hardBreak or host handlers twice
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
          aria-controls={plusOpen ? plusMenuId : undefined}
          aria-haspopup="menu"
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
        id={plusMenuId}
        items={plusEntries}
        onClose={() => setPlusOpen(false)}
        open={plusOpen}
      />
    </>
  ) : null;

  const modelNode = model ? (
    <ModelSelect
      {...model}
      className={cn("shrink-0", model.className)}
      label={model.label ?? t("chat.composerModel")}
    />
  ) : null;

  const paperclipButton = onAttach ? (
    <Tooltip content={labels?.attach ?? t("chat.attach")}>
      <IconButton label={labels?.attach ?? t("chat.attach")} size="sm" title="" onClick={onAttach}>
        <Paperclip aria-hidden="true" className="size-4" />
      </IconButton>
    </Tooltip>
  ) : null;

  const toolbarGroups: Array<{ key: string; node: ReactNode }> = [];
  if (plusMenuNode) toolbarGroups.push({ key: "plus", node: plusMenuNode });
  if (paperclipButton) toolbarGroups.push({ key: "attach", node: paperclipButton });
  if (modelNode) toolbarGroups.push({ key: "model", node: modelNode });
  if (startAddons) toolbarGroups.push({ key: "addons", node: startAddons });

  const toolbarNode =
    toolbarGroups.length > 0 ? (
      <div className="flex min-w-0 flex-wrap items-center gap-1.5" data-popup-open={plusOpen ? "" : undefined}>
        {toolbarGroups.map((group) => (
          <span className="inline-flex shrink-0 items-center" key={group.key}>
            {group.node}
          </span>
        ))}
      </div>
    ) : undefined;

  const attachmentsNode =
    attachments && attachments.length > 0 ? (
      <ChatAttachments density="composer" items={attachments} onRemove={onRemoveAttachment} />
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
  const plainMaxHeight =
    maxHeight !== undefined ? `${maxHeight}px` : maxRows !== undefined ? `calc(${maxRows} * 1.5em + 0.75rem)` : "7rem";

  return (
    <ComposerShell
      above={above}
      actions={
        <div className="flex items-center gap-1.5">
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
        <ChatFieldEditor
          autoFocus={autoFocus}
          className={cn(
            "w-full min-w-0 [&_.zjs-editor_p:last-child]:mb-0 [&_.zjs-editor_p]:mb-1 [&_.zjs-editor]:px-1 [&_.zjs-editor]:py-1 [&_.zjs-editor]:text-base [&_.zjs-editor]:sm:text-base",
            PLACEHOLDER_FLOW_CLASSES,
          )}
          compact={false}
          editableRef={setSurfaceRef}
          fallbackClassName="min-h-10 px-1 py-1.5 text-base"
          format="markdown"
          label={editorLabel}
          maxHeight={maxHeight ? `${maxHeight}px` : "11rem"}
          minHeight="2.75rem"
          onChange={onValueChange}
          onKeyDownCapture={onSurfaceKeyDownCapture}
          placeholder={placeholderText}
          singleLine={false}
          toolbar={toolbar}
          toolbarClassName="mb-1.5 -mx-3 -mt-3 rounded-none bg-surface px-2.5 py-1.5"
          value={value}
        />
      ) : (
        <div className="relative min-w-0 flex-1">
          <ChatFieldEditor
            autoFocus={autoFocus}
            className={cn(
              "w-full [&_.zjs-editor]:px-1 [&_.zjs-editor]:py-1.5 [&_.zjs-editor]:text-base",
              PLACEHOLDER_FLOW_CLASSES,
            )}
            fallbackClassName="min-h-10 px-1 py-1.5 text-base"
            format="text"
            label={editorLabel}
            maxHeight={plainMaxHeight}
            minHeight="2.5rem"
            onChange={onValueChange}
            onCompositionEnd={() => {
              composingRef.current = false;
            }}
            onCompositionStart={() => {
              composingRef.current = true;
            }}
            onKeyDownCapture={onSurfaceKeyDownCapture}
            placeholder={showRichPlaceholder ? "" : placeholderText}
            singleLine={false}
            surfaceRef={setSurfaceRef}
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
                  <span className="inline-flex items-center gap-1" key={`k-${index}`}>
                    {part.keys?.map((key, ki) => (
                      <Kbd className="px-1 text-xs" key={`${keyLabel(key, isMac)}-${ki}`}>
                        {keyLabel(key, isMac)}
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
