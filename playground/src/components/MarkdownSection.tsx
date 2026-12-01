import { Reader } from "@hezhijie0327/zjdesign/layout";
import { extractToc, Markdown, Streamdown } from "@hezhijie0327/zjdesign/markdown";
import { AudioPlayer, MediaEmbed, VideoPlayer } from "@hezhijie0327/zjdesign/media";
import { CARD } from "@hezhijie0327/zjdesign/styles";
import { useEffect, useState } from "react";
import DEMO_MD_RAW from "../../../tests/fixtures/markdown-demo.md?raw";

/** the sample without its frontmatter — the document starts at the intro */
const DEMO_BODY = DEMO_MD_RAW.replace(/^---[\s\S]*?---\n/, "");

import { useT } from "../lib/i18n.tsx";

const STREAM_SAMPLE = [
  "## Streaming answer",
  "",
  "The **family streamdown** renders markdown as it arrives —",
  "a half link like [docs](https://… stays hidden, an unclosed",
  "```",
  "js",
  "console.log('fence');",
  "```",
  "",
  "- citations: [1](#x) [2](#y)",
  "- math: $$E = mc^2$$ (lazy katex)",
  "",
  "> holdBackTail keeps the tail honest.",
].join("\n");

/** Static + streaming markdown and the media chrome. The design-token
 *  scales live in TokensSection (the tokens row). */
export function MarkdownSection() {
  const { t } = useT();
  const [streamed, setStreamed] = useState("");
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const full = STREAM_SAMPLE;
    let i = 0;
    const timer = window.setInterval(() => {
      i += 3;
      setStreamed(full.slice(0, i));
      if (i >= full.length) {
        window.clearInterval(timer);
        setPlaying(false);
      }
    }, 24);
    return () => window.clearInterval(timer);
  }, [playing]);

  return (
    <div className="grid gap-[var(--card-gap)] xl:grid-cols-2">
      <section className={CARD} style={{ padding: "1.25rem" }}>
        <h3 className="mb-4 text-sm font-semibold text-ink">Streamdown</h3>
        <button
          type="button"
          onClick={() => {
            setStreamed("");
            setPlaying(true);
          }}
          className="mb-3 inline-flex h-9 items-center gap-1.5 rounded-full border border-line px-3 text-[13px] hover:border-accent hover:text-accent"
        >
          {playing ? "…" : "▶ stream"}
        </button>
        <div className="rounded-xl border border-line bg-surface-2/40 p-3">
          <Streamdown content={streamed} settled={!playing} />
        </div>
      </section>

      <section className={CARD} style={{ padding: "1.25rem" }}>
        <h3 className="mb-4 text-sm font-semibold text-ink">Markdown (static demo)</h3>
        <p className="mb-3 text-xs text-ink-3">{t("markdown.demoNote")}</p>
        {/* the family's full-syntax live sample (tests/fixtures/markdown-demo.md):
            every construct the pipeline renders, in one document. Heavy blocks
            (mermaid/geojson/stl) surface as code fences here — the plugin
            runners live app-side. */}
        <Reader toc={extractToc(DEMO_BODY)} tocLabel={t("markdown.toc")}>
          <Markdown className="text-sm" normalize>
            {DEMO_BODY}
          </Markdown>
        </Reader>
        <video
          className="mt-4 w-full rounded-xl border border-line bg-surface-2"
          controls
          poster=""
          src="/media/flower.mp4"
        >
          <track kind="captions" />
        </video>
      </section>

      <section className={CARD} style={{ padding: "1.25rem" }}>
        <h3 className="mb-4 text-sm font-semibold text-ink">Audio / Embed</h3>
        <div className="grid gap-3">
          <AudioPlayer src="/media/t-rex-roar.opus" title="T-Rex roar (demo)" />
          <MediaEmbed src="/media/embed-demo.html" title="Embed demo" />
        </div>
      </section>

      <section className={CARD} style={{ padding: "1.25rem" }}>
        <h3 className="mb-4 text-sm font-semibold text-ink">VideoPlayer</h3>
        <VideoPlayer label="Demo video" src="/media/flower.mp4" />
      </section>

      <section className={CARD} style={{ padding: "1.25rem" }}>
        <h3 className="mb-4 text-sm font-semibold text-ink">photo-frame</h3>
        <figure className="photo-frame w-48" style={{ transform: "rotate(-0.35deg)" }}>
          <img alt="Demo" height={220} src="/media/paper-photo.webp" width={320} />
          <figcaption className="mt-2 text-center font-serif text-xs text-ink-2">moments · 01</figcaption>
        </figure>
      </section>
    </div>
  );
}
