import { useEffect, useState } from "react";

import { useCopy } from "../../hooks/index.ts";
import { useZjT } from "../../i18n/index.ts";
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

function escapeHtml(raw: string): string {
  return raw.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/** Highlighter: the standalone code block — shiki dual-theme HTML (the
 *  `--shiki-light`/`--shiki-dark` cross-fade contract), a mono filename
 *  head and the copy disc. The React-face sibling of markdown CodeCard. */
export function Highlighter({ code, lang = "text", filename, noCopy, className }: HighlighterProps) {
  const [html, setHtml] = useState("");
  const { copied, copy } = useCopy();
  const t = useZjT();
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
    <figure className={cn("overflow-hidden rounded-card border border-line bg-code-bg", className)}>
      <figcaption className="flex items-center justify-between gap-3 border-b border-line px-3 py-1.5">
        <span className={CODE_CHIP}>{filename ?? lang}</span>
        {noCopy ? null : (
          <button
            aria-label={copied ? t("copy.copied") : t("copy.idle")}
            className="text-xs text-ink-3 transition-colors hover:text-ink"
            onClick={() => copy(code)}
            type="button"
          >
            {copied ? t("copy.copied") : t("copy.idle")}
          </button>
        )}
      </figcaption>
      <div
        className="overflow-x-auto p-3 text-control leading-relaxed [&_pre]:bg-transparent"
        dangerouslySetInnerHTML={{ __html: html || `<pre><code>${escapeHtml(code)}</code></pre>` }}
      />
    </figure>
  );
}
