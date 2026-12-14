import { Check, ChevronDown, Send, Square } from "lucide-react";
import { type KeyboardEvent, type ReactNode, useRef, useState } from "react";

import { AutoGrowTextarea } from "../atoms/AutoGrowTextarea/index.ts";
import { useZjT } from "../i18n/index.ts";
import { cn, MENU, MENU_ROW } from "../styles/index.ts";

export interface ComposerLabels {
  send?: string;
  stop?: string;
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

/** The send/stop morphing button (the family composer's right edge): the
 *  accent pill while idle, the danger pill once a run is live — the SAME
 *  silhouette across the morph (only the tone changes; the danger tone is
 *  the family outline-pill recipe, BTN_DANGER's language). With the split
 *  mode on, a chevron segment rides the button and a menu toggles which
 *  key sends — the choice persists in localStorage. */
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
  const [internalKey, setInternalKey] = useState<SendKeyBehavior>(() => {
    try {
      return localStorage.getItem(sendKeyStorageKey) === "shift-enter-send" ? "shift-enter-send" : "enter-send";
    } catch {
      return "enter-send";
    }
  });
  const behavior = controlledKey ?? internalKey;
  const setBehavior = (next: SendKeyBehavior) => {
    setMenuOpen(false);
    if (controlledKey === undefined) {
      setInternalKey(next);
      try {
        localStorage.setItem(sendKeyStorageKey, next);
      } catch {
        /* storage unavailable (private mode) — the choice just won't persist */
      }
    }
    onSendKeyChange?.(next);
  };
  if (busy) {
    return (
      <button
        aria-label={labels?.stop ?? t("chat.stop")}
        className={cn(
          "grid h-9 w-12 shrink-0 place-items-center rounded-full border border-danger/60 bg-danger/10 text-danger transition-colors hover:bg-danger/20",
          className,
        )}
        title={labels?.stop ?? t("chat.stop")}
        type="button"
        onClick={onStop}
      >
        <Square aria-hidden="true" className="size-3.5" />
      </button>
    );
  }
  return (
    <div className={cn("relative flex shrink-0 items-stretch", className)}>
      <button
        aria-label={labels?.send ?? t("chat.send")}
        className={cn(
          "grid h-9 w-12 place-items-center rounded-l-full bg-accent-strong text-accent-contrast transition-colors hover:bg-accent-strong-hover disabled:pointer-events-none disabled:opacity-50",
        )}
        disabled={disabled}
        title={labels?.send ?? t("chat.send")}
        type="button"
        onClick={onSend}
      >
        <Send aria-hidden="true" className="size-3.5" />
      </button>
      <button
        aria-expanded={menuOpen}
        aria-haspopup="menu"
        aria-label={sendKeyLabels?.enterSend === undefined ? t("chat.sendKey.title") : undefined}
        className={cn(
          "grid w-6 place-items-center rounded-r-full bg-accent-strong text-accent-contrast transition-colors hover:bg-accent-strong-hover",
          menuOpen && "rounded-l-none",
        )}
        title={t("chat.sendKey.title")}
        type="button"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <ChevronDown aria-hidden="true" className="size-3" />
      </button>
      {menuOpen ? (
        <>
          <div
            aria-hidden="true"
            className="fixed inset-0 z-40"
            onClick={() => {
              setMenuOpen(false);
            }}
          />
          <div className={cn(MENU, "absolute right-0 bottom-full z-50 mb-1 w-max animate-fade-in")} role="menu">
            <button
              aria-checked={behavior === "enter-send"}
              className={cn(MENU_ROW, "text-ink")}
              role="menuitemradio"
              type="button"
              onClick={() => setBehavior("enter-send")}
            >
              <Check aria-hidden="true" className={`size-3.5 ${behavior === "enter-send" ? "" : "opacity-0"}`} />
              {sendKeyLabels?.enterSend ?? t("chat.sendKey.enter")}
            </button>
            <button
              aria-checked={behavior === "shift-enter-send"}
              className={cn(MENU_ROW, "text-ink")}
              role="menuitemradio"
              type="button"
              onClick={() => setBehavior("shift-enter-send")}
            >
              <Check aria-hidden="true" className={`size-3.5 ${behavior === "shift-enter-send" ? "" : "opacity-0"}`} />
              {sendKeyLabels?.shiftEnterSend ?? t("chat.sendKey.shiftEnter")}
            </button>
          </div>
        </>
      ) : null}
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
  /** buttons before the textarea (paperclip, tools) */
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

/** The chat composer: startAddons + the growing textarea + the send/stop
 *  edge, with a slot row above for attachment chips. The send key follows
 *  the sendKey choice (Enter sends / Shift+Enter breaks by default,
 *  mirrored), IME composition safe — a CJK candidate confirm never fires
 *  the send. */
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
  const composingRef = useRef(false);
  const onKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !composingRef.current && !event.nativeEvent.isComposing) {
      const sends = sendKey === "shift-enter-send" ? event.shiftKey : !event.shiftKey;
      if (sends) {
        event.preventDefault();
        if (!busy && value.trim()) {
          onSend?.();
        }
      } else if (sendKey === "shift-enter-send") {
        // plain Enter keeps its default (newline); Shift+Enter sends above
      }
    }
  };
  return (
    <div className={cn("flex flex-col", className)}>
      {topAddons ? <div className="mb-2 flex min-w-0 flex-col gap-2">{topAddons}</div> : null}
      <div className="flex items-end gap-2">
        {startAddons ? <div className="flex shrink-0 items-center gap-1">{startAddons}</div> : null}
        <AutoGrowTextarea
          aria-label={ariaLabel ?? placeholder}
          className="min-h-[38px] min-w-0 flex-1 rounded-lg border border-line bg-bg px-3 py-2 text-sm focus:border-accent focus:outline-none"
          maxHeight={maxHeight}
          onChange={(event) => onValueChange(event.target.value)}
          onCompositionEnd={() => {
            composingRef.current = false;
          }}
          onCompositionStart={() => {
            composingRef.current = true;
          }}
          onKeyDown={onKeyDown}
          placeholder={placeholder}
          value={value}
        />
        {busy ? (
          <div className="flex shrink-0 items-center gap-2">
            {busyAddons}
            <SendButton busy labels={labels} onStop={onStop} />
          </div>
        ) : (
          <SendButton
            disabled={sendDisabled}
            labels={labels}
            onSend={onSend}
            onSendKeyChange={onSendKeyChange}
            sendKey={sendKey}
            sendKeyLabels={sendKeyLabels}
            sendKeyStorageKey={sendKeyStorageKey}
          />
        )}
      </div>
    </div>
  );
}
