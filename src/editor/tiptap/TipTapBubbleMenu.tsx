// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import type { Editor } from "@tiptap/react";
import { useEditorState } from "@tiptap/react";
import { BubbleMenu } from "@tiptap/react/menus";
import { Bold, Code, Italic, Strikethrough } from "lucide-react";
import { type CSSProperties, useMemo, useRef } from "react";

import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import { MENU } from "../../styles/fragments.ts";
import { LinkMenuButton } from "./LinkMenuButton.tsx";
import { ToolButton } from "./ToolButton.tsx";

/** Hoisted so selection changes never re-dispatch BubbleMenu option updates.
 *  The default portal parent (`view.dom.parentElement`) already sits inside
 *  an open native `<dialog>`'s DOM subtree when the editor lives in one, so
 *  the bubble stays in the dialog's top layer without extra portaling. */
const BUBBLE_OPTIONS = { placement: "top", offset: 10 } as const;

/** The floating format bar on the live text selection — TipTap's signature
 *  UX: select text and the bubble rises above it with the inline marks and
 *  the link menu (a shared URL popover that inserts or edits link marks; the
 *  markdown mode only — the single-line surfaces render no bubble). The panel
 *  carries no selection-derived key, so its glass entrance never replays on
 *  caret or selection moves. */
export interface TipTapBubbleMenuProps {
  editor: Editor;
}

export function TipTapBubbleMenu({ editor }: TipTapBubbleMenuProps) {
  const t = useZjT();
  const linkOpenRef = useRef(false);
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

  const bubbleOptions = useMemo(
    () => ({
      ...BUBBLE_OPTIONS,
      shouldShow: ({ view, state: editorState }: { view: Editor["view"]; state: Editor["state"] }) => {
        if (editorState.selection.empty) return false;
        if (linkOpenRef.current) return true;
        const bubbleEl = view.dom.parentElement;
        return view.hasFocus() || Boolean(bubbleEl?.contains(document.activeElement));
      },
    }),
    [],
  );

  const chain = () => editor.chain().focus();

  return (
    <BubbleMenu className="z-90" editor={editor} options={bubbleOptions}>
      <div
        className={cn(MENU, "flex origin-bottom items-center gap-0.5 animate-glass-in")}
        style={{ "--glass-in-y": "-0.25rem" } as CSSProperties}
      >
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
        <LinkMenuButton
          active={state.link}
          editor={editor}
          label={t("editor.link")}
          onOpenChange={(next) => {
            linkOpenRef.current = next;
          }}
        />
      </div>
    </BubbleMenu>
  );
}
