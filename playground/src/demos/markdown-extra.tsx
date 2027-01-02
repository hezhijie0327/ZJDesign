import { Badge, Button, LightboxRoot, Segmented, Slider, Switch, useReducedMotion } from "@hezhijie0327/zjdesign";
import {
  CodeCard,
  GeoBlock,
  MermaidBlock,
  PlantUmlBlock,
  type SmoothPreset,
  StlBlock,
  Streamdown,
  StreamingBlocks,
  StreamingMarkdown,
} from "@hezhijie0327/zjdesign/markdown";
import { cn, META } from "@hezhijie0327/zjdesign/styles";
import { useEffect, useRef, useState } from "react";
import { useT } from "../lib/i18n.tsx";
import { DemoDoc } from "../workbench/DemoDoc.tsx";
import { blockIslandsDocData, streamingEngineDocData } from "./docs/docsDMarkdownExtraDocData.ts";
import { blockIslandsDocExamples, streamingEngineDocExamples } from "./docs/docsDMarkdownExtraExamples.tsx";
import { DemoCard, DemoRow } from "./shared.tsx";

const useDemoT = () => useT().t as unknown as (key: string) => string;

/* -- Streaming fixtures ------------------------------------------------- */

const STREAM_DOC = [
  "## Anti-stutter streaming report",
  "",
  "The family stream engine pairs a **jitter buffer** with *incremental block freezing*. Completed blocks never re-parse or remount, and the open tail holds back half-written links like [this half link](https://example.",
  "",
  "### Throughput at a glance",
  "",
  "| Preset | Target pace | Hard lag ceiling | Tail behavior |",
  "| --- | --- | --- | --- |",
  "| `balanced` | Steady cps + pressure boost | 120 ms | Flushes on settle |",
  "| `silky` | Slower baseline cps | 120 ms | Softens bursts |",
  "| `realtime` | Direct wire prefix | 0 ms | Verbatim each tick |",
  "",
  "Key invariants to watch while this document streams:",
  "",
  "1. **Geometry stability** - the code shell height never collapses.",
  "2. **Open fence visibility** - code appears *before* the closing fence arrives.",
  "3. **Single caret** - only the active tail carries the gold caret.",
  "",
  "Here comes a fenced TypeScript block (watch it stay plain until the closing fence lands):",
  "",
  "```ts",
  "export interface StreamBudget {",
  "  readonly maxLagMs: number;",
  "  readonly charsPerSecond: number;",
  "}",
  "",
  "export function settleTail(text: string, settled: boolean): string {",
  "  return settled ? text : text.trimEnd();",
  "}",
  "```",
  "",
  "Block math also participates in the hold-back pipeline:",
  "",
  "$$",
  "\\mathcal{L}(\\theta) = \\frac{1}{N} \\sum_{i=1}^{N} (y_i - f_{\\theta}(x_i))^2",
  "$$",
  "",
  "> Reduced motion or a settled stream renders the exact source verbatim - never a half-typed animation.",
].join("\n");

const BURSTS = [3, 11, 27, 5, 42, 8, 19, 4, 63, 12, 2, 31];

function hasOpenFence(text: string): boolean {
  return (text.match(/```/g) ?? []).length % 2 === 1;
}

export function StreamingMarkdownLabDemo() {
  const t = useDemoT();
  const reducedMotion = useReducedMotion();
  const [pos, setPos] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [settled, setSettled] = useState(false);
  const [preset, setPreset] = useState<SmoothPreset>("balanced");
  const [speed, setSpeed] = useState(1);
  const posRef = useRef(0);
  const burstIdxRef = useRef(0);

  useEffect(() => {
    if (!playing) {
      return;
    }
    const timer = window.setInterval(() => {
      const step = Math.max(1, Math.round((BURSTS[burstIdxRef.current % BURSTS.length] ?? 8) * speed));
      burstIdxRef.current += 1;
      const next = Math.min(STREAM_DOC.length, posRef.current + step);
      posRef.current = next;
      setPos(next);
      if (next >= STREAM_DOC.length) {
        setPlaying(false);
        setSettled(true);
      }
    }, 24);
    return () => window.clearInterval(timer);
  }, [playing, speed]);

  const finishNow = () => {
    posRef.current = STREAM_DOC.length;
    setPos(STREAM_DOC.length);
    setPlaying(false);
    setSettled(true);
  };

  const togglePlay = () => {
    if (playing) {
      setPlaying(false);
      return;
    }
    if (reducedMotion) {
      finishNow();
      return;
    }
    if (settled) {
      posRef.current = 0;
      burstIdxRef.current = 0;
      setPos(0);
      setSettled(false);
    }
    setPlaying(true);
  };

  const reset = () => {
    posRef.current = 0;
    burstIdxRef.current = 0;
    setPos(0);
    setPlaying(false);
    setSettled(false);
  };

  const rawPrefix = STREAM_DOC.slice(0, pos);
  const shownLength = settled ? STREAM_DOC.length : pos;
  const progressPct = Math.round((shownLength / STREAM_DOC.length) * 100);
  const fenceOpen = hasOpenFence(rawPrefix);

  const statusLabel = settled
    ? t("demo.markdown.statusSettled")
    : playing
      ? t("demo.markdown.statusStreaming")
      : pos > 0
        ? t("demo.markdown.statusPaused")
        : t("demo.markdown.statusIdle");
  const statusTone = settled ? "ok" : playing ? "accent" : "warning";

  const playground = (
    <div className="space-y-8">
      <DemoCard>
        <DemoRow label={t("demo.markdown.labControlsLabel")}>
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Button onClick={togglePlay} variant="primary">
                {playing ? t("demo.markdown.pause") : t("demo.markdown.play")}
              </Button>
              <Button disabled={settled && pos >= STREAM_DOC.length} onClick={finishNow} variant="outline">
                {t("demo.markdown.settleNow")}
              </Button>
              <Button onClick={reset} variant="ghost">
                {t("demo.markdown.reset")}
              </Button>
              <Badge tone={statusTone} variant="soft">
                {statusLabel}
              </Badge>
              {reducedMotion ? (
                <Badge tone="neutral" variant="outline">
                  {t("demo.markdown.reducedMotionBadge")}
                </Badge>
              ) : null}
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <Segmented
                label={t("demo.markdown.presetLabel")}
                onChange={(next) => setPreset(next)}
                options={[
                  { value: "balanced", label: t("demo.markdown.presetBalanced") },
                  { value: "silky", label: t("demo.markdown.presetSilky") },
                  { value: "realtime", label: t("demo.markdown.presetRealtime") },
                ]}
                size="sm"
                value={preset}
              />
              <div className="flex w-60 items-center gap-2">
                <span className={cn(META, "shrink-0")}>{t("demo.markdown.speedLabel")}</span>
                <Slider
                  className="flex-1"
                  display={`${speed}x`}
                  label={t("demo.markdown.speedLabel")}
                  max={4}
                  min={0.5}
                  onChange={setSpeed}
                  step={0.5}
                  value={speed}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between font-mono text-xs text-ink-3">
                <span>
                  {t("demo.markdown.progressLabel")}: {shownLength} / {STREAM_DOC.length}
                </span>
                <span>{progressPct}%</span>
              </div>
              <div
                aria-valuemax={100}
                aria-valuemin={0}
                aria-valuenow={progressPct}
                className="h-1.5 overflow-hidden rounded-full bg-surface-2"
                role="progressbar"
              >
                <div className="h-full bg-accent-strong" style={{ width: `${progressPct}%` }} />
              </div>
            </div>
            <p className="text-xs text-ink-3">{t("demo.markdown.labNote")}</p>
          </div>
        </DemoRow>
      </DemoCard>

      <DemoCard>
        <DemoRow label={t("demo.markdown.compareEngineLabel")}>
          <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
            <div className="min-w-0 rounded-card border border-line bg-paper p-4">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-line/60 pb-2">
                <span className="font-mono text-xs font-medium text-ink">StreamingMarkdown</span>
                <Badge tone={fenceOpen && !settled ? "warning" : "neutral"} variant="soft">
                  {fenceOpen && !settled ? t("demo.markdown.fenceOpen") : t("demo.markdown.fenceClosed")}
                </Badge>
              </div>
              <StreamingMarkdown content={rawPrefix} settled={settled} smoothing={preset} />
            </div>
            <div className="min-w-0 rounded-card border border-line bg-paper p-4">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-line/60 pb-2">
                <span className="font-mono text-xs font-medium text-ink">Streamdown</span>
                <Badge tone={fenceOpen && !settled ? "warning" : "neutral"} variant="soft">
                  {fenceOpen && !settled ? t("demo.markdown.fenceOpen") : t("demo.markdown.fenceClosed")}
                </Badge>
              </div>
              <Streamdown content={rawPrefix} settled={settled} smoothing={preset} />
            </div>
          </div>
        </DemoRow>

        <DemoRow label={t("demo.markdown.rawBlocksLabel")}>
          <div className="rounded-card border border-line bg-paper p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-line/60 pb-2">
              <span className="font-mono text-xs font-medium text-ink">StreamingBlocks (content = rawPrefix)</span>
              <Badge tone={fenceOpen && !settled ? "warning" : "neutral"} variant="soft">
                {fenceOpen && !settled ? t("demo.markdown.fenceOpen") : t("demo.markdown.fenceClosed")}
              </Badge>
            </div>
            <StreamingBlocks content={rawPrefix} settled={settled} />
          </div>
          <p className="mt-2 text-xs text-ink-3">{t("demo.markdown.rawBlocksNote")}</p>
        </DemoRow>
      </DemoCard>
    </div>
  );

  return <DemoDoc data={streamingEngineDocData} examples={streamingEngineDocExamples} playground={playground} />;
}

/* -- Markdown block islands --------------------------------------------- */

const CODE_TS = [
  'import { cn } from "@hezhijie0327/zjdesign/styles";',
  "",
  "export interface TokenCardProps {",
  '  tone: "paper" | "ivory";',
  "  title: string;",
  "}",
  "",
  'export function cardClass({ tone }: Pick<TokenCardProps, "tone">) {',
  '  return cn("rounded-card border border-line", tone === "paper" ? "bg-paper" : "bg-surface");',
  "}",
].join("\n");

const CODE_PY = [
  "from dataclasses import dataclass",
  "",
  "@dataclass(frozen=True)",
  "class StreamChunk:",
  "    seq: int",
  "    text: str",
  "",
  "    @property",
  "    def weight(self) -> int:",
  "        return len(self.text.encode('utf-8'))",
].join("\n");

const CODE_PLAIN = [
  "       IDENTIFICATION DIVISION.",
  "       PROGRAM-ID. PAPER-LEDGER.",
  "       PROCEDURE DIVISION.",
  "           DISPLAY 'WARM PAPER, INK TEXT'.",
  "           STOP RUN.",
].join("\n");

const FLOW_CHART = [
  "flowchart LR",
  "  A[Wire chunk] --> B{Fence open?}",
  "  B -->|Yes| C[Plain CodeCard shell]",
  "  B -->|No| D[Freeze & parse block]",
  "  C --> E[Close fence arrives]",
  "  E --> D",
].join("\n");

const SEQUENCE_CHART = [
  "sequenceDiagram",
  "  participant R as Reader",
  "  participant C as Client",
  "  participant S as Server",
  "  R->>C: Open thread",
  "  C->>S: GET /stream",
  "  S-->>C: SSE delta",
  "  C-->>R: Frozen blocks + tail",
].join("\n");

const GEO_MAP_DATA = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      properties: { name: "Shanghai" },
      geometry: { type: "Point", coordinates: [121.4737, 31.2304] },
    },
    {
      type: "Feature",
      properties: { name: "Hangzhou" },
      geometry: { type: "Point", coordinates: [120.1551, 30.2741] },
    },
    {
      type: "Feature",
      properties: { name: "Nanjing" },
      geometry: { type: "Point", coordinates: [118.7969, 32.0603] },
    },
    {
      type: "Feature",
      properties: { name: "Suzhou", "label-dx": -7 },
      geometry: { type: "Point", coordinates: [120.5853, 31.2989] },
    },
    {
      type: "Feature",
      properties: { name: "Delta study area" },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [120.0, 30.5],
            [122.4, 30.5],
            [122.4, 32.4],
            [120.0, 32.4],
            [120.0, 30.5],
          ],
        ],
      },
    },
  ],
};

const GEO_VECTOR_DATA = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      properties: {},
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [0, 0],
            [5, 0],
            [2.5, 4],
            [0, 0],
          ],
        ],
      },
    },
    {
      type: "Feature",
      properties: { name: "A" },
      geometry: { type: "Point", coordinates: [0, 0] },
    },
    {
      type: "Feature",
      properties: { name: "B" },
      geometry: { type: "Point", coordinates: [5, 0] },
    },
    {
      type: "Feature",
      properties: { name: "C" },
      geometry: { type: "Point", coordinates: [2.5, 4] },
    },
  ],
};

const STL_TETRAHEDRON = [
  "solid tetrahedron",
  "  facet normal 0 0 -1",
  "    outer loop",
  "      vertex 0 0 0",
  "      vertex 20 34.64 0",
  "      vertex 40 0 0",
  "    endloop",
  "  endfacet",
  "  facet normal 0 -0.9332 0.3593",
  "    outer loop",
  "      vertex 0 0 0",
  "      vertex 40 0 0",
  "      vertex 20 11.55 30",
  "    endloop",
  "  endfacet",
  "  facet normal 0.8084 0.4666 0.3593",
  "    outer loop",
  "      vertex 40 0 0",
  "      vertex 20 34.64 0",
  "      vertex 20 11.55 30",
  "    endloop",
  "  endfacet",
  "  facet normal -0.8084 0.4666 0.3593",
  "    outer loop",
  "      vertex 20 34.64 0",
  "      vertex 0 0 0",
  "      vertex 20 11.55 30",
  "    endloop",
  "  endfacet",
  "endsolid tetrahedron",
].join("\n");

const PLANTUML_SRC = [
  "@startuml",
  "actor Reader",
  'participant "Web App" as App',
  'database "Token Cache" as Cache',
  "Reader -> App: Open report",
  "App -> Cache: Lookup settled blocks",
  "Cache --> App: Hit",
  "App --> Reader: Render without re-parse",
  "@enduml",
].join("\n");

export function MarkdownBlocksDemo() {
  const t = useDemoT();
  const [highlight, setHighlight] = useState(true);
  const [wrap, setWrap] = useState(false);
  const [mermaidLightbox, setMermaidLightbox] = useState(true);

  const playground = (
    <div className="space-y-8">
      <DemoCard>
        <DemoRow label={t("demo.markdown.codeCardLabel")}>
          <div className="mb-3 flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="flex items-center gap-2">
              <Switch checked={highlight} label={t("demo.markdown.highlightLabel")} onChange={setHighlight} />
              <span className="text-xs text-ink-2">{t("demo.markdown.highlightLabel")}</span>
            </span>
            <span className="flex items-center gap-2">
              <Switch checked={wrap} label={t("demo.markdown.codeWrapLabel")} onChange={setWrap} />
              <span className="text-xs text-ink-2">{t("demo.markdown.codeWrapLabel")}</span>
            </span>
          </div>
          <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-3">
            <div className="min-w-0">
              <p className={META}>{t("demo.markdown.codeTsCaption")}</p>
              <CodeCard code={CODE_TS} highlight={highlight} lang="ts" wrap={wrap} />
            </div>
            <div className="min-w-0">
              <p className={META}>{t("demo.markdown.codePyCaption")}</p>
              <CodeCard code={CODE_PY} highlight={highlight} lang="python" wrap={wrap} />
            </div>
            <div className="min-w-0">
              <p className={META}>{t("demo.markdown.codePlainCaption")}</p>
              <CodeCard code={CODE_PLAIN} highlight={highlight} lang="cobol" wrap={wrap} />
            </div>
          </div>
        </DemoRow>
      </DemoCard>

      <DemoCard>
        <DemoRow label={t("demo.markdown.mermaidLabel")}>
          <div className="mb-3 flex items-center gap-2">
            <Switch
              checked={mermaidLightbox}
              label={t("demo.markdown.mermaidLightboxLabel")}
              onChange={setMermaidLightbox}
            />
            <span className="text-xs text-ink-2">{t("demo.markdown.mermaidLightboxLabel")}</span>
          </div>
          <LightboxRoot>
            <div className="grid grid-cols-1 items-start gap-4 xl:grid-cols-2">
              <div className="min-w-0 overflow-x-auto">
                <MermaidBlock
                  chart={FLOW_CHART}
                  label={t("demo.markdown.mermaidFlowLabel")}
                  lightbox={mermaidLightbox}
                />
              </div>
              <div className="min-w-0 overflow-x-auto">
                <MermaidBlock
                  chart={SEQUENCE_CHART}
                  fileName="sequence.mmd"
                  fullFeatured
                  label={t("demo.markdown.mermaidSeqLabel")}
                  lightbox={mermaidLightbox}
                />
              </div>
            </div>
          </LightboxRoot>
        </DemoRow>
      </DemoCard>

      <DemoCard>
        <DemoRow label={t("demo.markdown.geoLabel")}>
          <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-5">
            <div className="min-w-0 lg:col-span-3">
              <p className={META}>{t("demo.markdown.geoMapCaption")}</p>
              <GeoBlock code={JSON.stringify(GEO_MAP_DATA, null, 2)} lang="geojson" />
            </div>
            <div className="min-w-0 lg:col-span-2">
              <p className={META}>{t("demo.markdown.geoVectorCaption")}</p>
              <GeoBlock code={JSON.stringify(GEO_VECTOR_DATA, null, 2)} lang="geojson-nobasemap" />
            </div>
          </div>
        </DemoRow>
      </DemoCard>

      <DemoCard>
        <DemoRow label={t("demo.markdown.stlLabel")}>
          <div className="max-w-xl">
            <StlBlock code={STL_TETRAHEDRON} />
          </div>
          <p className="mt-2 text-xs text-ink-3">{t("demo.markdown.stlNote")}</p>
        </DemoRow>
      </DemoCard>

      <DemoCard>
        <DemoRow label={t("demo.markdown.plantUmlRowLabel")}>
          <PlantUmlBlock code={PLANTUML_SRC} label={t("demo.markdown.plantumlLabel")} />
          <p className="mt-2 text-xs text-ink-3">{t("demo.markdown.plantumlNetworkNote")}</p>
        </DemoRow>
      </DemoCard>
    </div>
  );

  return <DemoDoc data={blockIslandsDocData} examples={blockIslandsDocExamples} playground={playground} />;
}
