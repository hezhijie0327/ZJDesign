import { Check, X } from "lucide-react";
import { type KeyboardEvent, type ReactNode, useEffect, useRef, useState } from "react";
import { AutoGrowTextarea } from "../../atoms/AutoGrowTextarea/index.ts";
import { IconButton } from "../../atoms/IconButton/index.ts";
import { useZjT } from "../../i18n/index.ts";
import { cn, INPUT_IDLE } from "../../styles/index.ts";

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
  /** Optional footer render prop (draft, commit). When provided the field
   *  stacks above the custom footer instead of the default check/close icons,
   *  keeping InlineEdit's focus/select and Escape / Ctrl/Cmd+Enter contract. */
  footer?: (draft: string, commit: () => void) => ReactNode;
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
  footer,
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

  const fieldClass = cn(
    "min-w-0 flex-1 rounded-field border bg-surface text-control text-ink outline-none",
    INPUT_IDLE,
  );

  if (footer) {
    return (
      <div className={cn("flex w-full flex-col gap-2", className)}>
        <div className="flex w-full items-start gap-1.5">
          <AutoGrowTextarea
            aria-label={label}
            className={cn(fieldClass, "px-2.5 py-1.5 text-base leading-relaxed")}
            dir="auto"
            maxLength={maxLength}
            onChange={(event) => {
              setDraft(event.target.value);
            }}
            onKeyDown={onKeyDown}
            placeholder={placeholder}
            ref={ref as React.Ref<HTMLTextAreaElement>}
            value={draft}
          />
        </div>
        {footer(draft, commit)}
      </div>
    );
  }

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
      <IconButton
        size="sm"
        label={t("inlineEdit.save")}
        className="mt-0.5 text-accent"
        disabled={!draft.trim()}
        onClick={commit}
      >
        <Check aria-hidden="true" className="size-3.5" />
      </IconButton>
      <IconButton size="sm" label={t("inlineEdit.cancel")} className="mt-0.5" onClick={onCancel}>
        <X aria-hidden="true" className="size-3.5" />
      </IconButton>
    </div>
  );
}
