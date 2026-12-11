// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import type { Editor } from "@tiptap/react";
import { useEditorState } from "@tiptap/react";
import { BubbleMenu } from "@tiptap/react/menus";
import { Bold, Code, Italic, Link as LinkIcon, Strikethrough } from "lucide-react";

import type { ReactNode } from "react";

import { cn } from "../../styles/index.ts";

const BUBBLE_BUTTON =
  "grid size-7 place-items-center rounded-md text-ink-2 transition-colors hover:bg-surface-2 hover:text-ink aria-pressed:bg-accent-soft aria-pressed:text-accent";

/** The floating format bar on the live text selection — TipTap's signature
 *  UX: select text and the bubble rises above it with the inline marks and
 *  the link toggle (a bare-carat click seeds an `https://` link whose text
 *  is edited in place; the markdown mode only — the single-line surfaces
 *  render no bubble). */
export function TipTapBubbleMenu({ editor }: { editor: Editor }) {
  const state = useEditorState({
    editor,
    selector: (ctx) => ({
      bold: ctx.editor.isActive("bold"),
      italic: ctx.editor.isActive("italic"),
      strike: ctx.editor.isActive("strike"),
      code: ctx.editor.isActive("code"),
      link: ctx.editor.isActive("link"),
    }),
  });

  const chain = () => editor.chain().focus();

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
    <BubbleMenu editor={editor} options={{ placement: "top", offset: 10 }}>
      <div className={cn("flex items-center gap-0.5 rounded-lg border border-line bg-surface p-1 shadow-pop")}>
        {btn(state.bold, "bold", () => chain().toggleBold().run(), <Bold className="size-4" />)}
        {btn(state.italic, "italic", () => chain().toggleItalic().run(), <Italic className="size-4" />)}
        {btn(state.strike, "strike", () => chain().toggleStrike().run(), <Strikethrough className="size-4" />)}
        {btn(state.code, "code", () => chain().toggleCode().run(), <Code className="size-4" />)}
        {btn(state.link, "link", toggleLink, <LinkIcon className="size-4" />)}
      </div>
    </BubbleMenu>
  );
}

function btn(active: boolean, mark: string, onClick: () => void, icon: ReactNode): ReactNode {
  return (
    <button
      aria-label={mark}
      aria-pressed={active}
      className={cn(BUBBLE_BUTTON)}
      onClick={onClick}
      title={mark}
      type="button"
    >
      {icon}
    </button>
  );
}
