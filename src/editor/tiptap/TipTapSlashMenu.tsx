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
import { type CSSProperties, type ReactNode, useEffect, useId, useMemo, useRef } from "react";
import { createPortal } from "react-dom";

import { Button } from "../../atoms/Button/Button.tsx";
import { useOverlayPanel } from "../../elements/Drawer/overlayPanel.ts";
import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import { MENU, MENU_ROW, SCROLLBAR_NONE } from "../../styles/fragments.ts";
import type { CaretClientRect } from "./menuUtils.ts";
import { computeFloatingMenuPos, getCaretClientRect, resolveMenuPortalTarget, withView } from "./menuUtils.ts";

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

export interface SlashMenuOptions {
  /** Localized display labels keyed by slash item id (hot-updated by TipTapSlashMenu). */
  labels: Record<string, string>;
}

interface SlashRuntime {
  labels: Record<string, string>;
}

/** TipTap's Extendable.options getter returns a fresh shallow copy per access,
 *  so mutating `ext.options` never reaches live plugin closures. Each editor
 *  therefore owns one mutable runtime holder shared with its plugin closures. */
const slashRuntimes = new WeakMap<Editor, SlashRuntime>();

function getSlashRuntime(editor: Editor, initialLabels?: Record<string, string>): SlashRuntime {
  let runtime = slashRuntimes.get(editor);
  if (!runtime) {
    runtime = { labels: initialLabels ?? {} };
    slashRuntimes.set(editor, runtime);
  }
  return runtime;
}

/** Update localized slash labels live on a running editor's SlashMenu plugin. */
export function setSlashMenuLabels(editor: Editor, labels: Record<string, string>): void {
  getSlashRuntime(editor).labels = labels;
}

/** Filter slash items by English label, item id, or localized label. */
export function filterSlashItems(query: string, labels?: Record<string, string>): Array<(typeof SLASH_ITEMS)[number]> {
  const q = query.trim().toLowerCase();
  if (!q) return [...SLASH_ITEMS];
  return SLASH_ITEMS.filter(
    (item) =>
      item.label.includes(q) ||
      item.id.toLowerCase().includes(q) ||
      (labels?.[item.id] ?? "").toLowerCase().includes(q),
  );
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

/** ONE commit path for both ProseMirror Enter and React option click:
 *  closes palette state first, removes the trigger span, runs block command. */
function commitSlashSelection(editor: Editor, from: number, to: number, id: SlashId): void {
  withView(editor, (view) => view.dispatch(view.state.tr.setMeta(slashKey, null)));
  editor.chain().focus().deleteRange({ from, to }).run();
  runSlashItem(id, editor);
}

/** The slash palette (the retired lexical SlashMenu on the TipTap engine):
 *  typing `/` after a block start or whitespace opens the block-insert
 *  menu — typing filters it (including localized labels), the arrows walk
 *  it, Enter commits (the trigger text is deleted first), Escape folds. The
 *  menu's host must not swallow Enter while it is open, so the open flag
 *  mirrors onto the editable's dataset (`zjsSlashOpen`) — the host's
 *  capture-phase key handler runs BEFORE ProseMirror ever sees the key. */
export const SlashMenu = Extension.create<SlashMenuOptions>({
  name: "zjsSlashMenu",
  addOptions() {
    return { labels: {} };
  },
  addProseMirrorPlugins() {
    const editor = this.editor;
    const runtime = getSlashRuntime(editor, this.options.labels);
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
              if (filterSlashItems(next.query, runtime.labels).length === 0) {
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
            const matches = filterSlashItems(st.query, runtime.labels);
            const count = matches.length;
            if (count === 0) return false;
            if (event.key === "ArrowDown") {
              view.dispatch(view.state.tr.setMeta(slashKey, { ...st, selected: (st.selected + 1) % count }));
              return true;
            }
            if (event.key === "ArrowUp") {
              view.dispatch(view.state.tr.setMeta(slashKey, { ...st, selected: (st.selected - 1 + count) % count }));
              return true;
            }
            if (event.key === "Enter") {
              const item = matches[Math.min(st.selected, count - 1)];
              if (!item) {
                return false;
              }
              commitSlashSelection(editor, st.from, st.to, item.id);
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

/** The floating palette anchored at the caret and portaled to fixed viewport
 *  coordinates (escapes Modal overflow clipping) — the React face of the
 *  SlashMenu extension. Clicking a row runs the same commit path as Enter.
 *  Instant commit exception: the panel unmounts directly on commit or zero
 *  items (no exit presence), and the panel has no query-derived key so
 *  typing never replays the glass entrance. */
export interface TipTapSlashMenuProps {
  editor: Editor;
}

export function TipTapSlashMenu({ editor }: TipTapSlashMenuProps) {
  const t = useZjT();
  const listboxId = useId();
  const menuRef = useRef<HTMLDivElement | null>(null);
  const overlayPanel = useOverlayPanel();
  const state = useEditorState({
    editor,
    selector: (ctx) => slashKey.getState(ctx.editor.state),
  });

  const labels = useMemo(
    () => Object.fromEntries(SLASH_ITEMS.map((item) => [item.id, t(`editor.${item.id}` as const)])),
    [t],
  );

  useEffect(() => {
    setSlashMenuLabels(editor, labels);
  }, [editor, labels]);

  const items = useMemo(() => (state ? filterSlashItems(state.query, labels) : []), [state, labels]);
  const open = Boolean(state && items.length > 0);
  const selected = state ? Math.min(state.selected, Math.max(items.length - 1, 0)) : 0;
  const caretPos = state?.from ?? 0;
  const itemCount = items.length;

  const position = useMemo(() => {
    let caret: CaretClientRect | null = null;
    withView(editor, (view) => {
      caret = getCaretClientRect(view, caretPos);
    });
    const vw = typeof window !== "undefined" ? window.innerWidth : 1024;
    const vh = typeof window !== "undefined" ? window.innerHeight : 768;
    const estHeight = Math.min(Math.max(itemCount, 1) * 34 + 8, 224);
    return computeFloatingMenuPos(caret, 224, estHeight, vw, vh);
  }, [editor, caretPos, itemCount]);

  useEffect(() => {
    if (!open) return;
    void selected;
    menuRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest", behavior: "instant" });
  }, [selected, open]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (menuRef.current?.contains(target)) return;
      let insideEditor = false;
      withView(editor, (view) => {
        insideEditor = view.dom.contains(target);
      });
      if (insideEditor) return;
      withView(editor, (view) => view.dispatch(view.state.tr.setMeta(slashKey, null)));
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [editor, open]);

  const portalTarget = resolveMenuPortalTarget(editor, overlayPanel);
  if (!state || items.length === 0 || !portalTarget) {
    return null;
  }

  return createPortal(
    <div
      aria-label={t("editor.more")}
      className={cn(
        MENU,
        "fixed z-90 max-h-56 w-56 max-w-[calc(100vw-1rem)] overflow-y-auto overscroll-contain animate-glass-in",
        position.placement === "top" ? "origin-bottom" : "origin-top",
        SCROLLBAR_NONE,
      )}
      id={listboxId}
      ref={menuRef}
      role="listbox"
      style={
        {
          left: position.left,
          top: position.top,
          "--glass-in-y": position.placement === "top" ? "0.25rem" : "-0.25rem",
        } as CSSProperties
      }
    >
      {items.map((item, index) => (
        <Button
          aria-label={t(`editor.${item.id}` as const)}
          aria-selected={index === selected}
          className={cn(MENU_ROW, index === selected && "bg-accent-soft text-accent hover:bg-accent-soft")}
          id={`${listboxId}-${item.id}`}
          key={item.id}
          onClick={() => commitSlashSelection(editor, state.from, state.to, item.id)}
          onMouseDown={(event) => event.preventDefault()}
          onMouseEnter={() => {
            withView(editor, (view) => view.dispatch(view.state.tr.setMeta(slashKey, { ...state, selected: index })));
          }}
          role="option"
          tabIndex={-1}
          variant="bare"
        >
          {SLASH_ICONS[item.id]}
          <span className="truncate text-control">{t(`editor.${item.id}` as const)}</span>
          <span className="ms-auto shrink-0 font-mono text-xs text-ink-3">{item.id}</span>
        </Button>
      ))}
    </div>,
    portalTarget,
  );
}
