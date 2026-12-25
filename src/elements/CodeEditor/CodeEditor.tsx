import { type Ref, useId, useRef, useState } from "react";

import { cn } from "../../styles/cn.ts";
import { CODE_CHIP } from "../../styles/fragments.ts";

export interface CodeEditorProps {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Language chip label (top-left) */
  lang?: string;
  /** Line numbers gutter */
  lineNumbers?: boolean;
  /** Mono min height */
  minHeight?: string;
  disabled?: boolean;
  className?: string;
  label: string;
  /** Ref to the native `<textarea>` surface */
  ref?: Ref<HTMLTextAreaElement>;
}

/** CodeEditor: the mono source-code editing surface — a native `<textarea>`
 *  on the paper code ground. Source code intentionally stays on a native
 *  textarea (Q2 code-editor exception, alongside password/number/hotkey):
 *  TipTap's markdown parser would rewrite literal `#` headings, `-` lists or
 *  `*` markers in source files. Line numbers share the exact 24px line box
 *  and translate with the textarea's `scrollTop` so gutter and code never
 *  drift apart while scrolling. */
export function CodeEditor({
  value,
  defaultValue,
  onChange,
  lang,
  lineNumbers,
  minHeight,
  disabled,
  className,
  label,
  ref,
}: CodeEditorProps) {
  const [inner, setInner] = useState(defaultValue ?? "");
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const gutterInnerRef = useRef<HTMLDivElement>(null);
  const id = useId();
  const current = value ?? inner;
  const lines = (current || "\n").split("\n").length;

  const setTextareaRef = (node: HTMLTextAreaElement | null) => {
    textareaRef.current = node;
    if (typeof ref === "function") ref(node);
    else if (ref) (ref as { current: HTMLTextAreaElement | null }).current = node;
  };

  return (
    <div
      className={cn(
        "overflow-hidden rounded-card border border-line bg-code-bg focus-within:border-ink-3/40",
        className,
      )}
    >
      {lang ? (
        <div className="flex items-center border-b border-line/70 px-3 py-1.5">
          <span className={CODE_CHIP}>{lang}</span>
        </div>
      ) : null}
      <div className="flex items-stretch">
        {lineNumbers ? (
          <div
            aria-hidden="true"
            className="relative w-11 shrink-0 select-none overflow-hidden border-e border-line/60 text-end font-mono text-xs leading-6 text-ink-3"
          >
            <div ref={gutterInnerRef} className="px-2 py-3 will-change-transform">
              {Array.from({ length: lines }, (_, i) => (
                <div key={i}>{i + 1}</div>
              ))}
            </div>
          </div>
        ) : null}
        <textarea
          aria-label={label}
          className="min-h-40 w-full bg-transparent p-3 font-mono text-control leading-6 text-code-fg outline-none"
          disabled={disabled}
          id={id}
          onChange={(event) => {
            if (value === undefined) setInner(event.target.value);
            onChange?.(event.target.value);
          }}
          onScroll={(event) => {
            if (gutterInnerRef.current) {
              gutterInnerRef.current.style.transform = `translateY(${-event.currentTarget.scrollTop}px)`;
            }
          }}
          ref={setTextareaRef}
          spellCheck={false}
          style={minHeight ? { minHeight } : undefined}
          value={current}
          wrap="off"
        />
      </div>
    </div>
  );
}
