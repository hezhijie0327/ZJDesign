import { useState } from "react";
import { Button } from "../../atoms/Button/Button.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import { META, PRESS } from "../../styles/fragments.ts";
import { CopyValueRow } from "../CopyValueRow.tsx";
import type { CalculationAnswer } from "../calculator.ts";
import { tryEvaluateExpression } from "../calculator.ts";
import { ANSWER_CELL, ANSWER_SIZE_SPECS, answerBodyClass, answerShellClass, answerSizeTier } from "./answerStyles.ts";

const KEY_BASE = cn("h-11 rounded-field border border-line text-sm font-medium", PRESS);

export interface CalculatorAnswerProps {
  calc: CalculationAnswer;
  /** Draw the outer `lg` tier shell (default true). Pass `false` when a
   *  caller already owns the outer card frame. */
  framed?: boolean;
}

/** Interactive calculator for the "calculator" plugin: the query-detected
    expression seeds the display and the keypad keeps evaluating live, like
    the Google/DDG calculator cards. Frame ownership is explicit (`framed`)
    so it never double-frames and never renders unframed standalone. */
export function CalculatorAnswer({ calc, framed = true }: CalculatorAnswerProps) {
  const t = useZjT();
  const spec = ANSWER_SIZE_SPECS[answerSizeTier("calculator")];
  const [expression, setExpression] = useState(calc.expr);
  const result = tryEvaluateExpression(expression);
  const press = (key: string) => {
    setExpression((prev) => prev + key);
  };
  const keys: Array<{
    label: string;
    insert?: string;
    span?: string;
    kind?: "op" | "eq";
    action?: () => void;
  }> = [
    { label: "AC", action: () => setExpression("") },
    { label: "⌫", action: () => setExpression((prev) => prev.slice(0, -1)) },
    { label: "(", insert: "(" },
    { label: ")", insert: ")" },
    { label: "÷", insert: "/", kind: "op" },
    { label: "7", insert: "7" },
    { label: "8", insert: "8" },
    { label: "9", insert: "9" },
    { label: "×", insert: "*", kind: "op" },
    { label: "^", insert: "^", kind: "op" },
    { label: "4", insert: "4" },
    { label: "5", insert: "5" },
    { label: "6", insert: "6" },
    { label: "−", insert: "-", kind: "op" },
    { label: "%", insert: "%", kind: "op" },
    { label: "1", insert: "1" },
    { label: "2", insert: "2" },
    { label: "3", insert: "3" },
    { label: "+", insert: "+", kind: "op" },
    { label: "=", kind: "eq" },
    { label: "0", insert: "0", span: "col-span-3" },
    { label: ".", insert: "." },
  ];

  const body = (
    <>
      <div className={cn(ANSWER_CELL, "text-end")}>
        <p className={cn(META, "truncate")} dir="ltr">
          {expression}
          {result ? " =" : ""}
        </p>
        <CopyValueRow value={result ? String(result.value) : ""} toastText={t("copied")}>
          <p className={cn("min-h-9 truncate text-end font-semibold tabular-nums text-ink", spec.hero)} dir="ltr">
            {result ? result.value : ""}
          </p>
        </CopyValueRow>
      </div>
      <div className="mt-3 grid grid-cols-5 gap-2">
        {keys.map((key) =>
          key.kind === "eq" ? (
            <Button
              className={cn("row-span-2 h-auto rounded-field text-base", key.span)}
              key={key.label}
              onClick={() => {
                if (key.action) key.action();
                else if (key.insert) press(key.insert);
              }}
              variant="primary"
            >
              {key.label}
            </Button>
          ) : (
            <Button
              className={cn(
                KEY_BASE,
                key.kind === "op"
                  ? "bg-surface text-accent hover:bg-accent-soft"
                  : "bg-surface text-ink hover:bg-surface-2",
                key.span,
              )}
              key={key.label}
              onClick={() => {
                if (key.action) {
                  key.action();
                } else if (key.insert) {
                  press(key.insert);
                }
              }}
              variant="bare"
            >
              {key.label}
            </Button>
          ),
        )}
      </div>
    </>
  );

  if (framed) {
    return (
      <div className={answerShellClass("lg", "animate-fade-in")}>
        <div className={answerBodyClass("lg")}>{body}</div>
      </div>
    );
  }
  return body;
}
