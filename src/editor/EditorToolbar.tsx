import { type ReactNode, useRef } from "react";

import { cn } from "../styles/index.ts";

export interface EditorToolbarProps {
  /** Wrap the current textarea selection with `before`/`after` markers */
  onWrap: (before: string, after: string, placeholder?: string) => void;
  /** Prefix each selected line (lists, headings) */
  onPrefixLines: (prefix: string) => void;
  className?: string;
}

const DIVIDER = "mx-0.5 h-5 w-px bg-line";

function ToolButton({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
  return (
    <button
      aria-label={label}
      className="grid size-7 place-items-center rounded-md text-ink-2 transition-colors hover:bg-surface-2 hover:text-ink"
      onClick={onClick}
      title={label}
      type="button"
    >
      {children}
    </button>
  );
}

/** The family editor toolbar: quick markdown syntax around the selection
 *  (bold / italic / strike / inline code / link / lists). Rendered above
 *  the MarkdownEditor's textarea. */
export function EditorToolbar({ onWrap, onPrefixLines, className }: EditorToolbarProps) {
  const ref = useRef<HTMLDivElement>(null);
  void ref;
  return (
    <div className={cn("flex items-center gap-0.5 border-b border-line/70 pb-1.5", className)} ref={ref}>
      <ToolButton label="Bold" onClick={() => onWrap("**", "**", "bold text")}>
        <span className="font-bold">B</span>
      </ToolButton>
      <ToolButton label="Italic" onClick={() => onWrap("*", "*", "italic text")}>
        <span className="italic">I</span>
      </ToolButton>
      <ToolButton label="Strikethrough" onClick={() => onWrap("~~", "~~", "struck text")}>
        <span className="line-through">S</span>
      </ToolButton>
      <ToolButton label="Inline code" onClick={() => onWrap("`", "`", "code")}>
        <span className="font-mono text-xs">{"</>"}</span>
      </ToolButton>
      <span className={DIVIDER} />
      <ToolButton label="Link" onClick={() => onWrap("[", "](https://)", "link text")}>
        <span className="font-medium underline decoration-1 underline-offset-2">lnk</span>
      </ToolButton>
      <ToolButton label="Bullet list" onClick={() => onPrefixLines("- ")}>
        <span className="text-xs">•—</span>
      </ToolButton>
      <ToolButton label="Quote" onClick={() => onPrefixLines("> ")}>
        <span className="text-xs">❝</span>
      </ToolButton>
    </div>
  );
}
