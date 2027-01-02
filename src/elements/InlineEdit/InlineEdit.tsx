import { Check, Pencil, X } from "lucide-react";
import { type ReactNode, useCallback, useEffect, useRef, useState } from "react";

import { Button } from "../../atoms/Button/Button.tsx";
import { IconButton } from "../../atoms/IconButton/IconButton.tsx";
import { TipTapEditor } from "../../editor/tiptap/TipTapEditor.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import { INPUT, INPUT_FOCUS_WITHIN } from "../../styles/fragments.ts";

export interface InlineEditProps {
  /** The committed value — every editing session starts its draft from the latest value */
  value: string;
  /** Called with the trimmed non-empty draft on commit; the session then closes */
  onSave: (value: string) => void;
  /** Optional callback on cancel — Escape / cancel button always close the session too */
  onCancel?: () => void;
  /** Accessible label for the editor (and default name of the rest trigger) */
  label: string;
  /** Controlled editing open state (pair with `onOpenChange`); omit for uncontrolled */
  open?: boolean;
  /** Uncontrolled initial open state (default true — mounts directly into editor;
   *  pass false for display-first inline editing with a rest trigger) */
  defaultOpen?: boolean;
  /** Standard controlled-state callback for open transitions */
  onOpenChange?: (open: boolean) => void;
  /** "field" (default — shared INPUT optical box, seamless with host-controlled
   *  edit mounting) or "line" (underline hairline inheriting surrounding typography
   *  via `.zjs-editor-line` for baseline-identical inline title editing) */
  surface?: "line" | "field";
  placeholder?: string;
  /** Grow with the content (prose drafts — Enter stays a newline and
   *  Ctrl/Cmd+Enter saves) instead of the one-line row (Enter saves) */
  autoGrow?: boolean;
  maxLength?: number;
  /** Extra classes on the wrapping row (shared identically by rest and edit states) */
  className?: string;
  /** Accessible name for the rest-state edit trigger (defaults to label) */
  triggerLabel?: string;
  /** Optional footer render prop (draft, commit). When provided the field
   *  stacks above the custom footer instead of the default check/close icons. */
  footer?: (draft: string, commit: () => void) => ReactNode;
}

/** ONE shared field shell recipe used verbatim by the rest `<Button>` and the
 *  editing shell `<div>` so border, padding, font-size and line-height never drift. */
function fieldShellClass(autoGrow: boolean): string {
  return cn(
    INPUT,
    INPUT_FOCUS_WITHIN,
    "flex w-full min-w-0 items-center gap-2 px-2.5 py-1.5 text-start leading-relaxed",
    !autoGrow && "py-1",
  );
}

function outerClass(isLine: boolean, hasFooter: boolean, className?: string): string {
  if (isLine) {
    return hasFooter
      ? cn("group flex w-full max-w-full min-w-0 flex-col items-start gap-2 leading-normal", className)
      : cn("group flex max-w-full min-w-0 items-center gap-1.5 leading-normal", className);
  }
  return cn("flex w-full min-w-0", hasFooter ? "flex-col gap-2" : "items-start", className);
}

interface InlineEditSessionProps {
  value: string;
  onSave: (value: string) => void;
  onCancel?: () => void;
  label: string;
  placeholder?: string;
  autoGrow: boolean;
  maxLength?: number;
  className?: string;
  footer?: (draft: string, commit: () => void) => ReactNode;
  surface: "field" | "line";
  requestClose: () => void;
}

/** One editing session: remounts per open so draft and focus/select start fresh. */
function InlineEditSession({
  value,
  onSave,
  onCancel,
  label,
  placeholder,
  autoGrow,
  maxLength,
  className,
  footer,
  surface,
  requestClose,
}: InlineEditSessionProps) {
  const t = useZjT();
  const [draft, setDraft] = useState(value);
  const [editorDom, setEditorDom] = useState<HTMLDivElement | null>(null);
  const initializedRef = useRef(false);
  const composingRef = useRef(false);
  const isLine = surface === "line";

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
    requestClose();
  }, [draft, onSave, requestClose]);

  const cancel = useCallback(() => {
    onCancel?.();
    requestClose();
  }, [onCancel, requestClose]);

  const handleChange = useCallback(
    (next: string) => {
      // Never rewrite controlled content mid-IME composition; slice by code
      // point afterwards so surrogate pairs (emoji / CJK ext) never split.
      if (composingRef.current || maxLength === undefined) {
        setDraft(next);
        return;
      }
      setDraft(Array.from(next).slice(0, maxLength).join(""));
    },
    [maxLength],
  );

  const editor = (
    <TipTapEditor
      className="zjs-editor-inplace w-full min-w-0 [&_.zjs-editor]:p-0"
      editableProps={{
        dir: "auto",
        "aria-label": label,
        onCompositionStart: () => {
          composingRef.current = true;
        },
        onCompositionEnd: () => {
          composingRef.current = false;
          if (maxLength !== undefined) {
            setDraft((prev) => Array.from(prev).slice(0, maxLength).join(""));
          }
        },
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
          cancel();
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
  );

  // Default confirm/cancel icons: for `field` they ride INSIDE the shell's fixed
  // 44px (`w-11`) right slot (same slot that holds the Pencil at rest) so the
  // field box never narrows by 68px on open and text wrap width is unchanged.
  const icons = (
    <>
      <IconButton
        size="xs"
        label={t("inlineEdit.save")}
        className={isLine ? "size-6 text-accent" : "size-5 text-accent"}
        disabled={!draft.trim()}
        onClick={commit}
      >
        <Check aria-hidden="true" className={isLine ? "size-3.5" : "size-3"} />
      </IconButton>
      <IconButton size="xs" label={t("inlineEdit.cancel")} className={isLine ? "size-6" : "size-5"} onClick={cancel}>
        <X aria-hidden="true" className={isLine ? "size-3.5" : "size-3"} />
      </IconButton>
    </>
  );

  const field = isLine ? (
    <div
      className={cn(
        "zjs-editor-line relative min-w-0 border-b border-transparent bg-transparent px-0 py-0.5 leading-[inherit] transition-colors dur-fast ease-standard focus-within:border-accent",
        autoGrow || footer ? "w-full flex-1" : "w-auto max-w-full shrink-0",
      )}
    >
      {autoGrow || footer ? (
        editor
      ) : (
        <div className="grid w-max max-w-full">
          <span
            aria-hidden="true"
            className="invisible col-start-1 row-start-1 min-w-0 max-w-full overflow-hidden whitespace-pre leading-[inherit]"
          >
            {draft || placeholder || "\u00A0"}
          </span>
          <div className="col-start-1 row-start-1 min-w-0 max-w-full">{editor}</div>
        </div>
      )}
    </div>
  ) : (
    <div className={fieldShellClass(autoGrow)}>
      <div className="min-w-0 flex-1">{editor}</div>
      {footer ? (
        <div aria-hidden="true" className="w-11 shrink-0" />
      ) : (
        <div className="flex w-11 shrink-0 items-center justify-end gap-1">{icons}</div>
      )}
    </div>
  );

  return (
    <div data-zjs-escape-local="" className={outerClass(isLine, Boolean(footer), className)}>
      {footer ? (
        <>
          {field}
          {footer(draft, commit)}
        </>
      ) : isLine ? (
        <>
          {field}
          <div className="flex shrink-0 items-center gap-1">{icons}</div>
        </>
      ) : (
        field
      )}
    </div>
  );
}

/** The family inline editor — ONE read↔edit component that edits IN PLACE with
 *  the original typography and box footprint: `surface="field"` reuses one exact
 *  shell recipe (padding, border, line-height and 44px right icon slot shared
 *  verbatim between rest `<Button>` and edit shell — icons live inside the shell
 *  so the box never narrows and text never re-wraps), and `surface="line"` uses
 *  `.zjs-editor-line` + an invisible sizer so font family/size/weight/line-height,
 *  baseline and underline width stay pixel-identical between rest and edit.
 *  Closes itself on save or cancel. Controlled via `open` + `onOpenChange`, or
 *  uncontrolled via `defaultOpen` (default true — mounts straight into the
 *  editor for host-conditional edit mounting, pass `defaultOpen={false}` for a
 *  display-first trigger). Enter saves (one-line), Ctrl/Cmd+Enter saves
 *  (`autoGrow`), Escape cancels, IME composition (`isComposing` / keyCode 229)
 *  never saves or cancels, and `data-zjs-escape-local` keeps Escape inside an
 *  enclosing dialog local to the editor. Every session focuses and selects its
 *  fresh draft via a DOM Range on mount. */
export function InlineEdit({
  value,
  onSave,
  onCancel,
  label,
  open,
  defaultOpen = true,
  onOpenChange,
  surface = "field",
  placeholder,
  autoGrow = false,
  maxLength,
  className,
  triggerLabel,
  footer,
}: InlineEditProps) {
  const [innerOpen, setInnerOpen] = useState(defaultOpen);
  const isOpen = open ?? innerOpen;

  const openSession = useCallback(() => {
    if (open === undefined) setInnerOpen(true);
    onOpenChange?.(true);
  }, [open, onOpenChange]);

  const requestClose = useCallback(() => {
    if (open === undefined) setInnerOpen(false);
    onOpenChange?.(false);
  }, [open, onOpenChange]);

  const isLine = surface === "line";

  if (!isOpen) {
    return (
      <div data-zjs-escape-local="" className={outerClass(isLine, Boolean(footer), className)}>
        <Button
          variant="bare"
          type="button"
          aria-label={triggerLabel ?? label}
          onClick={openSession}
          className={
            isLine
              ? cn(
                  "flex min-w-0 max-w-full items-center gap-1.5 border-b border-transparent bg-transparent px-0 py-0.5 text-start leading-[inherit] transition-colors dur-fast ease-standard hover:border-line",
                  autoGrow || footer ? "w-full flex-1" : "w-auto shrink-0",
                )
              : fieldShellClass(autoGrow)
          }
        >
          <span className={cn("min-w-0", (!isLine || autoGrow || footer) && "flex-1", !value && "text-ink-3")}>
            {value || placeholder || "\u00A0"}
          </span>
          {isLine ? (
            <Pencil
              aria-hidden="true"
              className="size-3.5 shrink-0 text-ink-3 transition-colors dur-fast group-hover:text-accent"
            />
          ) : (
            <span className="flex w-11 shrink-0 items-center justify-end">
              <Pencil
                aria-hidden="true"
                className="size-3.5 text-ink-3 transition-colors dur-fast group-hover:text-accent"
              />
            </span>
          )}
        </Button>
      </div>
    );
  }

  return (
    <InlineEditSession
      value={value}
      onSave={onSave}
      onCancel={onCancel}
      label={label}
      placeholder={placeholder}
      autoGrow={autoGrow}
      maxLength={maxLength}
      className={className}
      footer={footer}
      surface={surface}
      requestClose={requestClose}
    />
  );
}
