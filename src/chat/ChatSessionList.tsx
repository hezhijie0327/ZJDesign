import { Check, Pencil, Pin, Plus, Trash2, X } from "lucide-react";
import { type KeyboardEvent, useRef, useState } from "react";

import { Button } from "../atoms/Button/Button.tsx";
import { IconButton } from "../atoms/IconButton/IconButton.tsx";
import { ConfirmDialog } from "../elements/ConfirmDialog/ConfirmDialog.tsx";
import { Tooltip } from "../elements/Tooltip/Tooltip.tsx";
import { useZjT } from "../i18n/context.tsx";
import { cn } from "../styles/cn.ts";
import { INPUT, INPUT_FOCUS_WITHIN } from "../styles/fragments.ts";
import { ChatFieldEditor } from "./ChatFieldEditor.tsx";

export interface ChatSessionItem {
  id: string;
  title: string;
  updatedAt?: number | string | Date;
  /** optional group label — sessions render grouped in order of appearance */
  group?: string;
  pinned?: boolean;
}

export interface ChatSessionListLabels {
  newChat?: string;
  emptySessions?: string;
  rename?: string;
  pin?: string;
  unpin?: string;
  deleteSession?: string;
  deleteConfirm?: string;
  sessionTitlePlaceholder?: string;
}

export interface ChatSessionListProps {
  sessions: readonly ChatSessionItem[];
  activeId?: string | null;
  onSelect: (id: string) => void;
  onCreate?: () => void;
  onRename?: (id: string, title: string) => void;
  onPinChange?: (id: string, pinned: boolean) => void;
  onDelete?: (id: string) => void;
  labels?: ChatSessionListLabels;
  className?: string;
  emptyText?: string;
}

/** Controlled conversation history sidebar: "New chat" outline button,
 *  order-preserving group headers, single-line session rows with active
 *  accent-soft face + aria-current, hover/coarse-pointer-visible pin /
 *  rename / delete IconButtons, and an inline lazy TipTap single-line rename
 *  editor on the shared INPUT shell (Enter commits once, Escape cancels,
 *  outside blur commits once, IME composition never submits). */
export function ChatSessionList({
  sessions,
  activeId,
  onSelect,
  onCreate,
  onRename,
  onPinChange,
  onDelete,
  labels,
  className,
  emptyText,
}: ChatSessionListProps) {
  const t = useZjT();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const draftRef = useRef("");
  const settledRef = useRef(false);
  const [deleteTarget, setDeleteTarget] = useState<ChatSessionItem | null>(null);

  const renameLabel = labels?.rename ?? t("chat.rename");
  const pinLabel = labels?.pin ?? t("chat.pinSession");
  const unpinLabel = labels?.unpin ?? t("chat.unpinSession");
  const deleteLabel = labels?.deleteSession ?? t("chat.deleteSession");
  const saveLabel = t("inlineEdit.save");
  const cancelLabel = t("inlineEdit.cancel");

  const updateDraft = (next: string) => {
    draftRef.current = next;
    setDraft(next);
  };

  const startEdit = (item: ChatSessionItem) => {
    settledRef.current = false;
    updateDraft(item.title);
    setEditingId(item.id);
  };

  const finishEdit = (commit: boolean, item: ChatSessionItem) => {
    if (settledRef.current) return;
    settledRef.current = true;
    setEditingId(null);
    const next = draftRef.current.trim();
    if (commit && next && next !== item.title) {
      onRename?.(item.id, next);
    }
  };

  const onInputKeyDownCapture = (event: KeyboardEvent<HTMLElement>, item: ChatSessionItem) => {
    if (event.nativeEvent.isComposing || event.nativeEvent.keyCode === 229) return;
    if (event.key === "Enter") {
      event.preventDefault();
      event.stopPropagation();
      finishEdit(true, item);
    } else if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      finishEdit(false, item);
    }
  };

  // Group in order of first appearance so host-supplied chronology is kept.
  const groups: Array<{ key: string; label: string; items: ChatSessionItem[] }> = [];
  const groupIndex = new Map<string, number>();
  for (const item of sessions) {
    const label = item.group ?? "";
    const existing = groupIndex.get(label);
    if (existing === undefined) {
      groupIndex.set(label, groups.length);
      groups.push({ key: label, label, items: [item] });
    } else {
      groups[existing]?.items.push(item);
    }
  }

  return (
    <div className={cn("flex min-h-0 flex-col gap-2", className)}>
      {onCreate ? (
        <Button className="h-9 w-full px-3 text-control" variant="outline" onClick={onCreate}>
          <Plus aria-hidden="true" className="size-4" />
          {labels?.newChat ?? t("chat.newChat")}
        </Button>
      ) : null}
      {sessions.length === 0 ? (
        <p className="px-3 py-6 text-center text-xs text-ink-3">
          {emptyText ?? labels?.emptySessions ?? t("chat.emptySessions")}
        </p>
      ) : (
        <div className="flex flex-col gap-1">
          {groups.map((group) => (
            <div key={group.key || "__ungrouped"}>
              {group.label ? <p className="px-2 pt-2 pb-1 text-xs font-medium text-ink-3">{group.label}</p> : null}
              <ul className="flex flex-col gap-0.5">
                {group.items.map((item) => {
                  const active = item.id === activeId;
                  const editing = editingId === item.id;
                  return (
                    <li
                      className={cn(
                        "group flex min-w-0 items-center gap-0.5 rounded-field px-1.5 py-1 transition-colors dur-base",
                        editing
                          ? "bg-surface-2/70 ring-1 ring-inset ring-line"
                          : active
                            ? "bg-accent-soft"
                            : "hover:bg-surface-2",
                      )}
                      key={item.id}
                    >
                      {editing ? (
                        <div className="flex w-full min-w-0 items-center gap-1">
                          <div
                            data-zjs-escape-local=""
                            className={cn(
                              INPUT,
                              INPUT_FOCUS_WITHIN,
                              "flex h-8 min-w-0 flex-1 items-center gap-1.5 px-2 py-0",
                            )}
                          >
                            <Pencil aria-hidden="true" className="size-3 shrink-0 text-ink-3" />
                            <ChatFieldEditor
                              autoFocus
                              className="min-w-0 flex-1 [&_.zjs-editor]:p-0 [&_.zjs-editor]:text-control"
                              compact
                              fallbackClassName="px-0 py-0 text-control leading-6"
                              label={renameLabel}
                              onBlur={() => finishEdit(true, item)}
                              onChange={updateDraft}
                              onKeyDownCapture={(event) => onInputKeyDownCapture(event, item)}
                              placeholder={labels?.sessionTitlePlaceholder ?? t("chat.sessionTitlePlaceholder")}
                              selectOnMount
                              singleLine
                              value={draft}
                            />
                          </div>
                          <Tooltip content={saveLabel}>
                            <IconButton
                              label={saveLabel}
                              size="sm"
                              title=""
                              onMouseDown={(event) => event.preventDefault()}
                              onClick={() => finishEdit(true, item)}
                            >
                              <Check aria-hidden="true" className="size-3.5 text-accent" />
                            </IconButton>
                          </Tooltip>
                          <Tooltip content={cancelLabel}>
                            <IconButton
                              label={cancelLabel}
                              size="sm"
                              title=""
                              onMouseDown={(event) => event.preventDefault()}
                              onClick={() => finishEdit(false, item)}
                            >
                              <X aria-hidden="true" className="size-3.5" />
                            </IconButton>
                          </Tooltip>
                        </div>
                      ) : (
                        <>
                          <Button
                            aria-current={active ? "true" : undefined}
                            className={cn(
                              "flex h-8 min-w-0 flex-1 items-center gap-1.5 rounded-field px-2 py-0 text-left text-control transition-colors dur-base",
                              active ? "font-medium text-accent" : "text-ink-2 hover:text-ink",
                            )}
                            onClick={() => onSelect(item.id)}
                            variant="bare"
                          >
                            {item.pinned ? <Pin aria-hidden="true" className="size-3 shrink-0 text-accent" /> : null}
                            <span className="truncate">{item.title}</span>
                          </Button>
                          {onPinChange || onRename || onDelete ? (
                            <div className="flex shrink-0 items-center gap-0.5 pr-0.5 opacity-0 transition-opacity dur-base group-focus-within:opacity-100 group-hover:opacity-100 [@media(pointer:coarse)]:opacity-100">
                              {onPinChange ? (
                                <Tooltip content={item.pinned ? unpinLabel : pinLabel}>
                                  <IconButton
                                    active={Boolean(item.pinned)}
                                    aria-pressed={Boolean(item.pinned)}
                                    className={cn(item.pinned ? "" : active && "text-accent hover:text-accent")}
                                    label={item.pinned ? unpinLabel : pinLabel}
                                    size="sm"
                                    title=""
                                    onClick={() => onPinChange(item.id, !item.pinned)}
                                  >
                                    <Pin aria-hidden="true" className="size-3.5" />
                                  </IconButton>
                                </Tooltip>
                              ) : null}
                              {onRename ? (
                                <Tooltip content={renameLabel}>
                                  <IconButton
                                    className={cn(active && "text-accent hover:text-accent")}
                                    label={renameLabel}
                                    size="sm"
                                    title=""
                                    onClick={() => startEdit(item)}
                                  >
                                    <Pencil aria-hidden="true" className="size-3.5" />
                                  </IconButton>
                                </Tooltip>
                              ) : null}
                              {onDelete ? (
                                <Tooltip content={deleteLabel}>
                                  <IconButton
                                    className={cn("hover:text-danger", active && "text-accent hover:text-danger")}
                                    label={deleteLabel}
                                    size="sm"
                                    title=""
                                    onClick={() => setDeleteTarget(item)}
                                  >
                                    <Trash2 aria-hidden="true" className="size-3.5" />
                                  </IconButton>
                                </Tooltip>
                              ) : null}
                            </div>
                          ) : null}
                        </>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      )}
      {onDelete ? (
        <ConfirmDialog
          cancelLabel={t("chat.cancelEdit")}
          confirmLabel={deleteLabel}
          danger
          message={labels?.deleteConfirm ?? t("chat.deleteConfirm")}
          onCancel={() => setDeleteTarget(null)}
          onConfirm={() => {
            const target = deleteTarget;
            setDeleteTarget(null);
            if (target) onDelete(target.id);
          }}
          open={deleteTarget !== null}
          title={deleteLabel}
        />
      ) : null}
    </div>
  );
}
