import { useEffect, useState } from "react";

import { useCopy } from "../../hooks/index.ts";
import { createCodeHighlighter } from "../../markdown/shiki.ts";
import { CODE_CHIP, cn } from "../../styles/index.ts";

export interface HighlighterProps {
  code: string;
  /** Language tag (the family whitelist; unknown → plain block) */
  lang?: string;
  /** Filename line (mono, with copy) */
  filename?: string;
  /** Hide the copy button */
  noCopy?: boolean;
  className?: string;
}

/** Highlighter: the standalone code block — shiki dual-theme HTML (the
 *  `--shiki-light`/`--shiki-dark` cross-fade contract), a mono filename
 *  head and the copy disc. The React-face sibling of markdown CodeCard. */
export function Highlighter({ code, lang = "text", filename, noCopy, className }: HighlighterProps) {
  const [html, setHtml] = useState("");
  const { copied, copy } = useCopy();
  useEffect(() => {
    let alive = true;
    createCodeHighlighter().then((highlight) => {
      if (alive) setHtml(highlight(lang, code));
    });
    return () => {
      alive = false;
    };
  }, [code, lang]);
  return (
    <figure className={cn("overflow-hidden rounded-xl border border-line bg-code-bg", className)}>
      <figcaption className="flex items-center justify-between gap-3 border-b border-line/70 px-3 py-1.5">
        <span className={CODE_CHIP}>{filename ?? lang}</span>
        {noCopy ? null : (
          <button
            aria-label={copied ? "Copied" : "Copy"}
            className="text-xs text-ink-3 transition-colors hover:text-ink"
            onClick={() => copy(code)}
            type="button"
          >
            {copied ? "✓" : "Copy"}
          </button>
        )}
      </figcaption>
      <div
        className="overflow-x-auto p-3 text-control leading-relaxed [&_pre]:bg-transparent"
        dangerouslySetInnerHTML={{ __html: html || `<pre><code>${code}</code></pre>` }}
      />
    </figure>
  );
}
