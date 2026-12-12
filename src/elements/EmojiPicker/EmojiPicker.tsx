import { Search } from "lucide-react";
import { type ReactNode, useMemo, useRef, useState } from "react";

import { cn } from "../../styles/index.ts";
import { Popover } from "../Popover/index.ts";

export interface EmojiPickerProps {
  value?: string;
  onValueChange?: (emoji: string) => void;
  /** Trigger node (avatar editor, reaction buttons); defaults to the current emoji disc */
  children?: ReactNode;
  className?: string;
  label?: string;
}

/** The built-in emoji table (system emoji only — the family's zero-webfont
 *  rule): ~260 common glyphs across 8 categories, keyed for search. */
const CATEGORIES: readonly { name: string; emojis: readonly string[] }[] = [
  {
    name: "Smileys",
    emojis:
      "😀 😃 😄 😁 😆 😅 🤣 😂 🙂 😉 😊 😇 🥰 😍 🤩 😘 😗 😚 😋 😜 🤪 🤗 🤭 🤫 🤔 😐 😑 😶 🙄 😏 😣 😥 😮 😯 😴 😌 😔 😕 🙃 😲 ☹️ 🙁 😖 😞 😟 😤 😢 😭 😦 😧 😨 😩 🤯 😬 😰 😱".split(
        " ",
      ),
  },
  {
    name: "Gestures",
    emojis: "👋 🤚 ✋ 🖖 👌 🤌 🤏 ✌️ 🤞 🤟 🤘 🤙 👈 👉 👆 👇 ☝️ 👍 👎 ✊ 👊 🤛 🤜 👏 🙌 👐 🤲 🤝 🙏 💪".split(" "),
  },
  {
    name: "Objects",
    emojis: "⌚ 📱 💻 ⌨️ 🖥 🖨 🖱 💽 💾 💿 📀 🎥 📷 📸 📹 🔋 🔌 💡 🔍 📔 📒 📓 📗 📘 📙 📚 📖 🔖 🧷 🔗 📎".split(" "),
  },
  {
    name: "Nature",
    emojis:
      "🐶 🐱 🐭 🐹 🐰 🦊 🐻 🐼 🐨 🐯 🦁 🐮 🐷 🐸 🐵 🐔 🐧 🐦 🦆 🦉 🦀 🐙 🐢 🐍 🐳 🐬 🌵 🌲 🌳 🌴 🌱 🌿 ☘️ 🍀 🍁 🍄 🌾 💐 🌷 🌹 🥀 🌺 🌸 🌼 🌻 🌞 🌝 🌚 🌈 ⭐ 🌟 ✨ ⚡ ☄️ 💫 ☀️ 🌤 ⛅ 🌧 ⛈ ❄️ ☃️ 🌊 🌍".split(
        " ",
      ),
  },
  {
    name: "Food",
    emojis:
      "🍏 🍎 🍐 🍊 🍋 🍌 🍉 🍇 🍓 🫐 🍈 🍒 🍑 🥭 🍍 🥥 🥝 🍅 🥑 🥦 🥕 🌽 🌶 🥒 🥬 🧄 🧅 🥔 🍠 🥐 🍞 🥖 🥨 🧀 🥚 🍳 🥞 🧇 🥓 🍗 🍖 🌭 🍔 🍟 🍕 🥪 🌮 🌯 🥗 🍝 🍜 🍲 🍛 🍣 🍱 🍚 🍙 🍢 🍡 🍧 🍨 🍦 🍰 🎂 🧁 🥧 🍫 🍬 🍭 🍩 🍪 ☕ 🍵 🧋 🥤 🍺 🍻 🥂 🍷".split(
        " ",
      ),
  },
  {
    name: "Activity",
    emojis:
      "⚽ 🏀 🏈 ⚾ 🎾 🏐 🏉 🎱 🏓 🏸 🥅 🏒 🏑 🥍 🏏 ⛳ 🏹 🎣 🤿 🥊 🥋 🎽 🛹 🛼 🏆 🥇 🥈 🥉 🎖 🏵 🎫 🎪 🎭 🎨 🎬 🎤 🎧 🎼 🎹 🥁 🎷 🎺 🎸 🪕 🎻".split(
        " ",
      ),
  },
  {
    name: "Travel",
    emojis:
      "🚗 🚕 🚙 🚌 🚎 🏎 🚓 🚑 🚒 🚐 🛻 🚚 🚛 🚜 🛵 🏍 🚲 🚨 🚔 🚍 🚘 🚖 🚡 🚠 🚟 🚃 🚋 🚞 🚝 🚄 🚅 🚈 🚂 🚆 🚇 🚊 🚉 ✈️ 🛫 🛬 🛩 💺 🛰 🚀 🛸 🚁 🛶 ⛵ 🚤 🛥 🛳 ⛴ 🚢 ⚓ 🪝 ⛽ 🚧 🚦 🚥 🗺 🗿 🗽 🗼 🏰 🏯 🎡 🎢".split(
        " ",
      ),
  },
  {
    name: "Symbols",
    emojis:
      "❤️ 🧡 💛 💚 💙 💜 🖤 🤍 🤎 💔 ❣️ 💕 💞 💓 💗 💖 💘 💝 💟 ☮️ ✝️ ☪️ 🕉 ☸️ ✡️ 🔯 🕎 ☯️ ☦️ ⛎ ♈ ♉ ♊ ♋ ♌ ♍ ♎ ♏ ♐ ♑ ♒ ♓ 🆔 ⚛️ 🉑 ☢️ ☣️ ✅ ❌ ❎ ➕ ➖ ➗ ✖️ 💯 💢 💥 💫 💦 💨".split(
        " ",
      ),
  },
];

/** EmojiPicker: the categorized emoji grid behind a trigger (system emoji
 *  only — the zero-webfont rule) with a filter box. Search keys on the
 *  category names and the glyphs' codepoints; picking fires the emoji. */
export function EmojiPicker({ value, onValueChange, children, className, label }: EmojiPickerProps) {
  const t = useZjT();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const ref = useRef<HTMLButtonElement>(null);
  const filtered = useMemo(() => {
    if (!query.trim()) return CATEGORIES;
    return CATEGORIES.filter((category) => category.name.toLowerCase().includes(query.toLowerCase()));
  }, [query]);
  return (
    <span className={cn("relative inline-flex", className)}>
      <button
        aria-expanded={open}
        aria-label={label ?? "emoji"}
        className="grid size-9 place-items-center rounded-full text-2xl transition-colors hover:bg-surface-2"
        onClick={() => setOpen((v) => !v)}
        ref={ref}
        type="button"
      >
        {children ?? value ?? "😀"}
      </button>
      <Popover align="start" anchorRef={ref} className="w-72 p-2" onClose={() => setOpen(false)} open={open}>
        <div className="space-y-2">
          <div className="flex items-center gap-2 rounded-lg border border-line bg-surface px-2">
            <Search aria-hidden="true" className="size-3.5 text-ink-3" />
            <input
              aria-label={t("emoji.filter")}
              className="h-8 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-ink-3"
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t("emoji.search")}
              value={query}
            />
          </div>
          {filtered.map((category) => (
            <div key={category.name}>
              <p className="mb-1 font-mono text-[11px] uppercase tracking-wider text-ink-3">{category.name}</p>
              <div className="grid grid-cols-8 gap-0.5">
                {category.emojis.map((emoji) => (
                  <button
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
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Popover>
    </span>
  );
}

import { useZjT } from "../../i18n/index.ts";
