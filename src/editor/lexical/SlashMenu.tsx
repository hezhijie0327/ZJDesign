import { $createCodeNode } from "@lexical/code";
import { $createLinkNode } from "@lexical/link";
import { $createListNode } from "@lexical/list";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { LexicalTypeaheadMenuPlugin, MenuOption, type MenuRenderFn } from "@lexical/react/LexicalTypeaheadMenuPlugin";
import { $createHeadingNode, $createQuoteNode } from "@lexical/rich-text";
import { $setBlocksType } from "@lexical/selection";
import { INSERT_TABLE_COMMAND } from "@lexical/table";
import { $getSelection, $isRangeSelection, COMMAND_PRIORITY_CRITICAL } from "lexical";
import { Code, Heading1, Heading2, Image, List, ListOrdered, Minus, Quote, Sigma, Table } from "lucide-react";
import { type JSX, type Ref, useCallback, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { useZjT } from "../../i18n/index.ts";
import { CARD, cn } from "../../styles/index.ts";

class SlashOption extends MenuOption {
  constructor(
    key: string,
    icon: JSX.Element,
    public label: string,
    public run: () => void,
  ) {
    super(key);
    this.icon = icon;
  }
}

/** The slash palette: typing `/` at an empty-ish line opens the block
 *  insert menu (the lobe EditorSlashMenu, paper redrawn) — headings,
 *  lists, quote, code, hr, table, image, math; the pick applies the block
 *  (or inserts the markdown snippet) and the trigger text is removed by
 *  the typeahead machinery. */
export function SlashMenu() {
  const [editor] = useLexicalComposerContext();
  const t = useZjT();
  const [query, setQuery] = useState<string | null>("");

  const insertSnippet = useCallback(
    (markdown: string) => {
      editor.update(() => {
        const selection = $getSelection();
        if (!$isRangeSelection(selection)) return;
        selection.insertText(markdown);
      });
    },
    [editor],
  );

  const options = useMemo(() => {
    const applyBlock = (make: () => void) => () => {
      editor.update(() => {
        const selection = $getSelection();
        if (!$isRangeSelection(selection)) return;
        make();
      });
    };
    return [
      new SlashOption(
        "h1",
        <Heading1 className="size-4" />,
        t("editor.h1"),
        applyBlock(() => $setBlocksType($getSelection() as never, () => $createHeadingNode("h1"))),
      ),
      new SlashOption(
        "h2",
        <Heading2 className="size-4" />,
        t("editor.h2"),
        applyBlock(() => $setBlocksType($getSelection() as never, () => $createHeadingNode("h2"))),
      ),
      new SlashOption(
        "ul",
        <List className="size-4" />,
        t("editor.bulletList"),
        applyBlock(() => $setBlocksType($getSelection() as never, () => $createListNode("bullet"))),
      ),
      new SlashOption(
        "ol",
        <ListOrdered className="size-4" />,
        t("editor.orderedList"),
        applyBlock(() => $setBlocksType($getSelection() as never, () => $createListNode("number"))),
      ),
      new SlashOption(
        "quote",
        <Quote className="size-4" />,
        t("editor.quote"),
        applyBlock(() => $setBlocksType($getSelection() as never, () => $createQuoteNode())),
      ),
      new SlashOption(
        "code",
        <Code className="size-4" />,
        t("editor.code"),
        applyBlock(() => $setBlocksType($getSelection() as never, () => $createCodeNode())),
      ),
      new SlashOption("hr", <Minus className="size-4" />, t("editor.hr"), () => insertSnippet("\n---\n")),
      new SlashOption("table", <Table className="size-4" />, t("editor.table"), () =>
        editor.dispatchCommand(INSERT_TABLE_COMMAND, { columns: "3", rows: "3" }),
      ),
      new SlashOption("image", <Image className="size-4" />, t("editor.image"), () =>
        insertSnippet(`![${t("editor.imageAlt")}](https://)`),
      ),
      new SlashOption("math", <Sigma className="size-4" />, t("editor.math"), () => insertSnippet("$$E = mc^2$$")),
      new SlashOption("footnote", <span className="text-xs">[^1]</span>, t("editor.footnote"), () =>
        insertSnippet("[^1]"),
      ),
      new SlashOption("link", <span className="text-xs">Aa</span>, t("editor.link"), () => {
        editor.update(() => {
          const selection = $getSelection();
          if (!$isRangeSelection(selection)) return;
          selection.insertText(t("editor.linkText"));
          const link = $createLinkNode("https://");
          (selection as never as { insertNodes: (n: unknown[]) => void }).insertNodes([link]);
        });
      }),
    ];
  }, [editor, insertSnippet, t]);

  const filtered = useMemo(() => {
    const q = (query ?? "").trim().toLowerCase();
    if (!q) return options;
    return options.filter((option) => option.label.toLowerCase().includes(q));
  }, [options, query]);

  const triggerFn = useCallback((text: string) => {
    const match = /(?:^|\s)\/(\w*)$/.exec(text);
    if (!match) return null;
    return {
      leadOffset: match.index + match[0].length - match[1]!.length - 1,
      matchingString: match[1] ?? "",
      replaceableString: `/${match[1] ?? ""}`,
    };
  }, []);

  const menuRender: MenuRenderFn<SlashOption> = useCallback(
    (anchorElementRef, { selectOptionAndCleanUp }) => {
      if (!anchorElementRef.current) return null;
      return createPortal(
        <div
          className={cn(CARD, "animate-fade-up max-h-64 w-52 overflow-y-auto p-1")}
          ref={anchorElementRef as Ref<HTMLDivElement>}
        >
          {filtered.map((option) => (
            <button
              aria-hidden="true"
              tabIndex={-1}
              className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-left text-[13px] text-ink transition-colors hover:bg-surface-2"
              key={option.key}
              onMouseDown={(event) => {
                event.preventDefault();
                selectOptionAndCleanUp(option);
              }}
              type="button"
            >
              <span className="grid size-6 shrink-0 place-items-center rounded-md bg-surface-2 text-ink-2">
                {option.icon}
              </span>
              {option.label}
            </button>
          ))}
          {filtered.length === 0 ? <p className="px-3 py-2 text-xs text-ink-3">{t("search.noResults")}</p> : null}
        </div>,
        anchorElementRef.current,
      );
    },
    [filtered, t],
  );

  return (
    <LexicalTypeaheadMenuPlugin
      commandPriority={COMMAND_PRIORITY_CRITICAL}
      menuRenderFn={menuRender}
      onQueryChange={setQuery}
      options={filtered}
      triggerFn={triggerFn}
      onSelectOption={(option) => {
        option?.run();
      }}
    />
  );
}
