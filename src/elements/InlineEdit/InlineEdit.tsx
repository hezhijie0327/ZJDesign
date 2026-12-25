import { Check, X } from "lucide-react";
import { type ReactNode, useCallback, useEffect, useRef, useState } from "react";

import { IconButton } from "../../atoms/IconButton/IconButton.tsx";
import { TipTapEditor } from "../../editor/tiptap/TipTapEditor.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import { INPUT, INPUT_FOCUS_WITHIN } from "../../styles/fragments.ts";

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

/** The family inline editor: a TipTap plain-text surface on the shared INPUT
 *  optical shell (`format="text"` so notes with `*`/`#` never get markdown
 *  escaping), with confirm/cancel `IconButton` atoms and the row keyboard
 *  contract — Enter saves (one-line), Ctrl/Cmd+Enter saves (`autoGrow`),
 *  Escape cancels, and handled keys never leak to the host surface. IME
 *  composition (isComposing / keyCode 229) never saves or cancels. Mounting
 *  focuses the surface and selects the draft via a DOM Range (contenteditable
 *  has no `.select()`). */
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
  const [editorDom, setEditorDom] = useState<HTMLDivElement | null>(null);
  const initializedRef = useRef(false);

  useEffect(() => {
    if (!editorDom || initializedRef.current) return;
    initializedRef.current = true;
    editorDom.focus();
    const range = document.createRange();
    range.selectNodeContents(editorDom);
    const selection = window.getSelection();
    selection?.removeAllRanges();
    selection?.addRange(range);
  }, [editorDom]);

  const commit = useCallback(() => {
    const next = draft.trim();
    if (!next) {
      return;
    }
    onSave(next);
  }, [draft, onSave]);

  const handleChange = useCallback(
    (next: string) => {
      setDraft(maxLength !== undefined ? next.slice(0, maxLength) : next);
    },
    [maxLength],
  );

  const field = (
    <div
      className={cn(INPUT, INPUT_FOCUS_WITHIN, "min-w-0 flex-1 px-2.5 py-1.5", !autoGrow && "flex items-center py-1")}
    >
      <TipTapEditor
        className="w-full min-w-0 [&_.zjs-editor]:p-0"
        editableProps={{
          dir: "auto",
          "aria-label": label,
        }}
        editableRef={setEditorDom}
        format="text"
        label={label}
        onChange={handleChange}
        onKeyDownCapture={(event) => {
          event.stopPropagation();
          const composing = event.nativeEvent.isComposing || event.keyCode === 229;
          if (composing) return;
          if (event.key === "Escape") {
            event.preventDefault();
            onCancel();
            return;
          }
          if (event.key === "Enter" && (!autoGrow || event.metaKey || event.ctrlKey) && !event.shiftKey) {
            event.preventDefault();
            commit();
          }
        }}
        placeholder={placeholder}
        singleLine={!autoGrow}
        toolbar={false}
        value={draft}
      />
    </div>
  );

  if (footer) {
    return (
      <div className={cn("flex w-full flex-col gap-2", className)}>
        {field}
        {footer(draft, commit)}
      </div>
    );
  }

  return (
    <div className={cn("flex w-full items-start gap-1.5", className)}>
      {field}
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
