// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/** The clarify / ask_user GATE on the family `FormDialog` shell. Option chips
 *  ride `Button variant="bare"`, the free-text note rides TipTap `SearchBox
 *  variant="field"` (`format="text"`, singleLine Enter submits via the gate's
 *  IME-safe submit with `submitted` re-entry lock; `SearchBox field` renders
 *  a `<div>` shell so no `<form>` nests inside `FormDialog`'s form). */

import { useEffect, useId, useRef, useState } from "react";
import { Button } from "../../atoms/Button/Button.tsx";
import { Field } from "../../elements/Field/Field.tsx";
import { FormDialog } from "../../elements/FormDialog/FormDialog.tsx";
import { SearchBox } from "../../elements/SearchBox/SearchBox.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import { CHIP_OUTLINE, CHIP_OUTLINE_ACTIVE, CHIP_OUTLINE_IDLE } from "../../styles/fragments.ts";
import type { AiAskQuestion } from "../types.ts";

export interface ClarifyGateProps {
  /** The run's waiting questions (null = not waiting on the clarify gate) */
  ask: { intro: string; questions: AiAskQuestion[] } | null;
  /** The submitted transcript (`null` = skipped) */
  onSubmit?: (text: string | null) => void;
  open: boolean;
}

export function ClarifyGate({ ask, onSubmit, open }: ClarifyGateProps) {
  const t = useZjT();
  const noteId = useId();
  const [picked, setPicked] = useState<Record<number, string[]>>({});
  const [note, setNote] = useState("");
  const submitted = useRef(false);
  const askKey = ask
    ? `${ask.intro}\u0000${ask.questions.map((question) => `${question.q}:${question.options.join(",")}`).join("\u0000")}`
    : "";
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
                <Button
                  aria-pressed={on}
                  className={cn(CHIP_OUTLINE, on ? CHIP_OUTLINE_ACTIVE : CHIP_OUTLINE_IDLE)}
                  key={option}
                  onClick={() => toggle(qi, option, question.type)}
                  variant="bare"
                >
                  {option}
                </Button>
              );
            })}
          </div>
        </Field>
      ))}
      <Field label={t("ai_clarify_more")}>
        <SearchBox
          format="text"
          id={noteId}
          label={t("ai_clarify_more")}
          onChange={setNote}
          onSubmit={() => submit()}
          placeholder={t("ai_clarify_more")}
          singleLine
          value={note}
          variant="field"
        />
      </Field>
    </FormDialog>
  );
}
