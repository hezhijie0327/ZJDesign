// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { memo, useMemo } from "react";
import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import type { AnswerData } from "../types.ts";
import { AnswerSurface } from "./AnswerSurface.tsx";
import { ANSWER_HIGHLIGHT } from "./answerStyles.ts";
import { GeneralAnswer } from "./GeneralAnswer.tsx";
import { StockAnswer } from "./StockAnswer.tsx";
import { TranslationsAnswer } from "./TranslationsAnswer.tsx";
import { WeatherAnswer } from "./WeatherAnswer.tsx";

function LegacyAnswer({
  answer,
}: {
  answer: {
    answer: string;
    url?: string;
    engine?: string;
    data?: Extract<AnswerData, { template: "answer/legacy.html" }>["data"];
  };
}) {
  const data = answer.data;
  if (data) {
    return (
      <AnswerSurface
        answer={{
          kind: data.kind,
          text: answer.answer,
          data: { ...data },
          engine: answer.engine,
          url: answer.url,
        }}
      />
    );
  }
  return <GeneralAnswer text={answer.answer} url={answer.url} />;
}

/** The `Answers` list is the single owner of the outer `ANSWER_HIGHLIGHT`
    accent frame for every plugin answer on the classic page; leaf answer
    components render their inner cells/bodies without re-drawing an outer
    highlight shell. */
/** Content-identity key: stateful widgets (weather source list expansion)
    must not inherit their state from a different answer after a new search
    the way index keys let them. The index suffix keeps duplicates safe. */
function answerKey(answer: AnswerData, index: number): string {
  switch (answer.template) {
    case "answer/translations.html":
      return `translations-${answer.translations[0]?.text ?? ""}-${index}`;
    case "answer/weather.html":
      return `weather-${answer.service}-${index}`;
    case "answer/stock.html":
      // data-optional: a payload-less stock answer must key (and degrade
      // to the legacy renderer) instead of taking the page down
      return `stock-${answer.data?.symbol ?? "na"}-${index}`;
    default:
      return `legacy-${answer.engine}-${index}`;
  }
}

/** memo: the AI answer streams through the page-level state -- every chunk
    re-renders ResultsPage, and the answers payload is stable while it does. */
export const Answers = memo(function Answers({ answers, query }: { answers: AnswerData[]; query?: string }) {
  const t = useZjT();
  const visible = useMemo(() => {
    if (answers.length === 0) {
      return [];
    }
    // several weather engines may answer the same query with the same data
    // at different coverage (duckduckgo ~10 days hourly, open-meteo ~2.7
    // days, wttr.in 3 days 3-hourly): render the longest coverage as one
    // card and credit every answering engine as its source
    const weatherAnswers = answers
      .filter(
        (answer): answer is Extract<AnswerData, { template: "answer/weather.html" }> =>
          answer.template === "answer/weather.html",
      )
      .sort((a, b) => b.forecasts.length - a.forecasts.length);
    const longest = weatherAnswers[0];
    const merged: Array<{ answer: AnswerData; key: string; slot: number }> = [];
    let weatherInserted = false;
    answers.forEach((answer, index) => {
      if (answer.template === "answer/weather.html") {
        if (!weatherInserted && longest !== undefined) {
          // the merged card renders the LONGEST coverage, so its locate
          // slot is that answer's own index in the payload
          merged.push({ answer: longest, key: answerKey(longest, index), slot: answers.indexOf(longest) });
          weatherInserted = true;
        }
        return;
      }
      merged.push({ answer, key: answerKey(answer, index), slot: index });
    });
    return merged;
  }, [answers]);
  const weatherSources = useMemo(
    () =>
      answers
        .filter(
          (answer): answer is Extract<AnswerData, { template: "answer/weather.html" }> =>
            answer.template === "answer/weather.html",
        )
        .map((a) => ({ service: a.service, url: a.url })),
    [answers],
  );

  if (answers.length === 0) {
    return null;
  }

  return (
    <section aria-label={t("answers")} className="space-y-2">
      {visible.map(({ answer, key, slot }) => {
        return (
          // the card frame is what tells a plugin answer apart from an
          // organic result at a glance; the slot is the AI Overview's
          // citation-locate key (data-ai-source, answered by the host)
          <div className={cn(ANSWER_HIGHLIGHT, "animate-fade-in")} data-ai-source={`answer:${slot}`} key={key}>
            {answer.template === "answer/translations.html" ? (
              <TranslationsAnswer answer={answer} query={query} />
            ) : answer.template === "answer/weather.html" ? (
              <WeatherAnswer answer={answer} sources={weatherSources} />
            ) : answer.template === "answer/stock.html" && answer.data ? (
              <StockAnswer answer={answer} />
            ) : answer.template === "answer/stock.html" ? (
              // a stock answer without its payload degrades to the raw
              // text -- the payload-bound card would crash on it
              <LegacyAnswer answer={{ ...answer, data: undefined }} />
            ) : (
              <LegacyAnswer answer={answer} />
            )}
          </div>
        );
      })}
    </section>
  );
});
