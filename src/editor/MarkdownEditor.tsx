import { Eye, EyeOff, PencilLine } from "lucide-react";
import { type ChangeEvent, type KeyboardEvent, type ReactNode, type Ref, useRef, useState } from "react";

import { AutoGrowTextarea } from "../components/AutoGrowTextarea.tsx";
import { useZjT } from "../i18n/index.ts";
import { Markdown } from "../markdown/index.ts";
import { cn } from "../styles/index.ts";

export interface MarkdownEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  /** Show the markdown toolbar (default on) */
  toolbar?: boolean;
  /** Offer the live-preview toggle: the toolbar gains an eye switch and the
   *  rendered markdown shows under the textarea while it is on (default
   *  off). `defaultPreview` picks the initial side. */
  preview?: boolean;
  /** Start with the preview on (needs `preview`; default off) */
  defaultPreview?: boolean;
  rows?: number;
  /** Grow with the content (the ask-composer shape) instead of the fixed
   *  rows + manual resize */
  autoGrow?: boolean;
  /** Composer key handling (Enter-to-send etc.) — the editor never
   *  intercepts keys itself */
  onKeyDown?: (event: KeyboardEvent<HTMLTextAreaElement>) => void;
  /** Ref passthrough to the textarea (composers focus/select it) */
  textareaRef?: Ref<HTMLTextAreaElement>;
  /** Extra props spread onto the textarea (combobox aria-* on composers) */
  textareaProps?: Omit<
    React.TextareaHTMLAttributes<HTMLTextAreaElement>,
    "value" | "onChange" | "onKeyDown" | "placeholder" | "className" | "style" | "rows" | "ref"
  >;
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
 *  live preview — the toolbar's eye switch flips between the raw source and
 *  the rendered markdown (through the package Markdown component) without
 *  losing the draft. The textarea stays the single source of truth — no
 *  contenteditable state. */
export function MarkdownEditor({
  value,
  onChange,
  placeholder,
  toolbar = true,
  preview = false,
  defaultPreview = false,
  rows = 10,
  autoGrow = false,
  onKeyDown,
  textareaRef,
  textareaProps,
  textareaClassName,
  label,
  className,
}: MarkdownEditorProps) {
  const t = useZjT();
  const areaRef = useRef<HTMLTextAreaElement>(null);
  const [showPreview, setShowPreview] = useState(defaultPreview && preview);

  const setArea = (el: HTMLTextAreaElement | null) => {
    areaRef.current = el;
    if (typeof textareaRef === "function") {
      textareaRef(el);
    } else if (textareaRef) {
      textareaRef.current = el;
    }
  };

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

  const showSource = !preview || !showPreview;
  const previewToggle = preview ? (
    <button
      aria-label={showPreview ? t("editor.edit") : t("editor.preview")}
      aria-pressed={showPreview}
      className="ms-auto grid size-7 place-items-center rounded-md text-ink-2 transition-colors hover:bg-surface-2 hover:text-ink aria-pressed:bg-accent-soft aria-pressed:text-accent"
      onClick={() => {
        setShowPreview((on) => !on);
      }}
      title={showPreview ? t("editor.edit") : t("editor.preview")}
      type="button"
    >
      {showPreview ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
    </button>
  ) : null;

  return (
    <div className={cn("rounded-xl border border-line bg-surface focus-within:border-ink-3/40", className)}>
      {toolbar && (
        <div className="flex items-center gap-0.5 border-b border-line/70 px-2 py-1.5">
          {showSource ? (
            <>
              <ToolWrap after="**" before="**" label={t("editor.bold")} onWrap={wrap} placeholder="bold text">
                <span className="font-bold">B</span>
              </ToolWrap>
              <ToolWrap after="*" before="*" label={t("editor.italic")} onWrap={wrap} placeholder="italic text">
                <span className="italic">I</span>
              </ToolWrap>
              <ToolWrap after="~~" before="~~" label={t("editor.strike")} onWrap={wrap} placeholder="strike">
                <span className="line-through">S</span>
              </ToolWrap>
              <ToolWrap after="`" before="`" label={t("editor.code")} onWrap={wrap} placeholder="code">
                <span className="font-mono text-xs">{"</>"}</span>
              </ToolWrap>
              <span className="mx-0.5 h-5 w-px bg-line" />
              <ToolPrefix label={t("editor.bulletList")} onPrefixLines={prefixLines}>
                <span className="text-xs">•—</span>
              </ToolPrefix>
              <ToolPrefix label={t("editor.quote")} onPrefixLines={prefixLines}>
                <span className="text-xs">❝</span>
              </ToolPrefix>
            </>
          ) : (
            <>
              <PencilLine aria-hidden="true" className="mx-1 size-3.5 text-ink-3" />
              <span className="text-xs text-ink-3">{t("editor.preview")}</span>
            </>
          )}
          {previewToggle}
        </div>
      )}
      {showSource ? (
        autoGrow ? (
          <AutoGrowTextarea
            aria-label={label}
            className={cn(
              "w-full bg-transparent p-3 font-mono text-sm leading-relaxed text-ink outline-none placeholder:text-ink-3",
              textareaClassName,
            )}
            onChange={(event: ChangeEvent<HTMLTextAreaElement>) => onChange(event.target.value)}
            onKeyDown={onKeyDown}
            placeholder={placeholder}
            ref={setArea}
            value={value}
            {...textareaProps}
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
            ref={setArea}
            rows={rows}
            value={value}
            {...textareaProps}
          />
        )
      ) : (
        /* the preview pane: rendered markdown inside the same shell height
           rhythm — the toolbar stays visible so the eye switch back is one
           click, and the draft value is untouched */
        <div className="p-3">
          {value.trim() ? (
            <Markdown className="text-sm">{value}</Markdown>
          ) : (
            <p className="text-sm text-ink-3">{placeholder}</p>
          )}
        </div>
      )}
    </div>
  );
}

/** Slot type for hosts embedding the editor inside richer chrome. */
export type EditorSlot = ReactNode;
