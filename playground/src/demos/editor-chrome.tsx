import { Badge, Button, Input, Kbd, Tag } from "@hezhijie0327/zjdesign";
import {
  MentionMenu,
  TipTapBubbleMenu,
  TipTapEditor,
  TipTapMentionMenu,
  TipTapToolbar,
} from "@hezhijie0327/zjdesign/editor";
import { META } from "@hezhijie0327/zjdesign/styles";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { type FormEvent, useRef, useState } from "react";
import { useT } from "../lib/i18n.tsx";
import { DemoDoc } from "../workbench/DemoDoc.tsx";
import { editorChromeDocData } from "./docs/editorChromeDocData.ts";
import { DemoCard, DemoRow } from "./shared.tsx";

const useDemoT = () => useT().t as unknown as (key: string) => string;

const DEFAULT_PEOPLE = ["Ada Lovelace", "Grace Hopper", "Alan Turing", "Edsger Dijkstra"];

const INITIAL_HTML =
  "<h2>Editor chrome bench</h2><p>Select this <strong>bold phrase</strong> or an <em>italic note</em> to raise the bubble menu, then try mentioning a teammate.</p>";
const INITIAL_TEXT =
  "Editor chrome bench\nSelect this bold phrase or an italic note to raise the bubble menu, then try mentioning a teammate.";

const INITIAL_MARKDOWN =
  "## Full editor specimen\n\nThis surface is **TipTapEditor** with its toolbar, slash palette, mention palette and bubble menu wired.\n";

export function EditorChromeShowcaseDemo() {
  const t = useDemoT();
  const [people, setPeople] = useState<string[]>(DEFAULT_PEOPLE);
  const [newPerson, setNewPerson] = useState("");
  const peopleKey = people.join("\u0001");

  const htmlRef = useRef(INITIAL_HTML);
  const [html, setHtml] = useState(INITIAL_HTML);
  const [text, setText] = useState(INITIAL_TEXT);

  const editor = useEditor(
    {
      shouldRerenderOnTransaction: false,
      extensions: [
        StarterKit.configure({
          heading: { levels: [1, 2, 3] },
          link: { openOnClick: false },
        }),
        MentionMenu.configure({ people }),
      ],
      content: htmlRef.current,
      editorProps: {
        attributes: {
          class:
            "zjs-editor w-full bg-transparent p-3 leading-relaxed text-ink outline-none max-sm:text-base sm:text-sm",
          style: "min-height: 11rem",
        },
      },
      onUpdate: ({ editor: current }) => {
        if (current.isDestroyed) return;
        const nextHtml = current.getHTML();
        htmlRef.current = nextHtml;
        setHtml(nextHtml);
        setText(current.getText());
      },
    },
    [peopleKey],
  );

  const [draft, setDraft] = useState(INITIAL_MARKDOWN);
  const editableRef = useRef<HTMLDivElement | null>(null);

  const insertTrigger = (trigger: "@" | "/") => {
    const dom = editableRef.current;
    if (!dom) {
      return;
    }
    dom.focus();
    const selection = window.getSelection();
    if (selection) {
      const range = document.createRange();
      range.selectNodeContents(dom);
      range.collapse(false);
      selection.removeAllRanges();
      selection.addRange(range);
    }
    try {
      document.execCommand("insertText", false, ` ${trigger}`);
    } catch {
      // execCommand unavailable: typing the key directly works the same way
    }
  };

  const addPerson = (event: FormEvent) => {
    event.preventDefault();
    const name = newPerson.trim();
    if (!name || people.includes(name)) {
      return;
    }
    setPeople((prev) => [...prev, name]);
    setNewPerson("");
  };

  return (
    <DemoDoc
      data={editorChromeDocData}
      playground={
        <div className="space-y-8">
          <DemoCard>
            <DemoRow label={t("demo.editor.peopleCardLabel")}>
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  {people.map((name) => (
                    <Tag accent key={name} onClose={() => setPeople((prev) => prev.filter((item) => item !== name))}>
                      {name}
                    </Tag>
                  ))}
                  <Badge tone="neutral" variant="soft">
                    {people.length}
                  </Badge>
                </div>
                <form className="flex flex-wrap items-center gap-2" onSubmit={addPerson}>
                  <Input
                    aria-label={t("demo.editor.personInputLabel")}
                    onChange={(event) => setNewPerson(event.target.value)}
                    placeholder={t("demo.editor.personInputPlaceholder")}
                    value={newPerson}
                  />
                  <Button disabled={!newPerson.trim()} type="submit" variant="outline">
                    {t("demo.editor.addPerson")}
                  </Button>
                  <Button onClick={() => setPeople(DEFAULT_PEOPLE)} variant="ghost">
                    {t("demo.editor.resetPeople")}
                  </Button>
                </form>
                <p className="text-xs text-ink-3">{t("demo.editor.peopleNote")}</p>
              </div>
            </DemoRow>
          </DemoCard>

          <DemoCard>
            <DemoRow label={t("demo.editor.customCardLabel")}>
              <p className="mb-3 text-xs text-ink-3">{t("demo.editor.customNote")}</p>
              {editor ? (
                <div className="relative rounded-card border border-line bg-surface focus-within:border-accent">
                  <TipTapToolbar className="rounded-t-card" editor={editor} />
                  <EditorContent editor={editor} />
                  <TipTapMentionMenu editor={editor} people={people} />
                  <TipTapBubbleMenu editor={editor} />
                </div>
              ) : null}
              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="min-w-0">
                  <p className={META}>{t("demo.editor.htmlOutput")}</p>
                  <pre className="mt-1 max-h-48 overflow-auto rounded-field border border-line bg-code-bg p-3 font-mono text-xs leading-relaxed text-code-fg">
                    <code>{html}</code>
                  </pre>
                </div>
                <div className="min-w-0">
                  <p className={META}>{t("demo.editor.textOutput")}</p>
                  <pre className="mt-1 max-h-48 overflow-auto whitespace-pre-wrap rounded-field border border-line bg-code-bg p-3 font-mono text-xs leading-relaxed text-code-fg">
                    <code>{text}</code>
                  </pre>
                </div>
              </div>
            </DemoRow>
          </DemoCard>

          <DemoCard>
            <DemoRow label={t("demo.editor.fullCardLabel")}>
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <Button onClick={() => insertTrigger("@")} variant="outline">
                    {t("demo.editor.insertMention")}
                  </Button>
                  <Button onClick={() => insertTrigger("/")} variant="outline">
                    {t("demo.editor.insertSlash")}
                  </Button>
                </div>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                  <span className="inline-flex items-center gap-1.5 text-xs text-ink-2">
                    <Kbd>/</Kbd>
                    {t("demo.editor.hintSlash")}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-ink-2">
                    <Kbd>@</Kbd>
                    {t("demo.editor.hintMention")}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-ink-2">
                    <Kbd>{t("demo.editor.hintBubbleKey")}</Kbd>
                    {t("demo.editor.hintBubble")}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-ink-2">
                    <Kbd>Enter</Kbd>
                    {t("demo.editor.hintEnter")}
                  </span>
                </div>

                <div className="rounded-card border border-line bg-surface focus-within:border-accent">
                  <TipTapEditor
                    editableRef={editableRef}
                    key={peopleKey}
                    label={t("demo.editor.fullLabel")}
                    mentionPeople={people}
                    minHeight="11rem"
                    onChange={setDraft}
                    placeholder={t("demo.editor.fullPlaceholder")}
                    toolbar
                    value={draft}
                  />
                </div>

                <div>
                  <p className={META}>{t("demo.editor.markdownOutput")}</p>
                  <pre className="mt-1 max-h-48 overflow-auto whitespace-pre-wrap rounded-field border border-line bg-code-bg p-3 font-mono text-xs leading-relaxed text-code-fg">
                    <code>{draft}</code>
                  </pre>
                </div>
              </div>
            </DemoRow>
          </DemoCard>
        </div>
      }
    />
  );
}
