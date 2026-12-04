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
import type { EditorState, LexicalEditor as LexicalCore } from "lexical";
import { useEffect, useRef } from "react";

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
  /** The editor min height (CSS) */
  minHeight?: string;
  /** Autofocus on mount */
  autoFocus?: boolean;
  className?: string;
  /** Accessible label */
  label: string;
}

/** The realtime markdown editor (the lobe-editor port): a Lexical surface
 *  where markdown syntax converts IN PLACE — type `**bold** ` and the run
 *  lifts to bold, `- ` becomes a list, ``` opens a code fence — while the
 *  value/onChange contract stays plain markdown (round-trips through
 *  @lexical/markdown). The textarea MarkdownEditor remains the composer
 *  shape; this is the document shape. */
export function LexicalEditor({
  value,
  onChange,
  placeholder,
  toolbar = true,
  minHeight,
  autoFocus,
  className,
  label,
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
      className={cn("overflow-hidden rounded-xl border border-line bg-surface focus-within:border-ink-3/40", className)}
    >
      <LexicalComposer initialConfig={initial.current}>
        {toolbar ? (
          <EditorToolbar
            onExport={(markdown: string) => {
              lastExport.current = markdown;
              onChange(markdown);
            }}
          />
        ) : null}
        <ExternalSync lastExport={lastExport} value={value} />
        {autoFocus ? <AutoFocusPlugin /> : null}
        <div className="relative">
          <RichTextPlugin
            contentEditable={
              <ContentEditable
                aria-label={label}
                className="zjs-le-surface min-h-32 w-full bg-transparent p-3 text-sm leading-relaxed text-ink outline-none"
                style={minHeight ? { minHeight } : undefined}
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
        <HistoryPlugin />
        <OnChangePlugin
          ignoreSelectionChange
          onChange={(editorState: EditorState) => {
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
 *  `value` equal to lastExport — no re-import, no caret reset. */
function ExternalSync({ value, lastExport }: { value: string; lastExport: { current: string } }) {
  const [editor] = useLexicalComposerContext();
  // lastExport is a ref, deliberately outside the dep list — the re-import
  // arms on value alone
  // biome-ignore lint/correctness/useExhaustiveDependencies: ref + editor are stable
  useEffect(() => {
    if (value !== lastExport.current) {
      lastExport.current = value;
      editor.update(() => {
        $convertFromMarkdownString(value, [...ZJ_TRANSFORMERS]);
      });
    }
  }, [value, editor]);
  return null;
}

export type { LexicalCore };
