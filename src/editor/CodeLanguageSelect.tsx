// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { ChevronDown } from "lucide-react";
import { type KeyboardEvent, useEffect, useId, useRef, useState } from "react";

import { useZjT } from "../i18n/index.ts";
import { CODE_LANGS } from "../markdown/CodeCard.tsx";
import { cn, MENU, MENU_ROW, PRESS } from "../styles/index.ts";

export interface CodeLanguageSelectProps {
  value: string;
  onValueChange: (value: string) => void;
  className?: string;
  /** Accessible label (defaults to the catalog's language-picker label) */
  label?: string;
}

const LANG_LABELS: Record<string, string> = {
  bash: "Bash",
  shell: "Shell",
  typescript: "TypeScript",
  ts: "TypeScript",
  javascript: "JavaScript",
  js: "JavaScript",
  python: "Python",
  yaml: "YAML",
  go: "Go",
  dockerfile: "Dockerfile",
  json: "JSON",
  toml: "TOML",
  ini: "INI",
  css: "CSS",
  batch: "Batch",
  sql: "SQL",
  rust: "Rust",
  java: "Java",
  c: "C",
  cpp: "C++",
  text: "Plain text",
};

/** CodeLanguageSelect: the fence-language picker (the editor's code-block
 *  segment and any host code composer). Fed by the family's CODE_LANGS
 *  whitelist — the same list the highlighter teaches; an unknown stored
 *  value falls back to the raw value in the trigger and plain text options
 *  stay intact. Strong-glass MENU + mono MENU_ROW options, instant close on
 *  select (no exit-presence window on a keyboard-adjacent picker). */
export function CodeLanguageSelect({ value, onValueChange, className, label }: CodeLanguageSelectProps) {
  const t = useZjT();
  const text = label ?? t("editor.codeLanguage");
  const options = CODE_LANGS.map((lang) => ({ value: lang, label: LANG_LABELS[lang] ?? lang }));
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const currentIndex = Math.max(
    0,
    options.findIndex((option) => option.value === value),
  );
  const current = options[currentIndex];

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [open]);

  const openMenu = () => {
    setActive(currentIndex);
    setOpen(true);
  };

  const commit = (index: number) => {
    const option = options[index];
    if (!option) return;
    onValueChange(option.value);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!open) {
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        event.stopPropagation();
        openMenu();
      }
      return;
    }
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        event.stopPropagation();
        setActive((index) => (index + 1) % options.length);
        break;
      case "ArrowUp":
        event.preventDefault();
        event.stopPropagation();
        setActive((index) => (index - 1 + options.length) % options.length);
        break;
      case "Home":
        event.preventDefault();
        event.stopPropagation();
        setActive(0);
        break;
      case "End":
        event.preventDefault();
        event.stopPropagation();
        setActive(options.length - 1);
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        event.stopPropagation();
        commit(active);
        break;
      case "Escape":
        event.preventDefault();
        event.stopPropagation();
        setOpen(false);
        triggerRef.current?.focus();
        break;
      default:
        break;
    }
  };

  return (
    <div className={cn("relative inline-block", className)} onKeyDown={onKeyDown} ref={rootRef}>
      <button
        aria-activedescendant={open ? `${menuId}-${active}` : undefined}
        aria-controls={open ? menuId : undefined}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={text}
        className={cn(
          "inline-flex h-7 min-w-32 cursor-pointer items-center justify-between gap-2 rounded-field border border-line bg-surface px-2.5 font-mono text-control text-ink hover:border-ink-3/50",
          PRESS,
        )}
        onClick={() => {
          if (open) setOpen(false);
          else openMenu();
        }}
        ref={triggerRef}
        role="combobox"
        type="button"
      >
        <span className="truncate">{current?.label ?? value}</span>
        <ChevronDown
          aria-hidden="true"
          className={cn("size-3.5 shrink-0 text-ink-3 transition-transform dur-fast", open && "rotate-180")}
        />
      </button>
      {open ? (
        <div
          aria-label={text}
          className={cn(MENU, "absolute left-0 top-full z-90 mt-1 max-h-56 min-w-40 overflow-y-auto animate-glass-in")}
          id={menuId}
          role="listbox"
        >
          {options.map((option, index) => (
            <button
              aria-selected={option.value === value}
              className={cn(MENU_ROW, "font-mono text-control", index === active && "bg-accent-soft text-accent")}
              id={`${menuId}-${index}`}
              key={option.value}
              onClick={() => commit(index)}
              onMouseDown={(event) => event.preventDefault()}
              onMouseEnter={() => setActive(index)}
              role="option"
              tabIndex={-1}
              type="button"
            >
              <span className="truncate">{option.label}</span>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
