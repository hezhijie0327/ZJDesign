import { useEffect, useState } from "react";

import { Button } from "../../atoms/Button/Button.tsx";
import { cn } from "../../styles/cn.ts";
import { Hotkey } from "../Hotkey/Hotkey.tsx";

export interface HotkeyInputProps {
  /** The recorded combo, e.g. ["Ctrl", "K"] — the display face when idle */
  value?: readonly string[];
  defaultValue?: readonly string[];
  onValueChange?: (keys: readonly string[]) => void;
  disabled?: boolean;
  className?: string;
  /** Accessible label */
  label: string;
}

const PRETTY: Record<string, string> = {
  ctrl: "Ctrl",
  alt: "Alt",
  shift: "Shift",
  meta: "⌘",
  enter: "Enter",
  escape: "Esc",
  " ": "Space",
};

const pretty = (key: string): string => PRETTY[key.toLowerCase()] ?? (key.length === 1 ? key.toUpperCase() : key);

/** Hotkey input: click (or focus) to start listening — the next keydown
 *  combo (any modifiers + one key) lands as the new value; click again or
 *  blur to stop. Recording state renders the live capture hint. */
export function HotkeyInput({ value, defaultValue, onValueChange, disabled, className, label }: HotkeyInputProps) {
  const [inner, setInner] = useState<readonly string[]>(defaultValue ?? []);
  const [recording, setRecording] = useState(false);
  const current = value ?? inner;
  useEffect(() => {
    if (!recording) return;
    const onKey = (event: KeyboardEvent) => {
      event.preventDefault();
      event.stopPropagation();
      const parts: string[] = [];
      if (event.ctrlKey) parts.push("Ctrl");
      if (event.metaKey) parts.push("⌘");
      if (event.altKey) parts.push("Alt");
      if (event.shiftKey) parts.push("Shift");
      const key = event.key.toLowerCase();
      if (!["control", "meta", "alt", "shift"].includes(key)) {
        parts.push(pretty(event.key));
        if (value === undefined) setInner(parts);
        onValueChange?.(parts);
        setRecording(false);
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [recording, value, onValueChange]);
  return (
    <Button
      variant="bare"
      aria-label={label}
      aria-pressed={recording}
      className={cn(
        "inline-flex h-9 min-w-28 items-center justify-center gap-2 rounded-field border border-line bg-surface px-3 transition-colors hover:border-ink-3/50 focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/25 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-40",
        recording && "border-accent bg-accent-soft",
        className,
      )}
      disabled={disabled}
      onClick={() => setRecording((v) => !v)}
      type="button"
    >
      {recording ? (
        <span className="animate-pulse font-mono text-control text-accent">…</span>
      ) : current.length > 0 ? (
        <Hotkey keys={current} />
      ) : (
        <span className="text-control text-ink-3">{label}</span>
      )}
    </Button>
  );
}
