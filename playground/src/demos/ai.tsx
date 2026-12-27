// The AI-domain demo: the results-page overview card, the run rail's
// decision card, the run footer, the reasoning pane, the tool-call row
// language and the source rail — every surface driven by hand-built wire
// fixtures (a scripted think → answer → settle stream for the live ones)
// so the family AI vocabulary can be exercised without a backend.

import { CallRow, Collapse, DebugPane, toast } from "@hezhijie0327/zjdesign";
import {
  type AiDecision,
  AiRunFooter,
  type AiSearchCall,
  type AiSearchSource,
  AiSearchSources,
  type AiSourceMeta,
  type AiUsage,
  CallResults,
  DebugArgs,
  DebugFeed,
  DecisionsCard,
  OverviewCard,
  OverviewTrigger,
  ReadMarkdown,
  ThinkPane,
} from "@hezhijie0327/zjdesign/ai";
import { OUTLINE_PILL } from "@hezhijie0327/zjdesign/styles";
import { Globe, Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { useT } from "../lib/i18n.tsx";
import { DemoDoc } from "../workbench/DemoDoc.tsx";
import {
  aiCallRowDocData,
  aiOverviewDocData,
  aiRunFooterDocData,
  aiSourcesDocData,
  decisionsDocData,
  thinkScrollDocData,
} from "./docs/aiDocData.ts";
import {
  aiCallRowExamples,
  aiRunFooterExamples,
  aiSourcesExamples,
  decisionsExamples,
  thinkScrollExamples,
} from "./docs/aiExamples.tsx";
import { DemoCard, DemoRow } from "./shared.tsx";

// ---- fixtures -----------------------------------------------------------

/** The overview card's phase union (the package keeps the type module-local). */
type OverviewPhase = "idle" | "streaming" | "done" | "error";

const OVERVIEW_QUERY = "How does the ZJ family keep its apps visually in sync?";

const OVERVIEW_THINK = [
  "The query asks how four apps stay on one design language.",
  "Plan the answer: tokens first (the CSS contract), then the Tailwind fragments,",
  "then the theme hooks — cite the three numbered sources along the way.",
].join("\n");

const OVERVIEW_ANSWER = [
  "Every app consumes **one versioned source of truth** instead of repo-local copies:",
  "",
  "- `tokens.css` holds the palette and the paper physics [1]",
  "- `fragments.ts` carries the recurring Tailwind combinations [2]",
  "- the theme hooks keep dark mode and motion family-wide [3]",
  "",
  "A token change is a spec change: update the design doc, sync, release a minor bump — and all four apps move together.",
].join("\n");

/** The settle's trailing sentinel: stripped by the card into the run footer. */
const OVERVIEW_META = {
  finish: "stop",
  model: "glm-4.7-flash",
  usage: { input: 1843, output: 621, thoughts: 214, cached: 512, cache_write: 0 },
};

const OVERVIEW_SETTLED = [
  `<think>\n${OVERVIEW_THINK}\n</think>`,
  OVERVIEW_ANSWER,
  `<<<zjs-meta:${JSON.stringify(OVERVIEW_META)}>>>`,
].join("\n");

const OVERVIEW_STEPS = [
  { id: 1, tool: "search_web", label: "family design tokens tailwind", status: "ok" },
  { id: 2, tool: "browse", label: "zjdesign.dev — the design language spec", status: "pending" },
];

const OVERVIEW_META_SOURCES: AiSourceMeta[] = [
  {
    favicon: "",
    domain: "zjdesign.dev",
    t: "DESIGN.md — the design language spec",
    u: "https://zjdesign.dev/design-language",
    n: 1,
  },
  {
    favicon: "",
    domain: "github.com",
    t: "ZJDesign — the shared styles package (fragments.ts)",
    u: "https://github.com/hezhijie0327/ZJDesign",
    n: 2,
  },
  {
    favicon: "",
    domain: "zjblog.dev",
    t: "Theming ZJBlog with the family tokens",
    u: "https://zjblog.dev/theming",
    n: 3,
  },
];

/** The scripted run: think deltas → the answer takes over → the settle. */
const OVERVIEW_RUN: Array<{ at: number; text: string; settle?: boolean }> = [
  { at: 350, text: `<think>\n${OVERVIEW_THINK.slice(0, 62)}` },
  { at: 950, text: `<think>\n${OVERVIEW_THINK}` },
  { at: 1550, text: `<think>\n${OVERVIEW_THINK}\n</think>\n${OVERVIEW_ANSWER.slice(0, 90)}` },
  { at: 2150, text: `<think>\n${OVERVIEW_THINK}\n</think>\n${OVERVIEW_ANSWER}` },
  { at: 2650, text: OVERVIEW_SETTLED, settle: true },
];

const DECISION_FIXTURES: AiDecision[] = [
  {
    purpose: "evaluate",
    question: "Which candidate heading best matches the query intent?",
    answer: { type: "choice", choice: "b", probabilities: { a: 0.18, b: 0.74, c: 0.08 }, confidence: 0.82 },
    ms: 641,
  },
  {
    purpose: "evidence",
    target: "Source sufficiency — the paper-tokens subtask",
    answer: {
      enough: { type: "noul", noul: 0.92 },
      breadth: {
        type: "score",
        score: 4,
        probabilities: { 3: 0.15, 4: 0.7, 5: 0.15 },
        legend: { 3: "thin", 4: "solid", 5: "exhaustive" },
      },
    },
    record_questions: [
      { name: "enough", instructions: "Did the gathered sources answer the subtask?" },
      { name: "breadth", instructions: "How broad is the source coverage?" },
    ],
    ms: 512,
  },
  {
    purpose: "coverage",
    target: "Update-plan coverage referee",
    answer: { task_1: 0.95, task_2: 0.3 },
    record_questions: [
      { name: "task_1", instructions: "Gather the token contract" },
      { name: "task_2", instructions: "Survey the consumer apps" },
    ],
    ms: 380,
  },
  {
    purpose: "depth_probe",
    target: "Auto tier sizing",
    answer: {
      type: "score",
      score: 1,
      probabilities: { 1: 0.8, 2: 0.15, 3: 0.05 },
      legend: { 1: "lookup", 2: "regular", 3: "research" },
    },
    record: { downgrade: "speed" },
    ms: 296,
  },
];

const CALIBRATED_DECISION_FIXTURES: AiDecision[] = [
  {
    id: "dec-coverage-1",
    purpose: "coverage",
    target: "Coverage referee — update plan",
    threshold: 0.6,
    view: {
      version: 1,
      threshold: 0.6,
      items: [
        {
          id: "task_0",
          key: "task_0",
          kind: "noul",
          label: "Gather the token contract",
          value: 0.86,
          threshold: 0.6,
          polarity: "for",
          status: "pass",
        },
        {
          id: "task_1",
          key: "task_1",
          kind: "noul",
          label: "Survey the consumer apps",
          value: 0.42,
          threshold: 0.6,
          polarity: "for",
          status: "fail",
        },
      ],
    },
    ms: 384,
  },
  {
    id: "dec-claim-1",
    purpose: "claim_check",
    target: "Pre-write figure contradiction check",
    view: {
      version: 1,
      items: [
        {
          id: "f_2",
          key: "f_2",
          kind: "noul",
          label: "Finding #2",
          subject: "Average glide distance rises linearly with wing loading",
          value: 0.72,
          threshold: 0.55,
          polarity: "against",
          status: "warn",
          sources: [2, 5],
        },
        {
          id: "f_3",
          key: "f_3",
          kind: "noul",
          label: "Finding #3",
          subject: "Stall time peaks near 6.4 s for 80g stock",
          value: 0.08,
          threshold: 0.55,
          polarity: "against",
          status: "pass",
          ref: 3,
        },
      ],
    },
    ms: 512,
  },
  {
    id: "dec-evidence-1",
    purpose: "evidence",
    target: "Pre-write deep source check",
    view: {
      version: 1,
      threshold: 0.45,
      items: [
        {
          id: "s_1",
          key: "s_1",
          kind: "noul",
          label: "Wing loading and glide ratio notes",
          value: 0.91,
          threshold: 0.45,
          polarity: "for",
          status: "pass",
          ref: 1,
        },
        {
          id: "s_4",
          key: "s_4",
          kind: "noul",
          label: "Unindexed regional benchmark page",
          threshold: 0.45,
          polarity: "for",
          status: "pending",
          ref: 4,
          note: "Decision model unavailable; gate failed open without claiming a pass.",
        },
      ],
    },
    ms: 438,
  },
];

const USAGE_FULL: AiUsage = {
  input: 18432,
  output: 2411,
  thoughts: 1508,
  cached: 6144,
  cache_write: 512,
  research: { input: 12800, output: 1420, thoughts: 1508, cached: 6144, cache_write: 512 },
  write: { input: 5632, output: 991, cached: 0, cache_write: 0 },
  gates: { input: 1204, output: 84, calls: 6, cached: 0, cache_write: 0 },
  rerank: { calls: 9, tokens: 21000 },
  decision: { calls: 4, tokens: 3120 },
  embedding: { calls: 12, tokens: 8800 },
};

const USAGE_PARTIAL: AiUsage = { input: 812, output: 96, thoughts: null, cached: 0, cache_write: 0 };

const THINK_SETTLED = [
  "Sampling the fixture run: the question mixes two intents (pricing and limits).",
  "Split: pricing comes from the registry tables; the limits need the quota doc.",
  "The quota doc was crawled earlier this session — reuse it, do not re-read.",
  "Cross-check: the pricing table's [n] refs resolve to sources 4 and 7.",
].join("\n");

const THINK_SHORT = "One lookup — the answer is the changelog's headline entry.";

const THINK_STREAM_LINES = [
  "The reader wants the overview card's live behaviour, not a screenshot.",
  "Script: think deltas first (this pane stays expanded while streaming),",
  "then the answer takes over and the reasoning folds away.",
  "The pane tail-follows while active; scrolling up unpins it,",
  "and scrolling back to the bottom re-pins — the classic live-log pattern.",
];

const SEARCH_CALL: AiSearchCall = {
  id: 1,
  tool: "search_web",
  q: "zjdesign paper tokens tailwind",
  category: "general",
  status: "ok",
  n: 12,
  ms: 842,
  args: { q: "zjdesign paper tokens tailwind", category: "general" },
  raw: [
    "[1] Tokens are the family contract — DESIGN.md §3 (zjdesign.dev)",
    "[2] ZJDesign — the shared styles package (github.com)",
    "[3] Theming ZJBlog with the family tokens (zjblog.dev)",
    "… 9 more hits …",
  ].join("\n"),
};

const BROWSE_CALL: AiSearchCall = {
  id: 2,
  tool: "browse",
  q: "",
  url: "https://zjdesign.dev/changelog",
  category: "browser",
  status: "error",
  ms: 4310,
  args: { action: "read", url: "https://zjdesign.dev/changelog" },
  raw: "navigation timed out after 4000 ms — the page kept loading past the budget",
};

const RAIL_SOURCES: AiSearchSource[] = [
  {
    n: 1,
    runNo: 1,
    round: 1,
    callId: 1,
    title: "Tokens are the family contract — DESIGN.md §3",
    url: "https://zjdesign.dev/design-language",
    netloc: "zjdesign.dev",
    favicon: "",
    crawled: true,
    content:
      "The family ships one versioned source of truth for its design language: CSS custom properties, Tailwind class fragments and theme hooks, packaged so the four apps consume one release instead of repo-local copies.",
    engines: ["duckduckgo", "bing", "brave"],
    score: 2.41,
  },
  {
    n: 2,
    runNo: 1,
    round: 1,
    callId: 1,
    title: "ZJDesign — the shared styles package (fragments.ts)",
    url: "https://github.com/hezhijie0327/ZJDesign",
    netloc: "github.com",
    favicon: "",
    content:
      "One npm package, seventeen JS subpaths: components, tokens, hooks and the AI surfaces all read from the same fragments.",
    engines: ["brave", "google"],
    score: 1.83,
  },
  {
    n: 3,
    runNo: 1,
    round: 2,
    callId: 3,
    title: "Conventions — fragments before classes, read in full by the session",
    url: "https://zjdesign.dev/conventions",
    netloc: "zjdesign.dev",
    favicon: "",
    browser: true,
    crawled: true,
    content:
      "Recurring Tailwind combinations are added to fragments.ts and consumed via cn() overrides — never hand-written long class strings inside components.",
    engines: ["searx"],
    score: 1.12,
  },
  {
    n: 4,
    runNo: 1,
    round: 2,
    callId: 4,
    title: "Theming ZJBlog with the family tokens (recalled from research memory)",
    url: "https://zjblog.dev/theming",
    netloc: "zjblog.dev",
    favicon: "",
    history: true,
    content:
      "ZJBlog pins the family package and overrides only the paper density — the tokens stay byte-identical to the contract.",
    engines: ["duckduckgo"],
    score: 0.94,
  },
  {
    n: 5,
    runNo: 1,
    round: 3,
    callId: 6,
    title: "Paper physics — tape, tilt and the drop-shadow language",
    url: "https://zjdesign.dev/paper",
    netloc: "zjdesign.dev",
    favicon: "",
    pastRefs: 3,
    content: "The §7 note idiom: tape as a sibling of the card, deterministic micro-tilt, print-hidden decorations.",
    engines: ["bing", "searx", "google", "brave"],
    score: 1.67,
  },
  {
    n: 6,
    runNo: 1,
    round: 4,
    callId: 7,
    title: "Computational Flat-Foldability of Rigid Origami Tessellations",
    url: "https://arxiv.org/abs/2609.11842",
    netloc: "arxiv.org",
    favicon: "",
    template: "paper",
    category: "science",
    published_date: "2026-09-22",
    authors: ["H. Takahashi", "M. Lindqvist", "R. Patel", "S. Moreau"],
    journal: "Journal of Mechanisms and Robotics",
    volume: "18",
    number: "6",
    pages: "061012",
    comments: "Cited by 48",
    tags: ["rigid origami", "flat foldability", "kinematics"],
    metadata: "arXiv",
    doi: "10.1115/1.4071234",
    pdf_url: "https://arxiv.org/pdf/2609.11842",
    html_url: "https://arxiv.org/abs/2609.11842",
    content:
      "We formulate a polynomial-time criterion for flat-foldability of Miura-ori derivatives and verify it on 14,000 random crease assignments.",
    engines: ["arxiv", "crossref"],
    score: 18.9,
  },
  {
    n: 7,
    runNo: 1,
    round: 4,
    callId: 8,
    title: "TKL Mechanical Keyboard, warm-white PBT",
    url: "https://shop.example.org/mechanical-tkl",
    netloc: "shop.example.org",
    favicon: "",
    template: "products",
    category: "products",
    img: "/media/paper-photo.webp",
    price: "$189.00",
    shipping: "Free shipping",
    source_country: "JP",
    metadata: "Example Market",
    content: "Gasket-mounted 80% board with hot-swap sockets and a knob that clicks the way you hope it does.",
    engines: ["ebay", "amazon"],
    score: 8.4,
  },
  {
    n: 8,
    runNo: 1,
    round: 4,
    callId: 9,
    title: "zjsearch-client — shared React results layer",
    url: "https://github.com/hezhijie0327/ZJDesign",
    netloc: "github.com",
    favicon: "",
    template: "packages",
    category: "packages",
    package_name: "zjdesign",
    version: "0.12.0",
    license_name: "Apache-2.0 WITH Commons-Clause-1.0",
    license_url: "https://github.com/hezhijie0327/ZJDesign/blob/main/LICENSE",
    maintainer: "Zhijie He",
    popularity: "342 stars",
    homepage: "https://zjdesign.dev",
    source_code_url: "https://github.com/hezhijie0327/ZJDesign",
    project_links: { Docs: "https://zjdesign.dev/docs", Playground: "https://playground.zjdesign.dev" },
    tags: ["react", "design-system", "tailwind"],
    metadata: "npm",
    content: "Shared ZJ family design system: tokens, Tailwind fragments, hooks and React components.",
    engines: ["github", "npm"],
    score: 7.2,
  },
  {
    n: 9,
    runNo: 1,
    round: 4,
    callId: 10,
    title: "Paper-making handbook (PDF)",
    url: "https://files.example.org/handbook.pdf",
    netloc: "files.example.org",
    favicon: "",
    template: "file",
    category: "files",
    filename: "handbook.pdf",
    filesize: "2.4 MB",
    size: "2.4 MB",
    mimetype: "application/pdf",
    time: "2026-12-01",
    author: "Paper Studio",
    embedded: "https://files.example.org/handbook.pdf",
    metadata: "File",
    content: "A practical handbook covering mould forming, couching, pressing and drying for handmade paper.",
    engines: ["bing", "brave"],
    score: 6.1,
  },
  {
    n: 10,
    runNo: 1,
    round: 4,
    callId: 11,
    title: "Lecture archive 2026 · 1080p (torrent)",
    url: "https://files.example.org/lectures-2026",
    netloc: "files.example.org",
    favicon: "",
    template: "torrent",
    category: "files",
    filename: "lectures-2026.torrent",
    seed: 128,
    leech: 12,
    files: 14,
    filesize: "6.8 GB",
    published_date: "2026-11-18",
    magnetlink: "magnet:?xt=urn:btih:example",
    torrentfile: "https://files.example.org/lectures-2026.torrent",
    content: "All recorded talks and workshop footage from the 2026 paper engineering conference.",
    engines: ["nyaa", "bt4g"],
    score: 5.6,
  },
  {
    n: 11,
    runNo: 1,
    round: 4,
    callId: 12,
    title: "West Lake Cultural Landscape of Hangzhou",
    url: "https://www.openstreetmap.org/?mlat=30.2741&mlon=120.1551",
    netloc: "www.openstreetmap.org",
    favicon: "",
    template: "map",
    category: "map",
    latitude: 30.2741,
    longitude: 120.1551,
    address: {
      name: "West Lake",
      road: "Hubin Road",
      house_number: "1",
      postcode: "310006",
      locality: "Hangzhou",
      country: "China",
    },
    data: [
      { label: "Surface area", value: "6.39 km2" },
      { label: "Elevation", value: "10 m" },
    ],
    map_links: [
      { label: "OpenStreetMap", url: "https://www.openstreetmap.org/?mlat=30.2741&mlon=120.1551" },
      { label: "Wikipedia", url: "https://en.wikipedia.org/wiki/West_Lake" },
    ],
    metadata: "Nominatim",
    content: "A freshwater lake framed by causeways, pagodas and tea hills on the west side of Hangzhou.",
    engines: ["nominatim", "openstreetmap"],
    score: 9.2,
  },
  {
    n: 12,
    runNo: 1,
    round: 5,
    callId: 13,
    title: "miura.rs — Miura-ori fold angle solver",
    url: "https://code.example.org/paper/crease-geom/src/miura.rs",
    netloc: "code.example.org",
    favicon: "",
    template: "code",
    category: "it",
    filename: "src/miura.rs",
    repository: "https://code.example.org/paper/crease-geom",
    code_html:
      "pub fn sector_angles(a: f64, b: f64) -&gt; (f64, f64) {\n    let s = (a.sin() * b.sin()).atan();\n    (s, std::f64::consts::PI - s)\n}",
    metadata: "grep.app",
    content: "Solve the sector angles for a flat-foldable Miura vertex.",
    engines: ["grep.app", "github"],
    score: 7.4,
  },
  {
    n: 13,
    runNo: 1,
    round: 5,
    callId: 14,
    title: "serendipity (English)",
    url: "https://en.wiktionary.example.org/wiki/serendipity",
    netloc: "en.wiktionary.example.org",
    favicon: "",
    template: "dict",
    category: "dictionaries",
    content:
      "IPA(key): /ˌser.ənˈdɪp.ə.ti/ noun (uncountable) — The faculty or phenomenon of finding valuable or agreeable things not sought for. 2. An instance of such a fortunate discovery.",
    engines: ["wiktionary"],
    score: 5.9,
  },
  {
    n: 14,
    runNo: 1,
    round: 5,
    callId: 15,
    title: "Argon — physical properties",
    url: "https://elements.example.org/argon",
    netloc: "elements.example.org",
    favicon: "",
    template: "keyvalue",
    category: "general",
    caption: "Argon (Ar) — bulk properties at STP",
    key_title: "Property",
    value_title: "Value",
    kvmap: {
      "Atomic number": 18,
      "Atomic mass": "39.948 u",
      "Melting point": "83.80 K",
      "Boiling point": "87.30 K",
      "Phase at STP": "Gas",
    },
    engines: ["wikipedia", "duckduckgo"],
    score: 4.8,
  },
  {
    n: 15,
    runNo: 1,
    round: 5,
    callId: 16,
    title: "Deckle-edged cotton sheet on oak table",
    url: "https://images.example.org/photo/warm-paper-sheet-1",
    netloc: "images.example.org",
    favicon: "",
    template: "images",
    category: "images",
    img: "/media/paper-photo.webp",
    resolution: "2400x1600",
    img_format: "webp",
    filesize: "1.8 MB",
    source: "Openverse",
    metadata: "Openverse",
    content: "Deckle edges and chain lines on a warm cotton sheet under raking studio light.",
    engines: ["duckduckgo", "openverse"],
    score: 4.4,
  },
  {
    n: 16,
    runNo: 1,
    round: 5,
    callId: 17,
    title: "The Seat of Gold: restoring a 1972 typewriter",
    url: "https://video.example.org/watch/seat-of-gold",
    netloc: "video.example.org",
    favicon: "",
    template: "videos",
    category: "videos",
    img: "/media/paper-photo.webp",
    iframe_src: "/media/embed-demo.html",
    length_display: "12:48",
    length_seconds: 768,
    author: "ZJ Engineering",
    views: "1.2M views",
    published_date: "2026-08-02",
    metadata: "YouTube",
    content: "A full teardown and rebuild of the studio workhorse, with every spring catalogued.",
    engines: ["youtube", "peertube"],
    score: 4.1,
  },
  {
    n: 17,
    runNo: 1,
    round: 5,
    callId: 18,
    title: "Field recording: a morning at the paper mill",
    url: "https://radio.example.org/episodes/paper-mills",
    netloc: "radio.example.org",
    favicon: "",
    template: "music",
    category: "music",
    img: "/media/paper-photo.webp",
    audio_src: "/media/t-rex-roar.opus",
    author: "Studio Soundscape",
    views: "4.2K plays",
    published_date: "2026-12-15",
    length_display: "24:10",
    length_seconds: 1450,
    metadata: "Radio",
    content: "Beater drums, vat agitation and press rollers recorded on site.",
    engines: ["peertube", "mojeek"],
    score: 3.7,
  },
];

const CITED_N = new Set(RAIL_SOURCES.map((source) => source.n));

const CALL_ROW_SOURCES: AiSearchSource[] = RAIL_SOURCES.slice(0, 3);

const FOOTER_VIEWS = {
  settled: { finish: "stop", haltReason: null, model: "glm-4.7-flash", usage: USAGE_FULL },
  halted: { finish: "stop", haltReason: "time_budget", model: "glm-4.7-flash", usage: USAGE_FULL },
  truncated: { finish: "length", haltReason: null, model: "glm-4.7-flash", usage: USAGE_PARTIAL },
} as const;

type FooterVariant = keyof typeof FOOTER_VIEWS;

// ---- demos --------------------------------------------------------------

export function AiOverviewDemo() {
  const { t } = useT();
  const [open, setOpen] = useState(true);
  const [phase, setPhase] = useState<OverviewPhase>("done");
  const [text, setText] = useState(OVERVIEW_SETTLED);
  const [error, setError] = useState<string | null>(null);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      for (const timer of timersRef.current) window.clearTimeout(timer);
    };
  }, []);

  const clearTimers = () => {
    for (const timer of timersRef.current) window.clearTimeout(timer);
    timersRef.current = [];
  };

  // the live run: think deltas → the answer takes over → the settle parks
  // the trailing meta sentinel on the text (the card strips it into the run
  // footer) — the same stream shape useOverview consumes on the wire
  const simulate = () => {
    clearTimers();
    setError(null);
    setText("");
    setPhase("streaming");
    setOpen(true);
    for (const item of OVERVIEW_RUN) {
      timersRef.current.push(
        window.setTimeout(() => {
          setText(item.text);
          if (item.settle) setPhase("done");
        }, item.at),
      );
    }
  };

  const fail = () => {
    clearTimers();
    setText("");
    setError("502: upstream model unavailable (gateway timeout)");
    setPhase("error");
    setOpen(true);
  };

  const reset = () => {
    clearTimers();
    setText("");
    setError(null);
    setPhase("idle");
    setOpen(false);
  };

  // the OverviewState shape useOverview returns, built by hand so the demo
  // owns the stream instead of a server capability
  const state = {
    error,
    open,
    phase,
    query: OVERVIEW_QUERY,
    steps: OVERVIEW_STEPS,
    text,
    threadId: "demo-overview-thread",
    start: simulate,
    toggle: () => {
      setOpen((v) => !v);
    },
    regenerate: simulate,
    reset,
  };

  return (
    <DemoDoc
      data={aiOverviewDocData}
      playground={
        <DemoCard>
          <DemoRow>
            <div className="mb-3 flex flex-wrap items-center gap-x-2 gap-y-2 rounded-field bg-surface-2/50 px-2.5 py-1.5">
              <button className={OUTLINE_PILL} onClick={simulate} type="button">
                {t("demo.ai.replay")}
              </button>
              <button className={OUTLINE_PILL} onClick={fail} type="button">
                {t("demo.ai.fail")}
              </button>
              <button className={OUTLINE_PILL} onClick={reset} type="button">
                {t("demo.ai.reset")}
              </button>
              <OverviewTrigger hasContent={true} onToggle={() => setOpen((v) => !v)} open={open} phase={phase} />
            </div>
            <Collapse open={open}>
              <div className="pt-3">
                <OverviewCard
                  onCite={(index) => {
                    toast(t("demo.ai.jumpSourceToast").replace("{n}", String(index)), "ok");
                  }}
                  q={OVERVIEW_QUERY}
                  sourceMeta={OVERVIEW_META_SOURCES}
                  state={state}
                />
              </div>
            </Collapse>
          </DemoRow>
        </DemoCard>
      }
    />
  );
}

export function DecisionsCardDemo() {
  const { t } = useT();
  return (
    <DemoDoc
      data={decisionsDocData}
      examples={decisionsExamples}
      playground={
        <DemoCard>
          <DemoRow label="Calibrated threshold gauges (backend view.items + real config thresholds)">
            <DecisionsCard decisions={CALIBRATED_DECISION_FIXTURES} />
          </DemoRow>
          <DemoRow label={t("demo.ai.rowDecisions")}>
            <DecisionsCard decisions={DECISION_FIXTURES} />
          </DemoRow>
        </DemoCard>
      }
    />
  );
}

export function AiRunFooterDemo() {
  const { t } = useT();
  const [variant, setVariant] = useState<FooterVariant>("settled");
  const view = FOOTER_VIEWS[variant];
  return (
    <DemoDoc
      data={aiRunFooterDocData}
      examples={aiRunFooterExamples}
      playground={
        <DemoCard>
          <DemoRow label={t("demo.ai.rowRunFooter")}>
            <div className="mb-3 flex flex-wrap gap-2">
              {(Object.keys(FOOTER_VIEWS) as FooterVariant[]).map((key) => (
                <button
                  aria-pressed={variant === key}
                  className={OUTLINE_PILL}
                  key={key}
                  onClick={() => {
                    setVariant(key);
                  }}
                  type="button"
                >
                  {key}
                </button>
              ))}
            </div>
            <div className="w-full max-w-full overflow-x-auto">
              <AiRunFooter finish={view.finish} haltReason={view.haltReason} model={view.model} usage={view.usage} />
            </div>
          </DemoRow>
        </DemoCard>
      }
    />
  );
}

export function ThinkScrollDemo() {
  const { t } = useT();
  const [liveText, setLiveText] = useState("");
  const [live, setLive] = useState(false);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      for (const timer of timersRef.current) window.clearTimeout(timer);
    };
  }, []);

  // the deltas land one line at a time; the pane tail-follows while active
  const stream = () => {
    for (const timer of timersRef.current) window.clearTimeout(timer);
    timersRef.current = [];
    setLiveText("");
    setLive(true);
    THINK_STREAM_LINES.forEach((_line, i) => {
      timersRef.current.push(
        window.setTimeout(
          () => {
            setLiveText(THINK_STREAM_LINES.slice(0, i + 1).join("\n"));
            if (i === THINK_STREAM_LINES.length - 1) setLive(false);
          },
          420 * (i + 1),
        ),
      );
    });
  };

  return (
    <DemoDoc
      data={thinkScrollDocData}
      examples={thinkScrollExamples}
      playground={
        <DemoCard>
          <DemoRow label={t("demo.ai.rowThinkSettled")}>
            <ThinkPane active={false} text={THINK_SETTLED} />
          </DemoRow>
          <DemoRow label={t("demo.ai.rowThinkLive")}>
            <div className="mb-2">
              <button className={OUTLINE_PILL} onClick={stream} type="button">
                {live ? t("demo.ai.streaming") : t("demo.ai.streamReasoning")}
              </button>
            </div>
            <ThinkPane active={live} text={liveText} />
          </DemoRow>
          <DemoRow label={t("demo.ai.rowThinkShort")}>
            <ThinkPane active={false} text={THINK_SHORT} />
          </DemoRow>
        </DemoCard>
      }
    />
  );
}

export function AiCallRowDemo() {
  const { t } = useT();
  const [openRow, setOpenRow] = useState<"browse" | "search" | null>("search");
  const [debugRow, setDebugRow] = useState<"browse" | "search" | null>(null);
  return (
    <DemoDoc
      data={aiCallRowDocData}
      examples={aiCallRowExamples}
      playground={
        <DemoCard>
          <DemoRow label={t("demo.ai.rowCallRow")}>
            <div className="flex flex-col">
              <CallRow
                debugContent={
                  <>
                    <DebugPane content={JSON.stringify(SEARCH_CALL.args, null, 2)} label={t("demo.ai.arguments")} />
                    <DebugPane content={SEARCH_CALL.raw ?? ""} label={t("demo.ai.rawResponse")} maxH="max-h-96" />
                  </>
                }
                debuggable
                debugOpen={debugRow === "search"}
                icon={<Search aria-hidden="true" className="size-3.5 shrink-0" />}
                label="search_web · paper tokens in the family contract"
                metric="12 hits"
                ms={SEARCH_CALL.ms}
                onToggle={() => {
                  setOpenRow(openRow === "search" ? null : "search");
                }}
                onToggleDebug={() => {
                  setDebugRow(debugRow === "search" ? null : "search");
                }}
                open={openRow === "search"}
                status="ok"
              >
                <CallResults results={CALL_ROW_SOURCES} />
              </CallRow>
              <CallRow
                debugContent={
                  <>
                    <DebugPane content={JSON.stringify(BROWSE_CALL.args, null, 2)} label={t("demo.ai.arguments")} />
                    <DebugPane
                      content={BROWSE_CALL.raw ?? ""}
                      dir="auto"
                      error
                      label={t("demo.ai.rawResponse")}
                      maxH="max-h-40"
                    />
                  </>
                }
                debuggable
                debugOpen={debugRow === "browse"}
                icon={<Globe aria-hidden="true" className="size-3.5 shrink-0" />}
                label="browse · zjdesign.dev/changelog"
                ms={BROWSE_CALL.ms}
                onToggle={() => {
                  setOpenRow(openRow === "browse" ? null : "browse");
                }}
                onToggleDebug={() => {
                  setDebugRow(debugRow === "browse" ? null : "browse");
                }}
                open={openRow === "browse"}
                status="error"
              >
                <p className="px-1 py-1 text-xs text-ink-3">{t("demo.ai.browseNote")}</p>
              </CallRow>
            </div>
          </DemoRow>
          <DemoRow label={t("demo.ai.rowWireDebugPanes")}>
            <div className="grid gap-4 md:grid-cols-2">
              <DebugArgs rawArgs={JSON.stringify(SEARCH_CALL.args, null, 2)} />
              <DebugFeed error feed={BROWSE_CALL.raw ?? ""} />
            </div>
          </DemoRow>
          <DemoRow label={t("demo.ai.rowWireReadMarkdown")}>
            <ReadMarkdown text="**Receipt digest** — cross-checked `tokens.css` and `fragments.ts` against the spec." />
          </DemoRow>
        </DemoCard>
      }
    />
  );
}

export function AiSourcesDemo() {
  const { t } = useT();
  const [expanded, setExpanded] = useState(false);
  const [locateN, setLocateN] = useState<number | null>(null);
  return (
    <DemoDoc
      data={aiSourcesDocData}
      examples={aiSourcesExamples}
      playground={
        <DemoCard>
          <DemoRow label={t("demo.ai.rowSources")}>
            <div className="mb-2 flex flex-wrap gap-2">
              <button
                className={OUTLINE_PILL}
                onClick={() => {
                  setLocateN(2);
                  setExpanded(true);
                }}
                type="button"
              >
                {t("demo.ai.jumpCitation")}
              </button>
              <button
                className={OUTLINE_PILL}
                onClick={() => {
                  setLocateN(null);
                  setExpanded(false);
                }}
                type="button"
              >
                {t("demo.ai.collapseRail")}
              </button>
            </div>
            <AiSearchSources
              cited={CITED_N}
              expanded={expanded}
              locateN={locateN}
              onFilter={() => {
                setLocateN(null);
              }}
              onToggleExpanded={setExpanded}
              sources={RAIL_SOURCES}
            />
          </DemoRow>
        </DemoCard>
      }
    />
  );
}
