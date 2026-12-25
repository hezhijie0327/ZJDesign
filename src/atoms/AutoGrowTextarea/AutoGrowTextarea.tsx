import { type ComponentProps, useEffect, useRef } from "react";

import { cn, INPUT, INPUT_IDLE } from "../../styles/index.ts";

type NativeTextareaProps = Omit<ComponentProps<"textarea">, "className" | "rows" | "style">;

/** The ask-pane / composer textarea: grows with its content up to `maxHeight`
 *  (default 12rem) or `maxRows` (line-height derived when `maxHeight` is not
 *  given), then scrolls internally. Re-measures on width changes via a
 *  ResizeObserver so narrowing or widening a side panel re-wraps cleanly. */
export function AutoGrowTextarea({
  className = "",
  maxHeight,
  maxRows,
  minRows = 1,
  ref,
  value,
  ...rest
}: NativeTextareaProps & {
  className?: string;
  /** Explicit pixel cap (takes precedence over maxRows; default 192 when neither given) */
  maxHeight?: number;
  /** Maximum visible line count before internal scrolling */
  maxRows?: number;
  /** Minimum row count (default 1) */
  minRows?: number;
  /** React 19 ref-as-prop — the callers drive focus/blur/selection */
  ref?: ComponentProps<"textarea">["ref"];
}) {
  const innerRef = useRef<HTMLTextAreaElement | null>(null);
  const maxHeightRef = useRef(maxHeight);
  maxHeightRef.current = maxHeight;
  const maxRowsRef = useRef(maxRows);
  maxRowsRef.current = maxRows;
  const measureRef = useRef<() => void>(() => {});

  const measure = () => {
    const el = innerRef.current;
    if (!el) return;
    el.style.height = "auto";
    const cs = window.getComputedStyle(el);
    const borderY = el.offsetHeight - el.clientHeight;
    const padY = (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0);
    const lh = parseFloat(cs.lineHeight) || (parseFloat(cs.fontSize) || 16) * 1.5;
    const rowsCap = maxRowsRef.current;
    const explicitMax = maxHeightRef.current;
    const cap = explicitMax ?? (rowsCap && rowsCap > 0 ? Math.round(lh * rowsCap + padY + borderY) : 192);
    el.style.maxHeight = `${cap}px`;
    el.style.height = `${Math.min(el.scrollHeight + borderY, cap)}px`;
  };
  measureRef.current = measure;

  const setRef = (el: HTMLTextAreaElement | null) => {
    innerRef.current = el;
    if (typeof ref === "function") {
      ref(el);
    } else if (ref) {
      ref.current = el;
    }
  };

  // Re-measure after every render (no dependency array on purpose — the
  // pane is controlled, its parent re-renders on every keystroke).
  useEffect(() => {
    measure();
  });

  // Width changes change wrapping without changing `value`; track width only
  // so height mutations never re-trigger this observer in a loop.
  useEffect(() => {
    const el = innerRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    let lastWidth = el.offsetWidth;
    const observer = new ResizeObserver(() => {
      if (el.offsetWidth !== lastWidth) {
        lastWidth = el.offsetWidth;
        measureRef.current();
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <textarea
      {...rest}
      className={cn(INPUT, INPUT_IDLE, "resize-none overflow-y-auto py-2", className)}
      ref={setRef}
      rows={Math.max(1, minRows)}
      style={maxHeight !== undefined ? { maxHeight } : undefined}
      value={value}
    />
  );
}
