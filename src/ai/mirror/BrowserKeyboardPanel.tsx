// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { ArrowUp, Keyboard } from "lucide-react";
import { useState } from "react";
import { Button } from "../../atoms/Button/index.ts";
import { useZjT } from "../../i18n/index.ts";
import { cn, INPUT, INPUT_IDLE } from "../../styles/index.ts";
import type { MirrorSend } from "./mirrorParts.tsx";

/** Special keys forwarded through `page.keyboard.press` (the host's `key`
 *  input op). Labels are keycap glyphs / universal key names; non-letter
 *  glyphs carry explicit English aria-labels. */
const SPECIAL_KEYS: ReadonlyArray<{ label: string; key: string; aria?: string }> = [
  { label: "Esc", key: "Escape" },
  { label: "Tab", key: "Tab" },
  { label: "Enter", key: "Enter" },
  { label: "⌫", key: "Backspace", aria: "Backspace" },
  { label: "←", key: "ArrowLeft", aria: "ArrowLeft" },
  { label: "↑", key: "ArrowUp", aria: "ArrowUp" },
  { label: "↓", key: "ArrowDown", aria: "ArrowDown" },
  { label: "→", key: "ArrowRight", aria: "ArrowRight" },
];

/** Keyboard input panel shared by the desktop `Popover` and phone `MobileSheet`:
 *  a text field (`type` on Enter) plus the non-printing keys a software keyboard
 *  or bare takeover frame cannot type. */
export function BrowserKeyboardPanel({ send }: { send: MirrorSend }) {
  const t = useZjT();
  const [draft, setDraft] = useState("");
  const sendLabel = t("ai_browser_send");

  return (
    <div className="space-y-3 p-3">
      <form
        className="flex items-center gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          const text = draft.trim();
          if (!text) return;
          setDraft("");
          void send({ type: "type", text });
        }}
      >
        <div className="relative min-w-0 flex-1">
          <Keyboard
            aria-hidden="true"
            className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-ink-3"
          />
          <input
            aria-label={t("ai_browser_type_hint")}
            className={cn(INPUT, INPUT_IDLE, "h-10 w-full ps-9 pe-3 text-base sm:text-sm")}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
              // IME composition owns Enter (candidate pick must not submit)
              if (event.key === "Enter" && event.nativeEvent.isComposing) {
                event.preventDefault();
              }
            }}
            placeholder={t("ai_browser_type_hint")}
            value={draft}
          />
        </div>
        <Button
          aria-label={sendLabel}
          className="size-10 shrink-0 justify-center px-0"
          disabled={!draft.trim()}
          title={sendLabel}
          type="submit"
          variant="primary"
        >
          <ArrowUp aria-hidden="true" className="size-4" />
        </Button>
      </form>

      <div className="grid grid-cols-4 gap-1.5">
        {SPECIAL_KEYS.map((item) => (
          <Button
            aria-label={item.aria ?? (item.key === "Escape" ? t("ai_browser_kb_esc") : item.label)}
            className="h-10 justify-center rounded-field px-1 font-mono text-xs"
            key={item.key}
            onClick={() => {
              void send({ type: "key", key: item.key });
            }}
            size="sm"
            variant="outline"
          >
            {item.key === "Escape" ? t("ai_browser_kb_esc") : item.label}
          </Button>
        ))}
        <Button
          className="col-span-4 h-10 rounded-field font-mono text-xs"
          onClick={() => {
            void send({ type: "key", key: "Space" });
          }}
          size="sm"
          variant="outline"
        >
          {t("ai_browser_kb_space")}
        </Button>
      </div>

      <p className="px-1 text-xs leading-relaxed text-ink-3">{t("ai_browser_control_hint")}</p>
    </div>
  );
}
