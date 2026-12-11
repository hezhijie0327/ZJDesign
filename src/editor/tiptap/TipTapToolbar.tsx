// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import type { Editor } from "@tiptap/react";
import { useEditorState } from "@tiptap/react";
import {
  Bold,
  Code,
  Heading1,
  Heading2,
  Italic,
  Link as LinkIcon,
  List,
  ListOrdered,
  Strikethrough,
} from "lucide-react";
import type { ReactNode } from "react";

import { useZjT } from "../../i18n/index.ts";
import { cn, TOOLBAR_DIVIDER } from "../../styles/index.ts";

const TOOL_BUTTON =
  "grid size-7 place-items-center rounded-md text-ink-2 transition-colors hover:bg-surface-2 hover:text-ink aria-pressed:bg-accent-soft aria-pressed:text-accent";

/** The toolbar surface (the markdown mode): the high-frequency inline
 *  formats only — nine buttons on ONE swipeable line on every width. The
 *  block-level inserts (heading 3, task list, quote, code block, divider,
 *  table, image, math, footnote) live behind the SLASH MENU
 *  (TipTapSlashMenu): typing `/` opens the palette, typing filters it —
 *  the Notion/lobe gesture, no folding popover needed. State reads ride
 *  useEditorState's selector — the surface itself stays quiet on
 *  transactions; every button runs through TipTap's chain commands. */
export function TipTapToolbar({ editor, className }: { editor: Editor; className?: string }) {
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

  /** The link toggle: on a selection it wraps (or strips) the href; with the
   *  caret bare it seeds an `https://` link whose text is edited in place. */
  const toggleLink = () => {
    if (state.link) {
      chain().unsetLink().run();
      return;
    }
    const { from, empty } = editor.state.selection;
    if (empty) {
      chain()
        .insertContent("https://")
        .setTextSelection({ from, to: from + 8 })
        .toggleLink({ href: "https://" })
        .run();
    } else {
      chain().toggleLink({ href: "https://" }).run();
    }
  };

  return (
    <div
      className={cn(
        "flex flex-nowrap items-center gap-0.5 overflow-x-auto border-b border-line px-2 py-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        className,
      )}
    >
      {btn(state.h1, t("editor.h1"), () => chain().toggleHeading({ level: 1 }).run(), <Heading1 className="size-4" />)}
      {btn(state.h2, t("editor.h2"), () => chain().toggleHeading({ level: 2 }).run(), <Heading2 className="size-4" />)}
      <span className={TOOLBAR_DIVIDER} />
      {btn(state.bold, t("editor.bold"), () => chain().toggleBold().run(), <Bold className="size-4" />)}
      {btn(state.italic, t("editor.italic"), () => chain().toggleItalic().run(), <Italic className="size-4" />)}
      {btn(state.strike, t("editor.strike"), () => chain().toggleStrike().run(), <Strikethrough className="size-4" />)}
      {btn(state.code, t("editor.code"), () => chain().toggleCode().run(), <Code className="size-4" />)}
      <span className={TOOLBAR_DIVIDER} />
      {btn(state.link, t("editor.link"), toggleLink, <LinkIcon className="size-4" />)}
      <span className={TOOLBAR_DIVIDER} />
      {btn(state.ul, t("editor.bulletList"), () => chain().toggleBulletList().run(), <List className="size-4" />)}
      {btn(
        state.ol,
        t("editor.orderedList"),
        () => chain().toggleOrderedList().run(),
        <ListOrdered className="size-4" />,
      )}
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
