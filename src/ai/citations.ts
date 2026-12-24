// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/** The AI answers' citation grammar, one home for every reader of it:
    `[n]` / `[n,m]` chips (and the literal `[*]` = common knowledge),
    parsed and rewritten OUTSIDE code -- fenced blocks and inline spans
    hold array indexes, not citations.  Lives in lib so both the
    features/ renderers AND lib-level consumers (the thread store's
    cited-flag bookkeeping) share one parser.

    THE DOCUMENT-LOCAL RENUMBERING: the [n] in stored text are the run's
    GLOBAL registry numbers (minted at gather time -- a deep run cites
    [792]), which is plumbing no reader should see.  A self-contained
    DOCUMENT (report, answer, their print tails and markdown exports)
    renumbers its citations [1..N] in FIRST-CITATION order -- the human-
    report convention -- via `buildCitationMap` + the map-taking
    `citeToLinks`; the tail rows come from `citedSourceRows` in the SAME
    order, so body and the Sources tail always agree.  The stored event log keeps
    global numbers (replays, the continue contract and the rail's #n
    cards are untouched); the map is a render-time view, and the
    local→global translation is the call site's one lambda
    (`citedOrder(map)[local - 1]`). */

/** `[n]` / `[n,m]` chips and the literal `[*]` common-knowledge marker --
    a group may MIX numbers with the star (`[123,*]`, `[361,366,*]`): the
    numbers still render as citation chips, the star rides along literal. */
export const CITATION_RE = /\[((?:\d+|\*)(?:\s*[,，]\s*(?:\d+|\*))*)\]/g;

/** Attachment framework rule IDs ([META-04], [RULE-CCM-02]) -- the
    writer cites them verbatim beside their claims (synth.py teaches
    exactly this).  Not sources: they render as code-style badges, join
    no tail list and take no click.  The hyphen segment requirement
    keeps bare [ABC] reference-style marks out. */
export const RULE_ID_RE = /\[([A-Z][A-Z0-9]*(?:-[A-Z0-9]+)+)\]/g;

/** global registry n -> document-local [1..N], insertion order =
    first-citation order. */
export type CitationMap = Map<number, number>;

/** The source numbers actually cited in a settled answer.  1-based;
    sorted, deduped. */
export function citedSourceNumbers(answer: string): number[] {
  const out = new Set<number>();
  let inFence = false;
  for (const line of answer.split("\n")) {
    if (/^\s*(?:```|~~~)/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) {
      continue;
    }
    for (const part of line.split(/(`[^`]*`)/)) {
      if (part.startsWith("`")) {
        continue;
      }
      for (const match of part.matchAll(CITATION_RE)) {
        const group = match[1];
        if (!group) {
          continue; // [*] — common knowledge, no source behind it
        }
        for (const n of group.split(/\s*[,，]\s*/)) {
          const num = Number.parseInt(n, 10);
          if (Number.isInteger(num) && num > 0) {
            out.add(num);
          }
        }
      }
    }
  }
  return [...out].sort((a, b) => a - b);
}

/** The document's citation map over the texts IN READING ORDER (a
    report's summary-then-sections, an answer's single body): each
    distinct [n] gets its first-citation slot.  `knownNs` (the run's
    source registry) keeps phantom citations OUT of the numbering -- an
    [n] with no source behind it stays untouched and joins no tail.
    Fence/code-aware, like every reader of the grammar. */
export function buildCitationMap(texts: string[], knownNs?: ReadonlySet<number>): CitationMap {
  const map: CitationMap = new Map();
  let inFence = false;
  for (const text of texts) {
    for (const line of text.split("\n")) {
      if (/^\s*(?:```|~~~)/.test(line)) {
        inFence = !inFence;
        continue;
      }
      if (inFence) {
        continue;
      }
      for (const part of line.split(/(`[^`]*`)/)) {
        if (part.startsWith("`")) {
          continue;
        }
        for (const match of part.matchAll(CITATION_RE)) {
          const group = match[1];
          if (!group) {
            continue;
          }
          for (const n of group.split(/\s*[,，]\s*/)) {
            const num = Number.parseInt(n, 10);
            if (Number.isInteger(num) && num > 0 && !map.has(num) && (!knownNs || knownNs.has(num))) {
              map.set(num, map.size + 1);
            }
          }
        }
      }
    }
  }
  return map;
}

/** The cited globals in first-citation order (slot k = local [k]). */
export function citedOrder(map: CitationMap): number[] {
  return [...map.keys()];
}

/** The cited rows in first-citation order, each carrying its local
    label -- the document tail's own data (print, markdown exports, the
    inspector's Sources card).  Rows resolve by explicit `n` via
    `sourceByNumber` (positional fallback ONLY for legacy n-less arrays);
    an unmatched slot drops. */
export function citedSourceRows<C extends { n?: number }>(map: CitationMap, rows: C[]): Array<C & { local: number }> {
  const out: Array<C & { local: number }> = [];
  for (const [globalN, local] of map) {
    const row = sourceByNumber(rows, globalN);
    if (row) {
      out.push({ ...row, local });
    }
  }
  return out;
}

/** Resolve a citation's source by its EXPLICIT number `n` (`row.n === n`),
    never by array position when sources carry numbers: citations may skip
    numbers (`[3]` with sources `[1, 3]`) or `meta` may be shuffled/filtered.
    Legacy n-less `AiSourceMeta` arrays (classic overview) keep their
    1-based positional contract (`rows[n - 1]`). Non-positive or fractional
    `n` and phantom numbers in numbered arrays resolve to `undefined`. */
export function sourceByNumber<C extends { n?: number }>(rows: readonly C[], n: number): C | undefined {
  if (!Number.isInteger(n) || n <= 0) {
    return undefined;
  }
  const explicit = rows.find((row) => row && row.n === n);
  if (explicit) {
    return explicit;
  }
  if (rows.some((row) => Boolean(row) && Number.isInteger(row.n))) {
    return undefined;
  }
  return rows[n - 1];
}

/** One [n] / [n,m] match -> `#ref-n` markdown links; `[*]` stays literal
    text.  A MULTI-number group becomes ONE link with a `#refs-a.b` anchor
    (the renderer's group branch merges the members into a single pill
    whose hover panel lists every source -- the adjacent [1][2][3] chip
    cluster read as noise and pushed the prose apart); singles keep the
    plain `#ref-n` shape.  With a document map the LINK text is the local
    label while the anchor keeps the local slot (the renderer's
    positional meta contract), so hover previews and clicks keep working
    unchanged; an unmapped number passes through verbatim.  A group
    MIXING a star with numbers (`[123,*]`, `[361,366,*]`) links the numeric
    members and carries the star as a literal `[*]` right after the chip;
    a bare `[*]` stays literal. */
function rewriteCitation(match: string, group: string | undefined, map?: CitationMap): string {
  if (!group) {
    return match;
  }
  const tokens = group.split(/\s*[,，]\s*/);
  const nums = tokens.filter((token) => /^\d+$/.test(token));
  const stars = tokens.filter((token) => token === "*").length;
  if (nums.length === 0) {
    return match;
  }
  const resolve = (n: string) => {
    if (map) {
      const local = map.get(Number.parseInt(n, 10));
      if (local) {
        return String(local);
      }
    }
    return n;
  };
  const link =
    nums.length > 1
      ? `[${nums.map(resolve).join(",")}](#refs-${nums.map(resolve).join(".")})`
      : `[${nums[0]}](#ref-${resolve(nums[0] ?? "")})`;
  return `${link}${"[*]".repeat(stars)}`;
}

/** Rewrite [n] / [n,m] citations into `#ref-n` links that the markdown `a`
    override renders as citation chips -- OUTSIDE code: the rewrite runs on
    the raw markdown, so fenced blocks and inline spans must pass through
    untouched (a `[1]` in a code example is an array index, not a source).
    With a document map the chips read the LOCAL numbers (see the module
    head).  Framework rule IDs ([META-04]) become inline-code badges --
    deliberate marks, not broken citations.  Shared by the AI Overview,
    the AI Search synthesis renderer and the report/deck documents. */
export function citeToLinks(text: string, map?: CitationMap): string {
  let inFence = false;
  return text
    .split("\n")
    .map((line) => {
      if (/^\s*(?:```|~~~)/.test(line)) {
        inFence = !inFence;
        return line;
      }
      if (inFence) {
        return line;
      }
      return line
        .split(/(`[^`]*`)/)
        .map((part, index) => {
          if (index % 2 === 1) {
            return part;
          }
          return part
            .replace(CITATION_RE, (match, group) => rewriteCitation(match, group, map))
            .replace(RULE_ID_RE, "`[$1]`");
        })
        .join("");
    })
    .join("\n");
}

/** The plain-text renumbering for exports whose body must read the same
    numbers as its tail (the markdown copy keeps the raw [n] shape, no
    links).  With ``linkAnchor`` the renumbered tokens become links to
    that anchor (the tail heading's slug) -- a body cite jumps to the
    source list in any markdown renderer that generates heading anchors
    (GitHub, VS Code, Typora); renderers without anchors still render
    the plain [n] label.  Unmapped numbers pass through. */
export function renumberCitations(text: string, map: CitationMap, linkAnchor?: string): string {
  let inFence = false;
  return text
    .split("\n")
    .map((line) => {
      if (/^\s*(?:```|~~~)/.test(line)) {
        inFence = !inFence;
        return line;
      }
      if (inFence) {
        return line;
      }
      return line
        .split(/(`[^`]*`)/)
        .map((part, index) =>
          index % 2 === 1
            ? part
            : part.replace(CITATION_RE, (match, group: string | undefined) => {
                if (!group) {
                  return match;
                }
                return group
                  .split(/\s*[,，]\s*/)
                  .map((n: string) => {
                    const local = map.get(Number.parseInt(n, 10));
                    if (!local) {
                      return `[${n}]`;
                    }
                    return linkAnchor ? `[${local}](#${linkAnchor})` : `[${local}]`;
                  })
                  .join("");
              }),
        )
        .join("");
    })
    .join("\n");
}

/** Rewrite a CLONE's citation chips into their document-local labels: the
    paper is a self-contained document (the reader has no rail to match
    against), so its body reads [1..N] in first-citation order exactly
    like the tail underneath it -- the screen's global chips map back
    through the document-local map (global -> local).  A chip whose
    global n has no local slot (a phantom) stays untouched.  Run on the
    PRINT CLONE only -- the live screen keeps its global chips.  The live
    chip shapes are matched by their TEXT ([n] and nothing else): the
    thread's chips are `[${n}]`-labeled BUTTONS (AIOverview, aria-label
    "open_source {n}"), the run section's locator chips carry
    `data-cite-n`, the deck's marpit slides render `a[href^="#ref-"]`
    anchors. */
export function applyLocalCiteNumbers(root: HTMLElement, map: CitationMap): void {
  const GROUP_LABEL = /^\[(\d+(?:\s*[,，]\s*\d+)*)\]$/;
  for (const chip of root.querySelectorAll<HTMLElement>("button, a")) {
    const match = GROUP_LABEL.exec((chip.textContent ?? "").trim());
    if (!match) {
      continue;
    }
    const members = (match[1] ?? "").split(/\s*[,，]\s*/);
    const locals = members.map((n) => map.get(Number.parseInt(n, 10)));
    // a member with no local slot (a phantom) leaves the chip untouched
    if (locals.some((local) => !local)) {
      continue;
    }
    const label = `[${locals.join(",")}]`;
    // the paper's chips become REAL ANCHORS: the browser's print-to-PDF
    // preserves same-document fragment links as internal PDF jumps, so a
    // [n] on the paper jumps straight to its tail row (a group lands on
    // its FIRST member's row -- the paper has no group pill to hover)
    const href = `#ref-${locals[0]}`;
    if (chip.tagName === "BUTTON") {
      const link = root.ownerDocument.createElement("a");
      link.href = href;
      link.className = chip.className;
      link.textContent = label;
      chip.replaceWith(link);
      continue;
    }
    if (chip.hasAttribute("data-cite-n") && locals.length === 1) {
      chip.setAttribute("data-cite-n", String(locals[0]));
    }
    if (chip.hasAttribute("href")) {
      chip.setAttribute("href", href);
    }
    if (chip.hasAttribute("aria-label") && locals.length === 1) {
      const chipLabel = chip.getAttribute("aria-label") ?? "";
      chip.setAttribute("aria-label", chipLabel.replace(/\d+/, String(locals[0])));
    }
    chip.textContent = label;
  }
}
