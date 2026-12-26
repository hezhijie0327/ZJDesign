// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

export type AiSearchMode = "speed" | "balanced" | "overview" | "deep" | "report" | "deck";
/** "report" is a UI-level depth: it POSTs `mode: "deep"` + `report: true`
    (the server's output-shape flag) -- the wire itself only knows the
    three research depths plus the report flag. */

/** The run's macro stages (the wire's ``phase`` events -- Qwen Deep
    Research's spine): one value active at a time, the history kept for
    the run_summary record. */
export type AiSearchStage = "ideate" | "plan" | "research" | "write";
/** "awaiting": the clarify gate asked for the user's direction -- the run
    lives on until they answer (or skip) via submitClarify. */
export type AiSearchPhase = "idle" | "streaming" | "awaiting" | "done" | "error";

/** One user-attached image on a run (the composer's paperclip): METADATA
    only in the event log / fold -- the bytes live in the browser's
    attachment table and are filled in by the resume path (`data`). */

export interface LedgerPlanRow {
  title: string;
  /** "missed" (client-side at settle): the run concluded and this
      subtask never gathered a source -- the card shows a warning, not
      a dishonest check */
  status: "pending" | "active" | "done" | "missed";
  /** the global [n] numbers this subtask's research produced -- the
      provenance count on the task card */
  sources?: number[];
  /** LEGACY threads only (the dropped subagent era); carried for stored
      threads, read by nobody */
  steps: unknown[];
  findings?: string;
}

export interface LedgerFact {
  id: number;
  text: string;
  refs: number[];
  status: "active" | "superseded" | "retracted";
  round?: number;
  /** the id of an established fact this one CONFLICTS with (the audit's
      consistency scan) -- the findings card renders the ⚡ */
  conflict_with?: number;
  /** the model's own concept tags (1-3, the write-time naming of the
      topics the fact belongs to) -- the findings card renders them as
      chips and the settle folds them into the run row's tags (the tag
      graph's evidence layer) */
  tags?: string[];
}

export interface LedgerGap {
  id: number;
  q: string;
  why?: string;
  status: "open" | "closed";
  close_as?: string;
  round?: number;
}

/** Per-phase token usage slice (`research` / `write` / `gates`). */
export interface AiUsagePhase {
  input: number;
  output: number;
  thoughts?: number;
  cached?: number;
  cache_write?: number;
}

/** Consolidated token usage across a run (AI Search finish wire event and AI
 *  Overview trailing meta sentinel share this one contract). */
export interface AiUsage {
  input: number;
  output: number;
  thoughts: number | null;
  cached: number;
  cache_write: number;
  research?: AiUsagePhase | null;
  write?: AiUsagePhase | null;
  gates?: (AiUsagePhase & { calls: number }) | null;
  /** the ranking cascade's endpoint spend (NOT LLM tokens) */
  rerank?: { calls: number; tokens: number };
  /** the decision model's judgments (input tokens; `output` carries answer tokens) */
  decision?: { calls: number; tokens: number; output?: number };
  /** the server-side embedding spend (input-only; `chars` for char-billed models) */
  embedding?: { calls: number; tokens: number; chars?: number };
}

export interface AiSearchGallery {
  url: string;
  /** the global [n] of the source the image came from */
  n: number;
  title: string;
}

export interface AiSearchAttachment {
  /** An UPLOADED attachment's server id: the composer uploads at pick time
      and the run references the id, so the request body never carries the
      bytes.  Absent on an inline entry (a legacy payload / a replay). */
  id?: string;
  /** "image" = data URL bytes; "file" = the document (md/txt as TEXT,
      pdf/docx/pptx/xlsx as base64 bytes -- the server converts) */
  kind: "image" | "file";
  mime: string;
  name?: string;
  bytes?: number;
  /** image: the compressed data URL; file: the document's text or its
      base64 bytes -- present in the live run and after the
      attachment-table join, absent from the folded event metadata */
  data?: string;
}

export interface ReportTemplateSection {
  title: string;
  brief: string;
  key_questions: string[];
  /** optional sections drop when the adaptation finds them irrelevant */
  optional?: boolean;
}

/** The output SHAPE a template is written for: "report" = document
    sections, "deck" = presentation chapters (each chapter renders as
    1-4 model-authored slides).  The server adapts either shape, so the
    field drives PICKER FILTERING only -- the request body carries it
    along and the server's whitelist ignores it. */
export type TemplateShape = "report" | "deck";

export interface ReportTemplate {
  /** stable picker id (the ?template= URL param value) */
  id: string;
  name: string;
  sections: ReportTemplateSection[];
  /** which output shape this template is offered for; absent on legacy
      user rows = "report" (the shape the manager shipped with) */
  shape?: TemplateShape;
}

/** The AI components' translator contract: a WIDE string-key t so a host
    can hand its own catalog-bound translator to the package components
    without coupling the package to that catalog's key union.  The
    package's own built-in labels (the debug panes, the copy toast) ride
    useZjT(); everything the HOST names (tool labels, statuses) flows
    through this. */
export type AiTranslate = (key: string, params?: Record<string, string | number>) => string;

export interface AiAskQuestion {
  q: string;
  type: "single" | "multi";
  options: string[];
}

/** One tool the search_tools discovery matched (the settlement's
    structured ``tools`` payload): the row's expanded body renders these
    as cards -- name + source, the description line, the parameter names
    and the tool's own doctrine in a reading pane.  Absent for no-match
    and pre-tools replays (the raw feed text still rides `feed`). */
export interface AiToolMatch {
  name: string;
  /** "" = one of OUR tools; otherwise the MCP server's name */
  server: string;
  description: string;
  params: string[];
  required: string[];
  instructions: string;
}

/** list_engines's STRUCTURED listing (the settlement's inventory payload):
    the expanded body renders it as category chips + bang rows; absent on
    pre-inventory replays, whose preview text still rides `text`. */
export interface AiEngineInventory {
  total: number;
  categories: Array<{ name: string; count: number }>;
  disabled: Array<{ name: string; bang: string; cats: string[]; paid?: boolean }>;
}

/** calendar rows: the traditional almanac (the huangli fields) --
    display-ready Chinese terms (the proper nouns ARE the data); the
    row renders them as labeled chip rows inside the value card. */
export interface AiCalendarAlmanac {
  suited: string[];
  avoided: string[];
  gods: string[];
  avoid_gods: string[];
  officer: string;
  ecliptic: string;
  duty_god: string;
  mansions: string;
  east_star: string;
  nayin: string;
  pengzu: string;
  directions: string[];
  fetus_god: string;
  moon: string;
}

/** one auspicious-day scan hit (the find mode) */
export interface AiCalendarFinding {
  date: string;
  days_from_today: number;
  weekday: string;
  suited: string[];
  festivals: string[];
  term: string;
}

/** calendar rows: the lunar-calendar block (cnlunar + the statutory
    table) -- display-ready Chinese terms (the proper nouns ARE the
    data); the statutory workday verdict is omitted outside the
    announced coverage.  The almanac block rides for the MODEL's
    answers; the row renders the date line + term/festival/workday
    chips only. */
export interface AiCalendarLunar {
  year: string;
  year_cn: string;
  zodiac: string;
  month: string;
  day: string;
  leap: boolean;
  season: string;
  ganzhi: { year: string; month: string; day: string };
  term: string;
  next_term: { name: string; date: string };
  festivals: string[];
  solar_holidays: string[];
  folk: string[];
  /** the statutory verdict; `status: null` = the date sits outside the
      data's announced coverage (coverage_until names the boundary) */
  workday: {
    status: "off" | "workday" | "makeup" | null;
    name: string | null;
    coverage_until: string;
  } | null;
  almanac: AiCalendarAlmanac;
}

/** calendar rows: the composite time/date payload (the settlement's
    structured answer) -- `mode` discriminates the two shapes: `now`
    carries the instant fields, `date` the calendar lookup's.  `weekday`
    is the zone ground (TODAY's fixed English name) in every mode; the
    date mode's TARGET weekday rides `target_weekday`.  The row renders
    weekdays localized off the ISO date, so both are fallbacks only. */
export interface AiCalendarPayload {
  mode: "now" | "date" | "find" | "terms";
  timezone: string | null;
  today: string;
  weekday: string;
  utc_offset: string | null;
  /** now mode */
  time?: string;
  utc?: string | null;
  unix?: number | null;
  /** date mode */
  target?: string;
  /** the target's fixed English weekday (date mode only) */
  target_weekday?: string;
  iso_week?: number;
  days_from_today?: number;
  relation?: "past" | "today" | "future";
  /** the lunar block; null/absent outside the engine's coverage */
  lunar?: AiCalendarLunar | null;
  /** find mode: the auspicious-day scan */
  activity?: string;
  scanned_days?: number;
  findings?: AiCalendarFinding[];
  /** terms mode: the almanac's full activity vocabulary */
  terms?: string[];
}

/** A search hit past the feed window: DISPLAY ONLY.  The model never read
    it, so it holds no [n] and can never be cited -- the row's result strip
    and its view-all grid render it beside the fed cells so the reader sees
    the whole result set the count names, not just the model's ten. */
export interface AiSearchResultMore {
  title: string;
  url: string;
  netloc: string;
  favicon: string;
  content: string;
}

export interface AiSearchCall {
  /** 1-based position of the call within its round */
  id: number;
  /** which tool produced the row */
  tool:
    | "search_web"
    | "search_more"
    | "calculate"
    | "clock"
    | "calendar"
    | "mcp"
    | "memory"
    | "recall_history"
    | "list_engines"
    | "update_plan"
    | "record_findings"
    | "evaluate"
    | "ask_user"
    | "build_table"
    | "inspect_image"
    | "browse"
    | "delegate_research"
    | "message_subtask"
    | "set_deliverable"
    | "direct_answer";
  /** mcp rows: the server-scoped tool label (without the namespace);
      memory rows: "save" | "search" | "update" | "forget" | "reinforce" */
  name?: string;
  label?: string;
  /** search_web: the keyword query; browse rows leave it empty */
  q: string;
  /** browse read: the page url (the row's label) */
  url?: string;
  category: string;
  status: "pending" | "ok" | "error" | "interrupted" | "duplicate" | "approval";
  /** search_web: result count */
  n?: number;
  /** browse read: characters of readable content returned;
      direct_answer: characters of the submitted answer (the row's metric) */
  chars?: number;
  /** browse rows: the page state the action left the session on --
      the row's expansion renders it as the location line */
  page?: { url: string; title: string };
  /** browse rows: the frame jpeg (data URL) the action captured --
      the screenshot's deliberate shot, the others' mirror frame.  The
      shot PERSISTS (wire mark shot:true, kept by the stream consumer);
      mirror frames are stripped before the event log -- a replay keeps
      the shot, the trail shows the honest placeholder */
  img?: string;
  /** wire mark: this settlement's img is a deliberate SCREENSHOT (the
      bytes persist in the event log) -- mirror frames ride img too but
      never carry the mark, so multi rows can render the shot without
      flashing a volatile frame */
  shot?: boolean;
  /** browse rows: the fresh element outline (open / snapshot / a
      click-through navigation) -- the expansion renders the session's
      interactive-element list */
  snapshot?: string;
  /** browse tab rows: the session's tab strip (index / url / title /
      active) -- the expansion renders the mirror tab strip's chips */
  tabs?: Array<{ index: number; url: string; title: string; active: boolean }>;
  /** browse multi rows: the batch's per-step summaries (action / status /
      label / url / chars) -- the expansion renders each step's DETAIL,
      not the feed's bare first lines.  A read step carries `text` (the
      clean title+body document): its step row opens the same reading
      pane a standalone read does.  A MULTI-INDEX read instead carries
      `sections` -- one {url,title,chars,text} document PER TAB (the
      joined feed stays the model's; the timeline renders one pane per
      tab instead of filing every tab's body under the last tab's
      identity).  The tabs that FAILED beside the read ones ride `errors`
      -- one {index, url, error} PER FAILED TAB: the step shows them as
      alert rows, a failed tab never silently vanishes from the batch. */
  steps?: Array<{
    action: string;
    status: string;
    label: string;
    url?: string;
    title?: string;
    chars?: number;
    text?: string;
    sections?: Array<{ url: string; title: string; chars?: number; text: string }>;
    errors?: Array<{ index: string; url: string; error: string }>;
  }>;
  /** calendar: the composite time/date payload -- the row's expansion
      renders the instant (time / weekday / zone / UTC / unix) or the
      calendar lookup (target / weekday / ISO week / relation) */
  calendar?: AiCalendarPayload;
  /** calculate: the exact evaluated result (the row shows expr = result) */
  result?: string;
  /** search_web: the instance plugins' instant answers -- the settle's
      authoritative lane, rendered OUTSIDE the fold: what the model
      received the reader sees too. One shape for both AI surfaces: the
      plugin payload's kind, its text and its engine. Absent on searches
      without plugin hits and on pre-field replays. */
  direct_answers?: Array<{
    kind?: string;
    text: string;
    engine?: string;
    /** the plugin's structured payload — the same one the classic answer
        component renders (the AI box draws it at the compact size) */
    data?: Record<string, unknown>;
  }>;
  /** search_web: the entity infoboxes the engines computed (wikipedia
      summaries) -- the same authoritative lane as direct_answers;
      content is stripped to text, `url` rides the box's first link and
      `netloc`/`favicon` give the row the result card's identity. */
  infoboxes?: Array<{ title: string; content: string; url?: string; netloc?: string; favicon?: string }>;
  /** search_web: the hits past the feed window -- the client's view-all
      list, display-only (no [n], never fed to the model).  Exact repeats
      of an already-numbered url are excluded server-side. */
  more_results?: AiSearchResultMore[];
  /** evaluate: the STRUCTURED verdict (question name -> choice/score/noul
      answer with its probability distribution) -- the row's expansion
      renders the same probability bars as the rail's decision card */
  answers?: Record<string, unknown>;
  /** list_engines: the structured deployment listing -- the row's
      expansion renders category chips + cap-expandable bang rows */
  inventory?: AiEngineInventory;
  /** search_tools rows: the matched tools (structured); absent on
      no-match and legacy replays */
  tools?: AiToolMatch[];
  /** the tool's FULL raw response text (exactly what the executor fed
      back to the model, uncapped) -- the debug pane's RAW-RESPONSE pane; absent
      on legacy replays that predate the raw channel (their 800-char
      feed head still renders) */
  raw?: string;
  /** browse read: the extracted page content -- the row's expansion is a
      READING PANE of what the model actually read, not a link card */
  text?: string;
  /** the model's RAW tool-call arguments (q / category / ...) -- the
      timeline row's debug expansion shows exactly what was passed */
  args?: Record<string, unknown>;
  /** the model's RECEIPT: the head (800 chars) of the exact tool-result
      text the executor put in the round's feeds -- the debug expansion's
      second pane (empty dropped) */
  feed?: string;
  /** the call's wall time in milliseconds (the executor's settlement:
      pooled calls time submit -> settlement, inline branches time
      themselves) */
  ms?: number;
  /** search_web: a RE-search whose hits were all already-numbered
      produced no new sources -- these are the KNOWN [n]s the row's
      result strip resolves against the run's registry, so the row still
      expands to what it found */
  dupes?: number[];
  /** evaluate: the gathered sources the judgment was pointed at, by
      their [n] -- the generic by-reference lane (the server attached
      their text to the judged state, the model pasted nothing).  The
      host resolves them into the row's results the way it resolves
      `dupes`, so the row shows what was judged */
  refs?: number[];
}

/** One chronological segment of a run's research timeline, mirroring one
    server-side ENTRY (framework/loop.py): a research entry renders as its
    think segment, its intent narration and its call rows; the clarify
    round-trip seeds a "clarify" step.  (The stored-legacy "plan" step kind
    of the pre-wire-v2 threads was dropped with the threads' own era --
    those rows simply no longer render.) */
export type AiSearchStep =
  | { kind: "think"; text: string; entry?: number }
  | { kind: "intent"; text: string; entry?: number }
  | { kind: "clarify"; pairs: Array<{ q: string; a: string }> }
  | {
      kind: "steer";
      /** the user's steered course correction (the quoted-steer line) */
      text: string;
      /** guide = injected at the round boundary; preempt = interrupted
          the in-flight turn and injected immediately */
      delivery: "guide" | "preempt";
      /** discarded = the write phase had already closed the guide lane
          (the composer's pending chip flips to not-sent) */
      status: "drained" | "discarded";
    }
  | {
      /** the research conversation was compacted at the round boundary
          (micro = old page-read bodies cleared locally; auto/reactive =
          an LLM summary + the authoritative state block re-injected as
          a <compacted_context> user message) */
      kind: "compact";
      trigger: "micro" | "auto" | "reactive";
      /** token estimates before/after */
      pre: number;
      post: number;
      /** rounds summarized / preserved verbatim (micro: 0) */
      summarized: number;
      kept: number;
      /** the generated digest text on auto/reactive; absent on micro and
          the mechanical emergency */
      summary?: string;
    }
  | {
      kind: "sub";
      /** the subagent's OWN entry-id space (base 10000, disjoint from
          the lead's counter) -- think/call events route into `inner`
          by it */
      entry: number;
      /** the delegation's stable key (S1, S2, ...) -- the result-strip
          join's agent key: a sub row resolves ONLY its own agent's
          registry slice (round/callId pairs collide across agents) */
      agent?: string;
      title: string;
      objective: string;
      status: "active" | "done";
      inner: AiSearchStep[];
    }
  | { kind: "calls"; entry?: number; round: number; calls: AiSearchCall[] };

export interface AiSearchSource {
  /** global [n] citation number (contiguous from 1) */
  n: number;
  runNo: number;
  round: number;
  callId: number;
  /** the minting agent's key ("lead" or S1/S2/...) -- the row join's
      fallback discriminator (absent = old replay, reads as "lead") */
  agent?: string;
  /** the PRODUCING batch's address -- the turn entry id the executor's
      events are stamped with (the delegation pump offsets a child's by
      its pass base).  The row join's PRIMARY key: exact for every
      agent and every pass; the (agent, round, callId) triple below is
      the fallback for replays predating the stamp */
  turn?: number;
  title: string;
  url: string;
  netloc: string;
  favicon: string;
  /** result thumbnail (the classic presentations' img_src) -- the rail
      card pins it to the row end like the infobox-side cards do */
  img?: string;
  /** the AUTHORITATIVE lane this [n] came from: a plugin's instant answer
      (no url -- the text is the source) or an engine's entity infobox.
      Absent = an ordinary search result (or a browser/recall mint). */
  kind?: "answer" | "infobox";
  /** the lane entry's position in its call's direct_answers array -- the
      rail card joins back to the full structured payload by it (a stock
      quote draws the whole panel, not just its text line) */
  slot?: number;
  /** the result's search category -- the hook for type-aware cards
      (video duration, torrent filesize, ... the classic presentations) */
  category?: string;
  /** browse read this page in full (the card's read-in-full badge) */
  crawled?: boolean;
  /** the browser MINT -- this [n] was DRIVEN (open / read / a click
      navigation / a popup), not searched: the source card wears the
      agent mark instead of the favicon-glyph fallback */
  browser?: boolean;
  /** the result's snippet from the SearXNG result payload -- the source's
      knowledge-projection body (uncrawled sources stay searchable) */
  content?: string;
  /** recalled from the browser's research memory (the writer-phase
      injection) -- the card's history badge; NOT re-verified this run */
  history?: boolean;
  /** how many PAST runs referenced this url (the cross-session badge;
      0/undefined = new to the corpus) */
  pastRefs?: number;
  /** the engines that reported this result + the relevance score -- the
      card's engines row (the traditional result card's footer) */
  engines?: string[];
  score?: number;
  /** the type-aware meta (video duration / torrent filesize -- the
      classic presentations' tile badge) */
  meta?: string;
  /** the per-type presentation fields the source's own card reads: the
      image tile's resolution, the video's runtime, the file's name/size/
      type -- carried only when the result has them (old records lack
      them; every card degrades to the text anatomy) */
  template?: string;
  metadata?: string;
  tags?: string[];
  views?: string;
  resolution?: string;
  img_format?: string;
  source?: string;
  formats?: Array<{ url?: string; label?: string }>;
  filesize?: string;
  size?: string;
  time?: string;
  length_display?: string;
  length_seconds?: number;
  filename?: string;
  mimetype?: string;
  mtype?: string;
  subtype?: string;
  embedded?: string;
  /** the playable/watchable pieces the classic cards carry: the video
      embed (an iframe player), the audio stream, a torrent's magnet link
      and .torrent file */
  iframe_src?: string;
  audio_src?: string;
  magnetlink?: string;
  torrentfile?: string;
  /** the result's publication date (the paper card's meta line) */
  published_date?: string;
  /** the paper card's fields (science) */
  author?: string;
  authors?: string[];
  editor?: string;
  publisher?: string;
  journal?: string;
  volume?: string;
  number?: string;
  pages?: string;
  doi?: string;
  issn?: string;
  isbn?: string;
  pdf_url?: string;
  html_url?: string;
  comments?: string;
  /** the package card's fields */
  package_name?: string;
  version?: string;
  license_name?: string;
  license_url?: string;
  maintainer?: string;
  popularity?: string;
  homepage?: string;
  source_code_url?: string;
  project_links?: Record<string, string>;
  /** the product card's fields */
  price?: string;
  shipping?: string;
  source_country?: string;
  /** the code card's fields */
  repository?: string;
  code_html?: string;
  /** the torrent / file cards' fields */
  seed?: number;
  leech?: number;
  files?: number;
  abstract_html?: string;
  /** the map card's fields */
  address?: {
    name?: string;
    road?: string;
    house_number?: string;
    postcode?: string;
    locality?: string;
    country?: string;
    country_code?: string;
  };
  map_links?: Array<{ label?: string; url?: string }>;
  data?: Array<{ label?: string; value?: string }>;
  boundingbox?: number[];
  geojson?: unknown;
  latitude?: number;
  longitude?: number;
  /** the key/value card's fields */
  caption?: string;
  key_title?: string;
  value_title?: string;
  kvmap?: Record<string, string | number>;
}

export interface AiSearchRun {
  runNo: number;
  q: string;
  status: "streaming" | "awaiting" | "done" | "error";
  error: string | null;
  /** the run's research timeline in the model's own order */
  steps: AiSearchStep[];
  /** settled synthesis of this run */
  answer: string;
  /** the [n] sources THIS run found (numbering continues across runs) */
  sources: AiSearchSource[];
  /** inline image groups the writer embedded, in fence order -- the
      answer's `{{zjs-gallery:i}}` placeholders index into this array */
  galleries: AiSearchGallery[][];
  /** the zero-research run: the writer answered directly (the research
      box stays empty) */
  direct?: boolean;
  /** follow-up question suggestions generated for this answer */
  related: string[];
  /** the clarify gate's questions while the run waits for the user's
      direction (status "awaiting") */
  ask: { intro: string; questions: AiAskQuestion[] } | null;
  /** the user's answer text after submitClarify ("" = skipped) */
  clarify: string | undefined;
  /** the write phase opened (the write line covers its silence) */
  wrappingUp: boolean;
  /** the write turn's wire entry id (the open(write) event) -- the fold
      stamps it so a reattach mid-write still splits the writer's think
      steps out of the research process record (the open event never
      re-fires on an attach) */
  writeEntry?: number;
  /** client clock when the run's RESEARCH began (reset on clarify
      submit -- the question wait is not research time) */
  startedAt: number;
  /** client clock when the run settled (research duration display) */
  endedAt: number | null;
  /** the depth this run RAN with -- the pill displays it (the truthful
      last-run value), picking a new depth affects the next run */
  mode: AiSearchMode;
  /** the run's BIRTH format (the mode at creation / at the last
      clarify-restart): the direct-answer steer folds `mode` back to the
      birth PLAIN depth (report/deck are formats on the deep tier -- the
      fold strips the format, the tier stands; the model's settled
      set_deliverable row folds it forward, the reader's withdrawal
      folds it back -- both replay-stable) */
  mode0: AiSearchMode;
  /** the user pressed stop: a settled run without an answer is then
      intentional, not a failure (the failed box must not fire) */
  stopped?: boolean;
  /** the transports' finish reason of the run's LAST turn ("stop" |
      "length" | "content_filter" | ... -- the writer's, when a writer
      phase ran); null while unknown */
  finish?: string | null;
  /** the model id the API RESPONSE reported (what the endpoint actually
      ran, not what we asked for); null when the stream carries none */
  model?: string | null;
  /** token usage summed across the run's turns (null = the endpoint
      reported nothing); cached/cache_write are the prompt-cache hit and
      write counts (0 when the endpoint does not break them out);
      research/write/gates are the PER-PHASE split -- the whole flow,
      nothing dark matter */
  usage?: AiUsage | null;
  /** per-entry pure-generation tokens (`close.tok.out`) and generation
      window milliseconds (`close.gen_ms`) for closed lead entries, keyed by
      entry id so the fold is replay-idempotent -- the run footer's tok/s
      divides their sums (generation throughput, excluding tool time/TTFT) */
  genByEntry?: Record<number, { out: number; ms: number }>;
  /** the server's halt explanation carried on settle (stall verdict,
      truncation, transport cut) -- the meta row renders it */
  halt?: string | null;
  /** the machine key naming WHY a guard ended the research early
      (stalled | time_budget | round_budget | loop_detected) -- the
      meta row renders its i18n label; null when the run ended on its
      own */
  haltReason?: string | null;
  /** the WRITER's own thread title (the related fence's title field, or
      the settle-tail's generated fallback) -- the thread_head projection
      adopts it unless the user renamed manually */
  title?: string;
  /** the extractor's concept tags (the LATE `tags` wire event) -- the
      settle writes them into the knowledge projections */
  tags?: string[];
  /** the living task list (the update_plan tool maintains it; the task
      card renders it) -- empty for modes that do not decompose */
  plan: LedgerPlanRow[];
  /** the BELIEF LEDGER's facts (the findings tool's authoritative
      snapshots): what the researcher recorded as established, WITH the
      revision history (superseded/retracted stay visible on the card) --
      the writer received the active list as <findings> */
  findings?: LedgerFact[];
  /** the ledger's gaps partition: the open questions the research still
      owed -- the findings card renders them under the facts */
  gaps?: LedgerGap[];
  /** the macro stage the run is in right now (the wire's ``phase``
      events) -- the PhaseStrip renders it; undefined = no phase events
      (legacy threads) and the strip stays hidden */
  stage?: AiSearchStage;
  /** every stage the run walked, in order -- the run_summary record */
  stages: AiSearchStage[];
  /** the run's DECISION RESULTS (framework gates + model evaluate), one
      entry per decision call -- the rail's decisions card renders them
      with click-through raw answers */
  decisions: AiDecision[];
  /** the user's attached images for THIS question (metadata; `data`
      filled live / by the resume's attachment-table join) */
  attachments?: AiSearchAttachment[];
  /** the REPORT mode's document skeleton (the wire's ``outline``
      snapshot): absent = the single-write answer shape */
  outline?: AiSearchOutline;
  /** the outline-driven run's SLIDE shape (the ``outline`` snapshot's
      ``shape: "deck"``): the document renders as a slide deck instead of
      the report document */
  deck?: boolean;
  /** the report's per-section markdown buffers (the ``section`` deltas,
      keyed by section id -- the document renders them in outline order) */
  sections?: Record<string, string>;
  /** the per-section REASONING buffers (the think-marked ``section``
      deltas): the writer relays each section's working so its pane never
      sits silent, and the document keeps it as the section's retained
      thinking disclosure (folded once the section settles) */
  sectionThink?: Record<string, string>;
  /** the recorded data tables (the ``artifact`` events, keyed by id) */
  artifacts?: Record<number, AiSearchArtifact>;
  /** the interactive session's live mirror (the browse call's
      viewport frames -- img stripped before persisting; null = no
      session or the run replays).  THE LEAD session's frame.  px/py/pk
      = the MODEL POINTER: the viewport-space landing point of the last
      ref-targeted action and its kind (the drawn cursor + click
      ripple). */
  browser: {
    url: string;
    title: string;
    img: string;
    w: number;
    h: number;
    waitLeft?: number;
    px?: number;
    py?: number;
    pk?: string;
    /** the LAST action's visual mark: the touched element's viewport bbox
        [x, y, w, h], the drag endpoint, and the element's OWN name (the
        server ships the vocabulary; the client composes the i18n'd verb
        -- the mirror renders the box + gesture + label so the viewer
        sees WHAT the model did, not just where its cursor rests) */
    box?: number[];
    x2?: number;
    y2?: number;
    name?: string;
    /** the session's IN-SESSION tab strip (index/url/title/active) --
        the rail card and the takeover render it when the session holds
        more than one page; clicking a tab switches the ACTIVE page
        (switch_tab) so the user drives it directly */
    tabs?: Array<{ index: number; url: string; title: string; active: boolean }>;
  } | null;
  /** ALL live browser sessions keyed by session id (v2.1 R3B: the lead
      plus one per delegating subagent -- the rail card's tab strip).
      The lead also rides ``browser`` (the takeover's auto-open watch
      and the old render path). */
  browserSessions?: Record<
    string,
    {
      url: string;
      title: string;
      img: string;
      w: number;
      h: number;
      waitLeft?: number;
      px?: number;
      py?: number;
      pk?: string;
      box?: number[];
      x2?: number;
      y2?: number;
      name?: string;
      tabs?: Array<{ index: number; url: string; title: string; active: boolean }>;
    }
  >;
}

/** The REPORT mode's outline snapshot (the wire's ``outline`` event): the
    document's TOC -- every section's status rides the same snapshot.
    ``failed`` marks a section whose stream died (the gap placeholder
    shipped).  New runs never carry one (the document is a single
    write); the shape survives for stored records' replays. */
interface AiSearchOutlineSection {
  id: string;
  title: string;
  brief?: string;
  status: "pending" | "writing" | "done" | "failed";
}

export interface AiSearchOutline {
  title: string;
  subtitle?: string;
  /** the template the structure was written to (the wire's ``template``
      name, stamped by the server's template gates) -- the output-structure
      card's
      identity face names it once the pick lane closes; undefined = the
      free auto-designed structure (the smart-report / smart-deck picks) */
  template?: string;
  sections: AiSearchOutlineSection[];
}

/** One recorded data table (the ``build_table`` tool's ``artifact``
    event, snapshot-replace per id): the researcher's structured
    evidence with per-row [n] refs resolved against the run's sources. */
export interface AiSearchArtifact {
  id: number;
  title: string;
  columns: string[];
  rows: Array<{ cells: string[]; refs: number[] }>;
  note?: string;
}

/** Calibrated evidence polarity (`for` / `against` from the gate's real
    polarity; `positive` / `negative` are accepted wire aliases that
    `normalizeDecisionView` maps onto `for` / `against`). */
export type DecisionPolarity = "for" | "against" | "neutral";
/** Calibrated gate outcome for one item (`info` / `neutral` wire aliases
    normalize to no status so the UI keeps a neutral fill). */
export type DecisionStatus = "pass" | "warn" | "fail" | "pending";
export type AiDecisionItemKind = "noul" | "choice" | "score" | "count" | "text";

/** One calibrated decision item in a decision view. `normalizeDecisionView`
    always populates `id` and `label`; the optional wire fields mirror the
    backend's structured `view.items` producer so wire payloads and normalized
    view models share one type. */
export interface AiDecisionViewItem {
  id?: string;
  key?: string;
  label?: string;
  claim?: string;
  subject?: string;
  note?: string;
  detail?: string;
  label_key?: string;
  label_params?: Record<string, string | number>;
  label_text?: string;
  kind?: AiDecisionItemKind;
  /** Normalized 0..1 score (noul probability or score / scale_max). Only
      present when a real numeric value exists -- never a fabricated 0. */
  score?: number;
  /** Raw value (noul probability / raw score / choice key / count). */
  value?: number | string;
  chosen?: string;
  probabilities?: Record<string, number>;
  legend?: Record<string, string>;
  scale_max?: number;
  scaleMax?: number;
  count?: number;
  /** Gate threshold 0..1 from real gate config (drives marker position). */
  threshold?: number;
  confidence?: number;
  polarity?: DecisionPolarity | "positive" | "negative";
  status?: DecisionStatus | "info" | "neutral";
  verdict?: string;
  /** Related global source numbers (`ref` is the single-source alias). */
  sources?: number[];
  citations?: number[];
  ref?: number;
}

/** Calibrated decision view consumed by DecisionsCard. */
export interface AiDecisionView {
  items: AiDecisionViewItem[];
  version?: 1;
  /** Real gate outcome word from the producer (never synthesized prose). */
  outcome?: string;
  /** Gate threshold 0..1 shared by the view (when real config provides it). */
  threshold?: number;
  /** "high" | "mixed" | "low" (calibrated score vs threshold) or an explicit
      gate verdict string. Absent when neither score+threshold nor a real
      verdict field exists. */
  verdict?: "high" | "mixed" | "low" | (string & {});
  summary?: string;
  score?: number;
}

/** One decision-model call (loop gates or the model's evaluate tool): the
    question asked, the target it was about, and the RAW answer
    (verdicts + probabilities) for click-through. */
export interface AiDecision {
  purpose: string;
  /** Optional stable identity for open-row tracking across appends. */
  id?: string;
  question?: string;
  target?: string;
  answer?: unknown;
  ms?: number;
  /** Explicit gate threshold (0..1) when the producer stamps it top-level. */
  threshold?: number;
  /** Optional calibrated producer view; legacy entries omit it and fall
      back to answer/record normalization without fabricated thresholds. */
  view?: AiDecisionView;
  /** the judgment's visual evidence (the evaluate tool's image URLs --
      shared + per-question): the decisions card renders the thumbnails so
      a visual verdict shows what was judged */
  images?: string[];
  /** the wire entry verbatim (structured renderers read purpose-specific
      fields off it -- verdicts/citations/counts) */
  record?: Record<string, unknown>;
  /** the name→question-text map the generic verdict renderer labels rows
      with
      (server judgments carry it beside `answers`) */
  record_questions?: Array<{ name?: unknown; instructions?: unknown; why?: unknown }>;
}

/** The wire's LATE_EVENTS: they trail the settle on purpose and must
    still fold on a settled phase -- the fallback suggestions render
    live, memory saves persist, tags/usage park on the run.  The
    SECTION REWRITE tail (outline + section) joins them: a settled
    report's failed section re-streams through the same events, and the
    fold must accept the replacement (the seq guard dedups it against
    any concurrent attach replay). */

/* ---- the search-page result contract the AI source meta is built
    from (the server's macros.html mirror) ---- */

export interface ResultItem {
  template: string;
  url: string;
  title_html: string;
  title_text: string;
  content_html: string;
  content_text: string;
  engines: string[];
  category: string;
  priority: string;
  /** relevance score from the backend: sum of engine weight / position */
  score?: number;

  netloc?: string;
  favicon?: string;
  pretty_url?: string[];
  published_date?: string;
  length_display?: string;
  length_seconds?: number;
  views?: string;
  author?: string;
  metadata?: string;
  img_src?: string;
  thumbnail?: string;
  iframe_src?: string;
  audio_src?: string;

  // images.html
  thumbnail_src?: string;
  resolution?: string;
  img_format?: string;
  source?: string;
  /** humanized string when the engine provides one, raw bytes otherwise */
  filesize?: string | number;
  formats?: Array<{ url: string; label: string }>;

  // torrent.html
  magnetlink?: string;
  torrentfile?: string;
  seed?: number;
  leech?: number;
  files?: number;

  // map.html
  address?: Partial<{
    name: string;
    road: string;
    house_number: string;
    postcode: string;
    locality: string;
    country: string;
    country_code: string;
  }>;
  map_links?: Array<{ label: string; url: string }>;
  data?: Array<{ label: string; value: string }>;
  boundingbox?: number[];
  longitude?: string;
  latitude?: string;
  geojson?: unknown;

  // paper.html
  comments?: string;
  tags?: string[];
  authors?: string[];
  editor?: string;
  publisher?: string;
  journal?: string;
  volume?: string;
  number?: string;
  pages?: string;
  doi?: string;
  issn?: string[];
  isbn?: string[];
  pdf_url?: string;
  html_url?: string;

  // packages.html
  package_name?: string;
  version?: string;
  maintainer?: string;
  popularity?: string;
  license_name?: string;
  license_url?: string;
  homepage?: string;
  source_code_url?: string;
  project_links?: Record<string, string>;

  // code.html
  repository?: string;
  filename?: string;
  code_html?: string;

  // file.html
  abstract_html?: string;
  size?: string;
  time?: string;
  mimetype?: string;
  embedded?: string;
  mtype?: string;
  subtype?: string;

  // keyvalue.html
  caption?: string;
  key_title?: string;
  value_title?: string;
  kvmap?: Record<string, unknown>;

  // products.html
  price?: string;
  shipping?: string;
  source_country?: string;
}

export interface InfoboxData {
  title: string;
  content_html: string;
  img_src: string;
  attributes?: Array<{ label: string; value: string; image_src: string; image_alt: string }>;
  urls?: Array<{ title: string; url: string }>;
  related_topics?: Array<{ name: string; suggestions: string[] }>;
}

/**
 * Data contract between the SearXNG server (searx/templates/zjsearch) and this
 * React application.  Every type mirrors a JSON structure emitted by the
 * Jinja serialization macros in searx/templates/zjsearch/data/macros.html.
 */

// ------------------------------------------------------------------ globals

export interface LocaleInfo {
  tag: string;
  name: string;
  country: string;
  english: string;
  flag: string;
}

/** Per-result AI summary capability (zjsearch_ai): HMAC request token + the
    configured model label.  Absent from globals when the feature is off or
    unconfigured — the results UI hides its chips entirely then. */
export interface AiCapability {
  tk: string;
  model: string;
  /** the interactive session's launch viewport (engine WINDOW) -- the
      takeover's coordinate-math fallback; frames carry their own dims */
  vw?: string;
  vh?: string;
}
