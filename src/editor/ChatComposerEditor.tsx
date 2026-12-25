import type { KeyboardEvent } from "react";

import { TipTapEditor } from "./tiptap/TipTapEditor.tsx";

export interface ChatComposerEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label: string;
  maxHeight?: string;
  /** Top TipTapToolbar row (+ slash palette + selection bubble menu) */
  toolbar?: boolean;
  autoFocus?: boolean;
  /** Capture-phase keydown on the editor wrapper, before ProseMirror */
  onKeyDownCapture?: (event: KeyboardEvent<HTMLDivElement>) => void;
  editableRef?: (el: HTMLDivElement | null) => void;
}

/** The rich chat composer surface on the family's ONE input engine
 *  (TipTapEditor): markdown in/out, top TipTapToolbar on an opaque paper
 *  strip (no glass blur on content paper), slash palette and selection
 *  bubble menu included via toolbar={true}. Loaded lazily by ./chat's
 *  Composer so static ./chat never pulls TipTap. */
export function ChatComposerEditor({
  value,
  onChange,
  placeholder,
  label,
  maxHeight = "11rem",
  toolbar = true,
  autoFocus = false,
  onKeyDownCapture,
  editableRef,
}: ChatComposerEditorProps) {
  return (
    <TipTapEditor
      className="w-full min-w-0 [&_.zjs-editor_p:last-child]:mb-0 [&_.zjs-editor_p]:mb-1 [&_.zjs-editor]:px-1 [&_.zjs-editor]:py-1 [&_.zjs-editor]:text-base [&_.zjs-editor]:sm:text-base"
      compact={false}
      editableProps={{ "aria-label": label }}
      editableRef={editableRef}
      label={label}
      maxHeight={maxHeight}
      minHeight="2.75rem"
      onChange={onChange}
      onKeyDownCapture={onKeyDownCapture}
      placeholder={placeholder}
      singleLine={false}
      toolbar={toolbar}
      autoFocus={autoFocus}
      toolbarClassName="mb-1.5 -mx-3 -mt-3 rounded-none border-b border-line/80 bg-transparent px-2.5 py-1.5 backdrop-blur-none"
      value={value}
    />
  );
}
