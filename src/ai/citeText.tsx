// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import type { ReactNode } from "react";
import { cn } from "../styles/index.ts";

export interface InlineCiteTextProps {
  text: string;
  className?: string;
  onCiteN?: (n: number) => void;
  /** Render inline (span) instead of a block (div) */
  inline?: boolean;
}

const TOKEN_SPLIT = /(\*\*[^*]+\*\*|\[\d{1,3}\])/g;

/** Compact ledger text without `Snippet`'s SERP-uniform `min-h-[3.25em]`
 *  spacer or reserved toggle slot: exact caller line-height, pure React
 *  children (no innerHTML), `[n]` markers rendered as tiny 16px-tall accent
 *  chips that never stretch a 20px text line, and `**bold**` kept inline. */
export function InlineCiteText({ text, className, onCiteN, inline = false }: InlineCiteTextProps): ReactNode {
  const Tag = inline ? "span" : "div";
  const parts = text.split(TOKEN_SPLIT);
  const nodes: ReactNode[] = [];
  parts.forEach((part, index) => {
    if (!part) {
      return;
    }
    const citeMatch = /^\[(\d{1,3})\]$/.exec(part);
    if (citeMatch) {
      const n = Number(citeMatch[1]);
      if (onCiteN) {
        nodes.push(
          <button
            className="mx-0.5 inline-flex h-4 min-w-4 items-center justify-center rounded bg-accent-soft px-1 align-baseline font-medium text-chip leading-4 text-accent transition-colors dur-fast hover:bg-accent-soft/60"
            data-cite-n={n}
            key={`c-${index}`}
            onClick={() => onCiteN(n)}
            type="button"
          >
            [{n}]
          </button>,
        );
        return;
      }
      nodes.push(
        <span className="text-accent" key={`p-${index}`}>
          {part}
        </span>,
      );
      return;
    }
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      nodes.push(
        <strong className="font-medium text-ink" key={`b-${index}`}>
          {part.slice(2, -2)}
        </strong>,
      );
      return;
    }
    nodes.push(<span key={`t-${index}`}>{part}</span>);
  });
  return <Tag className={cn(inline ? "" : "break-words", className)}>{nodes}</Tag>;
}
