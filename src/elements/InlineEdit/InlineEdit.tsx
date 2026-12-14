import { Check, X } from "lucide-react";
import { type KeyboardEvent, useEffect, useRef, useState } from "react";
import { AutoGrowTextarea } from "../../atoms/AutoGrowTextarea/index.ts";
import { useZjT } from "../../i18n/index.ts";
import { cn } from "../../styles/index.ts";

export interface InlineEditProps {
  /** The committed value — the editor's draft starts from it */
  value: string;
  /** Called with the trimmed draft on the confirm action; the host drops
   *  the editor afterwards */
  onSave: (value: string) => void;
  /** Called on Escape / the cancel button — the host drops the editor */
  onCancel: () => void;
  /** Accessible label for the editor */
  label: string;
  placeholder?: string;
  /** Grow with the content (prose drafts — Enter stays a newline and
   *  Ctrl/Cmd+Enter saves) instead of the one-line row (Enter saves) */
  autoGrow?: boolean;
  maxLength?: number;
  /** Extra classes on the wrapping row */
  className?: string;
}

/** The family inline editor: a border-line field that only turns accent
 *  while focused (a committed gold border reads as "always active"), with
 *  confirm/cancel icon buttons and the row keyboard contract — Enter saves,
 *  Escape cancels, and neither key leaks to the host surface. `autoGrow`
 *  turns it into the prose editor: a long memory reads and edits as text,
 *  not a one-line scroll box. */
export function InlineEdit({
  value,
  onSave,
  onCancel,
  label,
  placeholder,
  autoGrow = false,
  maxLength,
  className,
}: InlineEditProps) {
  const t = useZjT();
  const [draft, setDraft] = useState(value);
  const ref = useRef<HTMLInputElement | HTMLTextAreaElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (el) {
      el.focus();
      el.select();
    }
  }, []);

  const commit = () => {
    const next = draft.trim();
    if (!next) {
      return;
    }
    onSave(next);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    // the row is the editor: Enter saves (one-line), Ctrl/Cmd+Enter saves
    // (prose), Escape cancels — and the drawer must not read either key
    event.stopPropagation();
    if (event.key === "Escape") {
      onCancel();
    }
    if (event.key === "Enter" && (!autoGrow || event.metaKey || event.ctrlKey)) {
      event.preventDefault();
      commit();
    }
  };

  const fieldClass =
    "min-w-0 flex-1 rounded-lg border border-line bg-surface text-control text-ink outline-none transition-colors placeholder:text-ink-3 focus:border-accent-strong";

  return (
    <div className={cn("flex w-full items-start gap-1.5", className)}>
      {autoGrow ? (
        <AutoGrowTextarea
          aria-label={label}
          className={cn(fieldClass, "px-2.5 py-1.5 leading-relaxed")}
          maxLength={maxLength}
          onChange={(event) => {
            setDraft(event.target.value);
          }}
          onKeyDown={onKeyDown}
          placeholder={placeholder}
          ref={ref as React.Ref<HTMLTextAreaElement>}
          value={draft}
        />
      ) : (
        <input
          aria-label={label}
          className={cn(fieldClass, "h-8 px-2.5")}
          dir="auto"
          maxLength={maxLength}
          onChange={(event) => {
            setDraft(event.target.value);
          }}
          onKeyDown={onKeyDown}
          placeholder={placeholder}
          ref={ref as React.Ref<HTMLInputElement>}
          type="text"
          value={draft}
        />
      )}
      <button
        aria-label={t("inlineEdit.save")}
        className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-md text-accent transition-colors hover:bg-surface-2 disabled:pointer-events-none disabled:opacity-40"
        disabled={!draft.trim()}
        onClick={commit}
        title={t("inlineEdit.save")}
        type="button"
      >
        <Check aria-hidden="true" className="size-3.5" />
      </button>
      <button
        aria-label={t("inlineEdit.cancel")}
        className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-md text-ink-3 transition-colors hover:bg-surface-2"
        onClick={onCancel}
        title={t("inlineEdit.cancel")}
        type="button"
      >
        <X aria-hidden="true" className="size-3.5" />
      </button>
    </div>
  );
}
