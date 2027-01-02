import { Badge, Button, Citation, PingDot, Segmented, Switch, toast } from "@hezhijie0327/zjdesign";
import {
  ActionMark,
  type AiAskQuestion,
  type AiSearchCall,
  type AiSearchSource,
  AiSearchSources,
  AiSearchSourcesSkeleton,
  type AiSourceMeta,
  AnswerGallery,
  AnswerValue,
  BodyRow,
  type BrowserInputPayload,
  BrowserLightbox,
  BrowserOutline,
  BrowserToolbar,
  ClarifyGate,
  CopyValue,
  citeToLinks,
  DeckView,
  DirectoryGrid,
  DocumentView,
  FrameImage,
  FramePlaceholder,
  LocationLine,
  MarkdownAnswer,
  type MirrorView,
  MultiSteps,
  PageTabs,
  ReportPaper,
  SessionMenu,
  SourceFavicon,
  sessionEntries,
  TabStripView,
} from "@hezhijie0327/zjdesign/ai";
import { asAiTranslate, useZjT } from "@hezhijie0327/zjdesign/i18n";
import { Markdown } from "@hezhijie0327/zjdesign/markdown";
import { cn, META, MONO_CHIP } from "@hezhijie0327/zjdesign/styles";
import { useMemo, useRef, useState } from "react";
import { useT } from "../lib/i18n.tsx";
import { DemoDoc } from "../workbench/DemoDoc.tsx";
import { aiDocumentsDocData, browsePartsDocData, clarifyPartsDocData } from "./docs/aiExtraDocData.ts";
import { aiDocumentsExamples, browserPartsExamples, clarifyPartsExamples } from "./docs/aiExtraExamples.tsx";
import { DemoCard, DemoRow } from "./shared.tsx";

const useDemoT = () => useT().t as unknown as (key: string) => string;

/* -- Shared wire fixtures (English model/server prose only) --------------- */

const CITE_META: AiSourceMeta[] = [
  {
    n: 1,
    domain: "design.zj.example",
    t: "Warm paper and ink typography - the ZJ family design language",
    u: "https://design.zj.example/tokens/paper",
    favicon: "",
  },
  {
    n: 2,
    domain: "github.com",
    t: "ZJDesign - shared tokens, Tailwind fragments and React components",
    u: "https://github.com/hezhijie0327/ZJDesign",
    favicon: "",
  },
  {
    n: 3,
    domain: "spec.w3.org",
    t: "CSS Custom Properties for Cascading Variables Module Level 1",
    u: "https://www.w3.org/TR/css-variables-1/",
    favicon: "",
  },
];

const ANSWER_SOURCE_META: AiSourceMeta = {
  n: 4,
  domain: "Instant answer",
  t: "Computed palette ratio: 78% paper / 22% accent",
  u: "",
  favicon: "",
  kind: "answer",
};

const RAIL_SOURCES: AiSearchSource[] = [
  {
    n: 1,
    runNo: 1,
    round: 1,
    callId: 1,
    title: "Paper tokens and surface tiers - ZJDesign spec",
    url: "https://design.zj.example/tokens/paper",
    netloc: "design.zj.example",
    favicon: "",
    content:
      "Opaque cotton paper carries content, ivory surface cards carry objects, and glass belongs only to floating chrome above the page.",
    engines: ["google", "duckduckgo"],
    score: 0.94,
    category: "general",
    crawled: true,
  },
  {
    n: 2,
    runNo: 1,
    round: 1,
    callId: 2,
    title: "CSS custom properties specification - W3C",
    url: "https://www.w3.org/TR/css-variables-1/",
    netloc: "www.w3.org",
    favicon: "",
    content:
      "Custom properties let design tokens cascade through components while keeping fallback chains explicit and inspectable.",
    engines: ["bing"],
    score: 0.88,
    category: "general",
  },
];
const RAIL_CITED = new Set([1]);

function svgDataUri(svg: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function makeBrowserShot(opts: { title: string; host: string; accent: string; panel: string; tag: string }): string {
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 760" width="1280" height="760">` +
    `<rect width="1280" height="760" fill="ivory"/>` +
    `<rect x="24" y="24" width="1232" height="64" rx="12" fill="white" stroke="lightgray" stroke-width="2"/>` +
    `<circle cx="58" cy="56" r="9" fill="${opts.accent}"/><circle cx="86" cy="56" r="9" fill="gainsboro"/><circle cx="114" cy="56" r="9" fill="lightgray"/>` +
    `<rect x="150" y="40" width="980" height="32" rx="16" fill="seashell"/>` +
    `<text x="172" y="62" font-family="sans-serif" font-size="17" fill="dimgray">${opts.host}</text>` +
    `<rect x="24" y="104" width="270" height="632" rx="14" fill="white" stroke="lightgray" stroke-width="2"/>` +
    `<rect x="48" y="132" width="180" height="20" rx="6" fill="${opts.accent}"/>` +
    `<rect x="48" y="176" width="220" height="14" rx="5" fill="lightgray"/><rect x="48" y="206" width="200" height="14" rx="5" fill="lightgray"/>` +
    `<rect x="48" y="236" width="214" height="14" rx="5" fill="lightgray"/><rect x="48" y="266" width="176" height="14" rx="5" fill="lightgray"/>` +
    `<rect x="320" y="104" width="936" height="74" rx="14" fill="${opts.accent}"/>` +
    `<text x="346" y="150" font-family="sans-serif" font-size="26" font-weight="bold" fill="black">${opts.title}</text>` +
    `<rect x="380" y="176" width="180" height="52" rx="8" fill="transparent"/>` +
    `<rect x="320" y="200" width="600" height="250" rx="14" fill="white" stroke="lightgray" stroke-width="2"/>` +
    `<rect x="346" y="226" width="320" height="22" rx="6" fill="${opts.accent}"/>` +
    `<rect x="346" y="268" width="540" height="12" rx="4" fill="gainsboro"/><rect x="346" y="292" width="500" height="12" rx="4" fill="gainsboro"/>` +
    `<rect x="346" y="316" width="525" height="12" rx="4" fill="gainsboro"/><rect x="346" y="340" width="420" height="12" rx="4" fill="gainsboro"/>` +
    `<rect x="346" y="386" width="132" height="40" rx="8" fill="${opts.accent}"/>` +
    `<rect x="944" y="200" width="312" height="250" rx="14" fill="${opts.panel}" stroke="lightgray" stroke-width="2"/>` +
    `<text x="968" y="240" font-family="monospace" font-size="18" fill="black">${opts.tag}</text>` +
    `<rect x="944" y="474" width="312" height="262" rx="14" fill="white" stroke="lightgray" stroke-width="2"/>` +
    `<rect x="320" y="474" width="600" height="262" rx="14" fill="white" stroke="lightgray" stroke-width="2"/>` +
    `<rect x="346" y="502" width="548" height="18" rx="6" fill="wheat"/><rect x="346" y="536" width="510" height="18" rx="6" fill="wheat"/>` +
    `<rect x="346" y="570" width="536" height="18" rx="6" fill="wheat"/>` +
    `</svg>`;
  return svgDataUri(svg);
}

const LEAD_SHOT = makeBrowserShot({
  title: "Paper materials - search results",
  host: "https://design.zj.example/search?q=paper",
  accent: "moccasin",
  panel: "seashell",
  tag: "SESSION lead / tab 0",
});

const S1_SHOT = makeBrowserShot({
  title: "Benchmark pricing table - subagent S1",
  host: "https://research.example.net/pricing",
  accent: "wheat",
  panel: "beige",
  tag: "SESSION S1 / pricing",
});

const S2_SHOT = makeBrowserShot({
  title: "Venue map and route sketch - subagent S2",
  host: "https://maps.example.org/venue",
  accent: "ivory",
  panel: "moccasin",
  tag: "SESSION S2 / venue",
});

const LEAD_TABS: NonNullable<MirrorView["tabs"]> = [
  { index: 0, url: "https://design.zj.example/search?q=paper", title: "Paper materials", active: true },
  { index: 1, url: "https://design.zj.example/tokens", title: "Design tokens reference", active: false },
  { index: 2, url: "https://spec.w3.org/css-variables", title: "CSS Variables spec", active: false },
];

const BASE_LEAD_VIEW: MirrorView = {
  url: "https://design.zj.example/search?q=paper",
  title: "Paper materials - ZJ Docs",
  img: LEAD_SHOT,
  w: 1280,
  h: 760,
  px: 446,
  py: 202,
  pk: "click",
  box: [380, 176, 180, 52],
  name: "Search",
  tabs: LEAD_TABS,
};

const S1_VIEW: MirrorView = {
  url: "https://research.example.net/pricing",
  title: "Pricing notes - S1",
  img: S1_SHOT,
  w: 1280,
  h: 760,
  px: 220,
  py: 560,
  x2: 620,
  y2: 560,
  pk: "drag",
  tabs: [
    { index: 0, url: "https://research.example.net/pricing", title: "Pricing notes", active: true },
    { index: 1, url: "https://research.example.net/method", title: "Methodology appendix", active: false },
  ],
};

const S2_VIEW: MirrorView = {
  url: "https://maps.example.org/venue",
  title: "Venue map - S2",
  img: S2_SHOT,
  w: 1280,
  h: 760,
};

const MIRROR_SESSIONS: Record<string, MirrorView> = { lead: BASE_LEAD_VIEW, S1: S1_VIEW, S2: S2_VIEW };

const OUTLINE_SNAPSHOT = [
  "Page: Paper materials - ZJ Docs (https://design.zj.example/search?q=paper)",
  "e1\ttextbox\tSearch query input",
  "e2\tbutton\tSearch",
  "e3\tlink\tAdvanced filters",
  "e4\tcheckbox\tInclude archived specs",
  "-- frame f1 (https://embed.example.org/filter)",
  "f1e1\tcombobox\tRegion selector",
  "f1e2\tbutton\tApply region",
].join("\n");

const TAB_STRIP_TABS = [
  { index: 0, url: "https://design.zj.example/search?q=paper", title: "Paper materials - ZJ Docs", active: true },
  { index: 1, url: "https://github.com/hezhijie0327/ZJDesign", title: "ZJDesign repository", active: false },
  { index: 2, url: "https://spec.w3.org/css-variables", title: "", active: false },
];

const MULTI_MIXED_CALL: AiSearchCall = {
  id: 3,
  tool: "browse",
  q: "",
  category: "general",
  status: "ok",
  ms: 4820,
  args: {
    action: "multi",
    steps: [
      { action: "open", url: "https://design.zj.example/guide" },
      { action: "type", text: "cotton paper" },
      { action: "read", index: [0, 1, 3] },
      { action: "click", ref: "e42" },
    ],
  },
  steps: [
    {
      action: "open",
      status: "ok",
      label: "Field guide",
      url: "https://design.zj.example/guide",
      title: "Field guide - paper materials",
    },
    {
      action: "type",
      status: "ok",
      label: "cotton paper",
    },
    {
      action: "read",
      status: "ok",
      label: "3 tabs",
      sections: [
        {
          url: "https://design.zj.example/guide",
          title: "Field guide - paper materials",
          chars: 1820,
          text: "## Field guide\n\nCotton rag paper holds **opaque** ink without bleed. Two-ply sheets carry warm grain.",
        },
        {
          url: "https://spec.w3.org/css-variables",
          title: "CSS Variables",
          chars: 2410,
          text: "## Custom properties\n\nVariables inherit through the cascade and resolve at computed-value time.",
        },
      ],
      errors: [{ index: "3", url: "https://design.zj.example/missing", error: "Navigation timed out after 10s" }],
    },
    {
      action: "click",
      status: "error",
      label: "e42",
      url: "https://design.zj.example/guide",
    },
  ],
  feed: [
    "1. open: https://design.zj.example/guide. now: https://design.zj.example/guide (Field guide)",
    "2. type: cotton paper. now: https://design.zj.example/guide (Field guide)",
    "3. read: 2 of 3 tabs read, 1 error",
    "4. click: error: element e42 detached from DOM",
  ].join("\n"),
};

const MULTI_PENDING_CALL: AiSearchCall = {
  id: 4,
  tool: "browse",
  q: "",
  category: "general",
  status: "pending",
  args: {
    action: "multi",
    steps: [
      { action: "open", url: "https://research.example.net/benchmarks" },
      { action: "scroll", url: "https://research.example.net/benchmarks#table" },
    ],
  },
  feed: "",
};

const ANSWER_MD = [
  "### Why paper feels warm",
  "",
  "Opaque cotton stock reflects diffused light instead of a hard specular glare [1]. Pairing `--paper` with serif headings keeps long-form reading calm [2].",
  "",
  "- **Content** sits on cotton paper (`--paper`) [1]",
  "- **Objects** sit on ivory cards (`--surface`) with hairline borders [2]",
  "- **Chrome** floats in glass only above content [3]",
  "",
  "```ts",
  'export function surfaceFor(layer: "content" | "object" | "chrome") {',
  '  return layer === "chrome" ? "glass" : layer === "object" ? "ivory" : "cotton";',
  "}",
  "```",
  "",
  "Contrast ratios stay governed by token pairs [1,3].",
].join("\n");

const REPORT_BODY_MD = [
  "## Executive summary",
  "",
  "The family treats paper as an **opaque content material** rather than a translucent overlay. Across four applications, one token source keeps surfaces consistent [1].",
  "",
  "## Material boundaries",
  "",
  "Glass is reserved for floating chrome above the page; dialogs stay on solid cotton so text never sits over a moving backdrop [2].",
].join("\n");

const DOC_SEC1_MD =
  "Tokens live in `src/tokens/tokens.css` as the single source of truth [1]. Consumers scan shipped fragments so no utility is missing [2].";
const DOC_SEC2_PARTIAL =
  "Measuring frame pacing under bursty token arrivals shows that **incremental block freezing** prevents re-mounts [2]...";
const DOC_SEC2_FULL =
  "Measuring frame pacing under bursty token arrivals shows that **incremental block freezing** prevents re-mounts [2]. Open code fences keep one immutable shell until close [3].";
const DOC_SEC3_FULL =
  "Specular glass on reading surfaces caused eye strain in long sessions [1]. Solid ivory cards keep object boundaries crisp on both light and dark tiers [2,3].";
const DOC_SECTION_THINK =
  "Checking whether the benchmark numbers in [2] already include the reveal buffer overhead before writing the paragraph.";

const DECK_SEC1 = [
  "## One family, four apps",
  "",
  "- One versioned npm package",
  "- Tokens + fragments + React components",
  "- Zero repo-local copies [1]",
  "",
  "---",
  "",
  "## Why tokens are a contract",
  "",
  "> Changing a token value is a spec change, not a local tweak.",
  "",
  "Update the spec, sync the package, release a minor bump [1,2].",
].join("\n");

const DECK_SEC2 = [
  "## Streaming without stutter",
  "",
  "```ts",
  "const smooth = useStreamReveal(markdown, settled, smoothing);",
  "const blocks = useIncrementalBlocks(smooth, settled);",
  "```",
  "",
  "- Frozen blocks never re-render",
  "- Open code fences stay visible [2]",
].join("\n");

const DECK_SEC3 = [
  "## Takeaways",
  "",
  "- Opaque paper for reading, glass for chrome [1]",
  "- Motion only on transform and opacity",
  "- Verify with the live playground",
].join("\n");

type GalleryItem = { url: string; n: number; title: string };

const GALLERY_ITEMS: GalleryItem[] = [
  { url: "/media/paper-photo.webp", n: 1, title: "Warm cotton paper texture under soft light" },
  {
    url: svgDataUri(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" width="640" height="400"><rect width="640" height="400" fill="ivory"/><rect x="60" y="50" width="520" height="300" rx="20" fill="white" stroke="goldenrod" stroke-width="6"/><circle cx="200" cy="180" r="60" fill="moccasin"/><rect x="300" y="130" width="220" height="24" rx="8" fill="lightgray"/><rect x="300" y="176" width="180" height="24" rx="8" fill="wheat"/><rect x="120" y="280" width="400" height="24" rx="8" fill="gainsboro"/></svg>',
    ),
    n: 2,
    title: "Token card layout study (SVG plate)",
  },
  {
    url: svgDataUri(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" width="640" height="400"><rect width="640" height="400" fill="seashell"/><rect x="80" y="70" width="200" height="260" rx="16" fill="moccasin"/><rect x="310" y="70" width="250" height="120" rx="16" fill="wheat"/><rect x="310" y="210" width="250" height="120" rx="16" fill="white" stroke="goldenrod" stroke-width="4"/></svg>',
    ),
    n: 3,
    title: "Amber gold accent swatches (SVG plate)",
  },
];

const STAMP_MS = Date.UTC(2026, 11, 25, 9, 30);

function SwitchLabel({
  checked,
  label,
  onChange,
}: {
  checked: boolean;
  label: string;
  onChange: (next: boolean) => void;
}) {
  return (
    <span className="inline-flex items-center gap-2">
      <Switch checked={checked} label={label} onChange={onChange} />
      <span className="text-xs text-ink-2">{label}</span>
    </span>
  );
}

/* -- a) Clarify, citations & small AI building parts ---------------------- */

function AiClarifyPartsDemoContent() {
  const t = useDemoT();
  const aiT = asAiTranslate(useZjT());
  const [gateOpen, setGateOpen] = useState(false);
  const [submission, setSubmission] = useState<{ text: string | null } | null>(null);
  const [lastCite, setLastCite] = useState<number | null>(null);
  const [sourcesSettled, setSourcesSettled] = useState(false);

  const questions: AiAskQuestion[] = [
    {
      q: t("demo.ai.clarifyQ1"),
      type: "single",
      options: [t("demo.ai.clarifyQ1OptA"), t("demo.ai.clarifyQ1OptB"), t("demo.ai.clarifyQ1OptC")],
    },
    {
      q: t("demo.ai.clarifyQ2"),
      type: "multi",
      options: [
        t("demo.ai.clarifyQ2OptA"),
        t("demo.ai.clarifyQ2OptB"),
        t("demo.ai.clarifyQ2OptC"),
        t("demo.ai.clarifyQ2OptD"),
      ],
    },
  ];
  const ask = { intro: t("demo.ai.clarifyIntro"), questions };

  const handleCite = (n: number) => {
    setLastCite(n);
    toast(`${t("demo.ai.citeToast")} [${n}]`, "ok");
  };

  const transcriptText =
    submission === null
      ? t("demo.ai.clarifyIdle")
      : submission.text === null
        ? t("demo.ai.clarifySkippedText")
        : submission.text;

  const dirEntries = [
    { key: "general", label: t("demo.ai.dirGeneral"), title: "general", trailing: "24" },
    { key: "science", label: t("demo.ai.dirScience"), title: "science", trailing: "9" },
    { key: "code", label: t("demo.ai.dirCode"), title: "code", trailing: "7" },
    { key: "files", label: t("demo.ai.dirFiles"), title: "files", trailing: "5" },
  ];

  const answerCases = [
    { key: "noul", caption: t("demo.ai.avNoul"), answer: { type: "noul", noul: 0.78 } },
    {
      key: "choice",
      caption: t("demo.ai.avChoice"),
      answer: {
        type: "choice",
        choice: "cotton",
        probabilities: { cotton: 0.68, blend: 0.22, linen: 0.1 },
        confidence: 0.84,
      },
    },
    {
      key: "score",
      caption: t("demo.ai.avScore"),
      answer: {
        type: "score",
        score: 4,
        probabilities: { "1": 0.05, "2": 0.1, "3": 0.2, "4": 0.45, "5": 0.2 },
        legend: { "1": "Low", "5": "High" },
      },
    },
    { key: "number", caption: t("demo.ai.avNumber"), answer: 0.42 },
    { key: "boolean", caption: t("demo.ai.avBool"), answer: true },
    { key: "raw", caption: t("demo.ai.avRaw"), answer: { verdict: "review", weight: 3 } },
  ];

  return (
    <div className="space-y-8">
      <DemoCard>
        <DemoRow label={t("demo.ai.clarifyCardLabel")}>
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <Button onClick={() => setGateOpen(true)} variant="primary">
                {t("demo.ai.openGate")}
              </Button>
              <SwitchLabel checked={gateOpen} label={t("demo.ai.gateOpenLabel")} onChange={setGateOpen} />
              <Badge tone={gateOpen ? "accent" : "neutral"} variant="soft">
                {gateOpen ? t("demo.ai.gateStateOpen") : t("demo.ai.gateStateClosed")}
              </Badge>
            </div>
            <p className="text-xs text-ink-3">{t("demo.ai.clarifyHint")}</p>
            <ClarifyGate
              ask={ask}
              onSubmit={(text) => {
                setSubmission({ text });
                setGateOpen(false);
              }}
              open={gateOpen}
            />
            <div className="rounded-field border border-line bg-bg p-3">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <span className={META}>{t("demo.ai.transcriptLabel")}</span>
                {submission === null ? null : submission.text === null ? (
                  <Badge tone="warning" variant="soft">
                    {t("demo.ai.clarifySkippedBadge")}
                  </Badge>
                ) : (
                  <Badge tone="ok" variant="soft">
                    {t("demo.ai.clarifyAnsweredBadge")}
                  </Badge>
                )}
              </div>
              <pre className="m-0 whitespace-pre-wrap break-words font-mono text-xs leading-relaxed text-ink">
                {transcriptText}
              </pre>
            </div>
          </div>
        </DemoRow>
      </DemoCard>

      <DemoCard>
        <DemoRow label={t("demo.ai.citeCardLabel")}>
          <div className="space-y-3">
            <p className="max-w-3xl text-sm leading-8 text-ink">
              {t("demo.ai.citeSentenceA")}
              <Citation
                className="mx-0.5"
                n={1}
                onClick={() => handleCite(1)}
                preview={{
                  title: CITE_META[0]!.t,
                  url: CITE_META[0]!.u,
                  domain: CITE_META[0]!.domain,
                  favicon: CITE_META[0]!.favicon,
                }}
              />
              {t("demo.ai.citeSentenceB")}
              <Citation
                className="mx-0.5"
                n={2}
                onClick={() => handleCite(2)}
                preview={{
                  title: CITE_META[1]!.t,
                  url: CITE_META[1]!.u,
                  domain: CITE_META[1]!.domain,
                  favicon: CITE_META[1]!.favicon,
                }}
              />
              {t("demo.ai.citeSentenceC")}
              <Citation
                className="mx-0.5"
                n={4}
                onClick={() => handleCite(4)}
                preview={{
                  title: ANSWER_SOURCE_META.t,
                  url: ANSWER_SOURCE_META.u || undefined,
                  domain: ANSWER_SOURCE_META.domain,
                }}
              />
              {t("demo.ai.citeSentenceD")}
            </p>
            <div className="flex items-center gap-2">
              <span className={META}>{t("demo.ai.citeLastLabel")}</span>
              {lastCite === null ? (
                <span className="text-xs text-ink-3">{t("demo.ai.citeNone")}</span>
              ) : (
                <Badge tone="accent" variant="soft">
                  [{lastCite}]
                </Badge>
              )}
            </div>
          </div>
        </DemoRow>

        <DemoRow label={t("demo.ai.sourcesCardLabel")}>
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
            <div className="max-w-sm space-y-3">
              <SwitchLabel
                checked={sourcesSettled}
                label={t("demo.ai.sourcesSettledLabel")}
                onChange={setSourcesSettled}
              />
              {sourcesSettled ? (
                <AiSearchSources
                  cited={RAIL_CITED}
                  expanded={false}
                  onToggleExpanded={() => {}}
                  sources={RAIL_SOURCES}
                />
              ) : (
                <AiSearchSourcesSkeleton />
              )}
            </div>
            <p className="text-xs leading-relaxed text-ink-3">{t("demo.ai.sourcesSwitchNote")}</p>
          </div>
        </DemoRow>
      </DemoCard>

      <DemoCard>
        <DemoRow label={t("demo.ai.partsRowLabel")}>
          <div className="space-y-6">
            <div className="space-y-2">
              <p className={META}>BodyRow + PingDot</p>
              <BodyRow>
                <div className="flex flex-wrap items-center gap-3">
                  <PingDot live />
                  <span className="text-sm text-ink">{t("demo.ai.bodyRowCaption")}</span>
                  <span className={cn(MONO_CHIP, "ms-auto")}>bg-surface</span>
                </div>
              </BodyRow>
            </div>

            <div>
              <p className={cn(META, "mb-2")}>{t("demo.ai.copyValueLabel")}</p>
              <div className="space-y-2">
                <CopyValue t={aiT} value="9f2c4e8b1d6a7035c9e2f4a8b1d6e0c3a5b7d9f1e3c5a7b9d1f3" />
                <CopyValue t={aiT} value="2001:db8:85a3:8d3:1319:8a2e:370:7348" />
              </div>
            </div>

            <div>
              <p className={cn(META, "mb-2")}>{t("demo.ai.dirLabel")}</p>
              <DirectoryGrid entries={dirEntries} />
            </div>

            <div>
              <p className={cn(META, "mb-2")}>{t("demo.ai.faviconLabel")}</p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 rounded-field border border-line/60 bg-surface px-3 py-2">
                  <SourceFavicon host="local-preview" src="/icons/icon-192.png" />
                  <span className="text-xs text-ink-2">{t("demo.ai.faviconReal")}</span>
                </div>
                <div className="flex items-center gap-2 rounded-field border border-line/60 bg-surface px-3 py-2">
                  <SourceFavicon host="example.org" src="" />
                  <span className="text-xs text-ink-2">{t("demo.ai.faviconEmpty")}</span>
                </div>
                <div className="flex items-center gap-2 rounded-field border border-line/60 bg-surface px-3 py-2">
                  <SourceFavicon host="broken.example.org" src="/media/does-not-exist-favicon.png" />
                  <span className="text-xs text-ink-2">{t("demo.ai.faviconBroken")}</span>
                </div>
              </div>
            </div>

            <div>
              <p className={cn(META, "mb-2")}>{t("demo.ai.answerValueLabel")}</p>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                {answerCases.map((item) => (
                  <BodyRow key={item.key}>
                    <span className={META}>{item.caption}</span>
                    <AnswerValue answer={item.answer} />
                  </BodyRow>
                ))}
              </div>
            </div>
          </div>
        </DemoRow>
      </DemoCard>
    </div>
  );
}

/* -- b) Browse tool bodies, mirror parts & takeover lightbox -------------- */

function AiBrowsePartsDemoContent() {
  const t = useDemoT();
  const aiT = asAiTranslate(useZjT());
  const [sessionId, setSessionId] = useState("lead");
  const [pageTabs, setPageTabs] = useState(LEAD_TABS);
  const [markMode, setMarkMode] = useState<"click" | "drag" | "type">("click");
  const [dense, setDense] = useState(false);
  const [editableToolbar, setEditableToolbar] = useState(true);
  const [sessionUrls, setSessionUrls] = useState<Record<string, string>>({});
  const [lastAction, setLastAction] = useState<string>("idle");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxTab, setLightboxTab] = useState("lead");
  const [simulateWait, setSimulateWait] = useState(false);

  const baseSessionView = MIRROR_SESSIONS[sessionId] ?? BASE_LEAD_VIEW;
  const currentSessionView = useMemo<MirrorView>(() => {
    const overrideUrl = sessionUrls[sessionId];
    return overrideUrl ? { ...baseSessionView, url: overrideUrl, title: overrideUrl } : baseSessionView;
  }, [baseSessionView, sessionId, sessionUrls]);
  const entries = useMemo(() => sessionEntries(MIRROR_SESSIONS, BASE_LEAD_VIEW), []);

  const markedView: MirrorView = useMemo(() => {
    if (markMode === "drag") {
      return {
        ...currentSessionView,
        px: 180,
        py: 560,
        x2: 660,
        y2: 560,
        pk: "drag",
        box: undefined,
        name: undefined,
      };
    }
    if (markMode === "type") {
      return {
        ...currentSessionView,
        px: 310,
        py: 206,
        pk: "type",
        box: [160, 176, 340, 52],
        x2: undefined,
        y2: undefined,
        name: "cotton paper",
      };
    }
    return { ...currentSessionView, px: 446, py: 202, pk: "click", box: [380, 176, 180, 52], name: "Search" };
  }, [currentSessionView, markMode]);

  const lightboxSessions = useMemo(
    () => ({
      lead: simulateWait ? { ...BASE_LEAD_VIEW, waitLeft: 45 } : BASE_LEAD_VIEW,
      S1: S1_VIEW,
      S2: S2_VIEW,
    }),
    [simulateWait],
  );

  const sendToolbarAction = async (action: BrowserInputPayload): Promise<boolean> => {
    if (action.type === "navigate") {
      setSessionUrls((prev) => ({ ...prev, [sessionId]: action.url }));
    } else if (action.type === "back") {
      setSessionUrls((prev) => ({ ...prev, [sessionId]: "https://design.zj.example/tokens" }));
    } else if (action.type === "forward") {
      setSessionUrls((prev) => ({ ...prev, [sessionId]: "https://design.zj.example/search?q=paper" }));
    }
    setLastAction(`${action.type}${action.type === "navigate" ? ` -> ${action.url}` : ""}`);
    return true;
  };

  const pickPageTab = (index: number) => {
    setPageTabs((prev) => prev.map((tab) => ({ ...tab, active: tab.index === index })));
  };

  const closePageTab = (index: number) => {
    setPageTabs((prev) => {
      const next = prev.filter((tab) => tab.index !== index);
      if (next.length > 0 && !next.some((tab) => tab.active)) {
        return next.map((tab, i) => ({ ...tab, active: i === 0 }));
      }
      return next;
    });
  };

  return (
    <div className="space-y-8">
      <DemoCard>
        <DemoRow label={t("demo.ai.browseBasicsLabel")}>
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <div>
                <p className={cn(META, "mb-1")}>{t("demo.ai.locationHttp")}</p>
                <LocationLine page={{ url: "https://design.zj.example/tokens/paper", title: "Paper tokens" }} />
              </div>
              <div>
                <p className={cn(META, "mb-1")}>{t("demo.ai.locationLocal")}</p>
                <LocationLine page={{ url: "/local/session/tab-2", title: "" }} />
              </div>
            </div>
            <div>
              <p className={cn(META, "mb-1")}>{t("demo.ai.outlineLabel")}</p>
              <BrowserOutline snapshot={OUTLINE_SNAPSHOT} t={aiT} />
            </div>
            <div>
              <p className={cn(META, "mb-1")}>{t("demo.ai.tabStripLabel")}</p>
              <TabStripView tabs={TAB_STRIP_TABS} t={aiT} />
            </div>
          </div>
        </DemoRow>

        <DemoRow label={t("demo.ai.multiLabel")}>
          <div className="grid grid-cols-1 items-start gap-4 xl:grid-cols-2">
            <div className="rounded-card border border-line bg-bg p-3">
              <p className={cn(META, "mb-2")}>{t("demo.ai.multiMixed")}</p>
              <MultiSteps call={MULTI_MIXED_CALL} t={aiT} />
            </div>
            <div className="rounded-card border border-line bg-bg p-3">
              <p className={cn(META, "mb-2")}>{t("demo.ai.multiPending")}</p>
              <MultiSteps call={MULTI_PENDING_CALL} t={aiT} />
            </div>
          </div>
        </DemoRow>
      </DemoCard>

      <DemoCard>
        <DemoRow label={t("demo.ai.mirrorPartsLabel")}>
          <div className="space-y-4">
            <div className="overflow-hidden rounded-card border border-line bg-surface-2/40">
              <div className="flex items-start justify-between gap-2 border-b border-line/60">
                <PageTabs className="min-w-0 flex-1 pb-1" onClose={closePageTab} onPick={pickPageTab} tabs={pageTabs} />
                <div className="flex shrink-0 items-center pe-2 pt-1.5">
                  <DemoSessionMenu
                    activeId={sessionId}
                    entries={entries}
                    onPick={(id) => {
                      setSessionId(id);
                      setLastAction(`session -> ${id}`);
                    }}
                  />
                </div>
              </div>
              <BrowserToolbar
                editable={editableToolbar}
                send={sendToolbarAction}
                view={currentSessionView}
                actions={<PingDot live />}
              />
              <FrameImage
                imgClassName="block h-auto w-full"
                overlay={<ActionMark view={currentSessionView} />}
                view={currentSessionView}
              />
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <SwitchLabel
                checked={editableToolbar}
                label={t("demo.ai.editableToolbarLabel")}
                onChange={setEditableToolbar}
              />
              <Button onClick={() => setPageTabs(LEAD_TABS)} variant="ghost">
                {t("demo.ai.resetTabs")}
              </Button>
              <span className={META}>
                {t("demo.ai.lastActionLabel")}: {lastAction}
              </span>
            </div>
          </div>
        </DemoRow>

        <DemoRow label={t("demo.ai.actionMarkLabel")}>
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
            <div className="space-y-3">
              <Segmented
                label={t("demo.ai.actionMarkLabel")}
                onChange={(mode) => setMarkMode(mode)}
                options={[
                  { value: "click", label: t("demo.ai.markClick") },
                  { value: "drag", label: t("demo.ai.markDrag") },
                  { value: "type", label: t("demo.ai.markType") },
                ]}
                size="sm"
                value={markMode}
              />
              <SwitchLabel checked={dense} label={t("demo.ai.denseLabel")} onChange={setDense} />
              <p className="text-xs text-ink-3">{t("demo.ai.actionMarkNote")}</p>
            </div>
            <div className="overflow-hidden rounded-card border border-line bg-paper lg:col-span-2">
              <FrameImage
                imgClassName="block h-auto w-full"
                overlay={<ActionMark dense={dense} view={markedView} />}
                view={markedView}
              />
            </div>
          </div>
        </DemoRow>

        <DemoRow label={t("demo.ai.frameStatesLabel")}>
          <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2">
            <div>
              <p className={cn(META, "mb-2")}>{t("demo.ai.placeholderNormal")}</p>
              <FramePlaceholder className="rounded-card border border-line" view={{ ...BASE_LEAD_VIEW, img: "" }} />
            </div>
            <div className="max-w-md">
              <p className={cn(META, "mb-2")}>{t("demo.ai.placeholderCompact")}</p>
              <FramePlaceholder className="rounded-card border border-line" compact view={{ ...S1_VIEW, img: "" }} />
            </div>
          </div>
        </DemoRow>

        <DemoRow label={t("demo.ai.lightboxCardLabel")}>
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <Button onClick={() => setLightboxOpen(true)} variant="primary">
                {t("demo.ai.openLightbox")}
              </Button>
              <SwitchLabel checked={simulateWait} label={t("demo.ai.simulateWaitLabel")} onChange={setSimulateWait} />
            </div>
            <p className="text-xs text-ink-3">{t("demo.ai.lightboxNote")}</p>
            <BrowserLightbox
              onClose={() => setLightboxOpen(false)}
              onTab={setLightboxTab}
              open={lightboxOpen}
              sessions={lightboxSessions}
              tab={lightboxTab}
              view={lightboxSessions.lead ?? BASE_LEAD_VIEW}
            />
          </div>
        </DemoRow>
      </DemoCard>
    </div>
  );
}

/* -- c) Report paper, markdown answer, document, deck & gallery ----------- */

function AiDocumentsDemoContent() {
  const t = useDemoT();
  const [paperSettled, setPaperSettled] = useState(true);
  const [answerSettled, setAnswerSettled] = useState(true);
  const [answerPreset, setAnswerPreset] = useState<"balanced" | "silky" | "realtime">("balanced");
  const [docSettled, setDocSettled] = useState(true);
  const [deckSettled, setDeckSettled] = useState(true);
  const [citeLog, setCiteLog] = useState<Array<{ id: number; n: number }>>([]);
  const citeSeq = useRef(0);

  const handleCite = (n: number) => {
    citeSeq.current += 1;
    const id = citeSeq.current;
    setCiteLog((prev) => [{ id, n }, ...prev].slice(0, 12));
    toast(`${t("demo.ai.citeToast")} [${n}]`, "ok");
  };

  const docRun = useMemo(
    () => ({
      runNo: 7,
      outline: {
        title: t("demo.ai.docTitle"),
        subtitle: t("demo.ai.docSubtitle"),
        sections: [
          { id: "context", title: t("demo.ai.docSec1"), status: "done" as const },
          {
            id: "method",
            title: t("demo.ai.docSec2"),
            status: docSettled ? ("done" as const) : ("writing" as const),
          },
          {
            id: "tradeoffs",
            title: t("demo.ai.docSec3"),
            status: docSettled ? ("done" as const) : ("writing" as const),
          },
        ],
      },
      sections: {
        context: DOC_SEC1_MD,
        method: docSettled ? DOC_SEC2_FULL : DOC_SEC2_PARTIAL,
        tradeoffs: docSettled ? DOC_SEC3_FULL : "",
      },
      sectionThink: { tradeoffs: DOC_SECTION_THINK },
      galleries: [],
    }),
    [docSettled, t],
  );

  const deckOutline = useMemo(
    () => ({
      title: t("demo.ai.deckTitle"),
      subtitle: t("demo.ai.deckSubtitle"),
      sections: [
        { id: "landscape", title: t("demo.ai.deckSec1"), status: "done" as const },
        { id: "pipeline", title: t("demo.ai.deckSec2"), status: "done" as const },
        { id: "verdict", title: t("demo.ai.deckSec3"), status: "done" as const },
      ],
    }),
    [t],
  );

  const deckSections = useMemo(() => ({ landscape: DECK_SEC1, pipeline: DECK_SEC2, verdict: DECK_SEC3 }), []);

  return (
    <div className="space-y-8">
      <DemoCard>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className={META}>{t("demo.ai.citeLogLabel")}:</span>
            {citeLog.length === 0 ? (
              <span className="text-xs text-ink-3">{t("demo.ai.citeLogEmpty")}</span>
            ) : (
              citeLog.map((entry) => (
                <Badge key={entry.id} tone="accent" variant="soft">
                  [{entry.n}]
                </Badge>
              ))
            )}
          </div>
          {citeLog.length > 0 ? (
            <Button onClick={() => setCiteLog([])} variant="ghost">
              {t("demo.ai.clearLog")}
            </Button>
          ) : null}
        </div>
      </DemoCard>

      <DemoCard>
        <DemoRow label={t("demo.ai.paperCardLabel")}>
          <div className="mb-4">
            <SwitchLabel checked={paperSettled} label={t("demo.ai.paperSettledLabel")} onChange={setPaperSettled} />
          </div>
          <ReportPaper
            eyebrow={t("demo.ai.paperEyebrow")}
            footer={
              <div className="flex flex-wrap gap-2">
                <Button onClick={() => toast(t("demo.ai.actionDemoToast"), "ok")} variant="primary">
                  {t("demo.ai.paperFooterPrimary")}
                </Button>
                <Button onClick={() => toast(t("demo.ai.actionDemoToast"), "ok")} variant="outline">
                  {t("demo.ai.paperFooterOutline")}
                </Button>
              </div>
            }
            metaLine={t("demo.ai.paperMetaLine")}
            settled={paperSettled}
            stampDate="2026-12-25"
            stampLabel={t("demo.ai.paperStamp")}
            subtitle={t("demo.ai.paperSubtitle")}
            title={t("demo.ai.paperTitle")}
          >
            <Markdown normalize>{REPORT_BODY_MD}</Markdown>
          </ReportPaper>
        </DemoRow>
      </DemoCard>

      <DemoCard>
        <DemoRow label={t("demo.ai.answerCardLabel")}>
          <div className="mb-4 flex flex-wrap items-center gap-4">
            <SwitchLabel checked={answerSettled} label={t("demo.ai.answerSettledLabel")} onChange={setAnswerSettled} />
            <div className="flex items-center gap-2">
              <span className={META}>{t("demo.ai.smoothingLabel")}</span>
              <Segmented
                label={t("demo.ai.smoothingLabel")}
                onChange={(preset) => setAnswerPreset(preset)}
                options={[
                  { value: "balanced", label: t("demo.ai.presetBalanced") },
                  { value: "silky", label: t("demo.ai.presetSilky") },
                  { value: "realtime", label: t("demo.ai.presetRealtime") },
                ]}
                size="sm"
                value={answerPreset}
              />
            </div>
          </div>
          <MarkdownAnswer
            markdown={citeToLinks(ANSWER_MD)}
            meta={CITE_META}
            onCite={handleCite}
            settled={answerSettled}
            smoothing={answerPreset}
          />
        </DemoRow>
      </DemoCard>

      <DemoCard>
        <DemoRow label={t("demo.ai.docCardLabel")}>
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <SwitchLabel checked={docSettled} label={t("demo.ai.docSettledLabel")} onChange={setDocSettled} />
            <span className="text-xs text-ink-3">{t("demo.ai.docNote")}</span>
          </div>
          <DocumentView
            meta={CITE_META}
            onCite={handleCite}
            run={docRun}
            settled={docSettled}
            stamp={docSettled ? STAMP_MS : null}
          />
        </DemoRow>
      </DemoCard>

      <DemoCard>
        <DemoRow label={t("demo.ai.deckCardLabel")}>
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <SwitchLabel checked={deckSettled} label={t("demo.ai.deckSettledLabel")} onChange={setDeckSettled} />
            <span className="text-xs text-ink-3">{t("demo.ai.deckNote")}</span>
          </div>
          <DeckView
            fileTag="demo"
            meta={CITE_META}
            onCite={handleCite}
            outline={deckOutline}
            sections={deckSections}
            settled={deckSettled}
          />
        </DemoRow>
      </DemoCard>

      <DemoCard>
        <DemoRow label={t("demo.ai.galleryCardLabel")}>
          <p className="mb-2 text-xs text-ink-3">{t("demo.ai.galleryNote")}</p>
          <AnswerGallery gallery={GALLERY_ITEMS} onCite={handleCite} />
        </DemoRow>
      </DemoCard>
    </div>
  );
}

function DemoSessionMenu({
  activeId,
  entries,
  onPick,
}: {
  activeId: string;
  entries: Array<[string, MirrorView]>;
  onPick: (id: string) => void;
}) {
  const [open, setOpen] = useState(false);
  return <SessionMenu activeId={activeId} entries={entries} onOpenChange={setOpen} onPick={onPick} open={open} />;
}

export function AiClarifyPartsDemo() {
  return (
    <DemoDoc data={clarifyPartsDocData} examples={clarifyPartsExamples} playground={<AiClarifyPartsDemoContent />} />
  );
}

export function AiBrowsePartsDemo() {
  return (
    <DemoDoc data={browsePartsDocData} examples={browserPartsExamples} playground={<AiBrowsePartsDemoContent />} />
  );
}

export function AiDocumentsDemo() {
  return <DemoDoc data={aiDocumentsDocData} examples={aiDocumentsExamples} playground={<AiDocumentsDemoContent />} />;
}
