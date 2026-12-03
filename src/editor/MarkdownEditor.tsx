import { Code, PencilLine, Sparkles } from "lucide-react";
import { type ChangeEvent, type KeyboardEvent, type ReactNode, type Ref, useEffect, useRef, useState } from "react";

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
  /** Offer live rendering (default off): while enabled the source renders as
   *  markdown after a short typing pause — typing `**test**` shows bold
   *  "test" without any manual preview click — and clicking the rendered
   *  view resumes editing. The toolbar gains a switch between the live view
   *  and the plain source; disabled means the plain textarea at all times. */
  preview?: boolean;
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

/** The pause after which typing settles into the rendered view. */
const LIVE_RENDER_DELAY = 600;

/** The family markdown editor: a plain textarea (always reliable input)
 *  with a syntax toolbar that wraps/prefixes the selection, and an optional
 *  LIVE RENDER — after a short typing pause the draft renders as markdown
 *  (through the package Markdown component).  The textarea NEVER unmounts:
 *  in the rendered state it turns transparent and absolutely positioned
 *  under the draft, so focus (and the next keystroke) survives the flip and
 *  clicking the draft re-enters the source. The toolbar's switch pins the
 *  plain source instead. The textarea stays the single source of truth —
 *  no contenteditable state. */
export function MarkdownEditor({
  value,
  onChange,
  placeholder,
  toolbar = true,
  preview = false,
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
  // `live` is the mode (only meaningful with `preview`); `editing` is the
  // surface — the raw textarea, or the rendered draft once typing settles
  const [live, setLive] = useState(preview);
  const [editing, setEditing] = useState(true);
  const settleRef = useRef<number | null>(null);

  const setArea = (el: HTMLTextAreaElement | null) => {
    areaRef.current = el;
    if (typeof textareaRef === "function") {
      textareaRef(el);
    } else if (textareaRef) {
      textareaRef.current = el;
    }
  };

  const clearSettle = () => {
    if (settleRef.current !== null) {
      window.clearTimeout(settleRef.current);
      settleRef.current = null;
    }
  };

  // typing restarts the pause; a pause long enough flips the surface to the
  // rendered draft — where the transparent textarea keeps the caret alive,
  // so the next keystroke re-enters the source without losing a character
  const scheduleSettle = () => {
    clearSettle();
    setEditing(true);
    if (live) {
      settleRef.current = window.setTimeout(() => {
        console.log("ZJS-DBG timer fired -> setEditing(false)");
        settleRef.current = null;
        setEditing(false);
      }, LIVE_RENDER_DELAY);
    }
  };

  // biome-ignore lint/correctness/useExhaustiveDependencies: unmount cleanup only — the timer must not reset on re-renders
  useEffect(() => clearSettle, []);

  const toggleLive = () => {
    const next = !live;
    setLive(next);
    clearSettle();
    setEditing(true);
    if (next) {
      scheduleSettle();
    }
  };

  const resumeEditing = () => {
    clearSettle();
    setEditing(true);
    requestAnimationFrame(() => {
      areaRef.current?.focus();
    });
  };

  const wrap = (before: string, after: string, fallback: string) => {
    const area = areaRef.current;
    if (!area) return;
    const start = area.selectionStart;
    const end = area.selectionEnd;
    const inner = value.slice(start, end) || fallback;
    onChange(value.slice(0, start) + before + inner + after + value.slice(end));
    scheduleSettle();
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

  // live OFF = the plain source at all times; live ON still shows the
  // textarea while typing (or focused) and the rendered draft in between
  const showSource = !live || editing;
  const liveToggle = preview ? (
    <button
      aria-label={live ? t("editor.source") : t("editor.live")}
      aria-pressed={live}
      className="ms-auto grid size-7 place-items-center rounded-md text-ink-2 transition-colors hover:bg-surface-2 hover:text-ink aria-pressed:bg-accent-soft aria-pressed:text-accent"
      onClick={toggleLive}
      title={live ? t("editor.source") : t("editor.live")}
      type="button"
    >
      {live ? <Code className="size-3.5" /> : <Sparkles className="size-3.5" />}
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
              <span className="text-xs text-ink-3">{t("editor.live")}</span>
            </>
          )}
          {liveToggle}
        </div>
      )}
      {/*
        The ONE textarea stays mounted through the live flip (a remount
        would drop the caret mid-draft): while editing it is the flow child
        that sizes the box, after the pause it turns into the transparent
        overlay riding the rendered draft — invisible, but still focused,
        so typing or clicking re-enters the source without losing input.
      */}
      <div className={cn("relative", !editing && "cursor-text")}>
        {!editing ? (
          <div aria-hidden="true" className="pointer-events-none min-h-[3.25rem] p-3">
            {value.trim() ? (
              <Markdown className="text-sm">{value}</Markdown>
            ) : (
              <p className="text-sm text-ink-3">{placeholder}</p>
            )}
          </div>
        ) : null}
        {autoGrow ? (
          <AutoGrowTextarea
            aria-label={label}
            className={cn(
              "w-full bg-transparent p-3 font-mono text-sm leading-relaxed outline-none",
              editing
                ? "text-ink placeholder:text-ink-3"
                : "absolute inset-0 text-transparent placeholder:text-transparent",
              textareaClassName,
            )}
            onChange={(event: ChangeEvent<HTMLTextAreaElement>) => {
              onChange(event.target.value);
              scheduleSettle();
            }}
            onFocus={resumeEditing}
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
              "w-full bg-transparent p-3 font-mono text-sm leading-relaxed outline-none",
              editing
                ? "resize-y text-ink placeholder:text-ink-3"
                : "absolute inset-0 h-full resize-none text-transparent placeholder:text-transparent",
              textareaClassName,
            )}
            onChange={(event) => {
              onChange(event.target.value);
              scheduleSettle();
            }}
            onFocus={resumeEditing}
            onKeyDown={onKeyDown}
            placeholder={placeholder}
            ref={setArea}
            rows={rows}
            value={value}
            {...textareaProps}
          />
        )}
      </div>
    </div>
  );
}

/** Slot type for hosts embedding the editor inside richer chrome. */
export type EditorSlot = ReactNode;
