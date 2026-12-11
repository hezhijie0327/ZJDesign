// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import type { Editor } from "@tiptap/react";
import { useEditorState } from "@tiptap/react";
import { Bold, Code, Heading1, Heading2, Italic, List, ListOrdered, Quote, Strikethrough } from "lucide-react";
import type { ReactNode } from "react";

import { useZjT } from "../../i18n/index.ts";
import { cn, TOOLBAR_DIVIDER } from "../../styles/index.ts";

const TOOL_BUTTON =
  "grid size-7 place-items-center rounded-md text-ink-2 transition-colors hover:bg-surface-2 hover:text-ink aria-pressed:bg-accent-soft aria-pressed:text-accent";

/** The toolbar surface (the markdown mode): format buttons driven by the
 *  live selection (bold/italic/strike/code reflect the caret, the heading
 *  and list buttons reflect the block), all through TipTap's chain commands.
 *  The re-renders ride useEditorState's selector — the surface itself stays
 *  quiet on transactions. The button set mirrors the retired lexical
 *  toolbar's visible row. */
export function TipTapToolbar({ editor, className }: { editor: Editor; className?: string }) {
  const t = useZjT();
  const state = useEditorState({
    editor,
    selector: (ctx) => ({
      bold: ctx.editor.isActive("bold"),
      italic: ctx.editor.isActive("italic"),
      strike: ctx.editor.isActive("strike"),
      code: ctx.editor.isActive("code"),
      h1: ctx.editor.isActive("heading", { level: 1 }),
      h2: ctx.editor.isActive("heading", { level: 2 }),
      ul: ctx.editor.isActive("bulletList"),
      ol: ctx.editor.isActive("orderedList"),
      quote: ctx.editor.isActive("blockquote"),
    }),
  });

  const chain = () => editor.chain().focus();

  return (
    <div className={cn("flex flex-wrap items-center gap-0.5 border-b border-line px-2 py-1.5", className)}>
      {btn(state.h1, t("editor.h1"), () => chain().toggleHeading({ level: 1 }).run(), <Heading1 className="size-4" />)}
      {btn(state.h2, t("editor.h2"), () => chain().toggleHeading({ level: 2 }).run(), <Heading2 className="size-4" />)}
      <span className={TOOLBAR_DIVIDER} />
      {btn(state.bold, t("editor.bold"), () => chain().toggleBold().run(), <Bold className="size-4" />)}
      {btn(state.italic, t("editor.italic"), () => chain().toggleItalic().run(), <Italic className="size-4" />)}
      {btn(state.strike, t("editor.strike"), () => chain().toggleStrike().run(), <Strikethrough className="size-4" />)}
      {btn(state.code, t("editor.code"), () => chain().toggleCode().run(), <Code className="size-4" />)}
      <span className={TOOLBAR_DIVIDER} />
      {btn(state.ul, t("editor.bulletList"), () => chain().toggleBulletList().run(), <List className="size-4" />)}
      {btn(
        state.ol,
        t("editor.orderedList"),
        () => chain().toggleOrderedList().run(),
        <ListOrdered className="size-4" />,
      )}
      {btn(state.quote, t("editor.quote"), () => chain().toggleBlockquote().run(), <Quote className="size-4" />)}
    </div>
  );
}

function btn(active: boolean, title: string, onClick: () => void, icon: ReactNode): ReactNode {
  return (
    <button
      aria-label={title}
      aria-pressed={active}
      className={cn(TOOL_BUTTON)}
      onClick={onClick}
      title={title}
      type="button"
    >
      {icon}
    </button>
  );
}
