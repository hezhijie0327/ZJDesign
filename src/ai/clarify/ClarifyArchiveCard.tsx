// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Check, MessageCircleQuestion } from "lucide-react";
import { useState } from "react";
import { CapMoreButton } from "../../elements/CapList/index.ts";
import { Collapse } from "../../elements/Collapse/index.ts";
import { useZjT } from "../../i18n/index.ts";
import { RunHeader } from "../../matter/run/RunHeader.tsx";
import { parseClarifyPairs } from "./parse.ts";

/** The clarify round-trip ARCHIVE (the confirmed direction the research was
 *  built on): RunHeader over ivory answer cards (question caption over the
 *  confirmed answer), capped at 4 with the family Show more / Show less
 *  disclosure so longer archives never silently hide their tail. */
export function ClarifyArchiveCard({ clarify }: { clarify: string }) {
  const t = useZjT();
  const [expanded, setExpanded] = useState(false);
  const text = clarify.trim();
  if (!text) {
    return null;
  }
  const parsed = parseClarifyPairs(text);
  const items: Array<{ q: string; a: string }> = [...parsed];
  // the grammar's trailing label-less pair IS the free-text note
  const notePair = parsed.length > 0 ? parsed[parsed.length - 1] : undefined;
  if (notePair && notePair.q === "") {
    items.splice(items.length - 1, 1, { q: t("ai_clarify_more"), a: notePair.a });
  }
  const ordered = [...items].reverse();
  const head = ordered.slice(0, 4);
  const tail = ordered.slice(4);
  const hidden = tail.length;

  const renderItem = (item: { q: string; a: string }, index: number) => (
    <li
      className="flex items-start gap-2 rounded-field border border-line/70 bg-surface px-2.5 py-1.5"
      key={`${index}-${item.q}-${item.a.slice(0, 24)}`}
    >
      <Check aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-ok" />
      <span className="min-w-0 flex-1 break-words">
        {item.q ? (
          <span className="block text-xs text-ink-3" dir="auto">
            {item.q}
          </span>
        ) : null}
        <span className="block text-xs leading-5 text-ink-2" dir="auto">
          {item.a}
        </span>
      </span>
    </li>
  );

  return (
    <section aria-label={t("ai_clarify_summary")} className="mb-5">
      <RunHeader count={items.length} icon={MessageCircleQuestion} title={t("ai_clarify_summary")} />
      <ul className="mt-2.5 space-y-1.5 px-1">{head.map(renderItem)}</ul>
      {tail.length > 0 ? (
        <Collapse className={expanded ? "mt-1.5" : ""} open={expanded} unmountAfterHide>
          <ul className="space-y-1.5 px-1">{tail.map(renderItem)}</ul>
        </Collapse>
      ) : null}
      {hidden > 0 ? (
        <div className="mt-2 flex justify-start px-1">
          <CapMoreButton
            expanded={expanded}
            hidden={hidden}
            onToggle={() => {
              setExpanded(!expanded);
            }}
          />
        </div>
      ) : null}
    </section>
  );
}
