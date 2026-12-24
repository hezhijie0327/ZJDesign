// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import type { Editor } from "@tiptap/react";
import { useEditorState } from "@tiptap/react";
import { BubbleMenu } from "@tiptap/react/menus";
import { Bold, Code, Italic, Link as LinkIcon, Strikethrough } from "lucide-react";
import type { CSSProperties } from "react";

import { cn, MENU } from "../../styles/index.ts";
import { ToolButton } from "./ToolButton.tsx";

/** Hoisted so selection changes never re-dispatch BubbleMenu option updates.
 *  The default portal parent (`view.dom.parentElement`) already sits inside
 *  an open native `<dialog>`'s DOM subtree when the editor lives in one, so
 *  the bubble stays in the dialog's top layer without extra portaling. */
const BUBBLE_OPTIONS = { placement: "top", offset: 10 } as const;

/** The floating format bar on the live text selection — TipTap's signature
 *  UX: select text and the bubble rises above it with the inline marks and
 *  the link toggle (a bare-carat click seeds an `https://` link whose text
 *  is edited in place; the markdown mode only — the single-line surfaces
 *  render no bubble). The panel carries no selection-derived key, so its
 *  glass entrance never replays on caret or selection moves. */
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
    <BubbleMenu className="z-90" editor={editor} options={BUBBLE_OPTIONS}>
      <div
        className={cn(MENU, "z-90 flex origin-bottom items-center gap-0.5 animate-glass-in")}
        style={{ "--glass-in-y": "-0.25rem" } as CSSProperties}
      >
        {btn(state.bold, "bold", () => chain().toggleBold().run(), <Bold className="size-4" />)}
        {btn(state.italic, "italic", () => chain().toggleItalic().run(), <Italic className="size-4" />)}
        {btn(state.strike, "strike", () => chain().toggleStrike().run(), <Strikethrough className="size-4" />)}
        {btn(state.code, "code", () => chain().toggleCode().run(), <Code className="size-4" />)}
        {btn(state.link, "link", toggleLink, <LinkIcon className="size-4" />)}
      </div>
    </BubbleMenu>
  );
}

const btn = ToolButton;
