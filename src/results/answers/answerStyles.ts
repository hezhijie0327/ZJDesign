// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/** Local answer-family fragments (domain-local -- `src/styles/fragments.ts`
 *  is the family-wide table, untouched by domain fragments). */

/** Ivory inner answer cell: semantic `rounded-field` radius, hairline,
 *  solid card stock (`--surface`) — crisp on the warm rag-paper ground AND
 *  inside `ANSWER_HIGHLIGHT` / `DirectAnswerCard`'s gold-tinted shell. */
export const ANSWER_CELL = "rounded-field border border-line/80 bg-surface px-3 py-2";

/** Highlight answer shell: rounded-card warm gold hairline on a solid
 *  `accent-soft` ground (`text-accent` punctuation; body copy inside sets
 *  its own `text-ink`/`text-ink-2`). Pair with opacity-only `animate-fade-in`. */
export const ANSWER_HIGHLIGHT = "rounded-card border border-accent-strong/30 bg-accent-soft px-4 py-3 text-accent";
