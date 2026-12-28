import { Kbd } from "../../atoms/Kbd/Kbd.tsx";
import { useIsMac } from "../../hooks/useIsMac.ts";
import { cn } from "../../styles/cn.ts";

export interface HotkeyProps {
  /** The combo pieces in cross-platform canonical names (e.g. ["Ctrl", "Shift", "P"]):
   *  Ctrl/Control/Mod auto-render ⌘ on Apple platforms and Ctrl elsewhere;
   *  Shift → ⇧ and Alt → ⌥ on Apple platforms. Explicit labels/symbols pass through. */
  keys: readonly string[];
  className?: string;
}

/** Map canonical modifier aliases to platform keycap labels. */
function hotkeyKeyLabel(key: string, isMac: boolean): string {
  switch (key) {
    case "Ctrl":
    case "Control":
    case "Mod":
      return isMac ? "⌘" : "Ctrl";
    case "Shift":
      return isMac ? "⇧" : "Shift";
    case "Alt":
      return isMac ? "⌥" : "Alt";
    default:
      return key;
  }
}

/** Hotkey: the ONE keycap combo skin — adjacent `<Kbd>` keycaps separated by
 *  gap alone (never "+" or one packed cap). Resolves platform modifier names
 *  internally via `useIsMac()` (SSR-safe) so callers pass ONE canonical `keys`
 *  array (`["Ctrl", "K"]`) with zero `isMac ? ... : ...` ternaries. Counted
 *  labels keep repeated key names unique without array-index keys. */
export function Hotkey({ keys, className }: HotkeyProps) {
  const isMac = useIsMac();
  const counts = new Map<string, number>();
  return (
    <span className={cn("inline-flex items-center gap-1.5", className)}>
      {keys.map((key) => {
        const label = hotkeyKeyLabel(key, isMac);
        const n = (counts.get(label) ?? 0) + 1;
        counts.set(label, n);
        return <Kbd key={`${label}-${n}`}>{label}</Kbd>;
      })}
    </span>
  );
}
