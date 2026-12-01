import { Streamdown } from "@hezhijie0327/zjdesign/markdown";
import { AudioPlayer, MediaEmbed, VideoPlayer } from "@hezhijie0327/zjdesign/media";
import { CARD } from "@hezhijie0327/zjdesign/styles";
import { useEffect, useState } from "react";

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
    <div className="grid gap-6 xl:grid-cols-2">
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
        <h3 className="mb-4 text-sm font-semibold text-ink">Markdown (static) + video</h3>
        <div className="text-sm text-ink">
          <p className="my-2">
            The{" "}
            <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[0.875em] text-accent-hover">
              Markdown
            </code>{" "}
            entry carries the EDITORIAL mapping — serif headings, amber quote bars, hairline tables:
          </p>
          <blockquote className="my-3 border-s-2 border-accent-strong ps-4 text-ink-2">
            THINK vs CONTENT still splits at a glance.
          </blockquote>
          <video
            className="my-3 w-full rounded-xl border border-line bg-surface-2"
            controls
            poster=""
            src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
          >
            <track kind="captions" />
          </video>
        </div>
      </section>

      <section className={CARD} style={{ padding: "1.25rem" }}>
        <h3 className="mb-4 text-sm font-semibold text-ink">Audio / Embed</h3>
        <div className="grid gap-3">
          <AudioPlayer
            src="https://interactive-examples.mdn.mozilla.net/media/cc0-audio/t-rex-roar.mp3"
            title="T-Rex roar (demo)"
          />
          <MediaEmbed src="https://www.youtube.com/embed/aircAruvnKk" title="Embed demo" />
        </div>
      </section>

      <section className={CARD} style={{ padding: "1.25rem" }}>
        <h3 className="mb-4 text-sm font-semibold text-ink">VideoPlayer</h3>
        <VideoPlayer
          label="Demo video"
          src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
        />
      </section>

      <section className={CARD} style={{ padding: "1.25rem" }}>
        <h3 className="mb-4 text-sm font-semibold text-ink">photo-frame</h3>
        <figure className="photo-frame w-48" style={{ transform: "rotate(-0.35deg)" }}>
          <img alt="Demo" height={220} src="https://picsum.photos/320/220" width={320} />
          <figcaption className="mt-2 text-center font-serif text-xs text-ink-2">moments · 01</figcaption>
        </figure>
      </section>
    </div>
  );
}
