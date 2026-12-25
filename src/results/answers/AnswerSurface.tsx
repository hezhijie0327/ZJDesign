// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { ConnectivityAnswer } from "./Connectivity.tsx";
import { GeneralAnswer } from "./General.tsx";
import { HashAnswer } from "./Hash.tsx";
import { StatsAnswer } from "./Stats.tsx";
import { StockAnswer } from "./Stock.tsx";
import { TimeAnswer } from "./Time.tsx";
import { TranslationsAnswer } from "./Translations.tsx";
import { UnitConverterAnswer } from "./UnitConverter.tsx";
import { ValueAnswer } from "./Value.tsx";
import { WeatherAnswer } from "./Weather.tsx";

/** The wire shape both AI surfaces receive (research rows and the overview
    context): the plugin's kind, its text and its structured payload. */
export interface AnswerSurfaceData {
  kind?: string;
  text: string;
  data?: Record<string, unknown>;
  /** the plugin/engine label from the `direct_answers` lane (or the source's
      engine chip) — shown in the card header */
  engine?: string;
  url?: string;
}

/** One entry point for every direct answer on every surface: the classic
    page draws it at `card` size, the AI rows at `compact` size — same
    component, same payload, only the layout differs. A payload the theme
    has no surface for falls back to the general text. */
export function AnswerSurface({ answer, compact = false }: { answer: AnswerSurfaceData; compact?: boolean }) {
  const data = answer.data;
  if (data) {
    switch (answer.kind ?? String(data.kind ?? "")) {
      case "tor_check":
      case "self":
        return <ConnectivityAnswer compact={compact} data={data as never} />;
      case "hash":
        return <HashAnswer compact={compact} data={data as never} />;
      case "stats":
        return <StatsAnswer compact={compact} data={data as never} />;
      case "time":
        return <TimeAnswer compact={compact} data={data as never} />;
      case "value":
        return <ValueAnswer compact={compact} data={data as never} />;
      case "unit_conversion":
        return <UnitConverterAnswer compact={compact} data={data as never} />;
      case "weather":
        return (
          <WeatherAnswer
            answer={
              {
                template: "answer/weather.html",
                current: data.current,
                forecasts: data.forecasts ?? [],
                engine: "",
                service: data.service ?? "",
                url: "",
              } as never
            }
            compact={compact}
            sources={[]}
          />
        );
      case "stock":
        return (
          <StockAnswer
            answer={
              {
                template: "answer/stock.html",
                answer: answer.text,
                engine: answer.engine ?? "",
                url: "",
                data,
              } as never
            }
            compact={compact}
          />
        );
      case "translations":
        return (
          <TranslationsAnswer
            answer={
              {
                template: "answer/translations.html",
                engine: answer.engine ?? "",
                translations: data.translations ?? [],
                url: "",
              } as never
            }
            compact={compact}
          />
        );
    }
  }
  return <GeneralAnswer compact={compact} text={answer.text} url={answer.url} />;
}
