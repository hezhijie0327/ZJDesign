// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import type { AnswerData } from "../types.ts";
import { AnswerSurface } from "./AnswerSurface.tsx";
import { GeneralAnswer } from "./General.tsx";

/** The classic page's direct-answer entry point: a structured payload hands
    off to AnswerSurface (the SAME component the AI rows draw at their
    compact size); a payload the theme has no surface for lands on the
    general text. The upstream template name this serves is still
    ``answer/legacy.html`` — the server's label for "plugin answer without a
    dedicated template", not a statement about this code. */
export function DirectAnswer({ answer }: { answer: Extract<AnswerData, { template: "answer/legacy.html" }> }) {
  const data = answer.data;
  if (data) {
    return (
      <AnswerSurface
        answer={{ kind: data.kind, text: answer.answer, data: data as unknown as Record<string, unknown> }}
      />
    );
  }
  return <GeneralAnswer text={answer.answer} url={answer.url} />;
}
