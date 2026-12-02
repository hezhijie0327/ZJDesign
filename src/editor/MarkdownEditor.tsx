import { type ChangeEvent, type KeyboardEvent, type ReactNode, useRef } from "react";

import { AutoGrowTextarea } from "../components/AutoGrowTextarea.tsx";
import { Markdown } from "../markdown/index.ts";
import { cn } from "../styles/index.ts";

export interface MarkdownEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  /** Show the markdown toolbar (default on) */
  toolbar?: boolean;
  /** Show a live markdown preview under the editor (default off) */
  preview?: boolean;
  rows?: number;
  /** Grow with the content (the ask-composer shape) instead of the fixed
   *  rows + manual resize */
  autoGrow?: boolean;
  /** Composer key handling (Enter-to-send etc.) — the editor never
   *  intercepts keys itself */
  onKeyDown?: (event: KeyboardEvent<HTMLTextAreaElement>) => void;
  /** Extra classes on the textarea (composers trim the mono face) */
  textareaClassName?: string;
  /** Accessible label for the textarea */
  label: string;
  className?: string;
}

interface ToolWrapProps {
  label: string;
  before: string;
  after: string;
  placeholder: string;
  onWrap: (before: string, after: string, placeholder: string) => void;
  children: ReactNode;
}

function ToolWrap({ label, before, after, placeholder, onWrap, children }: ToolWrapProps) {
  return (
    <button
      aria-label={label}
      className="grid size-7 place-items-center rounded-md text-ink-2 transition-colors hover:bg-surface-2 hover:text-ink"
      onClick={() => onWrap(before, after, placeholder)}
      title={label}
      type="button"
    >
      {children}
    </button>
  );
}

interface ToolPrefixProps {
  label: string;
  onPrefixLines: (prefix: string) => void;
  children: ReactNode;
}

function ToolPrefix({ label, onPrefixLines, children }: ToolPrefixProps) {
  return (
    <button
      aria-label={label}
      className="grid size-7 place-items-center rounded-md text-ink-2 transition-colors hover:bg-surface-2 hover:text-ink"
      onClick={() => onPrefixLines("- ")}
      title={label}
      type="button"
    >
      {children}
    </button>
  );
}

/** The family markdown editor: a plain textarea (always reliable input)
 *  with a syntax toolbar that wraps/prefixes the selection, and an optional
 *  live preview rendered through the package Markdown component. The
 *  textarea stays the single source of truth — no contenteditable state. */
export function MarkdownEditor({
  value,
  onChange,
  placeholder,
  toolbar = true,
  preview = false,
  rows = 10,
  autoGrow = false,
  onKeyDown,
  textareaClassName,
  label,
  className,
}: MarkdownEditorProps) {
  const areaRef = useRef<HTMLTextAreaElement>(null);

  const wrap = (before: string, after: string, fallback: string) => {
    const area = areaRef.current;
    if (!area) return;
    const start = area.selectionStart;
    const end = area.selectionEnd;
    const inner = value.slice(start, end) || fallback;
    onChange(value.slice(0, start) + before + inner + after + value.slice(end));
    requestAnimationFrame(() => {
      area.focus();
      area.setSelectionRange(start + before.length + inner.length, start + before.length + inner.length);
    });
  };

  const prefixLines = (prefix: string) => {
    const area = areaRef.current;
    if (!area) return;
    const lineStart = value.lastIndexOf("\n", area.selectionStart - 1) + 1;
    const block = value.slice(lineStart, area.selectionEnd);
    const prefixed = block
      .split("\n")
      .map((line) => (line.startsWith(prefix) ? line : prefix + line))
      .join("\n");
    onChange(value.slice(0, lineStart) + prefixed + value.slice(area.selectionEnd));
  };

  return (
    <div className={cn("rounded-xl border border-line bg-surface focus-within:border-ink-3/40", className)}>
      {toolbar && (
        <div className="flex items-center gap-0.5 border-b border-line/70 px-2 py-1.5">
          <ToolWrap after="**" before="**" label="Bold" onWrap={wrap} placeholder="bold text">
            <span className="font-bold">B</span>
          </ToolWrap>
          <ToolWrap after="*" before="*" label="Italic" onWrap={wrap} placeholder="italic text">
            <span className="italic">I</span>
          </ToolWrap>
          <ToolWrap after="~~" before="~~" label="Strikethrough" onWrap={wrap} placeholder="strike">
            <span className="line-through">S</span>
          </ToolWrap>
          <ToolWrap after="`" before="`" label="Inline code" onWrap={wrap} placeholder="code">
            <span className="font-mono text-xs">{"</>"}</span>
          </ToolWrap>
          <span className="mx-0.5 h-5 w-px bg-line" />
          <ToolPrefix label="Bullet list" onPrefixLines={prefixLines}>
            <span className="text-xs">•—</span>
          </ToolPrefix>
          <ToolPrefix label="Quote" onPrefixLines={prefixLines}>
            <span className="text-xs">❝</span>
          </ToolPrefix>
        </div>
      )}
      {autoGrow ? (
        <AutoGrowTextarea
          aria-label={label}
          className={cn(
            "w-full bg-transparent p-3 font-mono text-sm leading-relaxed text-ink outline-none placeholder:text-ink-3",
            textareaClassName,
          )}
          onChange={(event: ChangeEvent<HTMLTextAreaElement>) => onChange(event.target.value)}
          onKeyDown={onKeyDown}
          placeholder={placeholder}
          ref={areaRef}
          value={value}
        />
      ) : (
        <textarea
          aria-label={label}
          className={cn(
            "w-full resize-y bg-transparent p-3 font-mono text-sm leading-relaxed text-ink outline-none placeholder:text-ink-3",
            textareaClassName,
          )}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={onKeyDown}
          placeholder={placeholder}
          ref={areaRef}
          rows={rows}
          value={value}
        />
      )}
      {preview && (
        <div className="border-t border-line/70 p-3">
          <Markdown className="text-sm">{value}</Markdown>
        </div>
      )}
    </div>
  );
}

/** Slot type for hosts embedding the editor inside richer chrome. */
export type EditorSlot = ReactNode;
