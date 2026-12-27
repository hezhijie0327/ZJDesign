import {
  type FocusEvent,
  type HTMLAttributes,
  type KeyboardEvent,
  lazy,
  type Ref,
  Suspense,
  useCallback,
  useMemo,
  useRef,
} from "react";

import { cn } from "../styles/cn.ts";

/** Lazily code-split TipTap field surface: ./chat static entry never pulls TipTap. */
const LazyTipTapSurface = lazy(() =>
  import("../editor/tiptap/TipTapEditor.tsx").then((module) => ({ default: module.TipTapEditor })),
);

type SurfaceHtmlProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  "className" | "style" | "ref" | "children" | "defaultValue" | "defaultChecked" | "suppressContentEditableWarning"
>;

export interface ChatFieldEditorProps {
  value: string;
  onChange: (value: string) => void;
  label: string;
  placeholder?: string;
  singleLine?: boolean;
  format?: "markdown" | "text";
  toolbar?: boolean;
  toolbarClassName?: string;
  minHeight?: string;
  maxHeight?: string;
  autoFocus?: boolean;
  /** Focus and select all text when the field mounts (rename fields). */
  selectOnMount?: boolean;
  disabled?: boolean;
  compact?: boolean;
  className?: string;
  /** Extra classes on the progressive native fallback textarea while the chunk loads. */
  fallbackClassName?: string;
  onKeyDownCapture?: (event: KeyboardEvent<HTMLElement>) => void;
  onBlur?: (event: FocusEvent<HTMLElement>) => void;
  onFocus?: (event: FocusEvent<HTMLElement>) => void;
  onCompositionStart?: () => void;
  onCompositionEnd?: () => void;
  editableRef?: (el: HTMLDivElement | null) => void;
  editableProps?: SurfaceHtmlProps;
  ghostText?: string | null;
  /** Receives the mounted input element (fallback textarea first, contenteditable once loaded). */
  surfaceRef?: Ref<HTMLTextAreaElement | HTMLDivElement>;
}

function assignRef<T>(ref: Ref<T> | undefined, node: T | null): void {
  if (!ref) return;
  if (typeof ref === "function") ref(node);
  else ref.current = node;
}

function selectDomContents(el: HTMLDivElement): void {
  el.focus();
  const doc = el.ownerDocument;
  const win = doc.defaultView;
  if (!win) return;
  const selection = win.getSelection();
  if (!selection) return;
  const range = doc.createRange();
  range.selectNodeContents(el);
  selection.removeAllRanges();
  selection.addRange(range);
}

/** Internal lazy TipTap text field for ./chat surfaces that must stay free of
 *  static TipTap imports. Props are declared locally (never importing editor
 *  types statically) and forwarded 1:1 to the lazily imported TipTapEditor.
 *  The Suspense fallback is a real, matched-height native textarea riding the
 *  same value/onChange/key handlers, so the field is interactive immediately
 *  on first paint (progressive enhancement, zero layout jump). */
export function ChatFieldEditor({
  value,
  onChange,
  label,
  placeholder,
  singleLine,
  format,
  toolbar = false,
  toolbarClassName,
  minHeight,
  maxHeight,
  autoFocus = false,
  selectOnMount = false,
  disabled = false,
  compact = false,
  className,
  fallbackClassName,
  onKeyDownCapture,
  onBlur,
  onFocus,
  onCompositionStart,
  onCompositionEnd,
  editableRef,
  editableProps,
  ghostText,
  surfaceRef,
}: ChatFieldEditorProps) {
  const surfaceRefRef = useRef(surfaceRef);
  surfaceRefRef.current = surfaceRef;
  const editableRefRef = useRef(editableRef);
  editableRefRef.current = editableRef;
  const autoFocusRef = useRef(autoFocus);
  autoFocusRef.current = autoFocus;
  const selectOnMountRef = useRef(selectOnMount);
  selectOnMountRef.current = selectOnMount;

  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  const fallbackRef = useCallback((el: HTMLTextAreaElement | null) => {
    assignRef(surfaceRefRef.current, el);
    if (el) {
      if (autoFocusRef.current || selectOnMountRef.current) {
        el.focus();
        if (selectOnMountRef.current) el.select();
      }
    }
  }, []);

  const handleTipTapRef = useCallback((el: HTMLDivElement | null) => {
    assignRef(surfaceRefRef.current, el);
    editableRefRef.current?.(el);
    if (el && selectOnMountRef.current) selectDomContents(el);
  }, []);

  const mergedEditableProps = useMemo<SurfaceHtmlProps>(
    () => ({
      ...(editableProps ?? {}),
      ...(onBlur ? { onBlur } : {}),
      ...(onFocus ? { onFocus } : {}),
      ...(onCompositionStart ? { onCompositionStart } : {}),
      ...(onCompositionEnd ? { onCompositionEnd } : {}),
    }),
    [editableProps, onBlur, onFocus, onCompositionStart, onCompositionEnd],
  );

  const sizeStyle = {
    ...(minHeight ? { minHeight } : {}),
    ...(maxHeight ? { maxHeight, overflowY: "auto" as const } : {}),
  };

  return (
    <Suspense
      fallback={
        <textarea
          aria-label={label}
          className={cn(
            "w-full min-w-0 resize-none border-0 bg-transparent text-ink outline-none leading-relaxed placeholder:text-ink-3 disabled:opacity-50",
            compact ? "text-base" : "p-3 max-sm:text-base sm:text-sm",
            className,
            fallbackClassName,
          )}
          disabled={disabled}
          onBlur={(event) => {
            if (event.currentTarget.isConnected) onBlur?.(event);
          }}
          onChange={(event) => onChangeRef.current(event.target.value)}
          onCompositionEnd={() => onCompositionEnd?.()}
          onCompositionStart={() => onCompositionStart?.()}
          onFocus={(event) => onFocus?.(event)}
          onKeyDownCapture={(event) => onKeyDownCapture?.(event)}
          placeholder={placeholder}
          ref={fallbackRef}
          rows={singleLine ? 1 : 2}
          style={sizeStyle}
          value={value}
        />
      }
    >
      <LazyTipTapSurface
        autoFocus={autoFocus}
        className={className}
        compact={compact}
        disabled={disabled}
        editableProps={mergedEditableProps}
        editableRef={handleTipTapRef}
        format={format}
        ghostText={ghostText}
        label={label}
        maxHeight={maxHeight}
        minHeight={minHeight}
        onChange={onChange}
        onKeyDownCapture={onKeyDownCapture}
        placeholder={placeholder}
        singleLine={singleLine}
        toolbar={toolbar}
        toolbarClassName={toolbarClassName}
        value={value}
      />
    </Suspense>
  );
}
