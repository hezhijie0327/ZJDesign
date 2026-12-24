import { useEffect, useMemo, useSyncExternalStore } from "react";
import { useCopy } from "../hooks/index.ts";
import { useZjT } from "../i18n/index.ts";

import { cn } from "../styles/index.ts";
import { SHIKI_DARK, SHIKI_LIGHT } from "./shikiThemes.ts";

type ShikiEngine = Awaited<ReturnType<typeof import("shiki").createHighlighter>>;

/** The highlight languages the family teaches (the ZJBlog whitelist). A
 *  fence outside the list degrades to the plain block — a new language
 *  joins here first. */
export const CODE_LANGS = [
  "bash",
  "shell",
  "typescript",
  "ts",
  "javascript",
  "js",
  "python",
  "yaml",
  "go",
  "dockerfile",
  "json",
  "toml",
  "ini",
  "css",
  "batch",
  "sql",
  "rust",
  "java",
  "c",
  "cpp",
  "text",
] as const;

let highlighterInstance: ShikiEngine | null = null;
let highlighterPromise: Promise<ShikiEngine | null> | null = null;
const readyListeners = new Set<() => void>();
const htmlCache = new Map<string, string>();
const HTML_CACHE_LIMIT = 240;

function subscribeHighlighter(listener: () => void): () => void {
  readyListeners.add(listener);
  return () => {
    readyListeners.delete(listener);
  };
}

function getHighlighterSnapshot(): ShikiEngine | null {
  return highlighterInstance;
}

function getServerHighlighterSnapshot(): ShikiEngine | null {
  return null;
}

/** Lazy singleton Shiki highlighter — resolves once and notifies all mounted
 *  CodeCards in a single external-store batch (never per-card `.then` state
 *  updates with partial html). Failures degrade permanently to plain blocks. */
function highlighterFor(): Promise<ShikiEngine | null> {
  if (highlighterInstance) return Promise.resolve(highlighterInstance);
  highlighterPromise ??= import("shiki")
    .then((shiki) =>
      shiki.createHighlighter({
        themes: [SHIKI_LIGHT, SHIKI_DARK],
        langs: [...CODE_LANGS],
      }),
    )
    .then((h) => {
      highlighterInstance = h;
      for (const listener of readyListeners) listener();
      return h;
    })
    .catch(() => {
      highlighterInstance = null;
      return null;
    });
  return highlighterPromise;
}

function highlightHtml(engine: ShikiEngine, lang: string, code: string): string {
  const key = `${lang}\u0000${code}`;
  const hit = htmlCache.get(key);
  if (hit !== undefined) return hit;
  let out: string;
  try {
    out = engine.codeToHtml(code, {
      lang: lang === "shell" ? "bash" : lang === "ts" ? "typescript" : lang === "js" ? "javascript" : lang,
      themes: { light: SHIKI_LIGHT, dark: SHIKI_DARK },
    });
  } catch {
    out = "";
  }
  if (htmlCache.size >= HTML_CACHE_LIMIT) {
    const oldest = htmlCache.keys().next().value;
    if (oldest !== undefined) htmlCache.delete(oldest);
  }
  htmlCache.set(key, out);
  return out;
}

export interface CodeCardProps {
  code: string;
  /** The fence info-string's language tag ("" = plain fence) */
  lang: string;
  /** False for OPEN streaming fences: renders the exact `.code-card` shell
   *  and header geometry with plain `<pre><code>` text (no Shiki per tick),
   *  preloading Shiki in the background so fence close swaps token colors
   *  synchronously with zero box jump. Default true. */
  highlight?: boolean;
  className?: string;
}

/** The family code card (DESIGN.md §6, §10): one immutable shell geometry for
 *  streaming plain, static plain and Shiki-highlighted states alike — same
 *  header bar, same padding, font, line-height and background, so code never
 *  disappears until close and never jumps when Shiki lands. Highlighted HTML
 *  is computed once per (lang, code) and cached module-wide. */
export function CodeCard({ code, lang, highlight = true, className }: CodeCardProps) {
  const norm = lang.toLowerCase();
  const supported = (CODE_LANGS as readonly string[]).includes(norm) && norm !== "text" && norm !== "";
  const { copied, copy } = useCopy();
  const t = useZjT();
  const engine = useSyncExternalStore(subscribeHighlighter, getHighlighterSnapshot, getServerHighlighterSnapshot);

  useEffect(() => {
    if (supported) void highlighterFor();
  }, [supported]);

  const html = useMemo(() => {
    if (!highlight || !supported || !engine) return null;
    return highlightHtml(engine, norm, code) || null;
  }, [highlight, supported, engine, norm, code]);

  const bodyCls = "m-0 border-0 bg-transparent p-3 font-mono text-[0.875em] leading-relaxed text-ink";

  return (
    <div className={cn("code-card my-3 overflow-hidden rounded-card border border-line bg-code-bg", className)}>
      <div className="flex h-9 items-center justify-between border-b border-line/60 px-3 font-mono text-xs">
        <span className="text-ink-3">{norm || "text"}</span>
        <button
          aria-label={t("copy.code")}
          className="rounded px-1.5 py-0.5 text-ink-3 transition-colors hover:text-accent"
          onClick={() => {
            void copy(code);
          }}
          title={t("copy.idle")}
          type="button"
        >
          {copied ? `${t("copy.copied")} ✓` : t("copy.idle")}
        </button>
      </div>
      <div className="overflow-x-auto">
        {html ? (
          <div
            className="[&_code]:bg-transparent [&_code]:p-0 [&_pre]:m-0 [&_pre]:overflow-visible [&_pre]:border-0 [&_pre]:bg-transparent [&_pre]:p-3 [&_pre]:font-mono [&_pre]:text-[0.875em] [&_pre]:leading-relaxed"
            // shiki output is generated locally from trusted grammars; themes
            // cross-fade via --shiki-dark vars in prose.css without re-highlighting
            dangerouslySetInnerHTML={{ __html: html }}
          />
        ) : (
          <pre className={bodyCls}>
            <code>{code}</code>
          </pre>
        )}
      </div>
    </div>
  );
}
