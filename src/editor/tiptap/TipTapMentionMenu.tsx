// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Extension } from "@tiptap/core";
import { Plugin, PluginKey } from "@tiptap/pm/state";
import type { Editor } from "@tiptap/react";
import { useEditorState } from "@tiptap/react";
import { AtSign } from "lucide-react";
import { CARD, cn } from "../../styles/index.ts";

export interface MentionState {
  /** The "@" position and the moving caret — the query is the text between. */
  from: number;
  to: number;
  query: string;
  selected: number;
}

export const mentionKey = new PluginKey<MentionState | null>("zjsMentionMenu");

export interface MentionMenuOptions {
  /** The people directory (display names); filtering is prefix/substring,
   *  case-insensitive. */
  people: readonly string[];
}

function filterPeople(query: string, people: readonly string[]): string[] {
  const q = query.trim().toLowerCase();
  if (!q) return [...people];
  return people.filter((name) => name.toLowerCase().includes(q));
}

/** The mention palette (the `@` counterpart of the SlashMenu): typing `@`
 *  after a block start or whitespace opens the people suggestions — typing
 *  filters, the arrows walk, Enter commits as plain `@Name ` text (the
 *  family composer is a markdown engine; mentions are text, not nodes),
 *  Escape folds. The host's capture-phase key handler must leave Enter
 *  alone while the menu is open — the open flag mirrors onto the editable
 *  dataset (`zjsMentionOpen`). */
export const MentionMenu = Extension.create<MentionMenuOptions>({
  name: "zjsMentionMenu",
  addOptions() {
    return { people: [] };
  },
  addProseMirrorPlugins() {
    const editor = this.editor;
    const { people } = this.options;
    return [
      new Plugin<MentionState | null>({
        key: mentionKey,
        state: {
          init: () => null,
          apply(tr, old) {
            const meta = tr.getMeta(mentionKey);
            if (meta !== undefined) {
              return meta as MentionState | null;
            }
            if (tr.docChanged) {
              const { $head } = tr.selection;
              const to = $head.pos;
              if (!old) {
                const textBefore = $head.parent.textBetween(0, $head.parentOffset, "\n", "\0");
                if (!textBefore.endsWith("@")) {
                  return old;
                }
                const before = textBefore.slice(0, -1);
                if (before !== "" && !/\s$/.test(before)) {
                  return old;
                }
                return { from: to - 1, to, query: "", selected: 0 };
              }
              if (to <= old.from) {
                return null;
              }
              const ch = tr.doc.textBetween(old.from, old.from + 1, "\n", "\0");
              const query = tr.doc.textBetween(old.from + 1, to, "\n", "\0");
              if (ch !== "@" || /\s/.test(query)) {
                return null;
              }
              const next = { ...old, to, query };
              if (filterPeople(next.query, people).length === 0) {
                return null;
              }
              return next;
            }
            if (old && tr.selectionSet) {
              const { to } = tr.selection;
              if (to < old.from || to > old.to) {
                return null;
              }
              return { ...old, to };
            }
            return old;
          },
        },
        props: {
          handleKeyDown(view, event) {
            const st = mentionKey.getState(view.state);
            if (!st) {
              return false;
            }
            const matches = filterPeople(st.query, people);
            const count = Math.max(matches.length, 1);
            if (event.key === "ArrowDown") {
              view.dispatch(view.state.tr.setMeta(mentionKey, { ...st, selected: (st.selected + 1) % count }));
              return true;
            }
            if (event.key === "ArrowUp") {
              view.dispatch(view.state.tr.setMeta(mentionKey, { ...st, selected: (st.selected - 1 + count) % count }));
              return true;
            }
            if (event.key === "Enter") {
              const name = matches[Math.min(st.selected, matches.length - 1)];
              if (!name) {
                return false;
              }
              view.dispatch(view.state.tr.setMeta(mentionKey, null));
              editor
                .chain()
                .focus()
                .deleteRange({ from: st.from, to: st.to })
                .insertContent({ text: `@${name} `, type: "text" })
                .run();
              return true;
            }
            if (event.key === "Escape") {
              view.dispatch(view.state.tr.setMeta(mentionKey, null));
              return true;
            }
            return false;
          },
        },
        view() {
          return {
            update(view) {
              if (mentionKey.getState(view.state)) {
                view.dom.dataset.zjsMentionOpen = "1";
              } else {
                delete view.dom.dataset.zjsMentionOpen;
              }
            },
          };
        },
      }),
    ];
  },
});

const MENTION_ROW =
  "flex w-full items-center gap-2 px-2.5 py-1.5 text-start text-control text-ink-2 transition-colors hover:bg-surface-2 hover:text-ink aria-selected:bg-surface-2 aria-selected:text-ink";

/** The floating people list anchored at the caret — the React face of the
 *  MentionMenu extension (the plugin owns state and keys; this card only
 *  renders). Clicking a row runs the same commit path as Enter. */
export function TipTapMentionMenu({ editor, people }: { editor: Editor; people: readonly string[] }) {
  const state = useEditorState({
    editor,
    selector: (ctx) => mentionKey.getState(ctx.editor.state),
  });
  if (!state) {
    return null;
  }
  const items = filterPeople(state.query, people);
  if (items.length === 0) {
    return null;
  }
  const selected = Math.min(state.selected, items.length - 1);
  let left = 0;
  let top = 0;
  try {
    const coords = editor.view.coordsAtPos(state.from);
    const host: HTMLElement = editor.view.dom.parentElement?.parentElement ?? editor.view.dom;
    const rect = host.getBoundingClientRect();
    left = Math.max(8, Math.min(coords.left - rect.left, rect.width - 176));
    top = coords.bottom - rect.top + 6;
  } catch {
    return null;
  }
  return (
    <div
      className={cn(CARD, "absolute z-90 max-h-56 w-44 overflow-y-auto overscroll-contain shadow-pop")}
      style={{ left, top }}
    >
      {items.map((name, index) => (
        <button
          aria-selected={index === selected}
          className={cn(MENTION_ROW, index === selected && "bg-surface-2 text-ink")}
          key={name}
          onClick={() => {
            editor
              .chain()
              .focus()
              .deleteRange({ from: state.from, to: state.to })
              .insertContent({ text: `@${name} `, type: "text" })
              .run();
          }}
          onMouseEnter={() => {
            editor.view.dispatch(editor.state.tr.setMeta(mentionKey, { ...state, selected: index }));
          }}
          type="button"
        >
          <AtSign aria-hidden="true" className="size-3.5 shrink-0 text-accent" />
          <span className="truncate">{name}</span>
        </button>
      ))}
    </div>
  );
}
