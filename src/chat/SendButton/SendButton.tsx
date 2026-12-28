import { ChevronDown, Send, Square } from "lucide-react";
import { type ReactNode, useId, useRef, useState } from "react";

import { Button } from "../../atoms/Button/Button.tsx";
import { IconButton } from "../../atoms/IconButton/IconButton.tsx";
import { Kbd } from "../../atoms/Kbd/Kbd.tsx";
import { useIsMac } from "../../hooks/useIsMac.ts";
import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import { SEND_BTN_STOP } from "../../styles/fragments.ts";
import { ChatMenu } from "../ChatMenu/ChatMenu.tsx";

export interface SendButtonLabels {
  send?: string;
  stop?: string;
}

/** Which key commits the composer: plain Enter, Shift+Enter, or Cmd/Ctrl+Enter. */
export type SendKeyBehavior = "enter-send" | "shift-enter-send" | "mod-enter-send";

export interface SendButtonProps {
  busy?: boolean;
  onSend?: () => void;
  onStop?: () => void;
  disabled?: boolean;
  labels?: SendButtonLabels;
  /** split mode: a chevron rides the button and a menu toggles send-key behavior. */
  sendKey?: SendKeyBehavior;
  onSendKeyChange?: (behavior: SendKeyBehavior) => void;
  /** Plain-text overrides for the send-key radio rows. Defaults render
   *  platform-aware keycap chips (⌘/Ctrl + Enter via useIsMac). */
  sendKeyLabels?: { enterSend?: string; shiftEnterSend?: string; modEnterSend?: string };
  sendKeyStorageKey?: string;
  /** false renders a single round Send stamp without the chevron segment. */
  split?: boolean;
  /** Stop stamp tone: solid ink (default, quiet run control) or legacy danger red. */
  stopTone?: "ink" | "danger";
  className?: string;
}

export const SEND_KEY_STORAGE = "zj.chat.send-key";
const LEGACY_SEND_KEY_STORAGE = "zjs.send-key";

function isSendKeyBehavior(value: string | null): value is SendKeyBehavior {
  return value === "enter-send" || value === "shift-enter-send" || value === "mod-enter-send";
}

export function readStoredSendKey(storageKey: string = SEND_KEY_STORAGE): SendKeyBehavior {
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

/** Single localStorage write path shared by controlled and uncontrolled
 *  SendButton usage so a host-controlled sendKey choice survives reload too. */
export function persistSendKey(behavior: SendKeyBehavior, storageKey: string = SEND_KEY_STORAGE): void {
  try {
    localStorage.setItem(storageKey, behavior);
  } catch {
    /* storage unavailable */
  }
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
  const isMac = useIsMac();
  const [menuOpen, setMenuOpen] = useState(false);
  const [internalKey, setInternalKey] = useState<SendKeyBehavior>(() => readStoredSendKey(sendKeyStorageKey));
  const chevronRef = useRef<HTMLButtonElement | null>(null);
  const menuId = useId();
  const behavior = controlledKey ?? internalKey;

  const setBehavior = (next: SendKeyBehavior) => {
    setMenuOpen(false);
    setInternalKey(next);
    persistSendKey(next, sendKeyStorageKey);
    onSendKeyChange?.(next);
  };

  if (busy) {
    const stopLabel = labels?.stop ?? t("chat.stop");
    return (
      <Button
        aria-label={stopLabel}
        className={cn(
          stopTone === "ink"
            ? SEND_BTN_STOP
            : "grid size-9 shrink-0 place-items-center rounded-full bg-danger text-on-danger shadow-card hover:shadow-pop active:scale-[0.975] active:dur-press transition-transform dur-base",
          className,
        )}
        onClick={onStop}
        title={stopLabel}
        variant="bare"
      >
        <Square aria-hidden="true" className="size-3 fill-current" />
      </Button>
    );
  }

  const sendLabel = labels?.send ?? t("chat.send");
  if (!split) {
    return (
      <IconButton
        className={cn(
          className,
          disabled && "bg-none! disabled:bg-surface-2 disabled:text-ink-2 disabled:opacity-100 disabled:shadow-none",
        )}
        disabled={disabled}
        label={sendLabel}
        onClick={onSend}
        title={sendLabel}
        variant="primary"
      >
        <Send aria-hidden="true" className="size-4" />
      </IconButton>
    );
  }

  const sendKeySuffix = t("chat.sendKey.suffix");
  const options: Array<{ value: SendKeyBehavior; text: string; chips?: ReactNode }> = [
    {
      value: "enter-send",
      text: sendKeyLabels?.enterSend ?? t("chat.sendKey.enter"),
      chips: sendKeyLabels?.enterSend ? undefined : (
        <>
          <Kbd>Enter</Kbd> {sendKeySuffix}
        </>
      ),
    },
    {
      value: "shift-enter-send",
      text: sendKeyLabels?.shiftEnterSend ?? t("chat.sendKey.shiftEnter"),
      chips: sendKeyLabels?.shiftEnterSend ? undefined : (
        <>
          <Kbd>{isMac ? "⇧" : "Shift"}</Kbd>+<Kbd>Enter</Kbd> {sendKeySuffix}
        </>
      ),
    },
    {
      value: "mod-enter-send",
      text: sendKeyLabels?.modEnterSend ?? t("chat.sendKey.cmdEnter"),
      chips: sendKeyLabels?.modEnterSend ? undefined : (
        <>
          <Kbd>{isMac ? "⌘" : "Ctrl"}</Kbd>+<Kbd>Enter</Kbd> {sendKeySuffix}
        </>
      ),
    },
  ];

  return (
    <div
      className={cn(
        "flex h-9 shrink-0 items-stretch overflow-hidden rounded-full transition-shadow dur-base",
        disabled
          ? "bg-surface-2 text-ink-2 shadow-none ring-1 ring-inset ring-line"
          : "ink-stamp bg-accent-strong text-accent-contrast shadow-card hover:shadow-pop",
        className,
      )}
      data-popup-open={menuOpen ? "" : undefined}
    >
      <Button
        aria-label={sendLabel}
        className={cn(
          "grid h-9 w-10 place-items-center bg-transparent transition-colors dur-fast disabled:pointer-events-none disabled:opacity-100",
          disabled ? "text-ink-2" : "text-accent-contrast hover:bg-accent-strong-hover",
        )}
        disabled={disabled}
        onClick={onSend}
        title={sendLabel}
        variant="bare"
      >
        <Send aria-hidden="true" className="size-4" />
      </Button>
      <span aria-hidden="true" className={cn("my-2.5 w-px shrink-0", disabled ? "bg-line" : "bg-accent-contrast/20")} />
      <Button
        ref={chevronRef}
        aria-controls={menuOpen ? menuId : undefined}
        aria-expanded={menuOpen}
        aria-haspopup="menu"
        aria-label={t("chat.sendKey.title")}
        className={cn(
          "grid h-9 w-7 place-items-center bg-transparent transition-colors dur-fast",
          disabled ? "text-ink-2" : "text-accent-contrast hover:bg-accent-strong-hover",
        )}
        onClick={() => setMenuOpen((open) => !open)}
        title={t("chat.sendKey.title")}
        variant="bare"
      >
        <ChevronDown aria-hidden="true" className="size-3.5" />
      </Button>
      <ChatMenu
        align="end"
        anchorRef={chevronRef}
        ariaLabel={t("chat.sendKey.title")}
        className="w-52"
        id={menuId}
        items={options.map((option) => ({
          key: option.value,
          label: option.text,
          labelNode: option.chips,
          selected: behavior === option.value,
          onClick: () => setBehavior(option.value),
        }))}
        onClose={() => setMenuOpen(false)}
        open={menuOpen}
        side="top"
      />
    </div>
  );
}
