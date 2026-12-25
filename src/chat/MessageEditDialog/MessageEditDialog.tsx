import {
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { Button } from "../../atoms/Button/Button.tsx";
import { Modal } from "../../elements/Modal/Modal.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { ChatFieldEditor } from "../ChatFieldEditor.tsx";

export interface MessageEditDialogLabels {
  title?: string;
  save?: string;
  resend?: string;
  cancel?: string;
}

export interface MessageEditDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Snapshot read ONLY on the open false-to-true transition; later streaming updates never reset the draft. */
  initialValue: string;
  onSubmit: (nextText: string, mode: "save" | "resend") => Promise<void> | void;
  /** When true, show a secondary Save (mode="save") alongside the primary Save & regenerate (mode="resend"). */
  allowResend?: boolean;
  /** Optional note on the left side of the footer (for example a non-reversible fork warning). */
  notice?: ReactNode;
  /** Show the TipTap format toolbar on the default editor (default false). */
  toolbar?: boolean;
  renderEditor?: (ctx: {
    value: string;
    onChange: (next: string) => void;
    registerReady: (ready: boolean) => void;
    autoFocus: boolean;
  }) => ReactNode;
  labels?: MessageEditDialogLabels;
}

/** Modal message editor: snapshot-on-open draft protection, ONE markdown
 *  TipTap surface by default (lazy-loaded via ChatFieldEditor, matching custom
 *  TipTap renderEditor slots), Cmd/Ctrl+Enter commit in capture phase BEFORE
 *  ProseMirror inserts a hard break, and a registerReady gate for custom slots. */
export function MessageEditDialog({
  open,
  onOpenChange,
  initialValue,
  onSubmit,
  allowResend = false,
  notice,
  toolbar = false,
  renderEditor,
  labels,
}: MessageEditDialogProps) {
  const t = useZjT();
  const title = labels?.title ?? t("chat.editMessage");
  const saveLabel = labels?.save ?? t("chat.save");
  const [draft, setDraft] = useState(initialValue);
  const [ready, setReady] = useState(() => !renderEditor);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const prevOpenRef = useRef(false);
  const composingRef = useRef(false);

  useEffect(() => {
    if (open && !prevOpenRef.current) {
      setDraft(initialValue);
      setReady(!renderEditor);
      setSubmitting(false);
      setError(null);
    }
    prevOpenRef.current = open;
  }, [open, initialValue, renderEditor]);

  const registerReady = useCallback((nextReady: boolean) => {
    setReady(nextReady);
  }, []);

  const submit = async (mode: "save" | "resend") => {
    if (submitting || !ready || draft.trim().length === 0) return;
    setSubmitting(true);
    setError(null);
    try {
      await onSubmit(draft, mode);
      setSubmitting(false);
      onOpenChange(false);
    } catch (err) {
      setSubmitting(false);
      setError(err instanceof Error && err.message ? err.message : String(err));
    }
  };

  const onEditorKeyDownCapture = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (
      event.key === "Enter" &&
      (event.metaKey || event.ctrlKey) &&
      !composingRef.current &&
      !event.nativeEvent.isComposing &&
      event.nativeEvent.keyCode !== 229
    ) {
      event.preventDefault();
      event.stopPropagation();
      void submit(allowResend ? "resend" : "save");
    }
  };

  const submitDisabled = !ready || submitting || draft.trim().length === 0;

  return (
    <Modal
      open={open}
      onClose={() => onOpenChange(false)}
      label={title}
      closeLabel={t("misc.close")}
      className="max-w-2xl"
    >
      <div className="p-5">
        <h2 className="text-base font-semibold text-ink">{title}</h2>
        <div
          className="mt-4"
          onCompositionEnd={() => {
            composingRef.current = false;
          }}
          onCompositionStart={() => {
            composingRef.current = true;
          }}
          onKeyDownCapture={onEditorKeyDownCapture}
        >
          {renderEditor ? (
            renderEditor({
              value: draft,
              onChange: setDraft,
              registerReady,
              autoFocus: true,
            })
          ) : (
            <ChatFieldEditor
              autoFocus
              className="w-full rounded-field border border-line bg-surface"
              format="markdown"
              label={title}
              maxHeight="360px"
              minHeight="8rem"
              onChange={setDraft}
              singleLine={false}
              toolbar={toolbar}
              value={draft}
            />
          )}
        </div>
        {error ? (
          <p role="alert" className="mt-3 text-xs text-danger">
            {error}
          </p>
        ) : null}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 flex-wrap items-center gap-3">
            {allowResend ? (
              <Button disabled={submitDisabled} onClick={() => void submit("save")} size="xs" variant="outline">
                {saveLabel}
              </Button>
            ) : null}
            {notice ? <div className="text-xs text-ink-3">{notice}</div> : null}
          </div>
          <div className="flex items-center gap-2">
            <Button disabled={submitting} onClick={() => onOpenChange(false)} size="xs" variant="ghost">
              {labels?.cancel ?? t("chat.cancelEdit")}
            </Button>
            <Button
              disabled={submitDisabled}
              onClick={() => void submit(allowResend ? "resend" : "save")}
              size="xs"
              variant="primary"
            >
              {allowResend ? (labels?.resend ?? t("chat.saveAndResend")) : saveLabel}
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
