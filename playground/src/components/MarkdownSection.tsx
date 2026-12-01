import { Streamdown } from "@hezhijie0327/zjdesign/markdown";
import { AudioPlayer, MediaEmbed, VideoPlayer } from "@hezhijie0327/zjdesign/media";
import { CARD } from "@hezhijie0327/zjdesign/styles";
import { useEffect, useMemo, useState } from "react";

const STREAM_SAMPLE = [
  "## `$$` Streaming answer",
  "",
  "The **family streamdown** renders markdown as it arrives —",
  "a half link like [docs](https://… stays hidden, an unclosed",
  "```",
  "js",
  "console.log('fence');",
  "```",
  "",
  "- citations: [1](#x) [2](#y)",
  "- math: `$$E = mc^2$$` (lazy katex)",
  "",
  "> holdBackTail keeps the tail honest.",
].join("\n");

const TOKENS = [
  { name: "bg", light: "#faf9f6", dark: "#1b1a18", black: "#000000" },
  { name: "surface", light: "#ffffff", dark: "#232120", black: "#0b0b0c" },
  { name: "surface-2", light: "#f1efe8", dark: "#2c2a27", black: "#161617" },
  { name: "line", light: "#e6e2d7", dark: "#38342f", black: "#242426" },
  { name: "ink", light: "#201d17", dark: "#eceae4", black: "#ececec" },
  { name: "ink-2", light: "#6b675c", dark: "#a8a399", black: "#9a9a9a" },
  { name: "ink-3", light: "#716c61", dark: "#9b958a", black: "#828282" },
  { name: "accent", light: "#8c6800", dark: "#fec843", black: "#fec843" },
  { name: "accent-strong", light: "#f5c84c", dark: "#fec843", black: "#fec843" },
  { name: "accent-soft", light: "#faf0cf", dark: "#3a3320", black: "#292413" },
  { name: "danger", light: "#dc2626", dark: "#f87171", black: "#f87171" },
  { name: "warning", light: "#b45309", dark: "#fbbf24", black: "#fbbf24" },
  { name: "ok", light: "#15803d", dark: "#4ade80", black: "#4ade80" },
] as const;

/** Static + streaming markdown, the design-token color scales, the
 *  photo-frame and the video chrome. */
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

  const swatches = useMemo(() => TOKENS, []);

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

      <section className="xl:col-span-2">
        <h3 className="mb-4 text-sm font-semibold text-ink">Design Tokens</h3>
        <div className="overflow-x-auto rounded-2xl border border-line bg-surface shadow-card">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-line/70">
                <th className="px-4 py-2.5 font-mono text-xs text-ink-3">token</th>
                <th className="px-4 py-2.5 font-mono text-xs text-ink-3">light</th>
                <th className="px-4 py-2.5 font-mono text-xs text-ink-3">dark</th>
                <th className="px-4 py-2.5 font-mono text-xs text-ink-3">black</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line/70">
              {swatches.map((token) => (
                <tr key={token.name}>
                  <td className="px-4 py-2.5 font-mono text-xs text-ink">--{token.name}</td>
                  <td className="px-4 py-2.5">
                    <span className="inline-flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="inline-block size-4 rounded border border-line"
                        style={{ background: token.light }}
                      />
                      <span className="font-mono text-xs text-ink-2">{token.light}</span>
                    </span>
                  </td>
                  <td className="px-4 py-2.5">
                    <span className="inline-flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="inline-block size-4 rounded border border-line"
                        style={{ background: token.dark }}
                      />
                      <span className="font-mono text-xs text-ink-2">{token.dark}</span>
                    </span>
                  </td>
                  <td className="px-4 py-2.5">
                    <span className="inline-flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="inline-block size-4 rounded border border-line"
                        style={{ background: token.black }}
                      />
                      <span className="font-mono text-xs text-ink-2">{token.black}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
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
