// The family EDITORIAL recipe (DESIGN.md §5.1): every AI-content markdown
// surface (answers, report documents, the knowledge inspector) renders in
// ZJBlog's prose voice — serif body and headings, amber quote bars, hairline
// tables, accent inline code — so a copied answer reads the same on both
// sides of the family. Class strings only; consumers spread these onto their
// react-markdown components. Machine-voice surfaces (think panes, tool rows,
// meta) stay sans — THINK vs CONTENT still splits at a glance.

import { cn } from "../styles/cn.ts";
import { CHAT_INLINE_LINK, MONO_CHIP } from "../styles/fragments.ts";

/** Inline code chip: `--prose-code-size` (`calc(var(--prose-size) * 0.875)` = 14px at
 *  default root) via `text-[length:var(--prose-code-size)]` — on-ladder 14px that
 *  never shrinks below 12px inside small prose wrappers. */
const PROSE_INLINE_CODE =
  "rounded-field bg-surface-2 px-1.5 py-0.5 font-mono text-[length:var(--prose-code-size)] text-accent-hover";

/** The `Kbd` atom recipe (kept in sync with atoms/Kbd/Kbd.tsx via cn). */
const KBD_CHIP = cn(MONO_CHIP, "rounded-field bg-surface-2 px-1.5 shadow-card");

export const MD = {
  // the in-prose heading chain (DESIGN.md §9.1): shared em-ratio custom
  // properties off --prose-size (length hint required in text-[...]); weights
  // stay on the 600/700 serif faces (never synthetic 800/900 CJK smear)
  h1: "mt-5 font-serif text-[length:var(--prose-h1-size)] font-bold tracking-editorial text-ink first:mt-0",
  h2: "mt-5 font-serif text-[length:var(--prose-h2-size)] font-bold tracking-editorial text-ink first:mt-0",
  h3: "mt-4 font-serif text-[length:var(--prose-h3-size)] font-bold tracking-editorial text-ink first:mt-0",
  h4: "mt-3 font-serif text-[length:var(--prose-h4-size)] font-semibold tracking-editorial text-ink first:mt-0",
  h5: "mt-3 font-serif text-base font-semibold text-ink first:mt-0",
  h6: "mt-3 font-serif text-[length:var(--prose-code-size)] font-semibold text-ink first:mt-0",
  p: "my-3 break-words first:mt-0",
  a: CHAT_INLINE_LINK,
  blockquote: "my-3 border-s-2 border-accent-strong ps-4 text-ink-2",
  ul: "my-3 list-disc space-y-1.5 ps-6 first:mt-0 marker:text-ink-3",
  ol: "my-3 list-decimal space-y-1.5 ps-6 first:mt-0 marker:text-ink-3",
  li: "break-words",
  hr: "my-4 border-line",
  /** native disclosure (the editorial html subset, htmlMode="allow"): the
      summary reads as the callout title line, the body keeps the prose
      rhythm; an open disclosure indents its content like the blog's */
  details:
    "my-3 rounded-card border border-line bg-surface-2/40 py-2 ps-4 pe-3 [&[open]]:pb-3 [&[open]>p:last-child]:mb-0",
  summary: "cursor-pointer select-none font-semibold text-ink marker:text-ink-3",
  kbd: KBD_CHIP,
  img: "my-3 max-w-full rounded-card border border-line",
  /** Video: the family media chrome — rounded hairline frame like img,
      letterboxed on the muted ground; controls are native. */
  video: "my-3 w-full rounded-card border border-line bg-surface-2",
  /** inline code: the blog prose recipe — surface chip + the AA-safe accent
      hover tier (--accent fails 4.5:1 on --surface-2, --accent-hover passes);
      the 0.875em tier follows the §4 fluid root (§4: tables/code share the
      tier) */
  code: PROSE_INLINE_CODE,
  pre: "mt-3 overflow-x-auto rounded-field border border-line bg-surface-2 p-3 font-mono text-[length:var(--prose-code-size)] leading-relaxed text-ink",
  tableWrap: "zjs-md-table table-scroll my-3 overflow-x-auto",
  table: "w-max min-w-full border-collapse",
  th: "min-w-28 break-words border-b border-line px-2.5 py-1.5 text-start font-semibold text-ink last:pe-10",
  td: "min-w-28 break-words border-b border-line/70 px-2.5 py-1.5 align-top",
  dt: "mt-3 font-medium text-ink",
  dd: "ms-5 text-ink-2",
  /** ==mark==: the family marker-strip emphasis (§5.1, paper.css
      mark-highlight) — the torn strip sweeps the lower half, ink text */
  mark: "mark-highlight text-ink",
};

/** The inline-code chip for the HTML-STRING renderers (the MD.code recipe
    at string scale — react-markdown is not available to one-line chrome
    like the intent narration or the run title). */
const INLINE_CODE_CLS = PROSE_INLINE_CODE;

/** One-shot INLINE markdown -> safe html for the small chrome lines (the
    run title, intent narrations, the think stream, ledger facts): escape
    first, then pair up  and **bold** spans — an unpaired marker
    stays literal.  Block syntax is not a one-liner's vocabulary and
    passes through untouched.  Pure string in, safe html out (the caller
    owns the dangerouslySetInnerHTML). */
export function inlineMdHtml(text: string): string {
  const escaped = text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
  return escaped
    .replace(/`([^`\n]+)`/g, `<code class="${INLINE_CODE_CLS}">$1</code>`)
    .replace(/\*\*([^*\n]+?)\*\*/g, "<strong>$1</strong>");
}
