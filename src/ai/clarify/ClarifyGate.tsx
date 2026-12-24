// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/** The clarify / ask_user GATE: the run blocks on the model's questions
    until the user picks options (or skips).  It composes the family
    FormDialog shell — the same field stack, cancel/submit pair and modal
    semantics as every other create-row form — instead of a hand-rolled
    notice slip. */

import { useEffect, useRef, useState } from "react";
import { Field } from "../../elements/Form/index.ts";
import { FormDialog } from "../../elements/FormDialog/index.ts";
import { Input } from "../../elements/Input/index.ts";
import { useZjT } from "../../i18n/index.ts";
import { CHIP_OUTLINE, CHIP_OUTLINE_ACTIVE, CHIP_OUTLINE_IDLE, cn } from "../../styles/index.ts";
import type { AiAskQuestion } from "../types.ts";

export interface ClarifyGateProps {
  /** The run's waiting questions (null = not waiting on the clarify gate) */
  ask: { intro: string; questions: AiAskQuestion[] } | null;
  /** The submitted transcript (`null` = skipped: the run proceeds on its
      best interpretation) */
  onSubmit?: (text: string | null) => void;
  open: boolean;
}

export function ClarifyGate({ ask, onSubmit, open }: ClarifyGateProps) {
  const t = useZjT();
  const [picked, setPicked] = useState<Record<number, string[]>>({});
  const [note, setNote] = useState("");
  const submitted = useRef(false);
  const askKey = ask
    ? `${ask.intro}\u0000${ask.questions.map((question) => `${question.q}:${question.options.join(",")}`).join("\u0000")}`
    : "";
  // a fresh ask always starts unanswered (the gate instance stays mounted
  // across runs — FormDialog owns its own exit window); reset on OPEN and
  // on a different ask, never on the closing edge (the submitted guard
  // must hold through the exit fade)
  const prev = useRef({ open: false, key: "" });
  useEffect(() => {
    if ((open && !prev.current.open) || askKey !== prev.current.key) {
      submitted.current = false;
      setPicked({});
      setNote("");
    }
    prev.current = { open, key: askKey };
  }, [open, askKey]);

  const toggle = (qi: number, option: string, type: "single" | "multi") => {
    setPicked((prev) => {
      const current = prev[qi] ?? [];
      const next =
        type === "single"
          ? current.includes(option)
            ? []
            : [option]
          : current.includes(option)
            ? current.filter((item) => item !== option)
            : [...current, option];
      return { ...prev, [qi]: next };
    });
  };

  const submit = () => {
    if (!ask || submitted.current) {
      return;
    }
    submitted.current = true;
    // the transcript travels to the model AND is replayed in the clarify
    // archive -- the punctuation comes from the catalog so an English
    // session reads as English (full-width marks in zh-CN)
    const join = t("ai_clarify_options_join");
    const lines = ask.questions.map((question, index) =>
      t("ai_clarify_answer_line", {
        n: String(index + 1),
        q: question.q,
        a: (picked[index] ?? []).join(join) || t("ai_clarify_none"),
      }),
    );
    if (note.trim()) {
      lines.push(t("ai_clarify_more_line", { label: t("ai_clarify_more"), text: note.trim() }));
    }
    // confirmed with NOTHING picked and nothing typed: degrade to the skip
    // path (research without a clarified direction)
    const hasInput = ask.questions.some((_, qi) => (picked[qi] ?? []).length > 0) || note.trim().length > 0;
    onSubmit?.(hasInput ? lines.join("\n") : null);
  };

  const skip = () => {
    if (submitted.current) {
      return;
    }
    submitted.current = true;
    onSubmit?.(null);
  };

  return (
    <FormDialog
      cancelLabel={t("ai_clarify_skip")}
      description={ask?.intro || undefined}
      onCancel={skip}
      onSubmit={submit}
      open={open && ask !== null}
      submitLabel={t("ai_clarify_confirm")}
      title={t("ai_clarify_title")}
    >
      {ask?.questions.map((question, qi) => (
        <Field key={qi} label={question.q}>
          <div aria-label={question.q} className="flex flex-wrap gap-1.5" role="group">
            {question.options.map((option) => {
              const on = (picked[qi] ?? []).includes(option);
              return (
                <button
                  aria-pressed={on}
                  className={cn(CHIP_OUTLINE, on ? CHIP_OUTLINE_ACTIVE : CHIP_OUTLINE_IDLE)}
                  key={option}
                  onClick={() => {
                    toggle(qi, option, question.type);
                  }}
                  type="button"
                >
                  {option}
                </button>
              );
            })}
          </div>
        </Field>
      ))}
      <Field htmlFor="ai-clarify-note" label={t("ai_clarify_more")}>
        <Input
          id="ai-clarify-note"
          onChange={(event) => {
            setNote(event.target.value);
          }}
          value={note}
        />
      </Field>
    </FormDialog>
  );
}
