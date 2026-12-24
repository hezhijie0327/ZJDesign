// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Extension } from "@tiptap/core";
import { Plugin, PluginKey } from "@tiptap/pm/state";
import type { Editor } from "@tiptap/react";
import { useEditorState } from "@tiptap/react";
import {
  CodeXml,
  Heading3,
  Image as ImageIcon,
  ListTodo,
  Minus,
  Quote,
  Sigma,
  Table as TableIcon,
  TextCursorInput,
} from "lucide-react";
import { type ReactNode, useId } from "react";
import { useZjT } from "../../i18n/index.ts";
import { cn, MENU, MENU_ROW, SCROLLBAR_NONE } from "../../styles/index.ts";

export interface SlashState {
  /** The "/" position and the moving caret — the query is the text between. */
  from: number;
  to: number;
  query: string;
  selected: number;
}

export const slashKey = new PluginKey<SlashState | null>("zjsSlashMenu");

/** The palette: block inserts that carry no high-frequency row button. The
 *  ids map to the i18n editor.* labels and the run table below. */
const SLASH_ITEMS = [
  { id: "h3", label: "heading 3" },
  { id: "taskList", label: "task list" },
  { id: "quote", label: "quote" },
  { id: "codeBlock", label: "code block" },
  { id: "hr", label: "divider rule" },
  { id: "table", label: "table" },
  { id: "image", label: "image" },
  { id: "math", label: "math" },
  { id: "footnote", label: "footnote" },
] as const;

type SlashId = (typeof SLASH_ITEMS)[number]["id"];

function filterItems(query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return [...SLASH_ITEMS];
  return SLASH_ITEMS.filter((item) => item.label.includes(q) || item.id.includes(q));
}

/** The block commands — chain fragments against the live editor (the
 *  markdown round-trip owns every one of them; image/math/footnote land as
 *  the literal snippet through insertText, never through insertContent,
 *  whose markdown parse decays them into escaped HTML text). */
function runSlashItem(id: SlashId, editor: Editor) {
  const chain = editor.chain().focus();
  switch (id) {
    case "h3":
      chain.toggleHeading({ level: 3 }).run();
      break;
    case "taskList":
      chain.toggleTaskList().run();
      break;
    case "quote":
      chain.toggleBlockquote().run();
      break;
    case "codeBlock":
      chain.toggleCodeBlock().run();
      break;
    case "hr":
      chain.setHorizontalRule().run();
      break;
    case "table":
      chain.insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run();
      break;
    case "image":
      chain.insertContent({ text: "![image](https://)", type: "text" }).run();
      break;
    case "math":
      chain.insertContent({ text: "$$E = mc^2$$", type: "text" }).run();
      break;
    case "footnote":
      chain.insertContent({ text: "[^1]", type: "text" }).run();
      break;
  }
}

/** The slash palette (the retired lexical SlashMenu on the TipTap engine):
 *  typing `/` after a block start or whitespace opens the block-insert
 *  menu — typing filters it, the arrows walk it, Enter commits (the
 *  trigger text is deleted first), Escape folds. The menu's host must not
 *  swallow Enter while it is open, so the open flag mirrors onto the
 *  editable's dataset (`zjsSlashOpen`) — the host's capture-phase key
 *  handler runs BEFORE ProseMirror ever sees the key. */
export const SlashMenu = Extension.create({
  name: "zjsSlashMenu",
  addProseMirrorPlugins() {
    const editor = this.editor;
    return [
      new Plugin<SlashState | null>({
        key: slashKey,
        state: {
          init: () => null,
          apply(tr, old) {
            const meta = tr.getMeta(slashKey);
            if (meta !== undefined) {
              return meta as SlashState | null;
            }
            if (tr.docChanged) {
              const { $head } = tr.selection;
              const to = $head.pos;
              if (!old) {
                // activation: the caret sits right behind a freshly typed
                // "/" that starts a block or trails whitespace
                const textBefore = $head.parent.textBetween(0, $head.parentOffset, "\n", "\0");
                if (!textBefore.endsWith("/")) {
                  return old;
                }
                const before = textBefore.slice(0, -1);
                if (before !== "" && !/\s$/.test(before)) {
                  return old;
                }
                return { from: to - 1, to, query: "", selected: 0 };
              }
              // while active: the query is the text after the "/" — a space
              // or a lost slash folds the menu
              if (to <= old.from) {
                return null;
              }
              const ch = tr.doc.textBetween(old.from, old.from + 1, "\n", "\0");
              const query = tr.doc.textBetween(old.from + 1, to, "\n", "\0");
              if (ch !== "/" || /\s/.test(query)) {
                return null;
              }
              const next = { ...old, to, query };
              if (filterItems(next.query).length === 0) {
                return null;
              }
              return next;
            }
            if (old && tr.selectionSet) {
              // the caret left the query span without a document change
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
            const st = slashKey.getState(view.state);
            if (!st) {
              return false;
            }
            const count = filterItems(st.query).length;
            if (event.key === "ArrowDown") {
              view.dispatch(view.state.tr.setMeta(slashKey, { ...st, selected: (st.selected + 1) % count }));
              return true;
            }
            if (event.key === "ArrowUp") {
              view.dispatch(view.state.tr.setMeta(slashKey, { ...st, selected: (st.selected - 1 + count) % count }));
              return true;
            }
            if (event.key === "Enter") {
              const item = filterItems(st.query)[Math.min(st.selected, count - 1)];
              if (!item) {
                return false;
              }
              view.dispatch(view.state.tr.setMeta(slashKey, null));
              editor.chain().focus().deleteRange({ from: st.from, to: st.to }).run();
              runSlashItem(item.id, editor);
              return true;
            }
            if (event.key === "Escape") {
              view.dispatch(view.state.tr.setMeta(slashKey, null));
              return true;
            }
            return false;
          },
        },
        view() {
          return {
            update(view) {
              // the host-facing mirror: the capture-phase key handler on the
              // composer wrapper must leave Enter alone while the menu owns
              // it (see the class doc)
              if (slashKey.getState(view.state)) {
                view.dom.dataset.zjsSlashOpen = "1";
              } else {
                delete view.dom.dataset.zjsSlashOpen;
              }
            },
          };
        },
      }),
    ];
  },
});

const SLASH_ICONS: Record<SlashId, ReactNode> = {
  h3: <Heading3 className="size-4 shrink-0" />,
  taskList: <ListTodo className="size-4 shrink-0" />,
  quote: <Quote className="size-4 shrink-0" />,
  codeBlock: <CodeXml className="size-4 shrink-0" />,
  hr: <Minus className="size-4 shrink-0" />,
  table: <TableIcon className="size-4 shrink-0" />,
  image: <ImageIcon className="size-4 shrink-0" />,
  math: <Sigma className="size-4 shrink-0" />,
  footnote: <TextCursorInput className="size-4 shrink-0" />,
};

const SLASH_ROW = cn(MENU_ROW, "text-start");

/** Guarded view access: the TipTap 3 view proxy throws before mount and
 *  mid-teardown, where menu interactions must simply no-op. */
function withView(editor: Editor, run: (view: Editor["view"]) => void): void {
  try {
    const view = editor.view;
    if (view?.dom) run(view);
  } catch {
    // view unavailable — skip this dispatch
  }
}

/** The floating palette anchored at the caret — the React face of the
 *  SlashMenu extension (the plugin owns the state and the keys, this card
 *  only renders). Clicking a row runs the same commit path as Enter.
 *  Instant commit exception: the panel unmounts directly on commit or zero
 *  items (no exit presence), and the panel has no query-derived key so
 *  typing never replays the glass entrance. */
export function TipTapSlashMenu({ editor }: { editor: Editor }) {
  const t = useZjT();
  const listboxId = useId();
  const state = useEditorState({
    editor,
    selector: (ctx) => slashKey.getState(ctx.editor.state),
  });
  if (!state) {
    return null;
  }
  const items = filterItems(state.query);
  if (items.length === 0) {
    return null;
  }
  const selected = Math.min(state.selected, items.length - 1);
  // anchor at the caret, clamped into the composer's width (falls back to a
  // safe origin when layout measurement is unavailable, e.g. hidden node)
  let left = 8;
  let top = 0;
  try {
    const coords = editor.view.coordsAtPos(state.from);
    // the card is absolute inside the component ROOT (the positioned
    // ancestor) — two levels above the editable (EditorContent's wrapper in
    // between)
    const host: HTMLElement = editor.view.dom.parentElement?.parentElement ?? editor.view.dom;
    const rect = host.getBoundingClientRect();
    left = Math.max(8, Math.min(coords.left - rect.left, rect.width - 224));
    top = coords.bottom - rect.top + 6;
  } catch {
    // keep the fallback anchor rather than dropping the open palette
  }
  return (
    <div
      aria-label={t("editor.more")}
      className={cn(
        MENU,
        "absolute z-90 max-h-56 w-56 origin-top overflow-y-auto overscroll-contain animate-glass-in",
        SCROLLBAR_NONE,
      )}
      id={listboxId}
      role="listbox"
      style={{ left, top }}
    >
      {items.map((item, index) => (
        <button
          aria-label={t(`editor.${item.id}` as const)}
          aria-selected={index === selected}
          className={cn(SLASH_ROW, index === selected && "bg-accent-soft text-accent hover:bg-accent-soft")}
          id={`${listboxId}-${item.id}`}
          key={item.id}
          onClick={() => {
            withView(editor, (view) => view.dispatch(view.state.tr.setMeta(slashKey, null)));
            editor.chain().focus().deleteRange({ from: state.from, to: state.to }).run();
            runSlashItem(item.id, editor);
          }}
          onMouseDown={(event) => event.preventDefault()}
          onMouseEnter={() => {
            withView(editor, (view) => view.dispatch(view.state.tr.setMeta(slashKey, { ...state, selected: index })));
          }}
          role="option"
          tabIndex={-1}
          type="button"
        >
          {SLASH_ICONS[item.id]}
          <span className="truncate text-control">{t(`editor.${item.id}` as const)}</span>
          <span className="ms-auto shrink-0 font-mono text-xs text-ink-3">{item.id}</span>
        </button>
      ))}
    </div>
  );
}
