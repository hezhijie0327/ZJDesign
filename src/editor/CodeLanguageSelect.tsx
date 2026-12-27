// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import type { DropdownOption } from "../elements/Dropdown/Dropdown.tsx";
import { Dropdown } from "../elements/Dropdown/Dropdown.tsx";
import { useZjT } from "../i18n/context.tsx";
import { CODE_LANGS } from "../markdown/shikiThemes.ts";
import { cn } from "../styles/cn.ts";

export interface CodeLanguageSelectProps {
  value: string;
  onValueChange: (value: string) => void;
  className?: string;
  /** Accessible label (defaults to the catalog's language-picker label) */
  label?: string;
  disabled?: boolean;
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

/** CodeLanguageSelect: a standalone fence-language picker preset over the
 *  family `Dropdown` (used by hosts and code composers; TipTap code blocks do
 *  not auto-mount a NodeView picker today). Fed by the CODE_LANGS whitelist
 *  that the highlighter teaches. Menu renders on strong-glass `MENU` with
 *  mono labels and rides Dropdown's portaled fixed placement, overlay-stack
 *  Escape and glass-out exit lifecycle. */
export function CodeLanguageSelect({ value, onValueChange, className, label, disabled }: CodeLanguageSelectProps) {
  const t = useZjT();
  const text = label ?? t("editor.codeLanguage");
  const options: DropdownOption[] = CODE_LANGS.map((lang) => ({
    value: lang,
    label: LANG_LABELS[lang] ?? lang,
  }));

  return (
    <Dropdown
      ariaLabel={text}
      className={cn("inline-block w-auto", className)}
      disabled={disabled}
      menuClassName="font-mono"
      onChange={onValueChange}
      options={options}
      triggerClassName="h-7 min-w-32 font-mono"
      value={value}
      variant="field"
    />
  );
}
