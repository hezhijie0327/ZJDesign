import { CODE_LANGS } from "./CodeCard.tsx";
import { escapeHtml } from "./escapeHtml.ts";
import { SHIKI_DARK, SHIKI_LIGHT } from "./shikiThemes.ts";

/** WCAG high-contrast dual themes for build-time / static Shiki highlighting
 *  (`defaultColor: false` emits `--shiki-light` / `--shiki-dark` variables so
 *  `.prose .code-card` cross-fades cleanly with the site theme). The names
 *  live in shikiThemes.ts (the runtime CodeCard consumes the same pair). */
export { SHIKI_DARK, SHIKI_LIGHT };

export interface CodeHighlighterOptions {
  langs?: readonly string[];
  themes?: { light: string; dark: string };
}

type HighlightFn = (lang: string, code: string) => string;

const cache = new Map<string, Promise<HighlightFn>>();

/** Lazily initializes and caches a synchronous Shiki dual-theme `highlightCode`
 *  function (no top-level await — safe to import from browser bundles without
 *  pulling Shiki unless called). Unrecognized languages fall back to plain
 *  `<pre><code>`, never swallowing content. */
export function createCodeHighlighter(options: CodeHighlighterOptions = {}): Promise<HighlightFn> {
  const langs = options.langs ?? CODE_LANGS;
  const themes = options.themes ?? { light: SHIKI_LIGHT, dark: SHIKI_DARK };
  const key = `${themes.light}|${themes.dark}|${langs.join(",")}`;
  let pending = cache.get(key);
  if (!pending) {
    pending = import("shiki").then(async ({ createHighlighter }) => {
      const highlighter = await createHighlighter({
        langs: [...langs],
        themes: [themes.light, themes.dark],
      });
      return (lang: string, code: string): string => {
        const label = lang || "text";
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
  return pending;
}
