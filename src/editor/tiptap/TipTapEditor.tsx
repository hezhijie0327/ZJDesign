// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Extension, type JSONContent } from "@tiptap/core";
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

import { cn } from "../../styles/cn.ts";
import { TipTapBubbleMenu } from "./TipTapBubbleMenu.tsx";
import { MentionMenu, setMentionMenuPeople, TipTapMentionMenu } from "./TipTapMentionMenu.tsx";
import { SlashMenu, TipTapSlashMenu } from "./TipTapSlashMenu.tsx";
import { TipTapToolbar } from "./TipTapToolbar.tsx";

export interface TipTapEditorProps {
  /** Controlled value (markdown in `"markdown"` mode; literal plain text in
   *  `"text"` and `singleLine` modes — never markdown/HTML-parsed). */
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  /** People directory for the `@` mention palette (hot-updated in place). */
  mentionPeople?: readonly string[];
  toolbar?: boolean;
  toolbarClassName?: string;
  autoFocus?: boolean;
  minHeight?: string;
  maxHeight?: string;
  onKeyDownCapture?: (event: React.KeyboardEvent<HTMLDivElement>) => void;
  className?: string;
  label: string;
  /** Ref to the contenteditable surface (HTMLDivElement — focus() works;
   *  select all via Range.selectNodeContents(el)). */
  editableRef?: Ref<HTMLDivElement>;
  editableProps?: Omit<
    HTMLAttributes<HTMLDivElement>,
    "className" | "style" | "ref" | "children" | "defaultValue" | "defaultChecked" | "suppressContentEditableWarning"
  >;
  ghostText?: string | null;
  /** Single-line search mode: plain getText() out, Enter never splits, pasted
   *  newlines flatten, no toolbar/bubble. */
  singleLine?: boolean;
  /** Plain-text vs markdown export (orthogonal to singleLine): `"text"` on a
   *  multi-line surface keeps `*`, `#`, `<` literal and emits `getText` joined
   *  with `\n` — lossless plain prompts, URLs, names and code snippets. */
  format?: "markdown" | "text";
  /** Disable editing without recreating the editor (preserves undo & value). */
  disabled?: boolean;
  /** Compact input tier: no surface padding and 16px mobile zoom-guard type. */
  compact?: boolean;
}

const ghostKey = new PluginKey<string>("zjsGhostText");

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
            if (meta !== undefined) return meta as string;
            if (tr.docChanged) return "";
            return old;
          },
        },
        props: {
          decorations: (state) => {
            const ghost = ghostKey.getState(state);
            if (!ghost) return DecorationSet.empty;
            const { $head, empty } = state.selection;
            if (!empty) return DecorationSet.empty;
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

function isViewReady(editor: Editor): boolean {
  try {
    return Boolean(editor.view?.dom);
  } catch {
    return false;
  }
}

function splitEditableProps(props: HTMLAttributes<HTMLDivElement> | undefined): {
  contentAttrs: Record<string, unknown>;
  wrapperProps: Record<string, unknown>;
} {
  const contentAttrs: Record<string, unknown> = {};
  const wrapperProps: Record<string, unknown> = {};
  const isCombobox = props?.role === "combobox";
  for (const [key, val] of Object.entries(props ?? {})) {
    if (typeof val === "function") {
      // onFocus/onBlur/etc. ride React's wrapper events (focus events bubble
      // via focusin/focusout in React) — never setAttribute'd onto DOM, never stale
      wrapperProps[key] = val;
    } else if (
      key === "aria-activedescendant" ||
      key === "aria-expanded" ||
      key === "aria-controls" ||
      (isCombobox && (key === "role" || key === "aria-autocomplete"))
    ) {
      wrapperProps[key] = val;
    } else {
      contentAttrs[key] = val;
    }
  }
  return { contentAttrs, wrapperProps };
}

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

/** Build a literal plain-text ProseMirror JSON doc — strings containing `<`,
 *  `&`, `*` or `#` become plain text nodes, NEVER parsed as HTML or Markdown. */
function plainTextDoc(text: string): JSONContent {
  const lines = text.length > 0 ? text.split("\n") : [""];
  return {
    type: "doc",
    content: lines.map((line) => ({
      type: "paragraph",
      ...(line ? { content: [{ type: "text", text: line }] } : {}),
    })),
  };
}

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
  format = "markdown",
  disabled = false,
  compact = false,
}: TipTapEditorProps) {
  const plainMode = singleLine || format === "text";
  const lastExport = useRef(value);
  const pending = useRef<string | null>(null);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  const { contentAttrs, wrapperProps } = useMemo(() => splitEditableProps(editableProps), [editableProps]);
  const attributes = useMemo(() => {
    // ProseMirror setAttribute stringifies undefined into the literal
    // string "undefined" — strip null/undefined and normalize values to strings.
    const cleanContent: Record<string, string> = {};
    for (const [k, v] of Object.entries(contentAttrs)) {
      if (v === undefined || v === null) continue;
      cleanContent[k] = typeof v === "string" ? v : String(v);
    }
    return {
      ...cleanContent,
      class: cn(
        "zjs-editor w-full bg-transparent outline-none leading-relaxed text-ink",
        compact ? "text-base" : "p-3 max-sm:text-base sm:text-sm",
        singleLine && "zjs-editor-single",
      ),
      "aria-label": (contentAttrs["aria-label"] as string | undefined) ?? label,
      ...(disabled ? { "aria-disabled": "true" } : {}),
      style: [minHeight ? `min-height:${minHeight}` : "", maxHeight ? `max-height:${maxHeight};overflow-y:auto` : ""]
        .filter(Boolean)
        .join(";"),
    };
  }, [contentAttrs, label, minHeight, maxHeight, singleLine, compact, disabled]);
  const attributesRef = useRef(attributes);
  attributesRef.current = attributes;
  const attributesKey = useMemo(() => JSON.stringify(attributes), [attributes]);

  const editor = useEditor(
    {
      autofocus: autoFocus,
      editable: !disabled,
      shouldRerenderOnTransaction: false,
      extensions: plainMode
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
            Placeholder.configure({ placeholder: placeholder ?? "" }),
            GhostText,
          ]
        : [
            StarterKit.configure({
              heading: { levels: [1, 2, 3] },
              link: { openOnClick: false, autolink: true },
            }),
            TaskList,
            TaskItem.configure({ nested: true }),
            Table.configure({ resizable: false }),
            TableRow,
            TableHeader,
            TableCell,
            SlashMenu,
            ...(mentionPeople ? [MentionMenu.configure({ people: mentionPeople })] : []),
            Markdown,
            Placeholder.configure({ placeholder: placeholder ?? "" }),
            GhostText,
          ],
      content: plainMode ? plainTextDoc(value) : value,
      editorProps: {
        attributes,
        handleKeyDown: singleLine ? (_view, event) => event.key === "Enter" : undefined,
        transformPastedText: singleLine ? (text) => text.replace(/\r?\n/g, " ") : undefined,
      },
      onUpdate: ({ editor: current }) => {
        const next = singleLine
          ? current.getText()
          : format === "text"
            ? current.getText({ blockSeparator: "\n" })
            : unescapeHtmlEntities(
                (current.storage as { markdown?: { getMarkdown: () => string } }).markdown?.getMarkdown() ??
                  current.getText(),
              );
        lastExport.current = next;
        onChangeRef.current(next);
      },
    },
    [plainMode, singleLine, placeholder, autoFocus],
  );

  // Reactive editorProps.attributes sync (useEditor with non-empty deps never
  // hot-updates options — TipTap EditorInstanceManager refreshes deps only).
  useEffect(() => {
    void attributesKey;
    if (!editor || editor.isDestroyed || !isViewReady(editor)) return;
    editor.setOptions({
      editorProps: {
        ...editor.options.editorProps,
        attributes: attributesRef.current,
      },
    });
  }, [editor, attributesKey]);

  // Disabled hot toggle — emitUpdate:false so toggling never fires onChange
  useEffect(() => {
    if (!editor || editor.isDestroyed) return;
    editor.setEditable(!disabled, false);
  }, [editor, disabled]);

  // Live mention directory update in the plugin's shared runtime holder
  // (TipTap's options getter returns a fresh copy per access).
  useEffect(() => {
    if (!editor || editor.isDestroyed || !mentionPeople) return;
    setMentionMenuPeople(editor, mentionPeople);
  }, [editor, mentionPeople]);

  // External-value bridge with composition safety
  useEffect(() => {
    if (!editor || !isViewReady(editor)) return;
    const dom = editor.view.dom;
    const onCompositionEnd = () => {
      const held = pending.current;
      if (held === null) return;
      pending.current = null;
      editor.commands.setContent(plainMode ? plainTextDoc(held) : held, { emitUpdate: false });
      lastExport.current = held;
      editor.commands.setTextSelection(editor.state.doc.content.size);
    };
    dom.addEventListener("compositionend", onCompositionEnd);
    return () => {
      dom.removeEventListener("compositionend", onCompositionEnd);
    };
  }, [editor, plainMode]);

  useEffect(() => {
    if (!editor || !isViewReady(editor)) return;
    if (value === lastExport.current) return;
    if (editor.view.composing) {
      pending.current = value;
      return;
    }
    editor.commands.setContent(plainMode ? plainTextDoc(value) : value, { emitUpdate: false });
    lastExport.current = value;
    editor.commands.setTextSelection(editor.state.doc.content.size);
  }, [value, editor, plainMode]);

  useEffect(() => {
    if (!editor || !isViewReady(editor)) return;
    editor.view.dispatch(editor.state.tr.setMeta(ghostKey, ghostText ?? ""));
  }, [ghostText, editor]);

  useEffect(() => {
    if (!editor || !editableRef || !isViewReady(editor)) return;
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
      className={cn("group relative", disabled && "pointer-events-none opacity-50", className)}
      {...(wrapperProps as HTMLAttributes<HTMLDivElement>)}
      aria-label={editableProps?.role === "combobox" ? String(wrapperProps["aria-label"] ?? label) : undefined}
      onKeyDownCapture={onKeyDownCapture}
    >
      {toolbar && !plainMode && editor ? <TipTapToolbar className={toolbarClassName} editor={editor} /> : null}
      {toolbar && !plainMode && editor ? <TipTapSlashMenu editor={editor} /> : null}
      {editor ? <TipTapMentionMenu editor={editor} people={mentionPeople ?? []} /> : null}
      <EditorContent editor={editor} />
      {toolbar && !plainMode && editor ? <TipTapBubbleMenu editor={editor} /> : null}
    </div>
  );
}

export type { Editor } from "@tiptap/react";
