import { type ReactNode, useMemo, useRef, useState } from "react";

import { Button } from "../../atoms/Button/Button.tsx";
import { IconButton } from "../../atoms/IconButton/IconButton.tsx";
import { useZjT } from "../../i18n/context.tsx";
import type { ZjStringKey } from "../../i18n/en.ts";
import { cn } from "../../styles/cn.ts";
import { Popover } from "../Popover/Popover.tsx";
import { SearchBox } from "../SearchBox/SearchBox.tsx";

export interface EmojiPickerProps {
  value?: string;
  onValueChange?: (emoji: string) => void;
  /** Trigger node (avatar editor, reaction buttons); defaults to the current emoji disc */
  children?: ReactNode;
  className?: string;
  label?: string;
}

/** The built-in emoji table (system emoji only — the family's zero-webfont
 *  rule): ~260 common glyphs across 8 categories. */
const CATEGORIES: readonly { name: string; labelKey: ZjStringKey; emojis: readonly string[] }[] = [
  {
    name: "Smileys",
    labelKey: "emoji.catSmileys",
    emojis:
      "😀 😃 😄 😁 😆 😅 🤣 😂 🙂 😉 😊 😇 🥰 😍 🤩 😘 😗 😚 😋 😜 🤪 🤗 🤭 🤫 🤔 😐 😑 😶 🙄 😏 😣 😥 😮 😯 😴 😌 😔 😕 🙃 😲 ☹️ 🙁 😖 😞 😟 😤 😢 😭 😦 😧 😨 😩 🤯 😬 😰 😱".split(
        " ",
      ),
  },
  {
    name: "Gestures",
    labelKey: "emoji.catGestures",
    emojis: "👋 🤚 ✋ 🖖 👌 🤌 🤏 ✌️ 🤞 🤟 🤘 🤙 👈 👉 👆 👇 ☝️ 👍 👎 ✊ 👊 🤛 🤜 👏 🙌 👐 🤲 🤝 🙏 💪".split(" "),
  },
  {
    name: "Objects",
    labelKey: "emoji.catObjects",
    emojis: "⌚ 📱 💻 ⌨️ 🖥 🖨 🖱 💽 💾 💿 📀 🎥 📷 📸 📹 🔋 🔌 💡 🔍 📔 📒 📓 📗 📘 📙 📚 📖 🔖 🧷 🔗 📎".split(" "),
  },
  {
    name: "Nature",
    labelKey: "emoji.catNature",
    emojis:
      "🐶 🐱 🐭 🐹 🐰 🦊 🐻 🐼 🐨 🐯 🦁 🐮 🐷 🐸 🐵 🐔 🐧 🐦 🦆 🦉 🦀 🐙 🐢 🐍 🐳 🐬 🌵 🌲 🌳 🌴 🌱 🌿 ☘️ 🍀 🍁 🍄 🌾 💐 🌷 🌹 🥀 🌺 🌸 🌼 🌻 🌞 🌝 🌚 🌈 ⭐ 🌟 ✨ ⚡ ☄️ 💫 ☀️ 🌤 ⛅ 🌧 ⛈ ❄️ ☃️ 🌊 🌍".split(
        " ",
      ),
  },
  {
    name: "Food",
    labelKey: "emoji.catFood",
    emojis:
      "🍏 🍎 🍐 🍊 🍋 🍌 🍉 🍇 🍓 🫐 🍈 🍒 🍑 🥭 🍍 🥥 🥝 🍅 🥑 🥦 🥕 🌽 🌶 🥒 🥬 🧄 🧅 🥔 🍠 🥐 🍞 🥖 🥨 🧀 🥚 🍳 🥞 🧇 🥓 🍗 🍖 🌭 🍔 🍟 🍕 🥪 🌮 🌯 🥗 🍝 🍜 🍲 🍛 🍣 🍱 🍚 🍙 🍢 🍡 🍧 🍨 🍦 🍰 🎂 🧁 🥧 🍫 🍬 🍭 🍩 🍪 ☕ 🍵 🧋 🥤 🍺 🍻 🥂 🍷".split(
        " ",
      ),
  },
  {
    name: "Activity",
    labelKey: "emoji.catActivity",
    emojis:
      "⚽ 🏀 🏈 ⚾ 🎾 🏐 🏉 🎱 🏓 🏸 🥅 🏒 🏑 🥍 🏏 ⛳ 🏹 🎣 🤿 🥊 🥋 🎽 🛹 🛼 🏆 🥇 🥈 🥉 🎖 🏵 🎫 🎪 🎭 🎨 🎬 🎤 🎧 🎼 🎹 🥁 🎷 🎺 🎸 🪕 🎻".split(
        " ",
      ),
  },
  {
    name: "Travel",
    labelKey: "emoji.catTravel",
    emojis:
      "🚗 🚕 🚙 🚌 🚎 🏎 🚓 🚑 🚒 🚐 🛻 🚚 🚛 🚜 🛵 🏍 🚲 🚨 🚔 🚍 🚘 🚖 🚡 🚠 🚟 🚃 🚋 🚞 🚝 🚄 🚅 🚈 🚂 🚆 🚇 🚊 🚉 ✈️ 🛫 🛬 🛩 💺 🛰 🚀 🛸 🚁 🛶 ⛵ 🚤 🛥 🛳 ⛴ 🚢 ⚓ 🪝 ⛽ 🚧 🚦 🚥 🗺 🗿 🗽 🗼 🏰 🏯 🎡 🎢".split(
        " ",
      ),
  },
  {
    name: "Symbols",
    labelKey: "emoji.catSymbols",
    emojis:
      "❤️ 🧡 💛 💚 💙 💜 🖤 🤍 🤎 💔 ❣️ 💕 💞 💓 💗 💖 💘 💝 💟 ☮️ ✝️ ☪️ 🕉 ☸️ ✡️ 🔯 🕎 ☯️ ☦️ ⛎ ♈ ♉ ♊ ♋ ♌ ♍ ♎ ♏ ♐ ♑ ♒ ♓ 🆔 ⚛️ 🉑 ☢️ ☣️ ✅ ❌ ❎ ➕ ➖ ➗ ✖️ 💯 💢 💥 💫 💦 💨".split(
        " ",
      ),
  },
];

/** EmojiPicker: the categorized emoji grid behind an `IconButton` trigger
 *  (system emoji only — the zero-webfont rule) with a TipTap `SearchBox`
 *  filter. Typing an emoji glyph matches that glyph directly; typing a
 *  category name matches the whole category (was: category-name-only match
 *  so typing `"😀"` returned nothing). Picking fires `onValueChange` and closes. */
export function EmojiPicker({ value, onValueChange, children, className, label }: EmojiPickerProps) {
  const t = useZjT();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const ref = useRef<HTMLButtonElement>(null);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CATEGORIES;
    const out: { name: string; labelKey: ZjStringKey; emojis: readonly string[] }[] = [];
    for (const category of CATEGORIES) {
      const localized = t(category.labelKey).toLowerCase();
      if (category.name.toLowerCase().includes(q) || localized.includes(q)) {
        out.push(category);
        continue;
      }
      const matched = category.emojis.filter((emoji) => emoji.toLowerCase().includes(q));
      if (matched.length > 0) out.push({ ...category, emojis: matched });
    }
    return out;
  }, [query, t]);
  return (
    <span className={cn("relative inline-flex", className)}>
      <IconButton
        label={label ?? t("emoji.filter")}
        aria-haspopup="dialog"
        expanded={open}
        className="text-2xl"
        onClick={() => setOpen((v) => !v)}
        ref={ref}
      >
        {children ?? value ?? "😀"}
      </IconButton>
      <Popover align="start" anchorRef={ref} className="w-72 p-2" onClose={() => setOpen(false)} open={open}>
        <div className="space-y-2">
          <SearchBox
            label={t("emoji.filter")}
            onChange={setQuery}
            onClear={() => setQuery("")}
            placeholder={t("emoji.search")}
            value={query}
            variant="panel"
          />
          {filtered.map((category) => (
            <div key={category.name}>
              <p className="mb-1 font-mono text-xs uppercase tracking-wider text-ink-3">{t(category.labelKey)}</p>
              <div className="grid grid-cols-8 gap-0.5">
                {category.emojis.map((emoji) => (
                  <Button
                    variant="bare"
                    aria-label={emoji}
                    className="grid size-8 place-items-center rounded-md text-xl transition-colors hover:bg-surface-2"
                    key={emoji}
                    onClick={() => {
                      onValueChange?.(emoji);
                      setOpen(false);
                    }}
                    title={emoji}
                    type="button"
                  >
                    {emoji}
                  </Button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Popover>
    </span>
  );
}
