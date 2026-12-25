import { useEffect, useState } from "react";

import { Skeleton } from "../atoms/Skeleton/Skeleton.tsx";
import type { DeckViewerLabels } from "../deck/DeckViewer.tsx";
import { DeckViewer } from "../deck/DeckViewer.tsx";
import { CodeCard } from "./CodeCard.tsx";
import { mountDeckIslands } from "./mountDeckIslands.tsx";

export interface MarpBlockProps {
  /** The raw Marpit-dialect markdown (the fence body) */
  code: string;
  /** Trusted editorial decks may pass raw html through */
  html?: boolean;
  /** Localized labels for the player chrome (the DeckViewer defaults are
   *  the English forms) */
  labels?: DeckViewerLabels;
}

/** The marp fence: marp-core compiles at runtime into the static stacked
 *  deck (theme css + data-slide sections — the ZJBlog embed form); the
 *  app-side player upgrades it where one exists, and the fence itself is
 *  the readable no-JS view.  mermaid/sequence/flow inside slides land as
 *  mermaid placeholders mounted by the shared `mountDeckIslands` hook
 *  (alongside slide image failure fallbacks). A failed compile keeps the
 *  fence source visible in `CodeCard`. */
export function MarpBlock({ code, html = false, labels }: MarpBlockProps) {
  const [result, setResult] = useState<{ html: string; css: string } | null>(null);
  /** The compile error after the final attempt (null = still trying/served) */
  const [failedMsg, setFailedMsg] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setFailedMsg(null);
    // one automatic retry: the compile is a lazy chunk + a heavy engine —
    // a first-load hiccup (a slow network, a busy main thread) must not be
    // the final word; a real compile error fails twice and shows its message
    const delays = [200, 900];
    const timers: number[] = [];
    const run = (attempt: number): void => {
      const timer = window.setTimeout(() => {
        void (async () => {
          try {
            const { compileDeck } = await import("./marpCompile.ts");
            if (cancelled) {
              return;
            }
            const deck = compileDeck(code, { html });
            if (!cancelled) {
              setResult({ html: deck.slides.join("\n"), css: deck.css });
              setFailedMsg(null);
            }
          } catch (error) {
            if (!cancelled) {
              if (attempt + 1 < delays.length) {
                run(attempt + 1);
              } else {
                setFailedMsg(error instanceof Error ? error.message : String(error));
              }
            }
          }
        })();
      }, delays[attempt]);
      timers.push(timer);
    };
    run(0);
    return () => {
      cancelled = true;
      timers.forEach((id) => {
        window.clearTimeout(id);
      });
    };
  }, [code, html]);

  if (failedMsg) {
    return (
      <div className="mt-3">
        <CodeCard className="my-0" code={code} highlight={false} lang="marp" />
        <p className="mt-1.5 font-mono text-xs text-ink-3" role="note">
          marp compile failed: {failedMsg}
        </p>
      </div>
    );
  }
  if (!result) {
    return (
      <div className="mt-4" data-zjs-marp="">
        <Skeleton className="aspect-video w-full rounded-card" />
      </div>
    );
  }
  // the compiled deck rides the package player: paged ↔ stacked (the two
  // view modes), keyboard/buttons/swipes, speaker notes — the slides and
  // theme css arrive from the runtime compile (trusted local — the fence
  // source is the audit trail)
  return (
    <DeckViewer
      className="mt-4"
      css={result.css}
      html={result.html}
      labels={labels}
      mountExtras={mountDeckIslands}
      print={false}
    />
  );
}
