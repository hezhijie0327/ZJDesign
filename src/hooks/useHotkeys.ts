import { useEffect, useRef } from "react";

export interface HotkeyBinding {
  /** The key: a single character ("t", "l", "?") or a KeyboardEvent.key
   *  value ("ArrowLeft", "Enter"). Single letters match case-insensitively. */
  key: string;
  /** The modifier: "meta" accepts ⌘ and Ctrl alike, "shift" requires
   *  Shift, omitted = the bare key. */
  mod?: "meta" | "shift";
  /** Fire while the focus sits in an input/textarea/select/contenteditable
   *  (default false — typing "t" into a composer must never flip the theme). */
  allowInInput?: boolean;
  /** preventDefault the event when matched (default true — the shortcut
   *  wins over the browser's own binding for that key). */
  preventDefault?: boolean;
  handler: (event: KeyboardEvent) => void;
}

const EDITABLE = new Set(["input", "textarea", "select"]);

function isEditable(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return EDITABLE.has(target.tagName.toLowerCase()) || target.isContentEditable;
}

/** Global keyboard shortcuts, the family's one keyboard layer. One
 *  window keydown listener for the whole binding set; IME composition
 *  and key auto-repeat never fire, and typing contexts are immune unless
 *  a binding opts in. Re-rendering just swaps the handler table — the
 *  listener is attached once. */
export function useHotkeys(bindings: readonly HotkeyBinding[]): void {
  const table = useRef(bindings);
  table.current = bindings;

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.repeat || event.isComposing) return;
      const target = event.target;
      const inEditable = isEditable(target);
      for (const binding of table.current) {
        if (binding.mod === "meta") {
          if (!(event.metaKey || event.ctrlKey)) continue;
        } else {
          if (event.metaKey || event.ctrlKey) continue;
          // a shifted PUNCTUATION character (? / : etc.) IS the literal key on
          // standard layouts — only letter/digit bindings treat Shift as a mod
          const literalShift = binding.key.length === 1 && !/[a-z0-9]/i.test(binding.key);
          if (binding.mod === "shift" ? !event.shiftKey : event.shiftKey && !literalShift) continue;
        }
        if (!binding.allowInInput && inEditable) continue;
        const hit =
          binding.key.length === 1 ? event.key.toLowerCase() === binding.key.toLowerCase() : event.key === binding.key;
        if (!hit) continue;
        if (binding.preventDefault !== false) event.preventDefault();
        binding.handler(event);
        return;
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);
}
