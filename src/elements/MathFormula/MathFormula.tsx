import { useEffect, useState } from "react";

import { cn } from "../../styles/cn.ts";

export interface MathFormulaProps {
  /** SSR note: the KaTeX stylesheet is the HOST's job (ensureKatexStyles
   *  from the markdown subpath, or a direct `katex/dist/katex.min.css`
   *  import) — a CSS import here would break Node-side prerenders. */
  /** TeX source (without the $$ markers) */
  tex: string;
  /** Inline (span, displayMode=false) vs block (figure, displayMode=true) */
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

/** Escape TeX source before interpolating into `<code>` HTML — untrusted TeX
 *  containing `<img onerror>` must render as inert text in both the loading
 *  fallback and the KaTeX error fallback (never XSS via innerHTML). */
function escapeHtml(raw: string): string {
  return raw.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function renderTex(katex: Katex, tex: string, inline: boolean): string {
  try {
    return katex.renderToString(tex, { displayMode: !inline, throwOnError: false });
  } catch {
    return `<code>${escapeHtml(tex)}</code>`;
  }
}

/** MathFormula: the KaTeX face outside markdown — renderToString, styles ride
 *  the host page (ensureKatexStyles in the markdown subpath injects them).
 *  `inline={true}` renders inline math (`displayMode: false` in a `<span>`);
 *  default / `inline={false}` renders display math (`displayMode: true` in a
 *  centered `<figure>`). Fallback `<code>` always HTML-escapes `tex`. */
export function MathFormula({ tex, inline, className }: MathFormulaProps) {
  const [state, setState] = useState<{ key: string; html: string } | null>(null);
  const renderKey = `${Boolean(inline)}:${tex}`;
  useEffect(() => {
    let cancelled = false;
    void loadKatex()
      .then((katex) => {
        if (!cancelled) {
          setState({ key: renderKey, html: renderTex(katex, tex, Boolean(inline)) });
        }
      })
      .catch(() => {
        if (!cancelled) setState(null);
      });
    return () => {
      cancelled = true;
    };
  }, [tex, inline, renderKey]);
  // pre-engine (and failure) fallback: HTML-escaped plain TeX in a code span
  const fallbackHtml = `<code>${escapeHtml(tex)}</code>`;
  const out = state && state.key === renderKey ? state.html : fallbackHtml;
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
