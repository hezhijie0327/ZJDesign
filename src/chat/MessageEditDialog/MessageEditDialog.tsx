import {
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { AutoGrowTextarea } from "../../atoms/AutoGrowTextarea/index.ts";
import { Button } from "../../atoms/Button/index.ts";
import { Modal } from "../../elements/Modal/index.ts";
import { useZjT } from "../../i18n/index.ts";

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
  renderEditor?: (ctx: {
    value: string;
    onChange: (next: string) => void;
    registerReady: (ready: boolean) => void;
    autoFocus: boolean;
  }) => ReactNode;
  labels?: MessageEditDialogLabels;
}

export function MessageEditDialog({
  open,
  onOpenChange,
  initialValue,
  onSubmit,
  allowResend = false,
  notice,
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

  const onEditorKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (
      event.key === "Enter" &&
      (event.metaKey || event.ctrlKey) &&
      !composingRef.current &&
      !event.nativeEvent.isComposing &&
      event.keyCode !== 229
    ) {
      event.preventDefault();
      void submit(allowResend ? "resend" : "save");
    }
  };

  const submitDisabled = !ready || submitting || draft.trim().length === 0;
  const compactButtonClass = "h-8 px-3 text-control";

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
          onKeyDown={onEditorKeyDown}
          onCompositionStart={() => {
            composingRef.current = true;
          }}
          onCompositionEnd={() => {
            composingRef.current = false;
          }}
        >
          {renderEditor ? (
            renderEditor({
              value: draft,
              onChange: setDraft,
              registerReady,
              autoFocus: true,
            })
          ) : (
            <AutoGrowTextarea
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              aria-label={title}
              maxHeight={360}
              autoFocus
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
              <Button
                variant="outline"
                size="sm"
                className={compactButtonClass}
                disabled={submitDisabled}
                onClick={() => void submit("save")}
              >
                {saveLabel}
              </Button>
            ) : null}
            {notice ? <div className="text-xs text-ink-3">{notice}</div> : null}
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              className={compactButtonClass}
              disabled={submitting}
              onClick={() => onOpenChange(false)}
            >
              {labels?.cancel ?? t("chat.cancelEdit")}
            </Button>
            <Button
              variant="primary"
              size="sm"
              className={compactButtonClass}
              disabled={submitDisabled}
              onClick={() => void submit(allowResend ? "resend" : "save")}
            >
              {allowResend ? (labels?.resend ?? t("chat.saveAndResend")) : saveLabel}
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
