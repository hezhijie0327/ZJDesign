// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Button } from "@hezhijie0327/zjdesign";
import {
  ActiveStructureCard,
  type AiCalendarPayload,
  type AiDecision,
  type AiSearchCall,
  type AiSearchSource,
  AiSearchSources,
  AnswerToc,
  BrowserMirrorSection,
  CallContent,
  CallResults,
  CallRowShell,
  ClarifyArchiveCard,
  DecisionsCard,
  FindingsCard,
  GapsCard,
  type MirrorView,
  rawArgsOf,
  StructureIdentityCard,
  TaskCard,
  TOOL_VIEWS,
} from "@hezhijie0327/zjdesign/ai";
import { ChatAttachments } from "@hezhijie0327/zjdesign/chat";
import { asAiTranslate, useZjT } from "@hezhijie0327/zjdesign/i18n";
import { type AnswerSurfaceData, DirectAnswerCard } from "@hezhijie0327/zjdesign/results";
import { useState } from "react";

const FAV = "";

const SEARCH_RESULTS: AiSearchSource[] = [
  {
    n: 1,
    callId: 1,
    round: 1,
    runNo: 1,
    title: "K3.2 Flash architecture notes: parameters, context window and serving stack",
    url: "https://docs.example.org/k3-flash/architecture",
    netloc: "docs.example.org",
    favicon: FAV,
    content:
      "The release notes cover the tokenizer changes, the 1M-token context window, speculative decoding throughput and deployment sizing across single-GPU and multi-node clusters, with reproducible benchmark scripts.",
    engines: ["google", "bing"],
  },
  {
    n: 2,
    callId: 1,
    round: 1,
    runNo: 1,
    title: "Independent latency and quality benchmark across four frontier models",
    url: "https://bench.example.org/reports/flash-latency",
    netloc: "bench.example.org",
    favicon: FAV,
    content:
      "We measured time-to-first-token, tokens per second and task accuracy over 2,400 prompts spanning coding, extraction and long-document QA; each model ran three times on the same region.",
    engines: ["duckduckgo"],
  },
  {
    n: 3,
    callId: 1,
    round: 1,
    runNo: 1,
    title: "Short note",
    url: "https://blog.example.net/short",
    netloc: "blog.example.net",
    favicon: FAV,
    content: "Pricing comparison summary for small teams.",
    engines: ["brave"],
  },
  {
    n: 4,
    callId: 1,
    round: 1,
    runNo: 1,
    title: "Migration checklist from legacy endpoints to the new Flash API",
    url: "https://guide.example.org/migrate-flash",
    netloc: "guide.example.org",
    favicon: FAV,
    content:
      "Step-by-step migration guide covering authentication headers, tool-call schema fields, streaming deltas and error retry policies for existing applications moving from v1 to v2 endpoints.",
    engines: ["google"],
  },
];

const SEARCH_MORE = [
  {
    title: "Community discussion: real-world throughput on long prompts",
    url: "https://forum.example.net/t/throughput",
    netloc: "forum.example.net",
    favicon: FAV,
    content: "Users share measured tokens/s on 100k-token prompts with caching enabled and disabled.",
  },
];

const SHOT_DATA_URI =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="960" height="540" viewBox="0 0 960 540"><rect width="960" height="540" fill="#f6f5f2"/><rect x="40" y="36" width="880" height="48" rx="10" fill="#fcfcfa" stroke="#e3e0d8"/><circle cx="70" cy="60" r="8" fill="#b83b2e"/><circle cx="94" cy="60" r="8" fill="#e2b13c"/><circle cx="118" cy="60" r="8" fill="#2d6e4c"/><rect x="40" y="108" width="560" height="380" rx="14" fill="#fcfcfa" stroke="#e3e0d8"/><rect x="64" y="136" width="380" height="24" rx="6" fill="#1e1b16" opacity="0.8"/><rect x="64" y="180" width="500" height="12" rx="6" fill="#5f5a50" opacity="0.45"/><rect x="64" y="204" width="470" height="12" rx="6" fill="#5f5a50" opacity="0.45"/><rect x="64" y="228" width="510" height="12" rx="6" fill="#5f5a50" opacity="0.45"/><rect x="628" y="108" width="292" height="180" rx="14" fill="#f5eedb" stroke="#e2b13c"/><rect x="652" y="132" width="180" height="18" rx="5" fill="#875b06" opacity="0.7"/><rect x="64" y="270" width="500" height="12" rx="6" fill="#5f5a50" opacity="0.35"/><rect x="64" y="294" width="440" height="12" rx="6" fill="#5f5a50" opacity="0.35"/></svg>',
  );

const CHART_DATA_URI =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360"><rect width="640" height="360" fill="#fcfcfa"/><line x1="60" y1="300" x2="600" y2="300" stroke="#686257" stroke-width="2"/><line x1="60" y1="40" x2="60" y2="300" stroke="#686257" stroke-width="2"/><polyline points="60,260 140,230 220,210 300,150 380,120 460,90 540,70" fill="none" stroke="#e2b13c" stroke-width="4"/><circle cx="300" cy="150" r="6" fill="#875b06"/><text x="70" y="36" font-family="sans-serif" font-size="16" fill="#1e1b16">Benchmark score by context length</text></svg>',
  );

interface GalleryItem {
  title: string;
  call: AiSearchCall;
  results?: AiSearchSource[];
}

const PAGE_SVG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="760" viewBox="0 0 1280 760"><rect width="1280" height="760" fill="#fcfcfa"/><rect width="1280" height="64" fill="#f5eedb"/><circle cx="46" cy="32" r="14" fill="#e2b13c"/><rect x="76" y="24" width="160" height="16" rx="4" fill="#875b06"/><rect x="430" y="16" width="520" height="32" rx="16" fill="#fcfcfa" stroke="#e3e0d8"/><rect x="40" y="96" width="800" height="120" rx="14" fill="#fcfcfa" stroke="#e3e0d8"/><rect x="64" y="118" width="320" height="20" rx="4" fill="#1e1b16"/><rect x="64" y="154" width="700" height="12" rx="6" fill="#5f5a50" opacity="0.4"/><rect x="64" y="180" width="620" height="12" rx="6" fill="#5f5a50" opacity="0.3"/><rect x="40" y="236" width="800" height="120" rx="14" fill="#fcfcfa" stroke="#e3e0d8"/><rect x="64" y="258" width="280" height="20" rx="4" fill="#1e1b16"/><rect x="64" y="294" width="680" height="12" rx="6" fill="#5f5a50" opacity="0.4"/><rect x="872" y="96" width="368" height="260" rx="14" fill="#fcfcfa" stroke="#e3e0d8"/><rect x="900" y="120" width="240" height="20" rx="4" fill="#1e1b16"/><rect x="900" y="160" width="312" height="34" rx="8" fill="#f6f5f2" stroke="#e3e0d8"/><rect x="900" y="206" width="312" height="34" rx="8" fill="#f6f5f2" stroke="#e3e0d8"/><rect x="900" y="260" width="120" height="34" rx="17" fill="#e2b13c"/></svg>',
  );

const CAL_NOW: AiCalendarPayload = {
  mode: "now",
  timezone: "Asia/Shanghai",
  today: "2026-12-25",
  weekday: "Friday",
  utc_offset: "UTC+08:00",
  time: "09:41:23",
  utc: "2026-12-25T01:41:23Z",
  unix: 1797946883,
};

const CAL_DATE: AiCalendarPayload = {
  mode: "date",
  timezone: "Asia/Shanghai",
  today: "2026-12-25",
  weekday: "Friday",
  utc_offset: "UTC+08:00",
  target: "2027-01-01",
  target_weekday: "Friday",
  iso_week: 53,
  days_from_today: 7,
  relation: "future",
};

const ITEMS: GalleryItem[] = [
  {
    title: "search_web · result grid with expandable full summaries + [n] chips",
    call: {
      id: 1,
      tool: "search_web",
      q: "K3.2 Flash latency benchmark",
      category: "general",
      status: "ok",
      n: 29,
      ms: 10253,
    },
    results: SEARCH_RESULTS,
  },
  {
    title: "search_web · direct answers + infobox + results lanes",
    call: {
      id: 2,
      tool: "search_web",
      q: "$AAPL stock and unit conversion context",
      category: "general",
      status: "ok",
      n: 4,
      ms: 1870,
      direct_answers: [
        {
          kind: "unit_conversion",
          engine: "plugin: unit_converter",
          text: "1 m = 3.28084 ft",
          data: {
            kind: "unit_conversion",
            from_unit: "m",
            to_unit: "ft",
            from_value: "1",
            units: [
              { symbol: "ft", to_si: 0.3048 },
              { symbol: "in", to_si: 0.0254 },
              { symbol: "km", to_si: 1000 },
              { symbol: "m", to_si: 1 },
              { symbol: "mi", to_si: 1609.344 },
            ],
          },
        },
        {
          kind: "hash",
          engine: "plugin: hash_plugin",
          text: "SHA-256 digest",
          data: {
            kind: "hash",
            algo: "SHA-256",
            digest: "2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824",
          },
        },
      ],
      infoboxes: [
        {
          title: "Paper plane",
          content:
            "A paper plane is a toy aircraft, usually a glider made out of folded paper or paperboard, with a rich competitive folding culture.",
          url: "https://en.wikipedia.org/wiki/Paper_plane",
          netloc: "en.wikipedia.org",
        },
      ],
    },
    results: SEARCH_RESULTS.slice(0, 3),
  },
  {
    title: "search_web · bare tail more_results only",
    call: {
      id: 3,
      tool: "search_web",
      q: "tail results",
      category: "general",
      status: "ok",
      n: 2,
      ms: 812,
      more_results: SEARCH_MORE,
    },
  },
  {
    title: "update_plan · numbered itinerary with meter",
    call: {
      id: 4,
      tool: "update_plan",
      q: "2/5",
      category: "",
      status: "ok",
      ms: 5342,
      args: {
        items: [
          { title: "Collect release notes and official benchmark numbers", status: "done" },
          { title: "Cross-check independent latency measurements across two labs", status: "active" },
          { title: "Compare API pricing and cache-hit discounts with peer models", status: "pending" },
          { title: "Verify claimed context window on long-document retrieval", status: "pending" },
          { title: "Synthesize a decision matrix with cited trade-offs", status: "pending" },
        ],
      },
    },
  },
  {
    title: "record_findings · facts + revisions + gaps",
    call: {
      id: 5,
      tool: "record_findings",
      q: "",
      category: "",
      status: "ok",
      ms: 1248,
      n: 3,
      args: {
        facts: [
          {
            text: "Flash ships a 1M-token context window and native tool calling [1]",
            tags: ["context window", "tool use"],
          },
          { text: "Measured TTFT is 340 ms at p50 under load [2]", tags: ["latency"], supersedes: 7 },
          { text: "Early leaked price sheet figure withdrawn after official page [3]", tags: ["pricing"], retracts: 5 },
        ],
        open_gaps: [
          { q: "Is throughput stable past 200k input tokens?", why: "Vendor benchmarks only publish up to 128k" },
        ],
        close_gaps: [
          { q: "Does Flash support JSON schema output?", close_as: "Confirmed by official API reference [1]" },
        ],
      },
    },
  },
  {
    title: "ask_user · structured questionnaire",
    call: {
      id: 6,
      tool: "ask_user",
      q: "Which deployment target should the recommendation optimize for?",
      category: "",
      status: "ok",
      ms: 300,
      args: {
        intro: "Before comparing options, confirm the target environment and priority.",
        questions: [
          {
            q: "Where will the workload run?",
            type: "single",
            options: ["Serverless API", "Single GPU node", "On-prem cluster"],
          },
          {
            q: "Which constraints matter most?",
            type: "multi",
            options: ["Latency", "Cost per 1M tokens", "Data residency"],
          },
        ],
      },
    },
  },
  {
    title: "memory · save (kind + tags)",
    call: {
      id: 7,
      tool: "memory",
      name: "save",
      label: "User prefers concise comparison tables with citations",
      q: "",
      category: "",
      status: "ok",
      ms: 41,
      args: {
        action: "save",
        kind: "fact",
        content: "User prefers concise comparison tables with citations",
        tags: ["format", "citations"],
      },
    },
  },
  {
    title: "memory · update diff",
    call: {
      id: 8,
      tool: "memory",
      name: "update",
      label: "User's budget ceiling is $800 per month",
      q: "",
      category: "",
      status: "ok",
      ms: 52,
      text: "User's budget ceiling is $500 per month",
      args: {
        action: "update",
        target: "User's budget ceiling is $500 per month",
        content: "User's budget ceiling is $800 per month",
      },
    },
  },
  {
    title: "memory · search recall with badges",
    call: {
      id: 9,
      tool: "memory",
      name: "search",
      label: "deployment",
      q: "deployment",
      category: "",
      status: "ok",
      ms: 38,
      n: 3,
      args: { action: "search", query: "deployment" },
      text: "- [procedure] [site docs.internal.example] Always pin model versions in production\n- Use blue-green rollout for model upgrades\n- [procedure] Warm up connection pools before routing traffic",
    },
  },
  {
    title: "memory · forget",
    call: {
      id: 10,
      tool: "memory",
      name: "forget",
      label: "Old project deadline was set for October 2025",
      q: "",
      category: "",
      status: "ok",
      ms: 29,
      args: { action: "forget", target: "Old project deadline" },
    },
  },
  {
    title: "recall_history · past research archive",
    call: {
      id: 11,
      tool: "recall_history",
      q: "benchmark methodology",
      category: "",
      status: "ok",
      ms: 12,
      n: 3,
      text: "Inference benchmarking pitfalls -- https://ml.example.org/bench-pitfalls\nGPU thermal throttling notes -- https://hw.example.net/thermal\nReplication checklist for latency studies -- https://lab.example.edu/replication",
    },
  },
  {
    title: "calculate · full precision copy card",
    call: {
      id: 12,
      tool: "calculate",
      q: "0.42 * 175 / 0.13",
      category: "",
      status: "ok",
      ms: 3,
      result: "565.3846153846154",
      args: { expression: "0.42 * 175 / 0.13" },
    },
  },
  {
    title: "clock · now card",
    call: { id: 13, tool: "clock", q: "", category: "", status: "ok", ms: 2, calendar: CAL_NOW },
  },
  {
    title: "calendar · date lookup card",
    call: { id: 14, tool: "calendar", q: "2027-01-01", category: "", status: "ok", ms: 2, calendar: CAL_DATE },
  },
  {
    title: "calendar · auspicious scan (find mode)",
    call: {
      id: 15,
      tool: "calendar",
      q: "launch",
      category: "",
      status: "ok",
      ms: 5,
      calendar: {
        mode: "find",
        timezone: "Asia/Shanghai",
        today: "2026-12-25",
        weekday: "Friday",
        utc_offset: "UTC+08:00",
        activity: "launch",
        scanned_days: 60,
        findings: [
          {
            date: "2027-01-06",
            days_from_today: 12,
            weekday: "Wednesday",
            suited: ["opening"],
            festivals: [],
            term: "",
          },
          {
            date: "2027-01-18",
            days_from_today: 24,
            weekday: "Monday",
            suited: ["opening"],
            festivals: ["Demo Festival"],
            term: "",
          },
        ],
      } as AiCalendarPayload,
    },
  },
  {
    title: "evaluate · calibrated verdict cards",
    call: {
      id: 16,
      tool: "evaluate",
      q: "Is Flash the best fit for the budget tier?",
      category: "",
      status: "ok",
      ms: 757,
      args: {
        questions: [
          { name: "fit", instructions: "Does Flash meet the monthly budget ceiling?" },
          { name: "score", instructions: "Rate overall serving readiness" },
        ],
      },
      answers: {
        fit: { type: "choice", choice: "yes", probabilities: { yes: 0.86, no: 0.14 }, confidence: 0.86 },
        score: {
          type: "score",
          score: 4,
          probabilities: { "1": 0.02, "2": 0.08, "3": 0.2, "4": 0.55, "5": 0.15 },
          confidence: 0.55,
        },
      },
    },
  },
  {
    title: "build_table · cited matrix",
    call: {
      id: 17,
      tool: "build_table",
      q: "Latency and cost comparison",
      category: "",
      status: "ok",
      ms: 14,
      n: 3,
      args: {
        title: "Latency and cost comparison",
        columns: ["Model", "TTFT (ms)", "Cost / 1M tok"],
        rows: [
          { cells: ["Flash", "340", "$0.42"], refs: [1] },
          { cells: ["Standard", "610", "$1.10"], refs: [1, 2] },
          { cells: ["Pro", "890", "$2.40"], refs: [2] },
        ],
        note: "Averaged over 2,400 prompts across three runs in us-east.",
      },
    },
  },
  {
    title: "inspect_image · figure plate with zoom and original link",
    call: {
      id: 18,
      tool: "inspect_image",
      q: "https://lab.example.org/chart.png",
      category: "",
      status: "ok",
      ms: 1200,
      args: { url: CHART_DATA_URI },
    },
  },
  {
    title: "list_engines · directory boards + Show more tail",
    call: {
      id: 19,
      tool: "list_engines",
      q: "",
      category: "",
      status: "ok",
      ms: 4,
      n: 48,
      inventory: {
        total: 48,
        categories: [
          { name: "general", count: 12 },
          { name: "images", count: 8 },
          { name: "news", count: 6 },
          { name: "it", count: 7 },
          { name: "science", count: 4 },
          { name: "videos", count: 5 },
          { name: "music", count: 3 },
          { name: "files", count: 3 },
        ],
        disabled: Array.from({ length: 13 }, (_, i) => ({
          name: `held-engine-${i + 1}`,
          bang: `e${i + 1}`,
          cats: ["general"],
          paid: i % 3 === 0,
        })),
      },
    },
  },
  {
    title: "mcp · search_tools discovery with param chips",
    call: {
      id: 20,
      tool: "mcp",
      name: "search_tools",
      q: "geo",
      category: "",
      status: "ok",
      ms: 12,
      tools: [
        {
          name: "geo_geocode",
          server: "maps",
          description: "Resolve an address to coordinates and district.",
          params: ["address", "lang"],
          required: ["address"],
          instructions: "Returns normalized address and lat/lon.",
        },
        {
          name: "geo_weather",
          server: "maps",
          description: "Fetch current weather for coordinates.",
          params: ["lat", "lon", "units"],
          required: ["lat", "lon"],
          instructions: "",
        },
        {
          name: "geo_route",
          server: "maps",
          description: "Compute driving or transit route between two points.",
          params: ["from", "to", "mode"],
          required: ["from", "to"],
          instructions: "",
        },
        {
          name: "list_engines",
          server: "",
          description: "List deployment search engines by category.",
          params: [],
          required: [],
          instructions: "Consult once before using bangs.",
        },
      ],
    },
  },
  {
    title: "mcp · tool invocation key-value card from full raw",
    call: {
      id: 21,
      tool: "mcp",
      name: "geo_geocode",
      q: "",
      category: "",
      status: "ok",
      ms: 212,
      text: '{\n  "country": "Exampleland",\n  "city": "Springfield"',
      raw: JSON.stringify(
        {
          country: "Exampleland",
          province: "West Province",
          city: "Springfield",
          district: "Old Town",
          adcode: "100200",
          location: "120.1234,30.5678",
        },
        null,
        2,
      ),
    },
  },
  {
    title: "browse · open with element outline",
    call: {
      id: 22,
      tool: "browse",
      q: "https://example.org/docs",
      url: "https://example.org/docs",
      args: { action: "open", url: "https://example.org/docs" },
      category: "",
      status: "ok",
      ms: 891,
      n: 5,
      page: { url: "https://example.org/docs", title: "Documentation portal" },
      snapshot:
        "e1\tlink\tHome\n-- frame f1 docs.example.org --\ne2\tbutton\tSign in\ne3\ttextbox\tSearch documentation\nf1e1\tbutton\tEmbedded widget action",
    },
  },
  {
    title: "browse · screenshot figure plate",
    call: {
      id: 23,
      tool: "browse",
      q: "screenshot",
      category: "",
      status: "ok",
      ms: 640,
      page: { url: "https://example.org/docs", title: "Documentation portal" },
      img: SHOT_DATA_URI,
      shot: true,
      args: { action: "screenshot" },
    },
  },
  {
    title: "browse · decode barcode payload",
    call: {
      id: 24,
      tool: "browse",
      q: "decode",
      category: "",
      status: "ok",
      ms: 96,
      page: { url: "https://club.example.org/poster", title: "Poster page" },
      args: { action: "decode", ref: "e42" },
      feed: "decoded:\n- QR_CODE: https://club.example.org/join?ref=poster\n- EAN_13: 9780306406157",
    },
  },
  {
    title: "delegate_research · brief + digest",
    call: {
      id: 25,
      tool: "delegate_research",
      q: "Competitor pricing audit",
      label: "Competitor pricing audit",
      category: "",
      status: "ok",
      ms: 18320,
      chars: 210,
      args: {
        title: "Competitor pricing audit",
        objective:
          "Collect list price, cache discount and batch discount for three peer APIs from official pricing pages only.",
        output_format: "Markdown table + source URLs",
        tool_guidance: "search_web + browse open",
        boundaries: "Official vendor pages only; no reseller blogs",
      },
      result:
        "Three official price pages verified.\n\n- Vendor A: $0.40 input / $1.60 output per 1M tokens [1]\n- Vendor B: $0.55 / $2.20 with 50% cache discount [2]\n- Open gap: batch SLA not published [3]",
    },
  },
  {
    title: "message_subtask · full follow-up + fresh digest",
    call: {
      id: 26,
      tool: "message_subtask",
      q: "S1 · Also check the annual-commit tier discount",
      label: "S1",
      category: "",
      status: "ok",
      ms: 9420,
      chars: 120,
      args: {
        id: "S1",
        message: "Also check the annual-commit tier discount and note whether committed-use credits expire.",
      },
      result: "Annual commitment lowers input price by 18%; credits expire at the end of each calendar quarter [4].",
    },
  },
  {
    title: "set_deliverable · format contract card",
    call: { id: 27, tool: "set_deliverable", q: "deck", category: "", status: "ok", ms: 828, args: { shape: "deck" } },
  },
];

const DIRECT_ANSWERS: AnswerSurfaceData[] = [
  {
    kind: "stats",
    engine: "plugin: statistics",
    text: "rand(100)",
    data: { kind: "stats", func: "rand", args: "100", result: "73" },
  },
  {
    kind: "value",
    engine: "plugin: color",
    text: "#e2b13c",
    data: { kind: "value", value: "#e2b13c", swatch: "true" },
  },
  {
    kind: "time",
    engine: "plugin: time_zone",
    text: "Tokyo time",
    data: { zone: "Asia/Tokyo", time: "18:41:23", abbr: "JST" },
  },
  {
    kind: "translations",
    engine: "libretranslate",
    text: "paper plane",
    data: { translations: [{ text: "paper plane", definitions: [], examples: [], synonyms: [], transliteration: "" }] },
  },
];

function GalleryRow({ item, open, onToggle }: { item: GalleryItem; open: boolean; onToggle: () => void }) {
  const [debugOpen, setDebugOpen] = useState(false);
  const { call, results = [] } = item;
  const view = TOOL_VIEWS[call.tool] ?? TOOL_VIEWS.search_web;
  const props = { call, results, t: asAiTranslate(useZjT()) };
  const custom = view.Content?.(props) ?? null;
  const defaultBody = call.text ? (
    <CallContent call={call} />
  ) : results.length > 0 || call.more_results?.length ? (
    <CallResults more={call.more_results} results={results} />
  ) : null;
  const body = custom ?? defaultBody;
  const expandable = view.expandable ? view.expandable(props) : body !== null;
  const metric = call.status === "pending" || call.status === "ok" ? view.metric(props) : undefined;
  return (
    <div className="space-y-1.5 border-b border-line/50 pb-4 last:border-b-0 last:pb-0">
      <p className="text-xs font-medium text-ink-3">{item.title}</p>
      <CallRowShell
        call={call}
        debuggable={Boolean(rawArgsOf(call) || call.feed)}
        debugOpen={debugOpen}
        expandable={expandable}
        icon={view.iconFor ? view.iconFor(props) : <view.Icon aria-hidden="true" className="size-3 shrink-0" />}
        label={view.label(props)}
        metric={metric ?? ""}
        onToggle={() => {
          onToggle();
          if (!open) setDebugOpen(false);
        }}
        onToggleDebug={() => {
          setDebugOpen(!debugOpen);
          if (!debugOpen) onToggle();
        }}
        open={open}
      >
        {body}
      </CallRowShell>
    </div>
  );
}

const RAIL_DECISIONS: AiDecision[] = Array.from({ length: 7 }, (_, i) => ({
  purpose: "plan_review",
  target: `Verify benchmark claim ${i + 1} against primary sources`,
  ms: 4500 + i * 131,
  answer: { type: "noul", noul: i === 2 ? 0.31 : 0.88 },
  view: {
    version: 1,
    items: [
      {
        key: `k${i}`,
        label: `Claim ${i + 1}`,
        kind: "noul",
        value: i === 2 ? 0.31 : 0.88,
        threshold: 0.5,
        status: i === 2 ? "fail" : "pass",
        polarity: "positive",
      },
    ],
  },
}));

const baseMirrorView: MirrorView = {
  url: "https://club.example.org/member",
  title: "Club member portal",
  img: PAGE_SVG,
  w: 1280,
  h: 760,
  tabs: [
    { index: 0, url: "https://club.example.org/member", title: "Club member portal", active: true },
    { index: 1, url: "https://club.example.org/rules", title: "Contest rules and schedule", active: false },
    { index: 2, url: "https://venue.example.net/map", title: "Venue map", active: false },
  ],
};

const railSourcesFixture: AiSearchSource[] = [
  {
    n: 1,
    callId: 1,
    round: 1,
    runNo: 1,
    title: "Paper folding geometry — glide ratio and wing loading notes",
    url: "https://example.com/folds/geometry",
    netloc: "example.com",
    favicon: "",
    content: "A detailed reference on wing loading, dihedral angle and glide ratio with fold diagrams.",
    engines: ["google", "duckduckgo", "brave"],
    category: "general",
    crawled: true,
  },
  {
    n: 2,
    callId: 1,
    round: 1,
    runNo: 1,
    title: "80g vs 70g paper weight field test report from the club",
    url: "https://paper.example.org/weight-test",
    netloc: "paper.example.org",
    favicon: "",
    content: "Twenty throws per sheet weight under still-air conditions, with mean and spread.",
    engines: ["bing"],
    category: "general",
  },
  {
    n: 3,
    callId: 1,
    round: 1,
    runNo: 1,
    title: "Regional paper-plane championship — official rules and scoring",
    url: "https://venue.example.net/rules.pdf",
    netloc: "venue.example.net",
    favicon: "",
    content: "Official duration and distance scoring rubric for team entries.",
    engines: ["google"],
    category: "science",
  },
];

export function AiToolViewsDemo() {
  const [allOpen, setAllOpen] = useState(false);
  const [openMap, setOpenMap] = useState<Record<string, boolean>>({});
  const [findingsOpen, setFindingsOpen] = useState(false);
  const [gapsOpen, setGapsOpen] = useState(false);
  const [simulateWait, setSimulateWait] = useState(false);
  const [railSourcesExpanded, setRailSourcesExpanded] = useState(false);

  return (
    <div className="space-y-8">
      <style>{`[data-ai-cited] { outline: 2px dashed var(--accent); outline-offset: -2px; }`}</style>
      <div className="flex flex-wrap items-center gap-2">
        <Button
          onClick={() => {
            setAllOpen(!allOpen);
            setOpenMap({});
          }}
          variant={allOpen ? "primary" : "outline"}
        >
          {allOpen ? "Collapse all tool bodies" : "Expand all tool bodies"}
        </Button>
        <span className="text-xs text-ink-3">
          Row metrics and timings align on the right edge; chevron and debug chip hold fixed columns.
        </span>
      </div>

      <section className="rounded-card border border-line bg-bg p-4">
        <div className="space-y-4">
          {ITEMS.map((item) => (
            <GalleryRow
              item={item}
              key={item.title}
              onToggle={() => {
                setAllOpen(false);
                setOpenMap((prev) => ({ ...prev, [item.title]: !(prev[item.title] ?? allOpen) }));
              }}
              open={openMap[item.title] ?? allOpen}
            />
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h3 className="text-base font-semibold text-ink">Direct Answer cards (compact &amp; regular)</h3>
        <div className="grid gap-4 md:grid-cols-2">
          {DIRECT_ANSWERS.map((answer) => (
            <DirectAnswerCard answer={answer} compact key={answer.kind} />
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h3 className="text-base font-semibold text-ink">
          Rail cap-and-expand modules (one Show more / Show less language)
        </h3>
        <div className="grid items-start gap-6 lg:grid-cols-3">
          <DecisionsCard decisions={RAIL_DECISIONS} />
          <FindingsCard
            expanded={findingsOpen}
            findings={Array.from({ length: 8 }, (_, i) => ({
              id: i + 1,
              text: `Established ledger fact number ${i + 1} with a supporting reference [${(i % 3) + 1}].`,
              refs: [(i % 3) + 1],
              status: "active" as const,
              tags: ["benchmark"],
            }))}
            onCiteN={() => {}}
            onToggleExpanded={setFindingsOpen}
          />
          <GapsCard
            expanded={gapsOpen}
            gaps={Array.from({ length: 7 }, (_, i) => ({
              id: i + 1,
              q: `Open question number ${i + 1} still awaiting evidence`,
              status: "open" as const,
            }))}
            onCiteN={() => {}}
            onToggleExpanded={setGapsOpen}
          />
        </div>
      </section>

      <section className="space-y-3">
        <h3 className="text-base font-semibold text-ink">
          Full rail composition (TOC · structure · clarify · tasks · attachments · sources)
        </h3>
        <div className="grid items-start gap-6 md:grid-cols-2">
          <div className="rounded-card border border-line bg-bg p-3">
            <AnswerToc
              markdown={"## Release overview\n\n## Latency and throughput\n\n## Cost breakdown\n\n## Recommendations"}
            />
            <ActiveStructureCard
              deck={false}
              outline={{
                title: "K3.2 Flash evaluation",
                sections: [
                  { id: "s1", title: "Release facts and positioning", status: "done" },
                  { id: "s2", title: "Official benchmark numbers", status: "done" },
                  { id: "s3", title: "Independent latency and cost audits", status: "writing" },
                  { id: "s4", title: "Community feedback and caveats", status: "pending" },
                ],
              }}
            />
            <StructureIdentityCard deck direct />
            <ClarifyArchiveCard
              clarify={
                "1. Target readers: Engineering leads\n2. Region focus: Mainland China\n3. Budget range: Mid tier\n4. Horizon: Next two quarters\n5. Deployment: Hybrid cloud\n6. Extra note: Prioritize real citations"
              }
            />
          </div>
          <div className="rounded-card border border-line bg-bg p-3">
            <TaskCard
              live
              onCiteN={() => {}}
              plan={[
                { title: "Gather official release notes", status: "done", sources: [1, 2], steps: [] },
                { title: "Cross-check independent benchmarks", status: "active", sources: [3], steps: [] },
                { title: "Verify long-context throughput", status: "pending", steps: [] },
              ]}
            />
            <section aria-label="attachments" className="mb-5">
              <h3 className="px-1 text-base font-semibold text-ink">Attachments</h3>
              <ChatAttachments
                className="mt-2.5"
                items={[
                  { type: "image", name: "fold-sketch.svg", src: SHOT_DATA_URI, id: "img-1" },
                  { type: "file", name: "activity-plan.md", meta: "96 B", id: "f-1" },
                ]}
              />
            </section>
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <h3 className="text-base font-semibold text-ink">
          Live right rail at real 320px width (browser mirror + sources)
        </h3>
        <div className="flex flex-wrap items-center gap-3">
          <Button onClick={() => setSimulateWait(!simulateWait)} variant={simulateWait ? "primary" : "outline"}>
            {simulateWait ? "Clear wait_user state" : "Simulate wait_user window"}
          </Button>
          <span className="text-xs text-ink-3">
            Compact MonitorFrame: status strip + session menu + single page-tab row + slim address bar; hover frame for
            takeover chip
          </span>
        </div>
        <div className="flex w-80 flex-col rounded-card border border-line bg-bg p-3">
          <BrowserMirrorSection
            autoOpenOnWait={false}
            sessions={{
              lead: simulateWait ? { ...baseMirrorView, waitLeft: 36 } : baseMirrorView,
              S1: { ...baseMirrorView, title: "Subagent tab — Pricing", url: "https://docs.example.org/pricing" },
            }}
            view={simulateWait ? { ...baseMirrorView, waitLeft: 36 } : baseMirrorView}
          />
          <AiSearchSources
            answers={new Map()}
            cited={new Set([1, 3])}
            expanded={railSourcesExpanded}
            onToggleExpanded={setRailSourcesExpanded}
            sources={railSourcesFixture}
          />
        </div>
      </section>
    </div>
  );
}
