// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/** The clarify round-trip ARCHIVE (the confirmed direction the research was
    built on).  Same rail-card language as the findings/decisions cards —
    RunHeader + one plain check row per answered question — never a torn
    paper slip that breaks the rail's rhythm. */

import { Check, MessageCircleQuestion } from "lucide-react";

import { RunHeader } from "../../components/index.ts";
import { useZjT } from "../../i18n/index.ts";
import { parseClarifyPairs } from "./parse.ts";

export function ClarifyArchiveCard({ clarify }: { clarify: string }) {
  const t = useZjT();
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
  const view = [...items].reverse().slice(0, 4);
  return (
    <section aria-label={t("ai_clarify_summary")} className="mb-5">
      <RunHeader count={items.length} icon={MessageCircleQuestion} title={t("ai_clarify_summary")} />
      <ul className="mt-3 space-y-1.5">
        {view.map((item) => (
          <li className="flex items-start gap-2" key={`${item.q}-${item.a}`}>
            <Check aria-hidden="true" className="mt-0.5 size-3 shrink-0 text-ok" />
            <span className="min-w-0 flex-1 break-words">
              {item.q ? (
                <span className="block text-xs text-ink-3" dir="auto">
                  {item.q}
                </span>
              ) : null}
              <span className="block text-control leading-relaxed text-ink-2" dir="auto">
                {item.a}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
