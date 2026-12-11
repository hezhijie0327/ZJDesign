// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import type { LexicalEditor } from "lexical";
import {
  $createParagraphNode,
  $createTextNode,
  $getRoot,
  $getSelection,
  $isRangeSelection,
  $setCompositionKey,
  COMMAND_PRIORITY_EDITOR,
  CONTROLLED_TEXT_INSERTION_COMMAND,
  createEditor,
} from "lexical";
import { afterEach, beforeEach, expect, it, vi } from "vitest";

// Ported from lobehub/lobe-editor #251 (their composition-cancel guard): the
// suite pins the lexical 0.46.0 behavior the family relies on. Lexical reads
// performance.now() to decide whether to flush text mutations — only fake
// setTimeout/clearTimeout so the clock checks stay real.
let editor: LexicalEditor;
let root: HTMLDivElement;

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
  editor = createEditor({ namespace: "composition-cancel-test" });
  root = document.createElement("div");
  root.contentEditable = "true";
  document.body.append(root);
  // the browser beforeinput pipeline dispatches CONTROLLED_TEXT_INSERTION and
  // the HOST applies it (lobe-editor's kernel does the same) — a bare editor
  // ships no listener, so stand one in that inserts at the selection
  editor.registerCommand(
    CONTROLLED_TEXT_INSERTION_COMMAND,
    (payload: string) => {
      editor.update(() => {
        const selection = $getSelection();
        if ($isRangeSelection(selection)) {
          selection.insertText(payload);
        }
      });
      return true;
    },
    COMMAND_PRIORITY_EDITOR,
  );
});

afterEach(() => {
  editor.setRootElement(null);
  root.remove();
  vi.useRealTimers();
});

const flushMutations = () => new Promise<void>((resolve) => queueMicrotask(resolve));

/** Commits pending updates, fires Lexical's deferred composition cleanup, then commits again. */
const settle = async () => {
  await flushMutations();
  vi.runOnlyPendingTimers();
  await flushMutations();
};

/** Loads a paragraph holding `text`, marks it as the IME composition, then lets
 *  the IME clear it in the DOM (a cancelled macOS composition empties the
 *  composing text before committing the raw input). */
const composeThenClear = async (text: string) => {
  editor.setRootElement(root);
  editor.update(
    () => {
      const paragraph = $createParagraphNode();
      const textNode = $createTextNode(text);
      paragraph.append(textNode);
      $getRoot().append(paragraph);
      textNode.selectEnd();
      $setCompositionKey(textNode.getKey());
    },
    { discrete: true },
  );

  root.querySelector("[data-lexical-text]")!.firstChild!.nodeValue = "";
  await flushMutations();
  return editor;
};

// Cancelling a macOS IME composition first empties the composing text, then commits the raw
// input into the same place. Lexical used to remove that text node on a deferred timer even after
// it was filled again, losing the committed text (fixed upstream in Lexical 0.46.0, #8701 —
// the reason the family pins 0.46.0 instead of carrying patch/walkaround code).
it("keeps text committed after a cancelled composition empties the composing node", async () => {
  await composeThenClear("ceshi");

  editor.dispatchCommand(CONTROLLED_TEXT_INSERTION_COMMAND, "ceshi");
  await settle();

  editor.getEditorState().read(() => expect($getRoot().getTextContent()).toBe("ceshi"));
  expect(root.textContent).toBe("ceshi");
});

it("still removes the composing text node when it stays empty", async () => {
  await composeThenClear("ceshi");

  await settle();

  editor.getEditorState().read(() => {
    expect($getRoot().getTextContent()).toBe("");
    expect($getRoot().getAllTextNodes()).toHaveLength(0);
  });
});
