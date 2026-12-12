// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import type { AnswerData } from "../types.ts";
import { ConnectivityAnswer } from "./Connectivity.tsx";
import { GeneralAnswer } from "./General.tsx";
import { HashAnswer } from "./Hash.tsx";
import { StatsAnswer } from "./Stats.tsx";
import { TimeAnswer } from "./Time.tsx";
import { UnitConverterAnswer } from "./UnitConverter.tsx";
import { ValueAnswer } from "./Value.tsx";

/** The direct-answer dispatcher: every structured payload hands off to its
    own answer component (hash, stats, time zone, colors, the connectivity
    checks, unit conversion); a payload the theme has no layout for lands on
    the general surface. The upstream template name this entry serves is
    still ``answer/legacy.html`` — that is the server's label for "plugin
    answer without a dedicated template", not a statement about this code. */
export function DirectAnswer({ answer }: { answer: Extract<AnswerData, { template: "answer/legacy.html" }> }) {
  const data = answer.data;
  if (data?.kind === "unit_conversion") {
    return <UnitConverterAnswer data={data} />;
  }
  if (data?.kind === "tor_check" || data?.kind === "self") {
    return <ConnectivityAnswer data={data} />;
  }
  if (data?.kind === "hash") {
    return <HashAnswer data={data} />;
  }
  if (data?.kind === "stats") {
    return <StatsAnswer data={data} />;
  }
  if (data?.kind === "time") {
    return <TimeAnswer data={data} />;
  }
  if (data?.kind === "value") {
    return <ValueAnswer data={data} />;
  }
  return <GeneralAnswer answer={answer} />;
}
