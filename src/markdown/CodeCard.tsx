import { useEffect, useMemo, useSyncExternalStore } from "react";
import { CopyButton } from "../elements/CopyButton/CopyButton.tsx";
import { useZjT } from "../i18n/context.tsx";
import { cn } from "../styles/cn.ts";
import type { HighlightFn } from "./shiki.ts";
import {
  createCodeHighlighter,
  getCodeHighlighterSnapshot,
  getServerCodeHighlighterSnapshot,
  normalizeCodeLang,
  subscribeCodeHighlighter,
} from "./shiki.ts";
import { CODE_LANGS } from "./shikiThemes.ts";

export { CODE_LANGS } from "./shikiThemes.ts";

const htmlCache = new Map<string, string>();
const HTML_CACHE_LIMIT = 240;

function highlightHtml(highlight: HighlightFn, lang: string, code: string): string {
  const key = `${lang}\u0000${code}`;
  const hit = htmlCache.get(key);
  if (hit !== undefined) return hit;
  const out = highlight(lang, code);
  if (htmlCache.size >= HTML_CACHE_LIMIT) {
    const oldest = htmlCache.keys().next().value;
    if (oldest !== undefined) htmlCache.delete(oldest);
  }
  htmlCache.set(key, out);
  return out;
}

export interface CodeCardProps {
  code: string;
  /** The fence info-string's language tag ("" = plain fence; optional defaults to "") */
  lang?: string;
  /** False for OPEN streaming fences: renders the exact `.code-card` shell
   *  and header geometry with plain `<pre><code>` text (no Shiki per tick),
   *  preloading Shiki in the background so fence close swaps token colors
   *  synchronously with zero box jump. Default true. */
  highlight?: boolean;
  /** Optional filename label in the header (defaults to the language tag) */
  filename?: string;
  /** Hide the header copy button (read-only snippets) */
  noCopy?: boolean;
  /** Soft-wrap long lines instead of horizontal scrolling (default false) */
  wrap?: boolean;
  className?: string;
}

const PRE_WRAP_CLASSES =
  " [&_pre]:whitespace-pre-wrap [&_pre]:wrap-anywhere [&_code]:whitespace-pre-wrap [&_.line]:whitespace-pre-wrap";

const PRE_CLASSES =
  "[&_code]:block [&_code]:bg-transparent [&_code]:p-0 [&_pre]:m-0 [&_pre]:overflow-visible [&_pre]:border-0 [&_pre]:bg-transparent [&_pre]:p-3 [&_pre]:font-mono [&_pre]:text-sm [&_pre]:leading-relaxed [&_pre]:text-ink";

/** The family code card (DESIGN.md §6, §10): one immutable shell geometry for
 *  streaming plain, static plain and Shiki-highlighted states alike — same
 *  header bar, same padding, font, line-height and background, so code never
 *  disappears until close and never jumps when Shiki lands. Highlighted HTML
 *  is computed once per (lang, code) and cached module-wide through the ONE
 *  shared `createCodeHighlighter` engine. */
export function CodeCard({
  code,
  lang = "",
  highlight = true,
  filename,
  noCopy = false,
  wrap = false,
  className,
}: CodeCardProps) {
  const norm = lang.toLowerCase();
  const supported = (CODE_LANGS as readonly string[]).includes(norm) && norm !== "text" && norm !== "";
  const shikiLang = normalizeCodeLang(norm);
  const t = useZjT();
  const highlighter = useSyncExternalStore(
    subscribeCodeHighlighter,
    getCodeHighlighterSnapshot,
    getServerCodeHighlighterSnapshot,
  );

  useEffect(() => {
    if (supported) void createCodeHighlighter().catch(() => {});
  }, [supported]);

  const html = useMemo(() => {
    if (!highlight || !supported || !highlighter) return null;
    return highlightHtml(highlighter, shikiLang, code) || null;
  }, [highlight, supported, highlighter, shikiLang, code]);

  const bodyCls = "m-0 border-0 bg-transparent p-3 font-mono text-sm leading-relaxed text-ink";

  return (
    <div className={cn("code-card my-3 overflow-hidden rounded-card border border-line bg-code-bg", className)}>
      <div className="code-card-head flex h-9 items-center justify-between gap-2 border-b border-line/60 px-3 font-mono text-xs">
        <span className="truncate text-ink-3" title={filename}>
          {filename ?? (norm || "text")}
        </span>
        {noCopy ? null : <CopyButton copiedLabel={t("copy.copied")} label={t("copy.code")} size="sm" value={code} />}
      </div>
      <div className={wrap ? "overflow-x-hidden" : "overflow-x-auto"}>
        {html ? (
          <div
            className={cn(PRE_CLASSES, wrap && PRE_WRAP_CLASSES)}
            // shiki output is generated locally from trusted grammars; themes
            // cross-fade via --shiki-dark vars in prose.css without re-highlighting
            dangerouslySetInnerHTML={{ __html: html }}
          />
        ) : (
          <pre className={cn(bodyCls, wrap && "whitespace-pre-wrap wrap-anywhere")}>
            <code>{code}</code>
          </pre>
        )}
      </div>
    </div>
  );
}
