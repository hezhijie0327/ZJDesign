import { escapeHtml } from "../lib/escapeHtml.ts";
import { CODE_LANGS, SHIKI_DARK, SHIKI_LIGHT } from "./shikiThemes.ts";

/** WCAG high-contrast dual themes for build-time / static Shiki highlighting
 *  (`defaultColor: false` emits `--shiki-light` / `--shiki-dark` variables so
 *  `.prose .code-card` cross-fades cleanly with the site theme). The names
 *  live in shikiThemes.ts (the runtime CodeCard consumes the same pair). */
export { SHIKI_DARK, SHIKI_LIGHT };

export interface CodeHighlighterOptions {
  langs?: readonly string[];
  themes?: { light: string; dark: string };
}

export type HighlightFn = (lang: string, code: string) => string;

const LANG_ALIASES: Record<string, string> = {
  shell: "bash",
  ts: "typescript",
  js: "javascript",
};

/** Map family fence tags (`shell`/`ts`/`js`) onto the Shiki grammar id. */
export function normalizeCodeLang(lang: string): string {
  const norm = lang.trim().toLowerCase();
  return LANG_ALIASES[norm] ?? norm;
}

const cache = new Map<string, Promise<HighlightFn>>();

// Shared ready snapshot for the default highlighter so runtime `CodeCard`
// subscribes to ONE external-store engine and swaps token colors synchronously
// on fence close (never per-card async flashes or a second Shiki singleton).
let defaultReadyFn: HighlightFn | null = null;
const readyListeners = new Set<() => void>();

export function subscribeCodeHighlighter(listener: () => void): () => void {
  readyListeners.add(listener);
  return () => {
    readyListeners.delete(listener);
  };
}

export function getCodeHighlighterSnapshot(): HighlightFn | null {
  return defaultReadyFn;
}

export function getServerCodeHighlighterSnapshot(): HighlightFn | null {
  return null;
}

function publishDefault(fn: HighlightFn): void {
  if (defaultReadyFn) return;
  defaultReadyFn = fn;
  for (const listener of readyListeners) listener();
}

/** Lazily initializes and caches a synchronous Shiki dual-theme `highlightCode`
 *  function (no top-level await — safe to import from browser bundles without
 *  pulling Shiki unless called). Unrecognized languages fall back to plain
 *  `<pre><code>`, never swallowing content. `defaultColor: false` emits only
 *  `--shiki-light` / `--shiki-dark` custom properties (no inline `color`), so
 *  prose.css's layered `.code-card pre span` light / `.dark` / `.black` rules
 *  switch token colors cleanly with zero specificity fight or re-highlight. */
export function createCodeHighlighter(options: CodeHighlighterOptions = {}): Promise<HighlightFn> {
  const langs = options.langs ?? CODE_LANGS;
  const themes = options.themes ?? { light: SHIKI_LIGHT, dark: SHIKI_DARK };
  const isDefault = options.langs === undefined && options.themes === undefined;
  const key = `${themes.light}|${themes.dark}|${langs.join(",")}`;
  let pending = cache.get(key);
  if (!pending) {
    pending = import("shiki").then(async ({ createHighlighter }) => {
      const highlighter = await createHighlighter({
        langs: [...new Set(langs.map(normalizeCodeLang))],
        themes: [themes.light, themes.dark],
      });
      return (lang: string, code: string): string => {
        const label = normalizeCodeLang(lang) || "text";
        try {
          return highlighter
            .codeToHtml(code, {
              lang: label,
              themes,
              defaultColor: false,
            })
            .replace(/ tabindex="0"/g, "");
        } catch {
          return `<pre><code>${escapeHtml(code)}</code></pre>`;
        }
      };
    });
    cache.set(key, pending);
  }
  if (isDefault) {
    void pending.then(publishDefault).catch(() => {});
  }
  return pending;
}
