// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { ArrowUp, Keyboard } from "lucide-react";
import { useCallback, useState } from "react";
import { Button } from "../../atoms/Button/Button.tsx";
import { SearchBox } from "../../elements/SearchBox/SearchBox.tsx";
import { useZjT } from "../../i18n/context.tsx";
import type { MirrorSend } from "./mirrorParts.tsx";

type ZjKey = Parameters<ReturnType<typeof useZjT>>[0];

/** Special keys forwarded through `page.keyboard.press`. Labels use catalog
 *  keys where they exist and locale-neutral keycap glyphs (`⌫`, arrows) for
 *  keys the built-in catalog has no name key for (never hardcoded English). */
const SPECIAL_KEYS: ReadonlyArray<{ glyph: string; key: string; labelKey?: ZjKey }> = [
  { glyph: "Esc", key: "Escape", labelKey: "ai_browser_kb_esc" },
  { glyph: "Tab", key: "Tab" },
  { glyph: "Enter", key: "Enter" },
  { glyph: "⌫", key: "Backspace" },
  { glyph: "←", key: "ArrowLeft" },
  { glyph: "↑", key: "ArrowUp" },
  { glyph: "↓", key: "ArrowDown" },
  { glyph: "→", key: "ArrowRight" },
];

/** Keyboard input panel shared by the desktop `Popover` and phone `MobileSheet`:
 *  TipTap `SearchBox variant="field"` (`format="text"` plain `getText()` so
 *  `*`, `_`, `#` are NEVER markdown-escaped to remote pages; IME-guarded
 *  Enter submits through `onSubmit`; `<form>` stays a `<div>`-shelled outer
 *  wrapper — `SearchBox` field renders no nested `<form>`). */
export function BrowserKeyboardPanel({ send }: { send: MirrorSend }) {
  const t = useZjT();
  const [draft, setDraft] = useState("");
  const sendLabel = t("ai_browser_send");
  const hint = t("ai_browser_type_hint");
  // TipTap Placeholder uses data-placeholder CSS; mirror literal placeholder
  // attribute on the contenteditable surface for native query compatibility.
  const setSurfaceRef = useCallback(
    (el: HTMLDivElement | null) => {
      if (el) el.setAttribute("placeholder", hint);
    },
    [hint],
  );

  const sendText = (value: string) => {
    const text = value.trim();
    if (!text) return;
    setDraft("");
    void send({ type: "type", text });
  };

  return (
    <div className="space-y-3 p-3">
      <form
        className="flex items-center gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          sendText(draft);
        }}
      >
        <SearchBox
          className="min-w-0 flex-1"
          editableRef={setSurfaceRef}
          format="text"
          label={hint}
          onChange={setDraft}
          onSubmit={(next) => sendText(next)}
          placeholder={hint}
          prefix={<Keyboard aria-hidden="true" className="size-4" />}
          singleLine
          value={draft}
          variant="field"
        />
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
        {SPECIAL_KEYS.map((item) => {
          const label = item.labelKey ? t(item.labelKey) : item.glyph;
          return (
            <Button
              aria-label={label}
              className="h-10 justify-center rounded-field px-1 font-mono text-xs"
              key={item.key}
              onClick={() => void send({ type: "key", key: item.key })}
              size="sm"
              variant="outline"
            >
              {label}
            </Button>
          );
        })}
        <Button
          className="col-span-4 h-10 rounded-field font-mono text-xs"
          onClick={() => void send({ type: "key", key: "Space" })}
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
