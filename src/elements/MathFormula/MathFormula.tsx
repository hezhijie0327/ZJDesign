import { useEffect, useState } from "react";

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

/** The lazy katex singleton: the engine is heavy, so it loads only when a
 *  formula actually mounts — the shiki highlighter's own pattern. Until it
 *  arrives (and on any engine failure) the formula degrades to a plain
 *  `<code>` — content never swallowed. */
type Katex = typeof import("katex");
let katexPromise: Promise<Katex> | null = null;
function loadKatex(): Promise<Katex> {
  katexPromise ??= import("katex");
  return katexPromise;
}

function renderTex(katex: Katex, tex: string, inline: boolean): string {
  try {
    return katex.renderToString(tex, { displayMode: !inline, throwOnError: false });
  } catch {
    return `<code>${tex}</code>`;
  }
}

/** MathFormula: the KaTeX face outside markdown — renderToHtml, styles ride
 *  the host page (ensureKatexStyles in the markdown subpath injects them). */
export function MathFormula({ tex, inline, className }: MathFormulaProps) {
  const [html, setHtml] = useState<string | null>(null);
  useEffect(() => {
    let cancelled = false;
    void loadKatex().then((katex) => {
      if (!cancelled) {
        setHtml(renderTex(katex, tex, !inline));
      }
    });
    return () => {
      cancelled = true;
    };
  }, [tex, inline]);
  // pre-engine (and failure) fallback: the plain TeX in a code span
  const out = html ?? `<code>${tex}</code>`;
  if (inline) {
    return <span className={className} dangerouslySetInnerHTML={{ __html: out }} />;
  }
  return (
    <figure
      className={cn("min-w-0 max-w-full overflow-x-auto px-2 py-1 [&_.katex-display]:my-1", className)}
      dangerouslySetInnerHTML={{ __html: out }}
    />
  );
}
