// Shiki-free code display for Workbench routes. Keeps markdown/shiki off the
// hot path; CopyButton lives inside data-workbench-chrome so it never counts as
// canonical CopyButton specimen coverage.

import { CopyButton } from "@hezhijie0327/zjdesign";
import { cn } from "@hezhijie0327/zjdesign/styles";

export interface CodePreviewProps {
  code: string;
  filename?: string;
  /** Technical language label shown in the header when no filename is given (default "tsx"). */
  lang?: string;
  className?: string;
}

export function CodePreview({ code, filename, lang, className }: CodePreviewProps) {
  return (
    <div
      data-workbench-chrome=""
      className={cn("min-w-0 overflow-hidden rounded-card border border-line bg-code-bg", className)}
    >
      <div className="flex h-9 items-center justify-between gap-2 border-b border-line/60 px-3 font-mono text-xs">
        <span className="truncate text-ink-3" title={filename}>
          {filename ?? lang ?? "tsx"}
        </span>
        <CopyButton value={code} variant="icon" />
      </div>
      <div className="max-h-96 overflow-auto">
        <pre className="m-0 bg-transparent p-3 font-mono text-sm leading-relaxed text-code-fg">
          <code>{code}</code>
        </pre>
      </div>
    </div>
  );
}
