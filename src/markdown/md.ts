// The family EDITORIAL recipe (DESIGN.md §5.1): every AI-content markdown
// surface (answers, report documents, the knowledge inspector) renders in
// ZJBlog's prose voice — serif body and headings, amber quote bars, hairline
// tables, accent inline code — so a copied answer reads the same on both
// sides of the family. Class strings only; consumers spread these onto their
// react-markdown components. Machine-voice surfaces (think panes, tool rows,
// meta) stay sans — THINK vs CONTENT still splits at a glance.

export const MD = {
  // the in-prose heading chain (DESIGN.md §4, the blog's 2026-10 audit):
  // six legible steps at em of the 17px long-form root — 34 / 25.5 / 21.3 /
  // 19.1 / 17 / 14.9 — the Typography defaults were unreadable/inverted
  // (h4 same size as body, h5/h6 invisible); weights follow the plugin
  h1: "mt-5 font-serif text-[2em] font-extrabold tracking-tight text-ink first:mt-0",
  h2: "mt-5 font-serif text-[1.5em] font-bold tracking-tight text-ink first:mt-0",
  h3: "mt-4 font-serif text-[1.25em] font-bold text-ink first:mt-0",
  h4: "mt-3 font-serif text-[1.125em] font-semibold text-ink first:mt-0",
  h5: "mt-3 font-serif text-[1em] font-semibold text-ink first:mt-0",
  h6: "mt-3 font-serif text-[0.875em] font-semibold text-ink first:mt-0",
  p: "my-3 break-words first:mt-0",
  a: "font-medium text-accent underline decoration-1 underline-offset-4 transition-colors hover:text-accent-hover",
  blockquote: "my-3 border-s-2 border-accent-strong ps-4 text-ink-2",
  ul: "my-3 list-disc space-y-1.5 ps-6 first:mt-0 marker:text-ink-3",
  ol: "my-3 list-decimal space-y-1.5 ps-6 first:mt-0 marker:text-ink-3",
  li: "break-words",
  hr: "my-4 border-line",
  /** native disclosure (the editorial html subset, htmlMode="allow"): the
      summary reads as the callout title line, the body keeps the prose
      rhythm; an open disclosure indents its content like the blog's */
  details:
    "my-3 rounded-xl border border-line bg-surface-2/40 py-2 ps-4 pe-3 [&[open]]:pb-3 [&[open]>p:last-child]:mb-0",
  summary: "cursor-pointer select-none font-semibold text-ink marker:text-ink-3",
  kbd: "rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-[0.85em] text-ink-2",
  img: "my-3 max-w-full rounded-xl border border-line",
  /** Video: the family media chrome — rounded hairline frame like img,
      letterboxed on the muted ground; controls are native. */
  video: "my-3 w-full rounded-xl border border-line bg-surface-2",
  /** inline code: the blog prose recipe — surface chip + the AA-safe accent
      hover tier (--accent fails 4.5:1 on --surface-2, --accent-hover passes);
      the 0.875em tier follows the §4 fluid root (§4: tables/code share the
      tier) */
  code: "rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[0.875em] text-accent-hover",
  pre: "mt-3 overflow-x-auto rounded-xl border border-line bg-surface-2 p-3 font-mono text-[0.875em] leading-relaxed text-ink",
  tableWrap: "zjs-md-table my-3 overflow-x-auto",
  table: "w-full border-collapse text-[0.875em]",
  th: "break-words border-b border-line px-2.5 py-1.5 text-start font-semibold text-ink",
  td: "break-words border-b border-line/70 px-2.5 py-1.5 align-top",
  dt: "mt-3 font-medium text-ink",
  dd: "ms-5 text-ink-2",
  /** ==mark==: the family marker-strip emphasis (§5.1, paper.css
      mark-highlight) — the torn strip sweeps the lower half, ink text */
  mark: "mark-highlight text-ink",
};

/** The inline-code chip for the HTML-STRING renderers (the MD.code recipe
    at string scale — react-markdown is not available to one-line chrome
    like the intent narration or the run title). */
const INLINE_CODE_CLS = "rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[0.875em] text-accent-hover";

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
