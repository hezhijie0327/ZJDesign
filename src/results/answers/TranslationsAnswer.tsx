// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { ArrowRight, ChevronDown } from "lucide-react";
import { useId, useState } from "react";
import { Button } from "../../atoms/Button/Button.tsx";
import { Collapse } from "../../elements/Collapse/Collapse.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import { CHIP, META_TOGGLE, MONO_CHIP } from "../../styles/fragments.ts";
import { CopyValueRow } from "../CopyValueRow.tsx";
import type { AnswerData } from "../types.ts";

/** Translation engines stamp the language pair into their answer URLs in
    engine-specific shapes: lingva uses /from/to/ path segments, mymemory
    uses sl/tl query parameters, libretranslate uses source/target. */
function parseLangPair(url: string): { from: string; to: string } | null {
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return null;
  }
  const lang = /^[a-z]{2,3}(?:-[a-zA-Z]{2,4})?$/i;
  const [pathFrom, pathTo] = parsed.pathname.split("/").filter(Boolean);
  if (pathFrom && pathTo && lang.test(pathFrom) && lang.test(pathTo)) {
    return { from: pathFrom, to: pathTo };
  }
  const from = parsed.searchParams.get("source") ?? parsed.searchParams.get("sl") ?? parsed.searchParams.get("from");
  const to = parsed.searchParams.get("target") ?? parsed.searchParams.get("tl") ?? parsed.searchParams.get("to");
  if (from && to && lang.test(from) && lang.test(to)) {
    return { from, to };
  }
  return null;
}

/** Translation (`md` / `sm`) and dictionary cards share one template per tier:
 *  - `sm` (compact): fixed two-band summary (`justify-between` — top meta row,
 *    bottom translation / first-definition line), never a stretched form;
 *  - `md` (standard): scrollable definitions/body over a bottom-pinned footer
 *    carrying the engine chip (left) and expand toggle (right). */
export function TranslationsAnswer({
  answer,
  query,
  compact = false,
}: {
  answer: Extract<AnswerData, { template: "answer/translations.html" }>;
  query?: string;
  compact?: boolean;
}) {
  const t = useZjT();
  const [defsOpen, setDefsOpen] = useState(false);
  const defsPanelId = useId();
  const first = answer.translations[0];
  if (!first) {
    return null;
  }
  const rest = answer.translations.slice(1);
  const cleanQuery = query
    ?.replace(/^(\s*![^\s]+)+/, "")
    .replace(/^\s*[a-z]{2,3}-[a-zA-Z]{2,4}\s+/i, "")
    .trim();
  const langPair = parseLangPair(answer.url);

  if (compact) {
    if (first.definitions.length > 0) {
      return (
        <div className="flex min-h-0 flex-1 flex-col justify-between">
          <div className="flex min-w-0 items-baseline justify-between gap-2">
            <p className="min-w-0 truncate text-base font-semibold text-ink" dir="auto">
              {cleanQuery ?? first.text}
            </p>
            {first.transliteration ? (
              <span className="shrink-0 text-xs text-ink-3">{first.transliteration}</span>
            ) : null}
          </div>
          <p className="line-clamp-2 text-xs leading-relaxed text-ink-2" dir="auto">
            {first.definitions[0]}
          </p>
        </div>
      );
    }
    return (
      <div className="flex min-h-0 flex-1 flex-col justify-between">
        <div className="flex min-w-0 items-center justify-between gap-2">
          {langPair ? (
            <span className={MONO_CHIP} dir="ltr">
              {langPair.from}
              <ArrowRight className="size-3 shrink-0" />
              {langPair.to}
            </span>
          ) : (
            <span />
          )}
          {cleanQuery && cleanQuery !== first.text ? (
            <span className="min-w-0 truncate text-xs text-ink-3" dir="auto">
              {cleanQuery}
            </span>
          ) : null}
        </div>
        <CopyValueRow value={first.text} toastText={t("copied")}>
          <p className="line-clamp-2 text-lg font-medium leading-snug text-ink" dir="auto">
            {first.text}
          </p>
        </CopyValueRow>
      </div>
    );
  }

  const langPairChip = langPair ? (
    <span className={MONO_CHIP} dir="ltr">
      {langPair.from}
      <ArrowRight className="size-3 shrink-0" />
      {langPair.to}
    </span>
  ) : null;
  const showExamples = (max: number) =>
    first.examples.length > 0 ? (
      <div className="mt-2 space-y-1">
        {first.examples.slice(0, max).map((example, i) => (
          <p className="text-sm italic leading-relaxed text-ink-2" dir="auto" key={i}>
            “{example}”
          </p>
        ))}
      </div>
    ) : null;

  if (first.definitions.length === 0) {
    return (
      <div className="flex min-h-0 flex-1 flex-col">
        <div className="min-h-0 flex-1 overflow-y-auto">
          <div className="flex flex-wrap items-center gap-2">
            {langPairChip}
            {cleanQuery && cleanQuery !== first.text ? (
              <span className="min-w-0 truncate text-xs text-ink-3" dir="auto">
                {cleanQuery}
              </span>
            ) : null}
          </div>
          <CopyValueRow className="mt-2" value={first.text} toastText={t("copied")}>
            <p className="text-lg font-medium leading-snug text-ink" dir="auto">
              {first.text}
            </p>
          </CopyValueRow>
          {showExamples(3)}
          {rest.length > 0 ? (
            <div className="mt-3 space-y-2 border-t border-line pt-3">
              {rest.map((item, index) => (
                <div key={index}>
                  <p className="text-sm font-medium text-ink" dir="auto">
                    {item.text}
                  </p>
                  {item.definitions.map((definition, i) => (
                    <p className="mt-0.5 text-xs leading-relaxed text-ink-2" dir="auto" key={i}>
                      {definition}
                    </p>
                  ))}
                </div>
              ))}
            </div>
          ) : null}
        </div>
        {answer.engine ? (
          <div className="mt-auto flex shrink-0 items-center justify-between gap-2 pt-2">
            <span className={CHIP}>{answer.engine}</span>
          </div>
        ) : null}
      </div>
    );
  }

  const tailDefinitions = first.definitions.slice(4);
  const tailSynonyms = first.synonyms.slice(6);
  const hasMore = tailDefinitions.length > 0 || rest.length > 0 || tailSynonyms.length > 0;
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="min-h-0 flex-1 overflow-y-auto">
        <p className="text-lg font-semibold text-ink" dir="auto">
          {cleanQuery ?? first.text}
          {first.transliteration ? (
            <span className="ms-2 text-sm font-normal text-ink-3">{first.transliteration}</span>
          ) : null}
        </p>
        <ol className="mt-2 space-y-1.5">
          {first.definitions.slice(0, 4).map((definition, i) => (
            <li className="flex gap-2 text-sm leading-relaxed text-ink-2" key={i}>
              <span className="shrink-0 text-ink-3">{i + 1}.</span>
              <span dir="auto">{definition}</span>
            </li>
          ))}
        </ol>
        {showExamples(2)}
        {first.synonyms.length > 0 ? (
          <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-3">
            <span>{t("synonyms")}:</span>
            {first.synonyms.slice(0, 6).map((synonym) => (
              <span className={CHIP} dir="auto" key={synonym}>
                {synonym}
              </span>
            ))}
          </div>
        ) : null}
        <Collapse className="mt-2" id={defsPanelId} open={defsOpen}>
          <div className="space-y-3">
            {tailDefinitions.length > 0 ? (
              <ol className="space-y-1.5" start={5}>
                {tailDefinitions.map((definition, i) => (
                  <li className="flex gap-2 text-sm leading-relaxed text-ink-2" key={i}>
                    <span className="shrink-0 text-ink-3">{i + 5}.</span>
                    <span dir="auto">{definition}</span>
                  </li>
                ))}
              </ol>
            ) : null}
            {rest.map((item, index) => (
              <div className="text-sm" key={index}>
                <p className="font-medium text-ink" dir="auto">
                  {item.text}
                  {item.transliteration ? (
                    <span className="ms-1.5 font-normal text-ink-3">{item.transliteration}</span>
                  ) : null}
                </p>
                {item.definitions.length > 0 ? (
                  <ol className="mt-1 space-y-1.5">
                    {item.definitions.map((definition, i) => (
                      <li className="flex gap-2 text-ink-2" key={i}>
                        <span className="shrink-0 text-ink-3">{i + 1}.</span>
                        <span dir="auto">{definition}</span>
                      </li>
                    ))}
                  </ol>
                ) : null}
              </div>
            ))}
            {tailSynonyms.length > 0 ? (
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-3">
                <span>{t("synonyms")}:</span>
                {tailSynonyms.map((synonym) => (
                  <span className={CHIP} dir="auto" key={synonym}>
                    {synonym}
                  </span>
                ))}
              </div>
            ) : null}
          </div>
        </Collapse>
      </div>
      <div className="mt-auto flex shrink-0 items-center justify-between gap-2 pt-2">
        {answer.engine ? <span className={CHIP}>{answer.engine}</span> : <span />}
        {hasMore ? (
          <Button
            aria-controls={defsPanelId}
            aria-expanded={defsOpen}
            className={cn(META_TOGGLE, "w-fit text-control text-ink-3 hover:text-ink")}
            onClick={() => {
              setDefsOpen((v) => !v);
            }}
            variant="bare"
          >
            {t("definitions")}
            <ChevronDown
              aria-hidden="true"
              className={cn("size-3.5 transition-transform dur-base ease-standard", defsOpen && "rotate-180")}
            />
          </Button>
        ) : null}
      </div>
    </div>
  );
}
