import { useEffect, useState } from "react";

import { MD } from "./md.ts";

export interface MarpBlockProps {
  /** The raw Marpit-dialect markdown (the fence body) */
  code: string;
  /** Trusted editorial decks may pass raw html through */
  html?: boolean;
}

/** The marp fence: marp-core compiles at runtime into the static stacked
 *  deck (theme css + data-slide sections — the ZJBlog embed form); the
 *  app-side player upgrades it where one exists, and the fence itself is
 *  the readable no-JS view.  mermaid/sequence/flow inside slides land as
 *  mermaid placeholders for the host's renderer.  A failed compile keeps
 *  the fence source visible. */
export function MarpBlock({ code, html = false }: MarpBlockProps) {
  const [result, setResult] = useState<{ html: string; css: string } | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const timer = window.setTimeout(() => {
      void (async () => {
        try {
          const { compileDeck } = await import("./marpCompile.ts");
          if (cancelled) {
            return;
          }
          const deck = compileDeck(code, { html });
          setResult({ html: deck.slides.join("\n"), css: deck.css });
        } catch {
          if (!cancelled) {
            setFailed(true);
          }
        }
      })();
    }, 200);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [code, html]);

  if (failed) {
    return (
      <div className="mt-2">
        <pre className={MD.pre}>
          <code>{code}</code>
        </pre>
      </div>
    );
  }
  if (!result) {
    return <div className="mt-3 min-h-24 rounded-xl border border-line bg-surface-2/40" data-zjs-marp="" />;
  }
  return (
    <div
      className="deck-root mt-4 overflow-hidden rounded-xl border border-line"
      data-zjs-marp=""
      // the compiled deck: theme css + the slide stream (trusted local
      // compilation — the fence source is the audit trail), plus the
      // DeckViewer scaling contract: the slides are a fixed 1280×720
      // canvas, and the container-query zoom scales it to the host width —
      // without it a phone viewport reads one cropped column of the slide
      dangerouslySetInnerHTML={{
        __html: `<style>
[data-zjs-marp] { container-type: inline-size; }
[data-zjs-marp] div.marpit { zoom: tan(atan2(100cqw, 1280px)); }
</style>${result.css}<div class="marpit deck-embed-body" data-deck-content>${result.html}</div>`,
      }}
    />
  );
}
