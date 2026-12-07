import { $createCodeNode, $isCodeNode } from "@lexical/code";
import { TOGGLE_LINK_COMMAND } from "@lexical/link";
import { INSERT_ORDERED_LIST_COMMAND, INSERT_UNORDERED_LIST_COMMAND, ListNode } from "@lexical/list";
import { $convertToMarkdownString } from "@lexical/markdown";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import {
  $createHeadingNode,
  $createQuoteNode,
  $isHeadingNode,
  $isQuoteNode,
  type HeadingTagType,
} from "@lexical/rich-text";
import { $setBlocksType } from "@lexical/selection";
import { INSERT_TABLE_COMMAND } from "@lexical/table";
import { $getNearestNodeOfType } from "@lexical/utils";
import { $createParagraphNode, $getSelection, $isRangeSelection, FORMAT_TEXT_COMMAND } from "lexical";
import {
  Bold,
  Code,
  Heading1,
  Heading2,
  Image,
  Italic,
  Link2,
  List,
  ListOrdered,
  Minus,
  Quote,
  Sigma,
  Strikethrough,
  Table,
  TextCursorInput,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { useZjT } from "../../i18n/index.ts";
import { cn, TOOLBAR_DIVIDER } from "../../styles/index.ts";
import { CodeLanguageSelect } from "./CodeLanguageSelect.tsx";
import { ZJ_TRANSFORMERS } from "./transformers.ts";

export type EditorFormat = "paragraph" | "h1" | "h2" | "h3" | "quote" | "ul" | "ol" | "code";

export interface EditorToolbarProps {
  /** Format command + export flow: after a command runs the toolbar
   *  re-reads the markdown and hands it here (LexicalEditor routes it
   *  through the shared last-export gate). */
  onExport: (markdown: string) => void;
  className?: string;
}

const TOOL_BUTTON =
  "grid size-7 place-items-center rounded-md text-ink-2 transition-colors hover:bg-surface-2 hover:text-ink aria-pressed:bg-accent-soft aria-pressed:text-accent";

/** The toolbar surface (rendered inside the LexicalComposer): format
 *  buttons driven by the live selection (bold/italic/strike/code reflect
 *  the caret), the block type read from the selection's nearest node. */
export function EditorToolbar({ onExport, className }: EditorToolbarProps) {
  const [editor] = useLexicalComposerContext();
  const t = useZjT();
  const [inline, setInline] = useState<Record<string, boolean>>({});
  const [block, setBlock] = useState<EditorFormat>("paragraph");

  const exportMarkdown = useCallback(() => {
    editor.read(() => {
      onExport($convertToMarkdownString([...ZJ_TRANSFORMERS]));
    });
  }, [editor, onExport]);

  useEffect(() => {
    return editor.registerUpdateListener(({ editorState }: { editorState: import("lexical").EditorState }) => {
      editorState.read(() => {
        const selection = $getSelection();
        if (!$isRangeSelection(selection)) return;
        setInline({
          bold: selection.hasFormat("bold"),
          italic: selection.hasFormat("italic"),
          strike: selection.hasFormat("strikethrough"),
          code: selection.hasFormat("code"),
        });
        const anchor = selection.anchor.getNode();
        const parent = anchor.getParent();
        const listNode = $getNearestNodeOfType(anchor, ListNode);
        if ($isHeadingNode(parent)) {
          setBlock(parent.getTag() as EditorFormat);
        } else if ($isQuoteNode(parent)) {
          setBlock("quote");
        } else if ($isCodeNode(parent) || $isCodeNode(anchor)) {
          setBlock("code");
        } else if (listNode) {
          setBlock(listNode.getListType() === "number" ? "ol" : "ul");
        } else {
          setBlock("paragraph");
        }
      });
    });
  }, [editor]);

  const runInline = (format: "bold" | "italic" | "strikethrough" | "code") => {
    editor.dispatchCommand(FORMAT_TEXT_COMMAND, format);
    setTimeout(exportMarkdown, 0);
  };

  const runBlock = (format: EditorFormat) => {
    editor.update(() => {
      const selection = $getSelection();
      if (!$isRangeSelection(selection)) return;
      if (format === "paragraph") {
        $setBlocksType(selection, () => $createParagraphNode());
      } else if (format === "h1" || format === "h2" || format === "h3") {
        $setBlocksType(selection, () => $createHeadingNode(format as HeadingTagType));
      } else if (format === "quote") {
        $setBlocksType(selection, () => $createQuoteNode());
      } else if (format === "code") {
        $setBlocksType(selection, () => $createCodeNode());
      }
    });
    if (format === "ul") editor.dispatchCommand(INSERT_UNORDERED_LIST_COMMAND, undefined);
    if (format === "ol") editor.dispatchCommand(INSERT_ORDERED_LIST_COMMAND, undefined);
    if (format === "ul" || format === "ol") setTimeout(exportMarkdown, 0);
    else setTimeout(exportMarkdown, 0);
  };

  const toggleLink = () => {
    editor.dispatchCommand(TOGGLE_LINK_COMMAND, `https://`);
    setTimeout(exportMarkdown, 0);
  };

  /** Insert a markdown snippet as literal text at the caret — the source
   *  round-trip keeps it verbatim on export. */
  const insertSnippet = (markdown: string) => {
    editor.update(() => {
      const selection = $getSelection();
      if (!$isRangeSelection(selection)) return;
      selection.insertText(markdown);
    });
    setTimeout(exportMarkdown, 0);
  };

  const insertTable = () => {
    editor.dispatchCommand(INSERT_TABLE_COMMAND, { columns: "3", rows: "3" });
    setTimeout(exportMarkdown, 0);
  };

  // ONE row on every width: the buttons hold their line and the bar
  // swipes horizontally on narrow screens (a wrapped toolbar grows the
  // composer's top on mobile); every child keeps its width, the
  // scrollbar hides
  return (
    <div
      className={cn(
        "flex flex-nowrap items-center gap-0.5 overflow-x-auto border-b border-line/70 px-2 py-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [&>*]:shrink-0",
        className,
      )}
    >
      <button
        aria-label={t("editor.h1")}
        aria-pressed={block === "h1"}
        className={TOOL_BUTTON}
        onClick={() => runBlock("h1")}
        title={t("editor.h1")}
        type="button"
      >
        <Heading1 className="size-3.5" />
      </button>
      <button
        aria-label={t("editor.h2")}
        aria-pressed={block === "h2"}
        className={TOOL_BUTTON}
        onClick={() => runBlock("h2")}
        title={t("editor.h2")}
        type="button"
      >
        <Heading2 className="size-3.5" />
      </button>
      <span className={TOOLBAR_DIVIDER} />
      <button
        aria-label={t("editor.bold")}
        aria-pressed={inline.bold}
        className={TOOL_BUTTON}
        onClick={() => runInline("bold")}
        title={t("editor.bold")}
        type="button"
      >
        <Bold className="size-3.5" />
      </button>
      <button
        aria-label={t("editor.italic")}
        aria-pressed={inline.italic}
        className={TOOL_BUTTON}
        onClick={() => runInline("italic")}
        title={t("editor.italic")}
        type="button"
      >
        <Italic className="size-3.5" />
      </button>
      <button
        aria-label={t("editor.strike")}
        aria-pressed={inline.strike}
        className={TOOL_BUTTON}
        onClick={() => runInline("strikethrough")}
        title={t("editor.strike")}
        type="button"
      >
        <Strikethrough className="size-3.5" />
      </button>
      <button
        aria-label={t("editor.code")}
        aria-pressed={inline.code}
        className={TOOL_BUTTON}
        onClick={() => runInline("code")}
        title={t("editor.code")}
        type="button"
      >
        <Code className="size-3.5" />
      </button>
      <span className={TOOLBAR_DIVIDER} />
      <button
        aria-label={t("editor.bulletList")}
        aria-pressed={block === "ul"}
        className={TOOL_BUTTON}
        onClick={() => runBlock("ul")}
        title={t("editor.bulletList")}
        type="button"
      >
        <List className="size-3.5" />
      </button>
      <button
        aria-label={t("editor.orderedList")}
        aria-pressed={block === "ol"}
        className={TOOL_BUTTON}
        onClick={() => runBlock("ol")}
        title={t("editor.orderedList")}
        type="button"
      >
        <ListOrdered className="size-3.5" />
      </button>
      <button
        aria-label={t("editor.quote")}
        aria-pressed={block === "quote"}
        className={TOOL_BUTTON}
        onClick={() => runBlock("quote")}
        title={t("editor.quote")}
        type="button"
      >
        <Quote className="size-3.5" />
      </button>
      <span className={TOOLBAR_DIVIDER} />
      <button
        aria-label={t("editor.link")}
        className={TOOL_BUTTON}
        onClick={toggleLink}
        title={t("editor.link")}
        type="button"
      >
        <Link2 className="size-3.5" />
      </button>
      <button
        aria-label={t("editor.image")}
        className={TOOL_BUTTON}
        onClick={() => insertSnippet(`![${t("editor.imageAlt")}](https://)`)}
        title={t("editor.image")}
        type="button"
      >
        <Image className="size-3.5" />
      </button>
      <button
        aria-label={t("editor.math")}
        className={TOOL_BUTTON}
        onClick={() => insertSnippet("$$E = mc^2$$")}
        title={t("editor.math")}
        type="button"
      >
        <Sigma className="size-3.5" />
      </button>
      <button
        aria-label={t("editor.table")}
        className={TOOL_BUTTON}
        onClick={insertTable}
        title={t("editor.table")}
        type="button"
      >
        <Table className="size-3.5" />
      </button>
      <button
        aria-label={t("editor.hr")}
        className={TOOL_BUTTON}
        onClick={() => insertSnippet("\n---\n")}
        title={t("editor.hr")}
        type="button"
      >
        <Minus className="size-3.5" />
      </button>
      <button
        aria-label={t("editor.footnote")}
        className={TOOL_BUTTON}
        onClick={() => insertSnippet("[^1]")}
        title={t("editor.footnote")}
        type="button"
      >
        <TextCursorInput className="size-3.5" />
      </button>
      <span className="ms-auto" />
      <CodeLanguageSelect />
    </div>
  );
}
