import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { LexicalTypeaheadMenuPlugin, MenuOption, type MenuRenderFn } from "@lexical/react/LexicalTypeaheadMenuPlugin";
import { $getSelection, $isRangeSelection, COMMAND_PRIORITY_LOW } from "lexical";
import { AtSign } from "lucide-react";
import { type JSX, type Ref, useCallback, useMemo, useState } from "react";
import { createPortal } from "react-dom";

import { CARD, cn } from "../../styles/index.ts";

class MentionOption extends MenuOption {
  constructor(
    key: string,
    icon: JSX.Element,
    public label: string,
  ) {
    super(key);
    this.icon = icon;
  }
}

export interface MentionMenuProps {
  /** The mention candidates (the host's users/members) */
  people: readonly string[];
}

/** MentionMenu: typing `@` opens the people typeahead (the lobe Mention
 *  plugin, paper redrawn); the pick inserts `@name ` as plain text — the
 *  mention is a conversational marker, not a link. */
export function MentionMenu({ people }: MentionMenuProps) {
  const [editor] = useLexicalComposerContext();
  const [query, setQuery] = useState<string | null>("");

  const options = useMemo(
    () => people.map((name) => new MentionOption(name, <AtSign className="size-3.5" />, name)),
    [people],
  );
  const filtered = useMemo(() => {
    const q = (query ?? "").trim().toLowerCase();
    if (!q) return options;
    return options.filter((option) => option.label.toLowerCase().includes(q));
  }, [options, query]);

  const triggerFn = useCallback((text: string) => {
    const match = /(?:^|\s)@(\w*)$/.exec(text);
    if (!match) return null;
    return {
      leadOffset: match.index + match[0].length - match[1]!.length - 1,
      matchingString: match[1] ?? "",
      replaceableString: `@${match[1] ?? ""}`,
    };
  }, []);

  const menuRender: MenuRenderFn<MentionOption> = useCallback(
    (anchorElementRef, { selectOptionAndCleanUp }) => {
      if (!anchorElementRef.current) return null;
      return createPortal(
        <div
          className={cn(CARD, "animate-fade-up max-h-56 w-44 overflow-y-auto p-1")}
          ref={anchorElementRef as Ref<HTMLDivElement>}
        >
          {filtered.map((option) => (
            <button
              aria-hidden="true"
              tabIndex={-1}
              className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-[13px] text-ink transition-colors hover:bg-surface-2"
              key={option.key}
              onMouseDown={(event) => {
                event.preventDefault();
                selectOptionAndCleanUp(option);
              }}
              type="button"
            >
              <span className="grid size-5 shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
                <AtSign className="size-3" />
              </span>
              {option.label}
            </button>
          ))}
          {filtered.length === 0 ? <p className="px-3 py-2 text-xs text-ink-3">—</p> : null}
        </div>,
        anchorElementRef.current,
      );
    },
    [filtered],
  );

  return (
    <LexicalTypeaheadMenuPlugin
      commandPriority={COMMAND_PRIORITY_LOW}
      menuRenderFn={menuRender}
      onQueryChange={setQuery}
      options={filtered}
      triggerFn={triggerFn}
      onSelectOption={(option, textNodeContainingQuery) => {
        editor.update(() => {
          textNodeContainingQuery?.setTextContent("");
          const selection = $getSelection();
          if ($isRangeSelection(selection)) {
            selection.insertText(`@${option.label} `);
          }
        });
      }}
    />
  );
}
