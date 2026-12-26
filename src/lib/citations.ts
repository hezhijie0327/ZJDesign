// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/** Unified, code-safe citation grammar and scanner shared by the chat and AI
 *  surfaces. Pure and dependency-free: never imports from src/ai or src/chat.
 *
 *  One scanner drives every reader and rewriter here. It tracks fenced code
 *  blocks by fence character (backtick vs tilde) and run length (CommonMark:
 *  a closer needs the same character, a run length >= the opening run, and only
 *  trailing spaces/tabs; a backtick fence opener cannot carry backticks in its
 *  info string), skips inline code spans by exact backtick run length, honors
 *  backslash escapes, and skips markdown inline/reference links, images and
 *  reference definitions (`[n](url)`, `[n][ref]`, `![alt](...)`, `[n]: ...`).
 *
 *  ANCHOR / MAP CONTRACT (self-consistent by default):
 *  - A document `map` maps GLOBAL registry numbers -> LOCAL 1-based slots
 *    (as produced by `buildCitationMap`).
 *  - `citeToLinks(text, map)` keeps the visible label as the original token
 *    (`[10](#ref-2)` for global 10 mapped to local 2 -- the label pinned by
 *    the legacy tests), and puts the LOCAL slot in the anchor when mapped
 *    (`#ref-${local}`), or the original number when unmapped (`#ref-${n}`).
 *    Identity maps (`n -> n`) therefore emit identical label and anchor.
 *  - `citedSourceRows(map, sources)` builds the tail rows carrying both `n`
 *    (global) and `local` (slot), in map iteration order. Pairing that array
 *    with the default `sourceByNumber(rows, anchor)` / `sourceByAnchor`
 *    resolves an anchor from `citeToLinks` back to the exact cited row for
 *    BOTH identity and non-identity maps (local slot wins when rows carry
 *    `local`, falling back to `row.n` for global anchors / n-less legacy
 *    positional rows).
 *  - Pass `{ localAnchors: true }` to force `row.local`-only lookup, or
 *    `{ localAnchors: false }` for legacy `row.n` lookup (the exact legacy
 *    `ai/citations.ts` `sourceByNumber` contract).
 *
 *  ADAPTER NOTES (mapping old callers without changing this module):
 *  - `chat/linkifyCitations.ts`:
 *      linkifyCitations(markdown, citations)
 *    -> `libLinkifyCitations(markdown)` (or pass `citations` as the 2nd arg:
 *    an empty array / undefined returns `markdown` untouched, matching chat).
 *  - `ai/citations.ts` `citeToLinks(text, map)`:
 *      lib `citeToLinks` is output-compatible for citations, stars, fullwidth
 *      commas and rule IDs (`[META-04]` -> `` `[META-04]` `` outside code and
 *      links). It intentionally leaves rule IDs inside markdown links alone
 *      (legacy corrupted `[META-04](url)`).
 *  - `ai/citations.ts` `renumberCitations(text, map, linkAnchor?)`:
 *      pass `linkAnchor` (string) as the 3rd arg, or `{ linkAnchor }`; pass
 *      `{ anchorPrefix: "#ref-" }` for per-number local anchors instead.
 *  - `ai/citations.ts` `sourceByNumber` legacy export:
 *      wrap `sourceByAnchor(rows, n, { localAnchors: false })` to keep strict
 *      global `row.n` resolution even on rows that also carry `local`. */

/** Legacy-compatible global patterns for external callers (matchAll /
 *  replace). Internal scanning uses non-shared sticky matchers below, so
 *  `lastIndex` on these exports never affects this module. */
export const CITATION_RE = /\[((?:\d+|\*)(?:\s*[,\uFF0C]\s*(?:\d+|\*))*)\]/g;

/** Framework rule IDs (`[META-04]`, `[RULE-CCM-02]`). The hyphen segment is
 *  required, which keeps bare `[ABC]` reference marks and lowercase words
 *  out; numeric citations can never match it either. */
export const RULE_ID_RE = /\[([A-Z][A-Z0-9]*(?:-[A-Z0-9]+)+)\]/g;

/** global registry n -> document-local [1..N], insertion order =
 *  first-citation order. */
export type CitationMap = Map<number, number>;

/** Accepted map inputs: a Map / ReadonlyMap or a plain numeric-keyed record. */
export type CitationMapInput = ReadonlyMap<number, number> | Readonly<Record<number, number>>;

export interface CitationScanOptions {
  /** Match `*` members inside groups (`[*]`, `[1, *]`). Default: true (superset). */
  includeStars?: boolean;
  /** Match fullwidth comma U+FF0C as a separator besides `,`. Default: true (superset). */
  includeFullwidthComma?: boolean;
}

export interface CitationToken {
  /** Numeric members as integers, in source order (empty for bare `[*]`). */
  nums: number[];
  /** Numeric member strings as written, in source order (e.g. ["01", "2"]). */
  rawNums: string[];
  /** All member strings (digits and `*`) trimmed, in exact source order. */
  tokens: string[];
  /** Count of `*` members in the group. */
  stars: number;
  /** True when the group contains at least one `*` member. */
  star: boolean;
  /** Exact matched substring from the input (e.g. `"[1, *]"`). */
  raw: string;
  /** Inclusive character offset of the group in the FULL input `text`. */
  start: number;
  /** Exclusive character offset of the group in the FULL input `text`. */
  end: number;
}

/** Return the replacement string for a matched citation group, or `token.raw`
 *  to leave it unchanged. Called outside code fences, inline code spans,
 *  backslash escapes and markdown link/image/reference syntax. */
export type CitationTransform = (token: CitationToken) => string;

export interface CiteToLinksOptions extends CitationScanOptions {
  /** Literal href prefix before the anchor number. Default: `"#ref-"`. */
  anchorPrefix?: string;
  /** Turn bare rule IDs like `[META-04]` into inline-code badges outside code
   *  and links (legacy AI `citeToLinks` behavior). Default: true. */
  ruleIdBadges?: boolean;
}

export interface RenumberCitationsOptions extends CitationScanOptions {
  /** When set, each MAPPED number becomes `[${local}](${anchorPrefix}${local})`
   *  (e.g. `anchorPrefix: "#ref-"` -> `[1](#ref-1)`). Default: plain `[${local}]`. */
  anchorPrefix?: string;
  /** Shared tail-heading slug (with or without leading `#`): every MAPPED
   *  number links to that one heading (`[1](#sources)`). Takes precedence over
   *  `anchorPrefix`. Unmapped numbers and stars never gain links. */
  linkAnchor?: string;
}

export interface SourceAnchorOptions {
  /** true: resolve ONLY by `row.local`; false: resolve by `row.n` (legacy
   *  `sourceByNumber`); omitted (default): `row.local` first (when rows carry
   *  `local`), then `row.n`, then positional fallback for n-less rows. */
  localAnchors?: boolean;
}

// Fences: char + run length tracked separately for open and close.
const FENCE_OPEN_RE = /^ {0,3}(`{3,}|~{3,})([^\r\n]*)\r?$/;
const FENCE_CLOSE_RE = /^ {0,3}(`{3,}|~{3,})[ \t]*\r?$/;

// Sticky citation group matchers selected by (includeStars, includeFullwidthComma).
const GROUP_STAR_FW_RE = /\[((?:\d+|\*)(?:\s*[,\uFF0C]\s*(?:\d+|\*))*)\]/y;
const GROUP_STAR_ASCII_RE = /\[((?:\d+|\*)(?:\s*,\s*(?:\d+|\*))*)\]/y;
const GROUP_NUM_FW_RE = /\[(\d+(?:\s*[,\uFF0C]\s*\d+)*)\]/y;
const GROUP_NUM_ASCII_RE = /\[(\d+(?:\s*,\s*\d+)*)\]/y;

const SEP_FW_RE = /\s*[,\uFF0C]\s*/;
const SEP_ASCII_RE = /\s*,\s*/;
const DIGITS_RE = /^\d+$/;
/** Inner text of a pure numeric citation group (`13`, `13, 14` -- fullwidth
 *  comma only in the fullwidth grammar), used to tell an adjacent citation
 *  `[13][32]` apart from a `[label][ref]` reference-style link. */
const NUM_GROUP_INNER_FW_RE = /^\d+(?:\s*[,\uFF0C]\s*\d+)*$/;
const NUM_GROUP_INNER_ASCII_RE = /^\d+(?:\s*,\s*\d+)*$/;
const RULE_ID_AT_RE = /\[([A-Z][A-Z0-9]*(?:-[A-Z0-9]+)+)\]/y;

const BACKTICK = 96;

interface WalkHandlers {
  onCitation?: (token: CitationToken) => string;
  onRuleId?: (raw: string, id: string) => string;
}

function groupRegexFor(stars: boolean, fullwidth: boolean): RegExp {
  if (stars) return fullwidth ? GROUP_STAR_FW_RE : GROUP_STAR_ASCII_RE;
  return fullwidth ? GROUP_NUM_FW_RE : GROUP_NUM_ASCII_RE;
}

/** Find the index just past the closing backtick run of exact length `run`
 *  at or after `from`, or -1 when the inline code span never closes. */
function findBacktickSpanEnd(line: string, from: number, run: number): number {
  let j = from;
  while (j < line.length) {
    if (line.charCodeAt(j) === BACKTICK) {
      let end = j;
      while (end < line.length && line.charCodeAt(end) === BACKTICK) end++;
      if (end - j === run) return end;
      j = end;
    } else {
      j++;
    }
  }
  return -1;
}

/** Index of the `]` matching `line[openIdx] === "["` on this line (escape- and
 *  nesting-aware), or -1 when unclosed on this line. */
function findClosingBracket(line: string, openIdx: number): number {
  let depth = 0;
  let j = openIdx;
  while (j < line.length) {
    const ch = line.charAt(j);
    if (ch === "\\") {
      j += 2;
      continue;
    }
    if (ch === "[") {
      depth++;
    } else if (ch === "]") {
      depth--;
      if (depth === 0) return j;
    }
    j++;
  }
  return -1;
}

/** Index just past the `)` matching `line[openIdx] === "("` on this line
 *  (escape- and nesting-aware), or -1 when unclosed on this line. */
function skipParenSpan(line: string, openIdx: number): number {
  let depth = 0;
  let j = openIdx;
  while (j < line.length) {
    const ch = line.charAt(j);
    if (ch === "\\") {
      j += 2;
      continue;
    }
    if (ch === "(") {
      depth++;
    } else if (ch === ")") {
      depth--;
      if (depth === 0) return j + 1;
    }
    j++;
  }
  return -1;
}

function lookupLocal(map: CitationMapInput | undefined, globalN: number): number | undefined {
  if (!map) return undefined;
  let value: number | undefined;
  if (typeof (map as ReadonlyMap<number, number>).get === "function") {
    value = (map as ReadonlyMap<number, number>).get(globalN);
  } else {
    const record = map as Readonly<Record<number, number>>;
    if (Object.hasOwn(record, globalN)) {
      value = record[globalN];
    }
  }
  return typeof value === "number" && Number.isInteger(value) && value > 0 ? value : undefined;
}

function mapEntries(map: CitationMapInput): Array<[number, number]> {
  if (typeof (map as ReadonlyMap<number, number>).entries === "function") {
    return [...(map as ReadonlyMap<number, number>).entries()];
  }
  const out: Array<[number, number]> = [];
  for (const key of Object.keys(map)) {
    const globalN = Number.parseInt(key, 10);
    const value = (map as Readonly<Record<number, number>>)[globalN];
    if (typeof value === "number") out.push([globalN, value]);
  }
  return out;
}

function scanLine(
  line: string,
  lineStart: number,
  groupRe: RegExp,
  fullwidth: boolean,
  handlers: WalkHandlers,
): string {
  let out = "";
  let i = 0;
  const sepRe = fullwidth ? SEP_FW_RE : SEP_ASCII_RE;
  while (i < line.length) {
    const ch = line.charAt(i);
    if (ch === "\\") {
      // Backslash escape: copy the backslash and the escaped character verbatim.
      out += line.slice(i, i + 2);
      i = Math.min(line.length, i + 2);
      continue;
    }
    if (ch.charCodeAt(0) === BACKTICK) {
      let runEnd = i;
      while (runEnd < line.length && line.charCodeAt(runEnd) === BACKTICK) runEnd++;
      const run = runEnd - i;
      const spanEnd = findBacktickSpanEnd(line, runEnd, run);
      if (spanEnd !== -1) {
        out += line.slice(i, spanEnd);
        i = spanEnd;
      } else {
        // Unclosed code span: leave the rest of the line verbatim (chat parity
        // and safe streaming mid-code-span behavior).
        out += line.slice(i);
        i = line.length;
      }
      continue;
    }
    if (ch === "!" && line.charAt(i + 1) === "[") {
      const closeIdx = findClosingBracket(line, i + 1);
      if (closeIdx !== -1) {
        let end = closeIdx + 1;
        if (line.charAt(end) === "(") {
          const parenEnd = skipParenSpan(line, end);
          if (parenEnd !== -1) end = parenEnd;
        } else if (line.charAt(end) === "[") {
          const refEnd = findClosingBracket(line, end);
          if (refEnd !== -1) end = refEnd + 1;
        }
        out += line.slice(i, end);
        i = end;
        continue;
      }
    }
    if (ch === "[") {
      const closeIdx = findClosingBracket(line, i);
      if (closeIdx !== -1) {
        const after = closeIdx + 1;
        const nextChar = line.charAt(after);
        if (nextChar === "(") {
          // Existing inline link: skip label and destination verbatim.
          const parenEnd = skipParenSpan(line, after);
          const end = parenEnd !== -1 ? parenEnd : after;
          out += line.slice(i, end);
          i = end;
          continue;
        }
        if (nextChar === "[") {
          const refEnd = findClosingBracket(line, after);
          // Adjacent numeric citations (`[13][32]`, `[1,2][3]`) are citation
          // runs, NOT a `[label][ref]` reference link: fall through to the
          // group scanner so this bracket converts and the next iteration
          // handles the bracket after it.  Non-numeric labels/refs (`[foo][1]`,
          // `[1][ref]`) and collapsed `[1][]` keep the link protection.
          const innerRe = fullwidth ? NUM_GROUP_INNER_FW_RE : NUM_GROUP_INNER_ASCII_RE;
          const isAdjacentCitations =
            refEnd !== -1 && innerRe.test(line.slice(i + 1, closeIdx)) && innerRe.test(line.slice(after + 1, refEnd));
          if (!isAdjacentCitations) {
            const end = refEnd !== -1 ? refEnd + 1 : after;
            out += line.slice(i, end);
            i = end;
            continue;
          }
        }
        if (nextChar === ":") {
          // Reference definition `[n]: ...`: leave the bracketed label alone.
          out += line.slice(i, after);
          i = after;
          continue;
        }
      }
      if (line.charAt(i - 1) !== "!") {
        groupRe.lastIndex = i;
        const match = groupRe.exec(line);
        if (match) {
          const inner = match[1] ?? "";
          const raw = match[0];
          const tokens = inner.split(sepRe);
          const rawNums = tokens.filter((token) => DIGITS_RE.test(token));
          const stars = tokens.length - rawNums.length;
          const token: CitationToken = {
            nums: rawNums.map((num) => Number.parseInt(num, 10)),
            rawNums,
            tokens,
            stars,
            star: stars > 0,
            raw,
            start: lineStart + i,
            end: lineStart + i + raw.length,
          };
          out += handlers.onCitation ? handlers.onCitation(token) : raw;
          i += raw.length;
          continue;
        }
        if (handlers.onRuleId) {
          RULE_ID_AT_RE.lastIndex = i;
          const ruleMatch = RULE_ID_AT_RE.exec(line);
          if (ruleMatch) {
            const id = ruleMatch[1] ?? "";
            out += handlers.onRuleId(ruleMatch[0], id);
            i += ruleMatch[0].length;
            continue;
          }
        }
      }
    }
    out += ch;
    i++;
  }
  return out;
}

function walkText(text: string, options: CitationScanOptions | undefined, handlers: WalkHandlers): string {
  if (!text) return text;
  const fullwidth = options?.includeFullwidthComma ?? true;
  const stars = options?.includeStars ?? true;
  const groupRe = groupRegexFor(stars, fullwidth);
  const lines = text.split("\n");
  let fenceChar = "";
  let fenceLen = 0;
  let lineStart = 0;
  for (let idx = 0; idx < lines.length; idx++) {
    const line = lines[idx] ?? "";
    if (fenceLen > 0) {
      const closeMatch = FENCE_CLOSE_RE.exec(line);
      const run = closeMatch?.[1] ?? "";
      if (run && run.charAt(0) === fenceChar && run.length >= fenceLen) {
        fenceChar = "";
        fenceLen = 0;
      }
    } else {
      const openMatch = FENCE_OPEN_RE.exec(line);
      const openRun = openMatch?.[1] ?? "";
      const openRest = openMatch?.[2] ?? "";
      // CommonMark backtick fences cannot carry backticks in their info string.
      if (openRun && !(openRun.charAt(0) === "`" && openRest.includes("`"))) {
        fenceChar = openRun.charAt(0);
        fenceLen = openRun.length;
      } else {
        lines[idx] = scanLine(line, lineStart, groupRe, fullwidth, handlers);
      }
    }
    lineStart += line.length + 1;
  }
  return lines.join("\n");
}

/** Core line/fence/code/link-safe citation group scanner.
 *
 *  Calls `transform` once per matched citation group outside fenced code
 *  blocks, inline code spans, backslash escapes, markdown links/images and
 *  reference definitions. Offsets `token.start` / `token.end` index into the
 *  original `text`. Line endings (`\n` vs `\r\n`) are preserved verbatim.
 *
 *  Grammar defaults to the superset: stars (`[*]`, `[1, *]`) and fullwidth
 *  comma (`\uFF0C`) enabled; override via `options`. Note `[*]` matches when
 *  `includeStars` is on with `nums: []`, `stars: 1` -- return `token.raw` to
 *  keep it literal. */
export function mapCitationTokens(text: string, transform: CitationTransform, options?: CitationScanOptions): string {
  return walkText(text, options, { onCitation: transform });
}

/** Chat-compatible linkifier: bare numeric citations (`[1]`, `[1, 2]`) become
 *  adjacent markdown links `[1](#cite-1)[2](#cite-2)` (duplicate numbers in a
 *  group deduped in first-seen order, strings preserved verbatim).
 *
 *  Defaults to chat's grammar (`includeStars: false`, `includeFullwidthComma:
 *  false`) so chat callers get a 1:1 drop-in replacement on every
 *  chat-supported input (plus stricter `[n][ref]` and link/image skipping).
 *  Pass `options` to opt into stars / fullwidth commas.
 *
 *  Like chat's helper, passing a citations array as the second argument
 *  gates linkification on a non-empty array (an empty array returns `text`
 *  untouched); `linkifyCitations(text)` linkifies unconditionally. */
export function linkifyCitations(text: string, options?: CitationScanOptions): string;
export function linkifyCitations(text: string, citations?: readonly unknown[]): string;
export function linkifyCitations(text: string, optionsOrCitations?: CitationScanOptions | readonly unknown[]): string {
  if (Array.isArray(optionsOrCitations)) {
    if (optionsOrCitations.length === 0 || !text) return text;
    return linkifyChatText(text, undefined);
  }
  const options = optionsOrCitations as CitationScanOptions | undefined;
  return linkifyChatText(text, options);
}

function linkifyChatText(text: string, options?: CitationScanOptions): string {
  const includeStars = options?.includeStars ?? false;
  const includeFullwidthComma = options?.includeFullwidthComma ?? false;
  return mapCitationTokens(
    text,
    (token) => {
      if (token.rawNums.length === 0) return token.raw;
      const seen = new Set<string>();
      const links: string[] = [];
      for (const raw of token.rawNums) {
        if (seen.has(raw)) continue;
        seen.add(raw);
        links.push(`[${raw}](#cite-${raw})`);
      }
      return `${links.join("")}${"[*]".repeat(token.stars)}`;
    },
    { includeStars, includeFullwidthComma },
  );
}

/** AI-compatible linkifier: each numeric member of a citation group becomes an
 *  adjacent markdown link with its label kept as written (`[10](#ref-2)`), the
 *  href anchor using the LOCAL slot when `map` maps the global number and the
 *  original token otherwise. Numbers in a group are NOT deduped (AI parity:
 *  `[3, 1]` -> `[3](#ref-3)[1](#ref-1)`); `*` members are appended after the
 *  links as literal `[*]` tokens and bare `[*]` stays literal. Unmapped
 *  numbers still link to `#ref-${n}` (legacy compatibility).
 *  Bare framework rule IDs (`[META-04]`) become `` `[META-04]` `` inline-code
 *  badges outside code, escapes and markdown links (disable with
 *  `ruleIdBadges: false`). Grammar defaults to stars + fullwidth comma on. */
export function citeToLinks(text: string, map?: CitationMapInput, options?: CiteToLinksOptions): string {
  const anchorPrefix = options?.anchorPrefix ?? "#ref-";
  const ruleIdBadges = options?.ruleIdBadges ?? true;
  return walkText(
    text,
    { includeStars: options?.includeStars ?? true, includeFullwidthComma: options?.includeFullwidthComma ?? true },
    {
      onCitation: (token) => {
        if (token.rawNums.length === 0) return token.raw;
        const links = token.rawNums
          .map((raw) => {
            const local = lookupLocal(map, Number.parseInt(raw, 10));
            return `[${raw}](${anchorPrefix}${local !== undefined ? local : raw})`;
          })
          .join("");
        return `${links}${"[*]".repeat(token.stars)}`;
      },
      onRuleId: ruleIdBadges ? (_raw, id) => `\`[${id}]\`` : undefined,
    },
  );
}

/** Code-safe plain-text renumbering for exports whose body must read the same
 *  local numbers as its tail. Each member token is rewritten independently
 *  and joined adjacently without commas (legacy AI parity: `[123,*]` ->
 *  `[1][*]`, `[1, 2]` -> `[1][2]`):
 *  - mapped number -> `[${local}]`, or `[${local}](#${linkAnchor})` when
 *    `linkAnchor` is given, or `[${local}](${anchorPrefix}${local})` when
 *    `anchorPrefix` is given;
 *  - unmapped number -> `[${raw}]` (never linked);
 *  - `*` -> `[*]`.
 *  A string third argument is treated as legacy `linkAnchor` so legacy
 *  `renumberCitations(text, map, linkAnchor)` callers delegate directly.
 *  Rule IDs pass through as plain text (never badged). */
export function renumberCitations(
  text: string,
  map: CitationMapInput,
  options?: RenumberCitationsOptions | string,
): string {
  const opts: RenumberCitationsOptions = typeof options === "string" ? { linkAnchor: options } : (options ?? {});
  return mapCitationTokens(
    text,
    (token) =>
      token.tokens
        .map((member) => {
          if (!DIGITS_RE.test(member)) return "[*]";
          const local = lookupLocal(map, Number.parseInt(member, 10));
          if (local === undefined) return `[${member}]`;
          if (opts.linkAnchor !== undefined) {
            const slug = opts.linkAnchor.startsWith("#") ? opts.linkAnchor.slice(1) : opts.linkAnchor;
            return `[${local}](#${slug})`;
          }
          if (opts.anchorPrefix !== undefined) {
            return `[${local}](${opts.anchorPrefix}${local})`;
          }
          return `[${local}]`;
        })
        .join(""),
    { includeStars: opts.includeStars ?? true, includeFullwidthComma: opts.includeFullwidthComma ?? true },
  );
}

/** Sorted, deduped, positive citation numbers appearing in prose (outside
 *  code, links, escapes and images). Stars are ignored; `0` is ignored.
 *  Grammar defaults to superset (stars + fullwidth comma). */
export function extractCitedNumbers(text: string, options?: CitationScanOptions): number[] {
  const out = new Set<number>();
  mapCitationTokens(
    text,
    (token) => {
      for (const n of token.nums) {
        if (Number.isInteger(n) && n > 0) out.add(n);
      }
      return token.raw;
    },
    options,
  );
  return [...out].sort((a, b) => a - b);
}

/** Alias of `extractCitedNumbers` for callers preferring a short name. */
export function citedNumbers(text: string, options?: CitationScanOptions): number[] {
  return extractCitedNumbers(text, options);
}

/** Drop-in replacement for `ai/citations.ts` `citedSourceNumbers` (sorted,
 *  deduped positive numbers, fullwidth comma + star grammar, code-safe). */
export function citedSourceNumbers(answer: string): number[] {
  return extractCitedNumbers(answer);
}

/** The document's citation map over `texts` IN READING ORDER: each distinct
 *  positive cited number gets its first-citation slot `1..N` (`Map`
 *  insertion order). `knownNs` (the run's source registry) keeps phantom
 *  citations out of the numbering. Code/fence/link/escape-safe; each text in
 *  `texts` is scanned as its own block context. */
export function buildCitationMap(texts: string[], knownNs?: ReadonlySet<number>): CitationMap {
  const map: CitationMap = new Map();
  for (const text of texts) {
    mapCitationTokens(text, (token) => {
      for (const raw of token.rawNums) {
        const n = Number.parseInt(raw, 10);
        if (Number.isInteger(n) && n > 0 && !map.has(n) && (!knownNs || knownNs.has(n))) {
          map.set(n, map.size + 1);
        }
      }
      return token.raw;
    });
  }
  return map;
}

/** The cited globals in first-citation order (slot k = local [k]). */
export function citedOrder(map: CitationMapInput): number[] {
  return mapEntries(map).map(([globalN]) => globalN);
}

/** Resolve a citation's source by an anchor number extracted from a `#ref-X`
 *  (or custom `anchorPrefix`) href.
 *  - `localAnchors: true`: match `row.local === anchorNumber` only.
 *  - `localAnchors: false`: match `row.n === anchorNumber`, falling back to
 *    `rows[anchorNumber - 1]` ONLY when no row carries an integer `n` or
 *    `local` (legacy n-less arrays).
 *  - omitted (default auto): match `row.local` first when any row carries an
 *    integer `local` (local tail rows from `citedSourceRows`), then `row.n`,
 *    then legacy positional fallback for rows with neither. Non-positive or
 *    fractional anchors always return `undefined`. */
export function sourceByAnchor<C extends { n?: number; local?: number }>(
  rows: readonly C[],
  anchorNumber: number,
  options?: SourceAnchorOptions,
): C | undefined {
  if (!Number.isInteger(anchorNumber) || anchorNumber <= 0) return undefined;
  const mode = options?.localAnchors;
  const hasLocal = rows.some((row) => Boolean(row) && Number.isInteger(row.local));
  const hasExplicit = rows.some((row) => Boolean(row) && Number.isInteger(row.n));

  if (mode === true) {
    return rows.find((row) => Boolean(row) && row.local === anchorNumber);
  }
  if (mode === false) {
    const byN = rows.find((row) => Boolean(row) && row.n === anchorNumber);
    if (byN) return byN;
    if (hasExplicit || hasLocal) return undefined;
    return rows[anchorNumber - 1];
  }
  if (hasLocal) {
    const byLocal = rows.find((row) => Boolean(row) && row.local === anchorNumber);
    if (byLocal) return byLocal;
  }
  const byN = rows.find((row) => Boolean(row) && row.n === anchorNumber);
  if (byN) return byN;
  if (hasExplicit || hasLocal) return undefined;
  return rows[anchorNumber - 1];
}

/** Default `citeToLinks` partner for anchor numbers: resolves by `row.local`
 *  first when rows carry `local` (so local anchors from `citeToLinks` round-trip
 *  against `citedSourceRows` output), then by `row.n` (plain global arrays),
 *  with legacy positional fallback for n-less rows. Pass `{ localAnchors: false }`
 *  for strict global `row.n` semantics. */
export function sourceByNumber<C extends { n?: number; local?: number }>(
  rows: readonly C[],
  n: number,
  options?: SourceAnchorOptions,
): C | undefined {
  return sourceByAnchor(rows, n, options);
}

/** The cited rows in `map` iteration order (first-citation order for maps from
 *  `buildCitationMap`), each carrying its `local` label and resolved by
 *  explicit global `row.n` (positional fallback only for n-less arrays).
 *  Structural typing only -- `ai` passes its own `AiSourceMeta` rows cleanly. */
export function citedSourceRows<C extends { n?: number }>(
  map: CitationMapInput,
  rows: readonly C[],
): Array<C & { local: number }> {
  const out: Array<C & { local: number }> = [];
  for (const [globalN, local] of mapEntries(map)) {
    if (!Number.isInteger(local) || local <= 0) continue;
    const row = sourceByAnchor(rows, globalN, { localAnchors: false });
    if (row) {
      out.push({ ...row, local });
    }
  }
  return out;
}

/** Extract the surrounding claim text before a citation marker element
 *  (last 200 chars of its nearest block ancestor, for chat citation open). */
export function citationClaimContext(el: HTMLElement): string | undefined {
  try {
    const host = el.closest("p, li, blockquote, td, h1, h2, h3");
    if (!host) return undefined;
    const range = el.ownerDocument.createRange();
    range.selectNodeContents(host);
    range.setEndBefore(el);
    const before = range.toString();
    return before ? before.slice(-200) : undefined;
  } catch {
    return undefined;
  }
}
