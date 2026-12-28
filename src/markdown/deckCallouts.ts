// Deck-flavored Obsidian Callouts (markdown-it port; vocabulary and output
// structure aligned with plugins.ts remarkCallouts — the ten-category color
// mapping is the same table, the emitted div.callout.callout-<category> /
// details+summary structure matches, and colors are mapped to site tokens by
// the category classes in marp-theme.ts).
//
// Implementation: a core rule scans blockquote_open … blockquote_close pairs;
// when the first paragraph's first line starts with `[!alias][+-]`, the
// container tag and class are rewritten and that line becomes `.callout-title`
// (defaulting to the capitalized alias when no title text follows the marker).
// Any remaining lines of that first paragraph plus subsequent blockquote
// children become the callout body — never dropped into the title or lost.
// Token `.type` strings stay blockquote_open/close (only `.tag` changes) so
// nested callouts inside bodies keep their open/close depth pairing.

interface DeckToken {
  type: string;
  tag: string;
  content: string;
  block?: boolean;
  children: DeckToken[] | null;
  attrSet: (name: string, value: string) => void;
}

interface DeckCoreState {
  tokens: DeckToken[];
  Token: new (type: string, tag: string, nesting: number) => DeckToken;
}

/** All built-in Obsidian aliases → color category (same table as
 *  plugins.ts CALLOUT_CATEGORY; do not drift) */
const CALLOUT_CATEGORY: Record<string, string> = {
  note: "note",
  info: "info",
  todo: "todo",
  abstract: "success",
  summary: "success",
  tldr: "success",
  tip: "tip",
  hint: "tip",
  important: "tip",
  success: "success",
  check: "success",
  done: "success",
  question: "question",
  help: "question",
  faq: "question",
  warning: "warning",
  caution: "warning",
  attention: "warning",
  failure: "danger",
  fail: "danger",
  missing: "danger",
  danger: "danger",
  error: "danger",
  bug: "danger",
  example: "example",
  quote: "quote",
  cite: "quote",
};

function makeText(state: DeckCoreState, content: string): DeckToken {
  const token = new state.Token("text", "", 0);
  token.content = content;
  return token;
}

export function deckCallouts(md: {
  core: { ruler: { after: (target: string, name: string, fn: (state: DeckCoreState) => void) => void } };
}): void {
  // Run right after `inline` tokenization: inline.children is populated, and
  // we finish BEFORE Marpit's `marpit_collect` rule slices state.tokens into
  // per-slide arrays (a push-registered rule ran after collect, so spliced-in
  // body tokens were missing from htmlAsArray slide arrays!).
  md.core.ruler.after("inline", "deck_callouts", (state) => {
    const tokens = state.tokens;

    for (let i = 0; i < tokens.length; i++) {
      if (tokens[i]?.type !== "blockquote_open") {
        continue;
      }
      // Find the matching blockquote_close (depth counting guards against
      // nested quotes)
      let depth = 0;
      let close = -1;
      for (let j = i + 1; j < tokens.length; j++) {
        if (tokens[j]?.type === "blockquote_open") {
          depth += 1;
        } else if (tokens[j]?.type === "blockquote_close") {
          if (depth === 0) {
            close = j;
            break;
          }
          depth -= 1;
        }
      }
      if (close === -1) {
        continue;
      }
      const open = tokens[i];
      const pOpen = tokens[i + 1];
      const inline = tokens[i + 2];
      const pClose = tokens[i + 3];
      const closeToken = tokens[close];
      if (!open || !pOpen || !inline || !pClose || !closeToken) {
        continue;
      }
      if (pOpen.type !== "paragraph_open" || inline.type !== "inline" || pClose.type !== "paragraph_close") {
        continue;
      }

      const children = inline.children ?? [];
      const brIdx = children.findIndex((t) => t.type === "softbreak" || t.type === "hardbreak");
      const lineEnd = brIdx === -1 ? children.length : brIdx;
      const line1 = children.slice(0, lineEnd);
      const restLines = brIdx === -1 ? [] : children.slice(brIdx + 1);
      const head = line1[0];
      if (head?.type !== "text") {
        continue;
      }
      // `[ \t]*` after the marker: a newline after `[!type]` belongs to the
      // BODY, never swallowed into a custom title.
      const match = /^\[!([\w-]+)\]([+-])?[ \t]*([^\n]*)$/.exec(head.content);
      if (!match) {
        continue;
      }
      const alias = (match[1] ?? "").toLowerCase();
      const category = CALLOUT_CATEGORY[alias];
      if (!category) {
        continue;
      }
      const fold = match[2]; // '-' collapsed by default, '+' expanded, none = not foldable
      const rawTitle = match[3] ?? "";
      const hasCustomTitle = rawTitle.trim() !== "";
      const defaultTitle = alias.charAt(0).toUpperCase() + alias.slice(1);
      const titleTokens = hasCustomTitle
        ? [makeText(state, rawTitle), ...line1.slice(1)]
        : [makeText(state, defaultTitle)];
      const lastTitle = titleTokens[titleTokens.length - 1];
      if (lastTitle && hasCustomTitle && lastTitle.type === "text") {
        const trimmed = lastTitle.content.replace(/\s+$/, "");
        if (trimmed) titleTokens[titleTokens.length - 1] = makeText(state, trimmed);
        else titleTokens.pop();
      }
      const titleText = hasCustomTitle ? rawTitle.trim() : defaultTitle;
      const hasRestLine = restLines.some((t) => t.type !== "text" || t.content.trim() !== "");

      const containerTag = fold ? "details" : "div";
      const titleTag = fold ? "summary" : "p";
      open.tag = containerTag;
      closeToken.tag = containerTag;
      open.attrSet("class", `callout callout-${category}`);
      if (fold === "+") {
        open.attrSet("open", "");
      }

      pOpen.tag = titleTag;
      pOpen.attrSet("class", "callout-title");
      pClose.tag = titleTag;
      inline.content = titleText;
      inline.children = titleTokens;

      const replacement = [open, pOpen, inline, pClose];
      if (hasRestLine) {
        const bodyPOpen = new state.Token("paragraph_open", "p", 1);
        bodyPOpen.block = true;
        const bodyInline = new state.Token("inline", "", 0);
        bodyInline.children = restLines;
        bodyInline.content = restLines.map((t) => (t.type === "text" ? t.content : "")).join("");
        const bodyPClose = new state.Token("paragraph_close", "p", -1);
        bodyPClose.block = true;
        replacement.push(bodyPOpen, bodyInline, bodyPClose);
      }
      tokens.splice(i, 4, ...replacement);
      // Advance past the title tokens so the loop continues into body/after
      // tokens and visits any nested callouts once.
      i += replacement.length - 1;
    }
  });
}
