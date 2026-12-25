// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Extension } from "@tiptap/core";
import { Plugin, PluginKey } from "@tiptap/pm/state";
import type { Editor } from "@tiptap/react";
import { useEditorState } from "@tiptap/react";
import { AtSign } from "lucide-react";
import { type CSSProperties, useEffect, useId, useMemo, useRef } from "react";
import { createPortal } from "react-dom";

import { Button } from "../../atoms/Button/Button.tsx";
import { useOverlayPanel } from "../../elements/Drawer/overlayPanel.ts";
import { cn } from "../../styles/cn.ts";
import { MENU, MENU_ROW, SCROLLBAR_NONE } from "../../styles/fragments.ts";
import type { CaretClientRect } from "./menuUtils.ts";
import { computeFloatingMenuPos, getCaretClientRect, resolveMenuPortalTarget, withView } from "./menuUtils.ts";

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

interface MentionRuntime {
  people: readonly string[];
}

/** Shared per-editor mutable holder for live people directory updates (TipTap's
 *  options getter returns a fresh shallow copy, so ext.options writes vanish). */
const mentionRuntimes = new WeakMap<Editor, MentionRuntime>();

function getMentionRuntime(editor: Editor, initialPeople: readonly string[]): MentionRuntime {
  let runtime = mentionRuntimes.get(editor);
  if (!runtime) {
    runtime = { people: initialPeople };
    mentionRuntimes.set(editor, runtime);
  }
  return runtime;
}

/** Update the mention people directory live on a running editor's plugin. */
export function setMentionMenuPeople(editor: Editor, people: readonly string[]): void {
  getMentionRuntime(editor, people).people = people;
}

function filterPeople(query: string, people: readonly string[]): string[] {
  const q = query.trim().toLowerCase();
  if (!q) return [...people];
  return people.filter((name) => name.toLowerCase().includes(q));
}

/** ONE commit path for both ProseMirror Enter and React option click:
 *  inserts plain `@Name ` text after deleting the trigger span. */
function commitMentionSelection(editor: Editor, from: number, to: number, name: string): void {
  withView(editor, (view) => view.dispatch(view.state.tr.setMeta(mentionKey, null)));
  editor
    .chain()
    .focus()
    .deleteRange({ from, to })
    .insertContent({ text: `@${name} `, type: "text" })
    .run();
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
    const runtime = getMentionRuntime(editor, this.options.people);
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
              if (filterPeople(next.query, runtime.people).length === 0) {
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
            const matches = filterPeople(st.query, runtime.people);
            const count = matches.length;
            if (count === 0) return false;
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
              commitMentionSelection(editor, st.from, st.to, name);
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

/** The floating people list anchored at the caret and portaled to fixed
 *  viewport coordinates (escapes Modal overflow clipping) — the React face
 *  of the MentionMenu extension. Clicking a row runs the same commit path as
 *  Enter and unmounts immediately (no exit-presence ghost panel); the panel
 *  has no query key so typing never replays its entrance animation. */
export interface TipTapMentionMenuProps {
  editor: Editor;
  people: readonly string[];
}

export function TipTapMentionMenu({ editor, people }: TipTapMentionMenuProps) {
  const listboxId = useId();
  const menuRef = useRef<HTMLDivElement | null>(null);
  const overlayPanel = useOverlayPanel();
  const state = useEditorState({
    editor,
    selector: (ctx) => mentionKey.getState(ctx.editor.state),
  });

  const items = useMemo(() => (state ? filterPeople(state.query, people) : []), [state, people]);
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
      withView(editor, (view) => view.dispatch(view.state.tr.setMeta(mentionKey, null)));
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
      {items.map((name, index) => (
        <Button
          aria-selected={index === selected}
          className={cn(MENU_ROW, index === selected && "bg-accent-soft text-accent hover:bg-accent-soft")}
          id={`${listboxId}-${index}`}
          key={name}
          onClick={() => commitMentionSelection(editor, state.from, state.to, name)}
          onMouseDown={(event) => event.preventDefault()}
          onMouseEnter={() => {
            withView(editor, (view) => view.dispatch(view.state.tr.setMeta(mentionKey, { ...state, selected: index })));
          }}
          role="option"
          tabIndex={-1}
          variant="bare"
        >
          <AtSign aria-hidden="true" className="size-4 shrink-0" />
          <span className="truncate text-control">{name}</span>
        </Button>
      ))}
    </div>,
    portalTarget,
  );
}
