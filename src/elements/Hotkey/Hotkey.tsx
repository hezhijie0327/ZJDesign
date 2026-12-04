import { Kbd } from "../../atoms/Kbd/index.ts";

export interface HotkeyProps {
  /** The combo pieces, e.g. ["Ctrl", "Shift", "P"] */
  keys: readonly string[];
  className?: string;
}

/** Hotkey: a key combo rendered as a row of Kbds (the shortcut hint). */
export function Hotkey({ keys, className }: HotkeyProps) {
  return (
    <span className={className ?? "inline-flex items-center gap-1.5"}>
      {keys.map((key) => (
        <Kbd key={key}>{key}</Kbd>
      ))}
    </span>
  );
}
