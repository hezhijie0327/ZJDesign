// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/** The clarify round-trip ARCHIVE (the confirmed direction the research was
    built on).  Same verdict-card language as the decisions card: RunHeader +
    one soft card per answered question, each with its question as the
    eyebrow line and the confirmed answer below. */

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
      <ul className="mt-3 space-y-2">
        {view.map((item) => (
          <li key={`${item.q}-${item.a}`}>
            <div className="rounded-xl border border-line/80 bg-surface-2/20 px-2.5 py-2">
              <p className="flex items-start gap-1.5 text-[11px] font-medium leading-relaxed text-ink-3">
                <MessageCircleQuestion aria-hidden="true" className="mt-0.5 size-3 shrink-0 text-ink-3/70" />
                <span className="min-w-0 flex-1 break-words" dir="auto">
                  {item.q || t("ai_clarify_more")}
                </span>
              </p>
              <p className="mt-1 flex items-start gap-1.5 text-control leading-relaxed text-ink" dir="auto">
                <Check aria-hidden="true" className="mt-1 size-3 shrink-0 text-ok" />
                <span className="min-w-0 flex-1 break-words">{item.a}</span>
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
