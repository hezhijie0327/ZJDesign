import type { ReactNode } from "react";
import { useState } from "react";

import { Kbd } from "../../atoms/Kbd/Kbd.tsx";
import type { HotkeyBinding } from "../../hooks/useHotkeys.ts";
import { useHotkeys } from "../../hooks/useHotkeys.ts";
import { useZjT } from "../../i18n/context.tsx";
import { Hotkey } from "../Hotkey/Hotkey.tsx";
import { Modal } from "../Modal/Modal.tsx";

export interface ShortcutEntry {
  /** The matching key (see {@link HotkeyBinding.key}) */
  key: string;
  /** The modifier the binding responds to */
  mod?: "meta" | "shift";
  /** Fire while the focus is in an input (default false) */
  allowInInput?: boolean;
  /** The keys as shown in the help sheet (defaults to [key]; write the
   *  display form — "←", "⌘", "K") */
  display?: readonly string[];
  /** What the shortcut does */
  label: ReactNode;
  onFire: () => void;
}

export interface ShortcutLayerProps {
  entries: readonly ShortcutEntry[];
  /** The key that opens the help sheet; pass null to opt out (default "?") */
  helpKey?: string | null;
}

/** ShortcutLayer: the family keyboard layer as ONE component — registers
 *  the app's global shortcuts (the hook does the listening) and carries
 *  the help sheet (`?` opens a modal listing every shortcut with its
 *  Kbd row). Drop it in the app root with the entries table; the help
 *  sheet stays in sync with the same array, so a shortcut never ships
 *  undocumented. */
export function ShortcutLayer({ entries, helpKey = "?" }: ShortcutLayerProps) {
  const t = useZjT();
  const [helpOpen, setHelpOpen] = useState(false);

  const bindings: HotkeyBinding[] = [
    ...entries.map((entry) => ({
      key: entry.key,
      mod: entry.mod,
      allowInInput: entry.allowInInput,
      handler: entry.onFire,
    })),
    ...(helpKey
      ? [
          {
            key: helpKey,
            allowInInput: false,
            handler: () => {
              setHelpOpen((open) => !open);
            },
          },
        ]
      : []),
  ];
  useHotkeys(bindings);

  return (
    <Modal className="max-w-md" label={t("hotkeys.title")} onClose={() => setHelpOpen(false)} open={helpOpen}>
      <div className="relative border-b border-line/70 px-5 pt-5 pb-3">
        <Kbd>{helpKey ?? "?"}</Kbd>
        <h2 className="mt-2 font-serif text-lg font-semibold tracking-tight text-ink">{t("hotkeys.title")}</h2>
      </div>
      <dl className="space-y-1 px-5 py-4">
        {entries.map((entry) => (
          <div
            className="flex min-h-9 items-center justify-between gap-4 rounded-lg px-2 hover:bg-surface-2"
            key={entry.key + String(entry.mod)}
          >
            <dt className="min-w-0 text-sm text-ink-2">{entry.label}</dt>
            <dd className="shrink-0">
              <Hotkey keys={entry.display ?? [entry.key]} />
            </dd>
          </div>
        ))}
      </dl>
      <p className="border-t border-line/60 px-5 py-3 text-xs text-ink-3">{t("hotkeys.hint")}</p>
    </Modal>
  );
}
