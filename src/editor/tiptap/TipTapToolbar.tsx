// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import type { Editor } from "@tiptap/react";
import { useEditorState } from "@tiptap/react";
import { Bold, Code, Heading1, Heading2, Italic, List, ListOrdered, Strikethrough } from "lucide-react";

import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import { SCROLLBAR_NONE, TOOLBAR_DIVIDER } from "../../styles/fragments.ts";
import { LinkMenuButton } from "./LinkMenuButton.tsx";
import { ToolButton } from "./ToolButton.tsx";

/** The toolbar surface (the markdown mode): the high-frequency inline
 *  formats only — buttons on ONE swipeable line on every width. The
 *  block-level inserts (heading 3, task list, quote, code block, divider,
 *  table, image, math, footnote) live behind the SLASH MENU
 *  (TipTapSlashMenu): typing `/` opens the palette, typing filters it —
 *  the Notion/lobe gesture, no folding popover needed. State reads ride
 *  useEditorState's selector — the surface itself stays quiet on
 *  transactions; every button runs through TipTap's chain commands. */
export interface TipTapToolbarProps {
  editor: Editor;
  className?: string;
}

export function TipTapToolbar({ editor, className }: TipTapToolbarProps) {
  const t = useZjT();
  const state = useEditorState({
    editor,
    selector: (ctx) => ({
      bold: ctx.editor.isActive("bold"),
      italic: ctx.editor.isActive("italic"),
      strike: ctx.editor.isActive("strike"),
      code: ctx.editor.isActive("code"),
      link: ctx.editor.isActive("link"),
      h1: ctx.editor.isActive("heading", { level: 1 }),
      h2: ctx.editor.isActive("heading", { level: 2 }),
      ul: ctx.editor.isActive("bulletList"),
      ol: ctx.editor.isActive("orderedList"),
    }),
  });

  const chain = () => editor.chain().focus();

  return (
    <div
      aria-label={t("editor.more")}
      className={cn(
        "flex flex-nowrap items-center gap-0.5 overflow-x-auto border-b border-line bg-surface px-2 py-1.5",
        SCROLLBAR_NONE,
        className,
      )}
      role="toolbar"
    >
      <ToolButton active={state.h1} label={t("editor.h1")} onClick={() => chain().toggleHeading({ level: 1 }).run()}>
        <Heading1 className="size-4" />
      </ToolButton>
      <ToolButton active={state.h2} label={t("editor.h2")} onClick={() => chain().toggleHeading({ level: 2 }).run()}>
        <Heading2 className="size-4" />
      </ToolButton>
      <span className={TOOLBAR_DIVIDER} />
      <ToolButton active={state.bold} label={t("editor.bold")} onClick={() => chain().toggleBold().run()}>
        <Bold className="size-4" />
      </ToolButton>
      <ToolButton active={state.italic} label={t("editor.italic")} onClick={() => chain().toggleItalic().run()}>
        <Italic className="size-4" />
      </ToolButton>
      <ToolButton active={state.strike} label={t("editor.strike")} onClick={() => chain().toggleStrike().run()}>
        <Strikethrough className="size-4" />
      </ToolButton>
      <ToolButton active={state.code} label={t("editor.code")} onClick={() => chain().toggleCode().run()}>
        <Code className="size-4" />
      </ToolButton>
      <span className={TOOLBAR_DIVIDER} />
      <LinkMenuButton active={state.link} editor={editor} label={t("editor.link")} />
      <span className={TOOLBAR_DIVIDER} />
      <ToolButton active={state.ul} label={t("editor.bulletList")} onClick={() => chain().toggleBulletList().run()}>
        <List className="size-4" />
      </ToolButton>
      <ToolButton active={state.ol} label={t("editor.orderedList")} onClick={() => chain().toggleOrderedList().run()}>
        <ListOrdered className="size-4" />
      </ToolButton>
    </div>
  );
}
