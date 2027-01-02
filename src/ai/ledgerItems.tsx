// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Check, CircleHelp, RefreshCw, Swords, Undo2 } from "lucide-react";
import { Badge } from "../atoms/Badge/Badge.tsx";
import { useZjT } from "../i18n/context.tsx";
import { cn } from "../styles/cn.ts";
import { SURFACE_CELL } from "../styles/fragments.ts";
import { InlineCiteText } from "./InlineCiteText.tsx";
import type { LedgerFact, LedgerGap } from "./types.ts";

export interface NormalizedFactItem {
  key: string;
  text: string;
  status: "active" | "superseded" | "retracted";
  tags: string[];
  supersedesId?: number;
  retractsId?: number;
  conflict?: boolean;
}

export interface NormalizedGapItem {
  key: string;
  q: string;
  why?: string;
  closeAs?: string;
  closed: boolean;
}

/** Normalize a rail ledger fact into the shared item model. */
export function ledgerFactToItem(fact: LedgerFact): NormalizedFactItem {
  return {
    key: `fact-${fact.id}`,
    text: fact.text,
    status: fact.status,
    tags: (fact.tags ?? []).filter(Boolean),
    conflict: fact.status === "active" && fact.conflict_with != null,
  };
}

/** Normalize a `record_findings` tool-arg fact (`supersedes`/`retracts` ids). */
export function argFactToItem(fact: Record<string, unknown>, index: number): NormalizedFactItem {
  const tags = Array.isArray(fact.tags)
    ? fact.tags
        .map((tag) => String(tag ?? "").trim())
        .filter(Boolean)
        .slice(0, 3)
    : [];
  return {
    key: `arg-fact-${index}`,
    text: String(fact.text ?? ""),
    // Tool-arg facts are NEW corrective entries (supersedes/retracts name
    // older facts they replace), never struck through themselves.
    status: "active",
    tags,
    ...(typeof fact.supersedes === "number" ? { supersedesId: fact.supersedes } : {}),
    ...(typeof fact.retracts === "number" ? { retractsId: fact.retracts } : {}),
  };
}

export function ledgerGapToItem(gap: LedgerGap): NormalizedGapItem {
  return {
    key: `gap-${gap.id}`,
    q: gap.q,
    ...(gap.why ? { why: gap.why } : {}),
    ...(gap.close_as ? { closeAs: gap.close_as } : {}),
    closed: gap.status !== "open",
  };
}

export function argGapToItem(gap: Record<string, unknown>, closed: boolean, index: number): NormalizedGapItem {
  return {
    key: `arg-${closed ? "close" : "open"}-${index}`,
    q: String(gap.q ?? ""),
    ...(gap.why !== undefined && gap.why !== null ? { why: String(gap.why) } : {}),
    ...(gap.close_as !== undefined && gap.close_as !== null ? { closeAs: String(gap.close_as) } : {}),
    closed,
  };
}

export interface FactListItemProps {
  fact: NormalizedFactItem;
  density?: "rail" | "fold";
  onCiteN?: (n: number) => void;
}

/** ONE fact item for the rail findings card and the `record_findings` body:
 *  flat `SURFACE_CELL` hairline ground (no thick decorative start bar),
 *  line-through ONLY on retracted TEXT spans (never on superseded facts and
 *  never on inline citation chips), `Badge` status/tag chips and code-safe
 *  `InlineCiteText`. */
export function FactListItem({ fact, density = "rail", onCiteN }: FactListItemProps) {
  const t = useZjT();
  const rail = density === "rail";
  return (
    <li
      className={cn(
        SURFACE_CELL,
        "transition-colors dur-fast ease-standard",
        rail ? "py-1.5 ps-2.5 pe-2.5" : "px-3 py-2.5",
      )}
    >
      <InlineCiteText
        className={cn(
          rail ? "text-xs leading-5" : "text-control leading-relaxed",
          fact.status === "active" ? "text-ink-2" : "text-ink-3",
        )}
        onCiteN={onCiteN}
        text={fact.text}
        textClassName={fact.status === "retracted" ? "line-through decoration-ink-3" : undefined}
      />
      {fact.status !== "active" ||
      fact.conflict ||
      fact.supersedesId !== undefined ||
      fact.retractsId !== undefined ||
      fact.tags.length > 0 ? (
        <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
          {fact.status === "retracted" && fact.retractsId === undefined ? (
            <Badge size="xs" tone="warning">
              {t("ai_finding_retracted")}
            </Badge>
          ) : null}
          {fact.status === "superseded" && fact.supersedesId === undefined ? (
            <Badge size="xs" tone="neutral">
              {t("ai_finding_superseded")}
            </Badge>
          ) : null}
          {fact.supersedesId !== undefined ? (
            <Badge size="xs" tone="accent">
              <RefreshCw aria-hidden="true" className="size-3" />
              {t("ai.finding.supersedes", { id: fact.supersedesId })}
            </Badge>
          ) : null}
          {fact.retractsId !== undefined ? (
            <Badge size="xs" tone="warning">
              <Undo2 aria-hidden="true" className="size-3" />
              {t("ai.finding.retracts", { id: fact.retractsId })}
            </Badge>
          ) : null}
          {fact.conflict ? (
            <Badge size="xs" tone="warning">
              <Swords aria-hidden="true" className="size-3" />
              {t("ai_finding_conflict")}
            </Badge>
          ) : null}
          {fact.tags.map((tag) => (
            <Badge key={tag} size="xs" tone="neutral">
              {tag}
            </Badge>
          ))}
        </div>
      ) : null}
    </li>
  );
}

export interface GapListItemProps {
  gap: NormalizedGapItem;
  density?: "rail" | "fold";
  onCiteN?: (n: number) => void;
}

/** ONE gap item for `GapsCard` and `record_findings` (open question over its
 *  rationale; settled gap with check/closed chip and its close-out text). */
export function GapListItem({ gap, density = "rail", onCiteN }: GapListItemProps) {
  const t = useZjT();
  const rail = density === "rail";
  if (!gap.closed) {
    return (
      <li className={cn(SURFACE_CELL, rail ? "py-2 ps-2.5 pe-2.5" : "px-3 py-2.5")}>
        <div className="flex min-w-0 items-start gap-2">
          <CircleHelp aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-accent" />
          <div className={cn("min-w-0 flex-1", rail && "leading-5")}>
            <p
              className={cn(
                "break-words font-medium text-ink",
                rail ? "text-xs leading-5" : "text-control leading-relaxed",
              )}
              dir="auto"
            >
              {gap.q}
            </p>
            {gap.why ? (
              <p className="mt-0.5 break-words text-xs leading-relaxed text-ink-3" dir="auto">
                {gap.why}
              </p>
            ) : null}
          </div>
        </div>
      </li>
    );
  }
  return (
    <li className={cn(SURFACE_CELL, rail ? "py-2 ps-2.5 pe-2.5" : "px-3 py-2.5")}>
      <div className="flex min-w-0 items-start gap-2">
        {rail ? <Check aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-ok" /> : null}
        <div className={cn("min-w-0 flex-1", rail && "leading-5")}>
          <p
            className={cn("break-words text-ink-3", rail ? "text-xs leading-5" : "text-control leading-relaxed")}
            dir="auto"
          >
            {gap.q}
          </p>
          {!rail ? (
            <Badge className="mt-1" size="xs" tone="ok">
              <Check aria-hidden="true" className="size-3" />
              {t("ai.gap.closed")}
            </Badge>
          ) : null}
          {gap.closeAs ? (
            <InlineCiteText
              className={cn(rail ? "text-xs leading-5 text-ink-3" : "mt-1 text-xs leading-5 text-ink-2")}
              inline
              onCiteN={onCiteN}
              text={gap.closeAs}
            />
          ) : null}
        </div>
      </div>
    </li>
  );
}
