// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Extension } from "@tiptap/core";
import Placeholder from "@tiptap/extension-placeholder";
import { Table, TableCell, TableHeader, TableRow } from "@tiptap/extension-table";
import TaskItem from "@tiptap/extension-task-item";
import TaskList from "@tiptap/extension-task-list";
import { Plugin, PluginKey } from "@tiptap/pm/state";
import { Decoration, DecorationSet } from "@tiptap/pm/view";
import { type Editor, EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import type { HTMLAttributes, Ref } from "react";
import { useEffect, useMemo, useRef } from "react";
import { Markdown } from "tiptap-markdown";

import { cn } from "../../styles/index.ts";
import { TipTapBubbleMenu } from "./TipTapBubbleMenu.tsx";
import { MentionMenu, TipTapMentionMenu } from "./TipTapMentionMenu.tsx";
import { SlashMenu, TipTapSlashMenu } from "./TipTapSlashMenu.tsx";
import { TipTapToolbar } from "./TipTapToolbar.tsx";

export interface TipTapEditorProps {
  /** Markdown in/out — the controlled bridge: the initial content, and the
   *  external rewrites (draft restore, route-driven query, the autocomplete
   *  adoption through selectTailFrom) re-set the document. Local edits
   *  round-trip through onChange. */
  value: string;
  onChange: (markdown: string) => void;
  placeholder?: string;
  /** The people directory for the `@` mention palette (absent = the
   *  mention menu never activates) */
  mentionPeople?: readonly string[];
  /** Format toolbar on top + the selection bubble menu (the markdown mode
   *  only). The toolbar is a permanent layout row — its presence never
   *  depends on focus, so the card's height is stable across states. */
  toolbar?: boolean;
  /** Extra classes merged onto the built-in TipTapToolbar row */
  toolbarClassName?: string;
  /** Focus the editor on initial creation (TipTap autofocus) */
  autoFocus?: boolean;
  /** The editor min height (CSS) */
  minHeight?: string;
  /** Composer cap: grow to this height then scroll inside (the ask-pane
   *  shape — a pasted multi-KB brief stays bounded) */
  maxHeight?: string;
  /** Capture-phase keydown on the editor wrapper — fires BEFORE TipTap's
   *  own keydown listeners, so a committing Enter can preventDefault +
   *  stopPropagation and TipTap never runs its paragraph split. Callers
   *  pass their commit logic and gate it themselves. */
  onKeyDownCapture?: (event: React.KeyboardEvent<HTMLDivElement>) => void;
  className?: string;
  /** Accessible label */
  label: string;
  /** Ref to the contenteditable surface (hosts focus it programmatically) */
  editableRef?: Ref<HTMLDivElement>;
  /** Extra props for the input surfaces: the static input attributes
   *  (spellcheck, autocapitalize, aria-label…) land on the contenteditable
   *  itself, the combobox attributes (aria-activedescendant / aria-expanded /
   *  aria-controls — plus role and aria-autocomplete when role is
   *  "combobox") land together on the wrapper so the combobox role and its
   *  required ARIA state live on ONE element. */
  editableProps?: Omit<
    HTMLAttributes<HTMLDivElement>,
    "className" | "style" | "ref" | "children" | "defaultValue" | "defaultChecked" | "suppressContentEditableWarning"
  >;
  /** The keyboard-navigated candidate's remainder, rendered as the dimmed
   *  ghost text after the caret (the PM decoration — it never enters the
   *  document, the export is untouched). Null clears the ghost. */
  ghostText?: string | null;
  /** The single-line search mode: no markdown lifting, no lists/headings —
   *  Enter never splits (the hosts submit on it), pasted newlines flatten,
   *  no toolbar and no bubble menu. The classic search and the results
   *  navbar pill. */
  singleLine?: boolean;
  /** The compact input tier (the navbar pill, the classic hero): no surface
   *  padding and the 16px text tier (the mobile zoom guard). */
  compact?: boolean;
}

/** Split the caller's editableProps: the static input attributes ride the
 *  contenteditable itself (captured at the editor creation — the values
 *  don't change), the dynamic combobox state rides the wrapper (React
 *  re-patches it per render). */
const ghostKey = new PluginKey<string>("zjsGhostText");

/** The autocomplete ghost: the keyboard-navigated candidate's remainder
 *  rendered as the dimmed text right after the caret — a DECORATION, never
 *  document content (the export stays untouched). The host dispatches the
 *  remainder through the meta; any document change (typing, composition)
 *  clears it. */
const GhostText = Extension.create({
  name: "zjsGhostText",
  addProseMirrorPlugins() {
    return [
      new Plugin<string>({
        key: ghostKey,
        state: {
          init: () => "",
          apply(tr, old) {
            const meta = tr.getMeta(ghostKey);
            if (meta !== undefined) {
              return meta as string;
            }
            if (tr.docChanged) {
              return "";
            }
            return old;
          },
        },
        props: {
          decorations: (state) => {
            const ghost = ghostKey.getState(state);
            if (!ghost) {
              return DecorationSet.empty;
            }
            const { $head, empty } = state.selection;
            if (!empty) {
              return DecorationSet.empty;
            }
            const widget = Decoration.widget(
              $head.pos,
              () => {
                const span = document.createElement("span");
                span.className = "zjs-editor-ghost";
                span.textContent = ghost;
                return span;
              },
              { side: 1, ignoreSelection: true },
            );
            return DecorationSet.create(state.doc, [widget]);
          },
        },
      }),
    ];
  },
});

/** The view access on a v3 editor instance THROWS before the EditorContent
 *  mount (the view proxy guards unmounted reads) — gate every view access
 *  through this probe. */
function isViewReady(editor: Editor): boolean {
  try {
    return Boolean(editor.view?.dom);
  } catch {
    return false;
  }
}

function splitEditableProps(props: HTMLAttributes<HTMLDivElement> | undefined): {
  staticAttrs: Record<string, unknown>;
  dynamicAttrs: Record<string, unknown>;
} {
  const staticAttrs: Record<string, unknown> = {};
  const dynamicAttrs: Record<string, unknown> = {};
  const isCombobox = props?.role === "combobox";
  for (const [key, val] of Object.entries(props ?? {})) {
    if (
      key === "aria-activedescendant" ||
      key === "aria-expanded" ||
      key === "aria-controls" ||
      (isCombobox && (key === "role" || key === "aria-autocomplete"))
    ) {
      dynamicAttrs[key] = val;
    } else {
      staticAttrs[key] = val;
    }
  }
  return { staticAttrs, dynamicAttrs };
}

/** tiptap-markdown's text serializer HTML-escapes every text node, so a
 *  typed `>` exports as `&gt;` and the value contract ("plain markdown")
 *  leaks markup into host storage. One leftmost-first pass restores the
 *  plain characters; a literal `&gt;` the user typed round-trips intact
 *  (`&amp;gt;` → `&gt;`). */
function unescapeHtmlEntities(markdown: string): string {
  return markdown.replace(/&(amp|lt|gt|quot|#39);/g, (_, entity: string) => {
    switch (entity) {
      case "amp":
        return "&";
      case "lt":
        return "<";
      case "gt":
        return ">";
      case "quot":
        return '"';
      default:
        return "'";
    }
  });
}

/** The realtime markdown editor (the TipTap rebuild): markdown syntax
 *  converts IN PLACE as it is typed (`**bold** `, `- `, `> `, ``` fences,
 *  `- [ ] ` checklists), the value/onChange contract stays plain markdown
 *  (tiptap-markdown round-trips), and the input-method composition rides
 *  ProseMirror's DOM observer — the engine Notion-class editors sit on.
 *  The selection raises the bubble menu; the single-line mode turns the
 *  same component into the plain search input (the classic hero, the
 *  results navbar pill). */
export function TipTapEditor({
  mentionPeople,
  value,
  onChange,
  placeholder,
  toolbar = true,
  toolbarClassName,
  autoFocus = false,
  minHeight,
  maxHeight,
  onKeyDownCapture,
  className,
  label,
  editableRef,
  editableProps,
  ghostText = null,
  singleLine = false,
  compact = false,
}: TipTapEditorProps) {
  // the last markdown this surface exported — the loop breaker: the external
  // bridge re-sets the document only when `value` moved for reasons the
  // surface did not produce (the host's undo, the draft restore, the route)
  const lastExport = useRef(value);
  const pending = useRef<string | null>(null);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  const { staticAttrs, dynamicAttrs } = useMemo(() => splitEditableProps(editableProps), [editableProps]);

  const editor = useEditor(
    {
      autofocus: autoFocus,
      // the toolbar and the bubble menu read the live selection marks — they
      // re-render through their own useEditorState selectors, the surface
      // stays quiet on transactions
      shouldRerenderOnTransaction: false,
      extensions: singleLine
        ? [
            StarterKit.configure({
              blockquote: false,
              bold: false,
              bulletList: false,
              code: false,
              codeBlock: false,
              dropcursor: false,
              gapcursor: false,
              hardBreak: false,
              heading: false,
              italic: false,
              link: false,
              listItem: false,
              listKeymap: false,
              orderedList: false,
              strike: false,
              trailingNode: false,
              underline: false,
            }),
            Placeholder.configure({
              placeholder: placeholder ?? "",
            }),
            GhostText,
          ]
        : [
            StarterKit.configure({
              heading: { levels: [1, 2, 3] },
              // the editor's own links must not navigate while editing
              link: { openOnClick: false, autolink: true },
            }),
            TaskList,
            TaskItem.configure({ nested: true }),
            // the toolbar's table insert: a real table NODE — tiptap-markdown
            // serializes it to GFM (a snippet's newlines could not survive the
            // export)
            Table.configure({ resizable: false }),
            TableRow,
            TableHeader,
            TableCell,
            SlashMenu,
            ...(mentionPeople ? [MentionMenu.configure({ people: mentionPeople })] : []),
            Markdown,
            Placeholder.configure({
              placeholder: placeholder ?? "",
            }),
            GhostText,
          ],
      content: value,
      editorProps: {
        attributes: {
          ...staticAttrs,
          class: cn(
            "zjs-editor w-full bg-transparent outline-none leading-relaxed text-ink",
            compact ? "text-base" : "p-3 max-sm:text-base sm:text-sm",
            // the single-line surfaces carry ONE margin-less paragraph — a
            // bottom margin would off-center the line inside the
            // fixed-height capsule (tokens/editor.css zeroes it)
            singleLine && "zjs-editor-single",
          ),
          "aria-label": label,
          style: [
            minHeight ? `min-height:${minHeight}` : "",
            maxHeight ? `max-height:${maxHeight};overflow-y:auto` : "",
          ]
            .filter(Boolean)
            .join(";"),
        },
        // the single-line belt: the hosts submit on the committing Enter (the
        // capture handler above TipTap); any Enter that still reaches the
        // editor must never split the one-line surface
        handleKeyDown: singleLine ? (_view, event) => event.key === "Enter" : undefined,
        // the single-line paste flattens: newlines would split the surface
        transformPastedText: singleLine ? (text) => text.replace(/\r?\n/g, " ") : undefined,
      },
      onUpdate: ({ editor: current }) => {
        const markdown = singleLine
          ? current.getText()
          : unescapeHtmlEntities(
              (current.storage as { markdown?: { getMarkdown: () => string } }).markdown?.getMarkdown() ??
                current.getText(),
            );
        lastExport.current = markdown;
        onChangeRef.current(markdown);
      },
    },
    // the mode flip re-creates the editor: the markdown and the plain modes
    // carry different extension sets, and the placeholder text rides the
    // creation options
    [singleLine, placeholder, autoFocus],
  );

  // the external-value bridge: re-sets the document only when `value` moved
  // for reasons the surface did not produce (the host's undo, the draft
  // restore, the route-driven query). Local edits round-trip through
  // onChange and land back in `value` equal to lastExport — no re-set.
  // During a live input-method composition the re-set is DEFERRED, not
  // dropped: replacing the document mid-composition would clobber the
  // in-flight pinyin; the compositionend listener flushes it.
  useEffect(() => {
    if (!editor || !isViewReady(editor)) {
      return;
    }
    const dom = editor.view.dom;
    const onCompositionEnd = () => {
      const held = pending.current;
      if (held === null) {
        return;
      }
      pending.current = null;
      editor.commands.setContent(held, { emitUpdate: false });
      lastExport.current = held;
      editor.commands.setTextSelection(editor.state.doc.content.size);
    };
    dom.addEventListener("compositionend", onCompositionEnd);
    return () => {
      dom.removeEventListener("compositionend", onCompositionEnd);
    };
  }, [editor]);

  useEffect(() => {
    if (!editor || !isViewReady(editor)) {
      return;
    }
    if (value === lastExport.current) {
      return;
    }
    if (editor.view.composing) {
      pending.current = value;
      return;
    }
    editor.commands.setContent(value, { emitUpdate: false });
    lastExport.current = value;
    editor.commands.setTextSelection(editor.state.doc.content.size);
  }, [value, editor]);

  // the ghost text rides the meta: the navigation dispatches the remainder,
  // any document change clears it (the plugin's apply handles both)
  useEffect(() => {
    if (!editor || !isViewReady(editor)) {
      return;
    }
    editor.view.dispatch(editor.state.tr.setMeta(ghostKey, ghostText ?? ""));
  }, [ghostText, editor]);

  // the contenteditable hand-off: the hosts focus/blur the surface through
  // the ref
  useEffect(() => {
    if (!editor || !editableRef || !isViewReady(editor)) {
      return;
    }
    const dom = editor.view.dom as HTMLDivElement;
    const cleanup = () => {
      if (typeof editableRef === "function") {
        editableRef(null);
      } else {
        (editableRef as { current: HTMLDivElement | null }).current = null;
      }
    };
    if (typeof editableRef === "function") {
      editableRef(dom);
    } else {
      (editableRef as { current: HTMLDivElement | null }).current = dom;
    }
    return cleanup;
  }, [editor, editableRef]);

  return (
    <div
      className={cn("group relative", className)}
      {...dynamicAttrs}
      aria-label={editableProps?.role === "combobox" ? String(dynamicAttrs["aria-label"] ?? label) : undefined}
      onKeyDownCapture={onKeyDownCapture}
    >
      {toolbar && editor ? <TipTapToolbar className={toolbarClassName} editor={editor} /> : null}
      {toolbar && editor ? <TipTapSlashMenu editor={editor} /> : null}
      {editor ? <TipTapMentionMenu editor={editor} people={mentionPeople ?? []} /> : null}
      <EditorContent editor={editor} />
      {toolbar && editor ? <TipTapBubbleMenu editor={editor} /> : null}
    </div>
  );
}

export type { Editor } from "@tiptap/react";
