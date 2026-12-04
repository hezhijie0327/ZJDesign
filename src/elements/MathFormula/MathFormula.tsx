import katex from "katex";
import { useMemo } from "react";

import { cn } from "../../styles/index.ts";

export interface MathFormulaProps {
  /** SSR note: the KaTeX stylesheet is the HOST's job (ensureKatexStyles
   *  from the markdown subpath, or a direct `katex/dist/katex.min.css`
   *  import) — a CSS import here would break Node-side prerenders. */
  /** TeX source (without the $$ markers) */
  tex: string;
  /** Inline (span) vs block (figure, centered) */
  inline?: boolean;
  className?: string;
}

/** MathFormula: the KaTeX face outside markdown — renderToHtml, styles ride
 *  the host page (ensureKatexStyles in the markdown subpath injects them). */
export function MathFormula({ tex, inline, className }: MathFormulaProps) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(tex, { displayMode: !inline, throwOnError: false });
    } catch {
      return `<code>${tex}</code>`;
    }
  }, [tex, inline]);
  if (inline) {
    return <span className={className} dangerouslySetInnerHTML={{ __html: html }} />;
  }
  return (
    <figure
      className={cn("min-w-0 max-w-full overflow-x-auto px-2 py-1 [&_.katex-display]:my-1", className)}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
