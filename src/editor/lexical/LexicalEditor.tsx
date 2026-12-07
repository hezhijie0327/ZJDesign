import { CodeHighlightNode, CodeNode } from "@lexical/code";
import { AutoLinkNode, LinkNode } from "@lexical/link";
import { ListItemNode, ListNode } from "@lexical/list";
import { $convertFromMarkdownString, $convertToMarkdownString } from "@lexical/markdown";
import { AutoFocusPlugin } from "@lexical/react/LexicalAutoFocusPlugin";
import { LexicalComposer } from "@lexical/react/LexicalComposer";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { ContentEditable } from "@lexical/react/LexicalContentEditable";
import { HistoryPlugin } from "@lexical/react/LexicalHistoryPlugin";
import { MarkdownShortcutPlugin } from "@lexical/react/LexicalMarkdownShortcutPlugin";
import { OnChangePlugin } from "@lexical/react/LexicalOnChangePlugin";
import { RichTextPlugin } from "@lexical/react/LexicalRichTextPlugin";
import { HeadingNode, QuoteNode } from "@lexical/rich-text";
import { TableCellNode, TableNode, TableRowNode } from "@lexical/table";
import {
  $createRangeSelection,
  $getRoot,
  $isElementNode,
  $isTextNode,
  $setSelection,
  COMPOSITION_END_TAG,
  type EditorState,
  type LexicalEditor as LexicalCore,
  type LexicalNode,
} from "lexical";
import type { ComponentProps } from "react";
import { type HTMLAttributes, type Ref, useCallback, useEffect, useRef } from "react";

import { cn } from "../../styles/index.ts";
import { EditorToolbar } from "./EditorToolbar.tsx";
import { ZJ_TRANSFORMERS } from "./transformers.ts";

export type { EditorFormat } from "./EditorToolbar.tsx";
export { EditorToolbar } from "./EditorToolbar.tsx";
export { ZJ_TRANSFORMERS };

const editorTheme = {
  paragraph: "zjs-le-par",
  heading: {
    h1: "zjs-le-h1",
    h2: "zjs-le-h2",
    h3: "zjs-le-h3",
  },
  quote: "zjs-le-quote",
  list: {
    ul: "zjs-le-ul",
    ol: "zjs-le-ol",
    listitem: "zjs-le-li",
    nested: { listitem: "zjs-le-li-nested" },
  },
  link: "zjs-le-link",
  text: {
    bold: "font-semibold",
    italic: "italic",
    strikethrough: "line-through",
    code: "zjs-le-inline-code",
  },
  code: "zjs-le-code",
  codeHighlight: {
    "@": "zjs-le-token-at",
    attr: "zjs-le-token-attr",
    comment: "zjs-le-token-comment",
    keyword: "zjs-le-token-keyword",
    number: "zjs-le-token-number",
    string: "zjs-le-token-string",
  },
};

export interface LexicalEditorProps {
  value: string;
  onChange: (markdown: string) => void;
  placeholder?: string;
  /** Toolbar on top (default on) */
  toolbar?: boolean;
  /** "always" (default) keeps the toolbar in the layout; "focus" reveals it
   *  only while the surface holds focus (group-focus-within) — the ask
   *  card's [classic|AI] flip then moves NOTHING until the user actually
   *  enters the input, the toolbar sliding in as part of that focus. */
  toolbarReveal?: "always" | "focus";
  /** The editor min height (CSS) */
  minHeight?: string;
  /** Composer cap: grow to this height then scroll inside (the ask-pane
   *  shape — a pasted multi-KB brief stays bounded) */
  maxHeight?: string;
  /** Capture-phase keydown on the editor wrapper — fires BEFORE Lexical's
   *  own keydown listeners, so a committing Enter can preventDefault +
   *  stopPropagation and Lexical never runs its paragraph split (no stray
   *  newline flashing before the send). Callers pass their commit logic
   *  (submit, suggestion adoption) and gate it themselves. */
  onKeyDownCapture?: (event: React.KeyboardEvent<HTMLDivElement>) => void;
  /** Autofocus on mount */
  autoFocus?: boolean;
  className?: string;
  /** Accessible label */
  label: string;
  /** Ref to the contenteditable surface (hosts focus it programmatically) */
  editableRef?: Ref<HTMLDivElement>;
  /** Extra props onto the contenteditable surface (composers pass the
   *  combobox aria-* bundle and the Enter/IME onKeyDown here) */
  editableProps?: Omit<
    HTMLAttributes<HTMLDivElement>,
    "className" | "style" | "ref" | "children" | "defaultValue" | "defaultChecked" | "suppressContentEditableWarning"
  >;
  /** One-shot, rides the next PROGRAMMATIC import (the autocomplete
   *  navigation rewriting the draft): after the import, the characters from
   *  this offset to the end are SELECTED, so continued typing replaces the
   *  suggestion tail (the Google combobox contract). Null keeps the caret
   *  at the end. Local typing never re-imports, so the value is inert
   *  until the host changes the content from outside again. */
  selectTailFrom?: number | null;
  /** Fired right after a programmatic import settles (the host clears its
   *  one-shot selectTailFrom state here). */
  onImported?: () => void;
}

/** The realtime markdown editor (the lobe-editor port): a Lexical surface
 *  where markdown syntax converts IN PLACE — type `**bold** ` and the run
 *  lifts to bold, `- ` becomes a list, ``` opens a code fence — while the
 *  value/onChange contract stays plain markdown (round-trips through
 *  @lexical/markdown). The ONE editor of the package: the composer knobs
 *  (maxHeight, editableProps) make it the ask-pane shape too; the old
 *  textarea MarkdownEditor was retired with its era. */
export function LexicalEditor({
  value,
  onChange,
  placeholder,
  toolbar = true,
  toolbarReveal = "always",
  minHeight,
  maxHeight,
  autoFocus,
  className,
  label,
  editableRef,
  editableProps,
  onKeyDownCapture,
  selectTailFrom = null,
  onImported,
}: LexicalEditorProps) {
  // the last markdown this surface exported — a local echo of `value` (the
  // loop breaker): LocalUpdateSync re-imports only when `value` moved for
  // reasons the surface did not produce (host undo, draft restore)
  const lastExport = useRef<string>(value);
  const initial = useRef({
    namespace: "zjs-editor",
    onError: (error: Error) => {
      throw error;
    },
    nodes: [
      AutoLinkNode,
      LinkNode,
      HeadingNode,
      QuoteNode,
      ListNode,
      ListItemNode,
      CodeNode,
      CodeHighlightNode,
      TableNode,
      TableCellNode,
      TableRowNode,
    ],
    theme: editorTheme,
    editorState: () => {
      $convertFromMarkdownString(value, [...ZJ_TRANSFORMERS]);
    },
  });
  return (
    <div
      className={cn(
        "group overflow-hidden rounded-xl border border-line bg-surface focus-within:border-ink-3/40",
        className,
      )}
      onKeyDownCapture={onKeyDownCapture}
    >
      <LexicalComposer initialConfig={initial.current}>
        {toolbar ? (
          // the group-focus-within reveal: the toolbar is laid out INSIDE
          // the surface's focus scope, so "focus" parks it until the user
          // enters the editor — the host's mode flip moves nothing.
          <div className={cn(toolbarReveal === "focus" && "hidden group-focus-within:block")}>
            <EditorToolbar
              onExport={(markdown: string) => {
                lastExport.current = markdown;
                onChange(markdown);
              }}
            />
          </div>
        ) : null}
        <ExternalSync lastExport={lastExport} onImported={onImported} selectTailFrom={selectTailFrom} value={value} />
        <CompositionCaretGuard />
        {autoFocus ? <AutoFocusPlugin /> : null}
        <div className="relative">
          <RichTextPlugin
            contentEditable={
              <ContentEditable
                {...(editableProps as ComponentProps<typeof ContentEditable>)}
                aria-label={label}
                className={cn(
                  // mobile reads the 16px tier: iOS Safari AUTO-ZOOMS the
                  // page when a focused input sits below 16px, and the
                  // editor must not trip that on every tap
                  "zjs-le-surface w-full bg-transparent p-3 max-sm:text-base sm:text-sm leading-relaxed text-ink outline-none",
                  maxHeight ? "overflow-y-auto" : "min-h-32",
                )}
                ref={editableRef}
                style={{
                  ...(minHeight ? { minHeight } : null),
                  ...(maxHeight ? { minHeight: "3.25rem", maxHeight } : null),
                }}
              />
            }
            placeholder={
              placeholder ? (
                <div className="pointer-events-none absolute top-3 left-3 text-sm text-ink-3">{placeholder}</div>
              ) : null
            }
            ErrorBoundary={(props) => props.children}
          />
        </div>
        <MarkdownShortcutPlugin transformers={[...ZJ_TRANSFORMERS]} />
        {/* SlashMenu/MentionMenu stay experimental (off): the hand-rolled
           typeahead trigger crashed the surface on real typing — re-enable
           after re-landing them on useBasicTypeaheadTriggerMatch. */}
        <HistoryPlugin />
        <OnChangePlugin
          ignoreSelectionChange
          onChange={(editorState: EditorState, editor: LexicalCore) => {
            // IME composition intermediate states (the pinyin fragments) never
            // reach the host: exporting them would push raw pinyin into the
            // markdown contract (autocomplete fetching it, draft persistence
            // mid-composition). The compositionend update lands right after
            // with the committed text — isComposing() is false there.
            if (editor.isComposing()) {
              return;
            }
            editorState.read(() => {
              const markdown = $convertToMarkdownString([...ZJ_TRANSFORMERS]);
              lastExport.current = markdown;
              onChange(markdown);
            });
          }}
        />
      </LexicalComposer>
    </div>
  );
}

/** The external-value bridge: re-imports markdown only when `value` moved
 *  for reasons the surface did not produce (the host's undo, a draft
 *  restore). Local edits round-trip through onChange and land back in
 *  `value` equal to lastExport — no re-import, no caret reset. The re-import
 *  itself parks the selection at the END of the imported text: without it
 *  the caret dies at the document origin and every following keystroke
 *  inserts in front of the content (the "types at the left edge" bug).
 *
 *  During a live IME composition the re-import is DEFERRED, not dropped:
 *  an update that moves the composing DOM makes Chromium end the
 *  composition without a compositionend event, which leaves the editor
 *  stuck composing — every later keystroke (Chinese AND English) then
 *  lands at the wrong spot (facebook/lexical#9801). The lexical patch
 *  (patches/lexical@0.54.0.patch, backporting facebook/lexical#9803)
 *  releases such compositions; the compositionend update always carries
 *  COMPOSITION_END_TAG, so the deferred value lands exactly once, on
 *  every settle path. */
function ExternalSync({
  value,
  lastExport,
  selectTailFrom,
  onImported,
}: {
  value: string;
  lastExport: { current: string };
  selectTailFrom: number | null;
  onImported?: () => void;
}) {
  const [editor] = useLexicalComposerContext();
  const pending = useRef<string | null>(null);
  // one-shot mirrors: read inside applyExternal without joining the effect deps
  const tailRef = useRef<number | null>(null);
  tailRef.current = selectTailFrom;
  const importedRef = useRef<(() => void) | null>(null);
  importedRef.current = onImported ?? null;
  const applyExternal = useCallback(
    (markdown: string) => {
      lastExport.current = markdown;
      editor.update(() => {
        // REPLACE, not append: $convertFromMarkdownString inserts into the
        // root's current children — without the clear, every external
        // rewrite (autocomplete navigation, draft restore) would stack a
        // fresh copy of the text onto whatever the surface already holds.
        $getRoot().clear();
        $convertFromMarkdownString(markdown, [...ZJ_TRANSFORMERS]);
        const tail = tailRef.current;
        tailRef.current = null;
        if (tail === null) {
          $getRoot().selectEnd();
        } else {
          selectRootTail($getRoot(), tail);
        }
      });
      importedRef.current?.();
    },
    // lastExport is a ref, deliberately outside the dep list — stable identity
    [editor, lastExport],
  );
  // biome-ignore lint/correctness/useExhaustiveDependencies: ref + editor are stable
  useEffect(() => {
    if (value !== lastExport.current) {
      if (editor.isComposing()) {
        pending.current = value;
        return;
      }
      applyExternal(value);
    }
  }, [value, editor, applyExternal]);
  useEffect(() => {
    return editor.registerUpdateListener(({ tags }) => {
      const held = pending.current;
      if (held !== null && tags.has(COMPOSITION_END_TAG)) {
        pending.current = null;
        if (held !== lastExport.current) {
          applyExternal(held);
        }
      }
    });
  }, [editor, applyExternal, lastExport]);
  return null;
}

/** Select the characters from `from` to the end of the root's text (the
 *  autocomplete suffix contract): an anchor/focus pair over the collected
 *  text nodes — the root's own select() counts CHILD offsets, not
 *  characters, so it cannot express a mid-text anchor. */
function selectRootTail(root: { getChildren: () => LexicalNode[]; selectEnd: () => void }, from: number): void {
  const texts: Array<{ key: string; text: string }> = [];
  const walk = (element: { getChildren: () => LexicalNode[] }) => {
    for (const child of element.getChildren()) {
      if ($isTextNode(child)) {
        texts.push({ key: child.getKey(), text: child.getTextContent() });
      } else if ($isElementNode(child)) {
        walk(child);
      }
    }
  };
  walk(root);
  const total = texts.reduce((sum, entry) => sum + entry.text.length, 0);
  const start = Math.max(0, Math.min(from, total));
  const selection = $createRangeSelection();
  let acc = 0;
  let placed = false;
  for (const entry of texts) {
    if (acc + entry.text.length >= start) {
      selection.anchor.set(entry.key, start - acc, "text");
      placed = true;
      break;
    }
    acc += entry.text.length;
  }
  const last = texts[texts.length - 1];
  if (!placed || !last) {
    root.selectEnd();
    return;
  }
  selection.focus.set(last.key, last.text.length, "text");
  $setSelection(selection);
}

/** The composition caret guard. On real Edge/Chrome + Microsoft Pinyin, the
 *  compositionend commit lands (text adopts, export fires) but the editor's
 *  state selection is NOT moved to the committed point — it stays where the
 *  composition started, and every following keystroke (Chinese AND English,
 *  both go through the state selection) then inserts at that stale spot:
 *  words pile up in reverse at the document head ("cba321..."). The
 *  tell-tale is the DOM caret dying back to the root anchor (DIV@0) right
 *  after a commit. Guard: remember that a composition just ended, and a few
 *  frames later — after Lexical's commit settled — if the caret is parked on
 *  the root anchor, put it at the end of the text so typing continues where
 *  the eye is. Normal editing never matches this shape and is untouched. */
function CompositionCaretGuard() {
  const [editor] = useLexicalComposerContext();
  useEffect(() => {
    const root = editor.getRootElement();
    if (!root) {
      return;
    }
    // After a broken composition commit, Lexical's INTERNAL selection can
    // freeze at a stale anchor (observed: node@0 forever) while the DOM caret
    // dies to the root anchor (DIV@0). Plain typing then keeps inserting at
    // the frozen anchor — characters pile up in reverse at the document head
    // — and nothing self-heals: the DOM-selection read-back always bails on
    // the root anchor (no nodeValue). The IME commit path reads the DOM
    // caret and heals itself, which is why Chinese recovers but English
    // never does. Guard: track the last healthy (non-root) caret; after any
    // keystroke or composition end, if the DOM caret is parked on the root
    // anchor over non-empty text, restore the healthy point through the DOM
    // — Lexical's own selectionchange handler reads it back into state.
    let lastHealthy: { node: Node; offset: number } | null = null;
    const capture = () => {
      const sel = document.getSelection();
      const node = sel?.anchorNode;
      if (sel?.isCollapsed === true && node && node !== root && root.contains(node)) {
        lastHealthy = { node, offset: sel.anchorOffset };
      }
    };
    document.addEventListener("selectionchange", capture);
    const settle = () => {
      requestAnimationFrame(() => {
        capture();
        const sel = document.getSelection();
        const deadCaret = sel?.isCollapsed === true && sel.anchorNode === root && sel.anchorOffset === 0;
        if (!deadCaret || editor.isComposing() || (root.textContent || "").length === 0) {
          return;
        }
        const healthy =
          lastHealthy && root.contains(lastHealthy.node) && lastHealthy.node.parentNode ? lastHealthy : null;
        if (healthy) {
          const nodeValue = healthy.node.textContent ?? "";
          const offset = Math.min(healthy.offset, nodeValue.length);
          const range = document.createRange();
          range.setStart(healthy.node, offset);
          range.collapse(true);
          sel.removeAllRanges();
          sel.addRange(range);
          // the selectionchange this fires is read back into lexical state
          // by its own handler — state and DOM land on the healthy point
        } else {
          editor.update(() => {
            $getRoot().selectEnd();
          });
        }
      });
    };
    const onEnd = () => {
      // settle across three frames: the commit flush lands within the first
      // couple, the guard must run after it, never before
      requestAnimationFrame(settle);
      requestAnimationFrame(() => requestAnimationFrame(settle));
    };
    root.addEventListener("compositionend", onEnd);
    root.addEventListener("keydown", settle);
    return () => {
      root.removeEventListener("compositionend", onEnd);
      root.removeEventListener("keydown", settle);
      document.removeEventListener("selectionchange", capture);
    };
  }, [editor]);
  return null;
}

export type { LexicalCore };
