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
  ThinkScroll,
} from "@hezhijie0327/zjdesign/ai";
import { OUTLINE_PILL } from "@hezhijie0327/zjdesign/styles";
import { Globe, Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { useT } from "../lib/i18n.tsx";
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
];

const CITED_N = new Set([1, 3, 4]);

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
    <DemoCard>
      <DemoRow label={t("demo.ai.rowOverview")}>
        <div className="mb-3 flex flex-wrap gap-2">
          <button className={OUTLINE_PILL} onClick={simulate} type="button">
            {t("demo.ai.replay")}
          </button>
          <button className={OUTLINE_PILL} onClick={fail} type="button">
            {t("demo.ai.fail")}
          </button>
          <button className={OUTLINE_PILL} onClick={reset} type="button">
            {t("demo.ai.reset")}
          </button>
        </div>
        <OverviewTrigger hasContent={true} onToggle={() => setOpen((v) => !v)} open={open} phase={phase} />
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
  );
}

export function DecisionsCardDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <DemoRow label="Calibrated threshold gauges (backend view.items + real config thresholds)">
        <DecisionsCard decisions={CALIBRATED_DECISION_FIXTURES} />
      </DemoRow>
      <DemoRow label={t("demo.ai.rowDecisions")}>
        <DecisionsCard decisions={DECISION_FIXTURES} />
      </DemoRow>
    </DemoCard>
  );
}

export function AiRunFooterDemo() {
  const { t } = useT();
  const [variant, setVariant] = useState<FooterVariant>("settled");
  const view = FOOTER_VIEWS[variant];
  return (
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
        <AiRunFooter finish={view.finish} haltReason={view.haltReason} model={view.model} usage={view.usage} />
      </DemoRow>
    </DemoCard>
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
    <DemoCard>
      <DemoRow label={t("demo.ai.rowThinkSettled")}>
        <ThinkScroll active={false} text={THINK_SETTLED} />
      </DemoRow>
      <DemoRow label={t("demo.ai.rowThinkLive")}>
        <div className="mb-2">
          <button className={OUTLINE_PILL} onClick={stream} type="button">
            {live ? t("demo.ai.streaming") : t("demo.ai.streamReasoning")}
          </button>
        </div>
        <ThinkScroll active={live} text={liveText} />
      </DemoRow>
      <DemoRow label={t("demo.ai.rowThinkShort")}>
        <ThinkScroll active={false} text={THINK_SHORT} />
      </DemoRow>
    </DemoCard>
  );
}

export function AiCallRowDemo() {
  const { t } = useT();
  const [openRow, setOpenRow] = useState<"browse" | "search" | null>("search");
  const [debugRow, setDebugRow] = useState<"browse" | "search" | null>(null);
  return (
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
  );
}

export function AiSourcesDemo() {
  const { t } = useT();
  const [expanded, setExpanded] = useState(false);
  const [locateN, setLocateN] = useState<number | null>(null);
  return (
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
  );
}
