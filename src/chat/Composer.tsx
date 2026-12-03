import { Send, Square } from "lucide-react";
import { type KeyboardEvent, type ReactNode, useRef } from "react";

import { AutoGrowTextarea } from "../components/AutoGrowTextarea.tsx";
import { useZjT } from "../i18n/index.ts";
import { cn } from "../styles/index.ts";

export interface ComposerLabels {
  send?: string;
  stop?: string;
}

export interface SendButtonProps {
  busy?: boolean;
  onSend?: () => void;
  onStop?: () => void;
  disabled?: boolean;
  labels?: ComposerLabels;
  className?: string;
}

/** The send/stop morphing button (the family composer's right edge): the
 *  accent disc while idle, the danger disc once a run is live. */
export function SendButton({ busy = false, onSend, onStop, disabled, labels, className }: SendButtonProps) {
  const t = useZjT();
  if (busy) {
    return (
      <button
        aria-label={labels?.stop ?? t("chat.stop")}
        className={cn(
          "grid size-9 shrink-0 place-items-center rounded-lg border border-danger/40 text-danger transition-colors hover:bg-danger/10",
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
    <button
      aria-label={labels?.send ?? t("chat.send")}
      className={cn(
        "grid size-9 shrink-0 place-items-center rounded-lg bg-accent-strong text-accent-contrast transition-colors hover:bg-accent-strong-hover disabled:pointer-events-none disabled:opacity-50",
        className,
      )}
      disabled={disabled}
      title={labels?.send ?? t("chat.send")}
      type="button"
      onClick={onSend}
    >
      <Send aria-hidden="true" className="size-3.5" />
    </button>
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
  className?: string;
}

/** The chat composer: startAddons + the growing textarea + the send/stop
 *  edge, with a slot row above for attachment chips. Enter sends (Shift+
 *  Enter breaks), IME composition safe — a CJK candidate confirm never
 *  fires the send. */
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
  className,
}: ComposerProps) {
  const composingRef = useRef(false);
  const onKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey && !composingRef.current && !event.nativeEvent.isComposing) {
      event.preventDefault();
      if (!busy && value.trim()) {
        onSend?.();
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
          <SendButton disabled={sendDisabled} labels={labels} onSend={onSend} />
        )}
      </div>
    </div>
  );
}
