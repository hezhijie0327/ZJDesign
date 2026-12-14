import { useId, useRef, useState } from "react";

import { CODE_CHIP, cn } from "../../styles/index.ts";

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
}

/** CodeEditor: the mono editing surface — a plain textarea in the paper
 *  code face (the family keeps zero editor-framework weight; CodeMirror
 *  stays a host concern). Line-number gutter included, language chip
 *  riding the head. */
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
}: CodeEditorProps) {
  const [inner, setInner] = useState(defaultValue ?? "");
  const ref = useRef<HTMLTextAreaElement>(null);
  const id = useId();
  const current = value ?? inner;
  const lines = (current || "\n").split("\n").length;
  return (
    <div
      className={cn("overflow-hidden rounded-xl border border-line bg-code-bg focus-within:border-ink-3/40", className)}
    >
      {lang ? (
        <div className="flex items-center border-b border-line/70 px-3 py-1.5">
          <span className={CODE_CHIP}>{lang}</span>
        </div>
      ) : null}
      <div className="flex">
        {lineNumbers ? (
          <div
            aria-hidden="true"
            className="select-none border-e border-line/60 px-2 py-3 text-end font-mono text-xs leading-relaxed text-ink-3/70"
          >
            {Array.from({ length: lines }, (_, i) => (
              <div key={i}>{i + 1}</div>
            ))}
          </div>
        ) : null}
        <textarea
          aria-label={label}
          className="w-full bg-transparent p-3 font-mono text-control leading-relaxed text-code-fg outline-none"
          id={id}
          onChange={(event) => {
            if (value === undefined) setInner(event.target.value);
            onChange?.(event.target.value);
          }}
          ref={ref}
          spellCheck={false}
          style={minHeight ? { minHeight } : { minHeight: "10rem" }}
          value={current}
          disabled={disabled}
          wrap="off"
        />
      </div>
    </div>
  );
}
