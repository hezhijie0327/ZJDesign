import { Check, ChevronDown, Send, Square } from "lucide-react";
import { type KeyboardEvent, type ReactNode, useRef, useState } from "react";

import { AutoGrowTextarea } from "../atoms/AutoGrowTextarea/index.ts";
import { Popover } from "../elements/Popover/index.ts";
import { useZjT } from "../i18n/index.ts";
import { cn, MENU_ROW, PRESS } from "../styles/index.ts";
import { ComposerShell } from "./ComposerShell.tsx";

export interface ComposerLabels {
  send?: string;
  stop?: string;
  placeholder?: string;
}

/** Which key commits the composer: plain Enter (Shift+Enter breaks, the
 *  default) or Shift+Enter (Enter breaks, the IME-friendly CJK habit). */
export type SendKeyBehavior = "enter-send" | "shift-enter-send";

export interface SendButtonProps {
  busy?: boolean;
  onSend?: () => void;
  onStop?: () => void;
  disabled?: boolean;
  labels?: ComposerLabels;
  /** split mode: a chevron rides the button and a menu toggles Enter vs
   *  Shift+Enter send. Controlled through sendKey/onSendKeyChange; when
   *  they are omitted the choice persists in localStorage under
   *  sendKeyStorageKey. */
  sendKey?: SendKeyBehavior;
  onSendKeyChange?: (behavior: SendKeyBehavior) => void;
  sendKeyLabels?: { enterSend?: string; shiftEnterSend?: string };
  sendKeyStorageKey?: string;
  className?: string;
}

const SEND_KEY_STORAGE = "zjs.send-key";

function readStoredSendKey(storageKey: string): SendKeyBehavior {
  try {
    return localStorage.getItem(storageKey) === "shift-enter-send" ? "shift-enter-send" : "enter-send";
  } catch {
    return "enter-send";
  }
}

/** The send/stop morphing split capsule (the family composer's right edge):
 *  gold accent-strong send segment + chevron menu segment while idle (the
 *  strong-glass Popover menu switches Enter vs Shift+Enter, persisting the
 *  choice in localStorage), morphing to a solid danger Stop capsule while
 *  `busy`. */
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
    }
    try {
      localStorage.setItem(sendKeyStorageKey, next);
    } catch {
      /* storage unavailable (private mode) — the choice just won't persist */
    }
    onSendKeyChange?.(next);
  };
  if (busy) {
    return (
      <button
        aria-label={labels?.stop ?? t("chat.stop")}
        className={cn(
          "grid h-9 w-11 shrink-0 place-items-center rounded-full bg-danger text-on-danger shadow-card hover:shadow-pop",
          PRESS,
          className,
        )}
        title={labels?.stop ?? t("chat.stop")}
        type="button"
        onClick={onStop}
      >
        <Square aria-hidden="true" className="size-3.5 fill-current" />
      </button>
    );
  }
  const sendLabel = labels?.send ?? t("chat.send");
  return (
    /* ONE continuous gold capsule: both segments are transparent children of
       the same ground and never scale independently (no two-tone hover halves
       or white seam on press). A quiet hairline separates the chevron menu. */
    <div
      className={cn(
        "flex h-9 shrink-0 items-stretch overflow-hidden rounded-full bg-accent-strong text-accent-contrast transition-colors dur-base hover:bg-accent-strong-hover",
        disabled && "opacity-50",
        className,
      )}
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
      <Popover
        align="end"
        anchorRef={chevronRef}
        className="w-48 rounded-menu bg-glass-strong p-1 shadow-glass"
        onClose={() => setMenuOpen(false)}
        open={menuOpen}
        side="top"
      >
        <div aria-label={t("chat.sendKey.title")} className="flex flex-col gap-0.5 animate-glass-in" role="menu">
          <button
            aria-checked={behavior === "enter-send"}
            className={cn(
              MENU_ROW,
              behavior === "enter-send" && "bg-accent-soft font-medium text-accent hover:bg-accent-soft",
            )}
            role="menuitemradio"
            type="button"
            onClick={() => setBehavior("enter-send")}
          >
            <Check
              aria-hidden="true"
              className={cn("size-3.5 shrink-0", behavior === "enter-send" ? "text-accent" : "invisible")}
            />
            <span>{sendKeyLabels?.enterSend ?? t("chat.sendKey.enter")}</span>
          </button>
          <button
            aria-checked={behavior === "shift-enter-send"}
            className={cn(
              MENU_ROW,
              behavior === "shift-enter-send" && "bg-accent-soft font-medium text-accent hover:bg-accent-soft",
            )}
            role="menuitemradio"
            type="button"
            onClick={() => setBehavior("shift-enter-send")}
          >
            <Check
              aria-hidden="true"
              className={cn("size-3.5 shrink-0", behavior === "shift-enter-send" ? "text-accent" : "invisible")}
            />
            <span>{sendKeyLabels?.shiftEnterSend ?? t("chat.sendKey.shiftEnter")}</span>
          </button>
        </div>
      </Popover>
    </div>
  );
}

export interface ComposerProps {
  value: string;
  onValueChange: (value: string) => void;
  onSend?: () => void;
  /** a run is live — the send button morphs into stop */
  busy?: boolean;
  onStop?: () => void;
  placeholder?: string;
  /** screen-reader label for the textarea (fallback: the placeholder) */
  ariaLabel?: string;
  /** gate for the idle send button (the caller owns the rule — text,
   *  attachments, quota) */
  sendDisabled?: boolean;
  /** AutoGrowTextarea cap (default 112 — the workshop bench cap) */
  maxHeight?: number;
  /** the row above the input (attachment chips, skill rows) */
  topAddons?: ReactNode;
  /** buttons on the bottom-left toolbar (paperclip, tools) */
  startAddons?: ReactNode;
  /** extra actions beside stop while busy (steer) */
  busyAddons?: ReactNode;
  labels?: ComposerLabels;
  /** which key commits (see SendButton) — the textarea's Enter handling
   *  follows the same choice */
  sendKey?: SendKeyBehavior;
  onSendKeyChange?: (behavior: SendKeyBehavior) => void;
  sendKeyLabels?: { enterSend?: string; shiftEnterSend?: string };
  sendKeyStorageKey?: string;
  className?: string;
}

/** The chat composer on ComposerShell: topAddons header strip, growing
 *  AutoGrowTextarea editor, bottom-left startAddons and bottom-right
 *  SendButton split capsule. The send key follows sendKey (Enter sends /
 *  Shift+Enter breaks by default, mirrored), IME composition safe — a CJK
 *  candidate confirm never fires the send. */
export function Composer({
  value,
  onValueChange,
  onSend,
  busy = false,
  onStop,
  placeholder,
  ariaLabel,
  sendDisabled = false,
  maxHeight = 112,
  topAddons,
  startAddons,
  busyAddons,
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
  const placeholderText = placeholder ?? labels?.placeholder ?? t("chat.composerPlaceholder");
  const trySend = () => {
    if (!busy && !sendDisabled && value.trim()) {
      onSend?.();
    }
  };
  const onKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !composingRef.current && !event.nativeEvent.isComposing) {
      const sends = effectiveKey === "shift-enter-send" ? event.shiftKey : !event.shiftKey;
      if (sends) {
        event.preventDefault();
        trySend();
      }
    }
  };
  return (
    <ComposerShell
      className={className}
      header={topAddons}
      toolbar={startAddons ? <div className="flex items-center gap-1">{startAddons}</div> : undefined}
      actions={
        busy ? (
          <div className="flex items-center gap-1.5">
            {busyAddons}
            <SendButton busy labels={labels} onStop={onStop} />
          </div>
        ) : (
          <SendButton
            disabled={sendDisabled}
            labels={labels}
            onSend={trySend}
            onSendKeyChange={(next) => {
              setInternalKey(next);
              onSendKeyChange?.(next);
            }}
            sendKey={effectiveKey}
            sendKeyLabels={sendKeyLabels}
            sendKeyStorageKey={storageKey}
          />
        )
      }
    >
      <AutoGrowTextarea
        aria-label={ariaLabel ?? placeholderText}
        className="min-h-10 min-w-0 flex-1 border-0 bg-transparent px-1 py-1.5 text-base leading-relaxed text-ink shadow-none outline-none placeholder:text-ink-3 focus:border-0 focus:ring-0"
        maxHeight={maxHeight}
        onChange={(event) => onValueChange(event.target.value)}
        onCompositionEnd={() => {
          composingRef.current = false;
        }}
        onCompositionStart={() => {
          composingRef.current = true;
        }}
        onKeyDown={onKeyDown}
        placeholder={placeholderText}
        value={value}
      />
    </ComposerShell>
  );
}
