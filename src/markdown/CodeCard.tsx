import { useEffect, useRef, useState } from "react";

import { useCopy } from "../hooks/index.ts";
import { useZjT } from "../i18n/index.ts";
import { cn } from "../styles/index.ts";
import { MD } from "./md.ts";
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

let highlighterPromise: Promise<ShikiEngine> | null = null;

/** The lazy shiki singleton: the engine is heavy (grammars), so it loads
 *  only when a fence with a whitelisted language reaches the page — the
 *  mermaid placeholder's own pattern. A load failure degrades every card
 *  to the plain block (readable, honest). */
async function highlighterFor(): Promise<ShikiEngine | null> {
  try {
    highlighterPromise ??= import("shiki").then((shiki) =>
      shiki.createHighlighter({
        themes: [SHIKI_LIGHT, SHIKI_DARK],
        langs: [...CODE_LANGS],
      }),
    );
    return await highlighterPromise;
  } catch {
    highlighterPromise = Promise.reject(new Error("shiki unavailable"));
    highlighterPromise.catch(() => {});
    return null;
  }
}

/** The dual-theme contract: the rendered html carries the LIGHT theme as
 *  the inline values and the DARK theme as `--shiki-dark:*` variables; the
 *  palette flips via a css rule re-pointing `color` at the variable (the
 *  package prose.css `.dark .code-card` rule) — no re-highlight on a
 *  theme change. shiki v4 takes exactly `{ light, dark }`; the pair is the
 *  family's ONE high-contrast palette (shikiThemes.ts), matching the
 *  build-time `createCodeHighlighter`. */
const dualTheme = {
  light: SHIKI_LIGHT,
  dark: SHIKI_DARK,
};

export interface CodeCardProps {
  code: string;
  /** The fence info-string's language tag ("" = plain fence) */
  lang: string;
}

/** The code card (the ZJBlog build-time card, family-wide): shiki
 *  dual-theme highlighting riding the double-light/dark CSS variables,
 *  the language tag, the copy button, `break-inside: avoid` pagination.
 *  A card whose language is not whitelisted (or whose engine failed to
 *  load) renders the plain family code block — content never swallowed. */
export function CodeCard({ code, lang }: CodeCardProps) {
  const norm = lang.toLowerCase();
  const supported = (CODE_LANGS as readonly string[]).includes(norm) && norm !== "text";
  const [html, setHtml] = useState<string | null>(null);
  const { copied, copy } = useCopy();
  const t = useZjT();
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!supported) {
      return;
    }
    let cancelled = false;
    void highlighterFor().then((highlighter) => {
      if (cancelled || !highlighter) {
        return;
      }
      try {
        const rendered = highlighter.codeToHtml(code, {
          lang: norm === "shell" ? "bash" : norm === "ts" ? "typescript" : norm === "js" ? "javascript" : norm,
          themes: dualTheme,
        });
        if (!cancelled) {
          setHtml(rendered);
        }
      } catch {
        // an unparsable snippet keeps the plain block
      }
    });
    return () => {
      cancelled = true;
    };
  }, [code, norm, supported]);

  if (!html) {
    return (
      <div className="mt-3">
        <pre className={MD.pre}>
          <code>{code}</code>
        </pre>
      </div>
    );
  }
  return (
    <div className="code-card mt-3 overflow-hidden rounded-xl border border-line bg-surface-2" ref={rootRef}>
      <div className="flex items-center justify-between border-b border-line/70 px-3 py-1.5">
        <span className="font-mono text-[0.7rem] tracking-wider text-ink-3">{norm}</span>
        <button
          aria-label={t("copy.code")}
          className="font-mono text-[0.7rem] text-ink-3 transition-colors hover:text-accent"
          onClick={() => {
            void copy(code);
          }}
          title={t("copy.idle")}
          type="button"
        >
          {copied ? `${t("copy.copied")} ✓` : t("copy.idle")}
        </button>
      </div>
      {/* shiki output is generated html from a trusted local engine: the
          themes ride shiki's own --shiki-light/dark variables and the
          palette flips through the root's `.dark` cascade (prose.css's
          .dark .code-card rule re-points the colors) */}
      <div
        className={cn(
          "[&_pre]:m-0 [&_pre]:overflow-x-auto [&_pre]:bg-transparent [&_pre]:p-3 [&_pre]:font-mono [&_pre]:text-[0.875em] [&_pre]:leading-relaxed [&_pre_code]:bg-transparent",
        )}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}
