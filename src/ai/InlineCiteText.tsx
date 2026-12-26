// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import type { ReactNode } from "react";
import { Citation } from "../elements/Citation/Citation.tsx";
import type { CitationToken } from "../lib/citations.ts";
import { mapCitationTokens } from "../lib/citations.ts";
import { cn } from "../styles/cn.ts";

export interface InlineCiteTextProps {
  text: string;
  className?: string;
  onCiteN?: (n: number) => void;
  /** Render chips as anchor-styled BareLinks (safe inside a fold Button). */
  asLink?: boolean;
  /** Render inline (span) instead of a block (div) */
  inline?: boolean;
  /** Classes applied ONLY to plain/bold text spans (never citation chips) */
  textClassName?: string;
}

function renderTextRuns(value: string, textClassName: string | undefined, keyPrefix: string) {
  const nodes = [];
  const boldSplit = value.split(/(\*\*[^*\n]+\*\*)/g);
  for (let i = 0; i < boldSplit.length; i++) {
    const part = boldSplit[i] ?? "";
    if (!part) continue;
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      nodes.push(
        <strong className={cn("font-medium text-ink", textClassName)} key={`${keyPrefix}-b-${i}`}>
          {part.slice(2, -2)}
        </strong>,
      );
    } else {
      nodes.push(
        <span className={textClassName} key={`${keyPrefix}-t-${i}`}>
          {part}
        </span>,
      );
    }
  }
  return nodes;
}

/** Compact ledger text: code/fence/link/escape-safe citation scanning via the
 *  ONE shared `mapCitationTokens` scanner (never regex-splitting `` `[1]` ``
 *  inline code or fences into fake citations). Citation groups render
 *  `Citation` chips — interactive when `onCiteN` is given, non-interactive
 *  phantom `Citation` otherwise (never a dead accent pseudo-link). */
export function InlineCiteText({
  text,
  className,
  onCiteN,
  asLink,
  inline = false,
  textClassName,
}: InlineCiteTextProps): ReactNode {
  const Tag = inline ? "span" : "div";
  // Pick a NUL delimiter absent from the source so split parts strictly
  // alternate text / token-index / text with zero collision or regex escape.
  let sentinel = "\u0000";
  while (text.includes(sentinel)) {
    sentinel += "\u0000";
  }
  const found: CitationToken[] = [];
  const marked = mapCitationTokens(
    text,
    (token) => {
      if (token.nums.length === 0) return token.raw;
      const index = found.push(token) - 1;
      return `${sentinel}${index}${sentinel}`;
    },
    { includeStars: false, includeFullwidthComma: false },
  );

  const parts = marked.split(sentinel);
  const nodes: ReactNode[] = [];
  for (let i = 0; i < parts.length; i++) {
    const part = parts[i] ?? "";
    if (!part) continue;
    if (i % 2 === 0) {
      nodes.push(...renderTextRuns(part, textClassName, `p${i}`));
      continue;
    }
    const token = found[Number.parseInt(part, 10)];
    if (!token) continue;
    for (let j = 0; j < token.nums.length; j++) {
      const n = token.nums[j] ?? 0;
      if (!Number.isInteger(n) || n <= 0) continue;
      nodes.push(
        <Citation
          asLink={asLink === true ? true : undefined}
          className="mx-0.5"
          key={`c-${i}-${j}`}
          n={n}
          onClick={onCiteN ? () => onCiteN(n) : undefined}
        />,
      );
    }
  }
  return <Tag className={cn(inline ? "" : "break-words", className)}>{nodes}</Tag>;
}
