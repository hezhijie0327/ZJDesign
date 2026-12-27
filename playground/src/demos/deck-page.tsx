import { DeckViewer } from "@hezhijie0327/zjdesign/deck";
import { compileDeck } from "@hezhijie0327/zjdesign/markdown";
import { useMemo } from "react";
import { useT } from "../lib/i18n.tsx";
import DEMO_DECK_RAW from "./deck-demo.md?raw";
import { DemoCard } from "./shared.tsx";

/** The ZJBlog deck-demo article body (frontmatter stripped): the full
 *  Marpit dialect through the runtime compiler and the package player —
 *  paged ↔ stacked, keyboard, swipes, speaker notes, fullscreen. */
export function DeckDemo() {
  const { t } = useT();
  const deck = useMemo(() => compileDeck(DEMO_DECK_RAW, { html: false }), []);

  return (
    <DemoCard>
      <DeckViewer
        deepLinkFormat="query"
        css={deck.css}
        html={deck.slides.join(String.fromCharCode(10))}
        labels={{
          exitFullscreen: t("deck.exitFullscreen"),
          fullscreen: t("deck.fullscreen"),
          modePaged: t("deck.modePaged"),
          modeStacked: t("deck.modeStacked"),
          next: t("deck.next"),
          notes: t("deck.notes"),
          prev: t("deck.prev"),
          slide: t("deck.slide"),
          slideN: (m, n) => t("deck.slideN").replace("{m}", String(m)).replace("{n}", String(n)),
        }}
      />
    </DemoCard>
  );
}
