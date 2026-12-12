// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Select } from "../elements/Select/Select.tsx";
import { useZjT } from "../i18n/index.ts";
import { CODE_LANGS } from "../markdown/CodeCard.tsx";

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
 *  value falls back to plain text. */
export function CodeLanguageSelect({ value, onValueChange, className, label }: CodeLanguageSelectProps) {
  const t = useZjT();
  const options = CODE_LANGS.map((lang) => ({ value: lang, label: LANG_LABELS[lang] ?? lang }));
  return (
    <Select
      className={className}
      label={label ?? t("editor.codeLanguage")}
      onValueChange={onValueChange}
      options={options}
      value={value}
    />
  );
}
