// JSX scenario examples for TipTapEditor documentation — imported ONLY by the
// lazy editor2 demo module (playground/src/demos/editor2.tsx).

import { TipTapEditor } from "@hezhijie0327/zjdesign/editor";
import { useState } from "react";
import type { DemoDocExample } from "../../workbench/demoDocTypes.ts";

export const tipTapEditorExamples: readonly DemoDocExample[] = [
  {
    id: "tiptap-plain-notes",
    titleKey: "demo.docsB.tteExPlainTitle",
    rationaleKey: "demo.docsB.tteExPlainWhy",
    filename: "TipTapPlainNotes.tsx",
    code: `import { TipTapEditor } from "@hezhijie0327/zjdesign/editor";
import { useState } from "react";

export function TipTapPlainNotes() {
  const [value, setValue] = useState("# Plain heading text\\nLiteral *asterisks* stay unescaped.");
  return (
    <div className="w-full max-w-full space-y-2">
      <TipTapEditor
        format="text"
        label="Example plain notes editor"
        maxHeight="8rem"
        minHeight="5rem"
        onChange={setValue}
        placeholder="Write plain notes…"
        value={value}
      />
      <pre className="m-0 overflow-x-auto rounded-field bg-surface-2/50 p-2 font-mono text-xs text-ink-2">{value}</pre>
    </div>
  );
}
`,
    specimen: <PlainNotesSpecimen />,
  },
  {
    id: "tiptap-mention-ghost",
    titleKey: "demo.docsB.tteExMentionTitle",
    rationaleKey: "demo.docsB.tteExMentionWhy",
    filename: "TipTapMentionGhost.tsx",
    code: `import { TipTapEditor } from "@hezhijie0327/zjdesign/editor";
import { useState } from "react";

export function TipTapMentionGhost() {
  const [value, setValue] = useState("");
  return (
    <div className="w-full max-w-full">
      <TipTapEditor
        ghostText={value.length === 0 ? "Type @ to mention a teammate…" : null}
        label="Example markdown mention editor"
        mentionPeople={["Aria", "He Zhijie", "Rin"]}
        minHeight="10rem"
        onChange={setValue}
        placeholder="Start writing markdown…"
        value={value}
      />
    </div>
  );
}
`,
    specimen: <MentionGhostSpecimen />,
  },
];

function PlainNotesSpecimen() {
  const [value, setValue] = useState("# Plain heading text\nLiteral *asterisks* stay unescaped.");
  return (
    <div className="w-full max-w-full space-y-2">
      <TipTapEditor
        format="text"
        label="Example plain notes editor"
        maxHeight="8rem"
        minHeight="5rem"
        onChange={setValue}
        placeholder="Write plain notes…"
        value={value}
      />
      <pre className="m-0 overflow-x-auto rounded-field bg-surface-2/50 p-2 font-mono text-xs text-ink-2">{value}</pre>
    </div>
  );
}

function MentionGhostSpecimen() {
  const [value, setValue] = useState("");
  return (
    <div className="w-full max-w-full">
      <TipTapEditor
        ghostText={value.length === 0 ? "Type @ to mention a teammate…" : null}
        label="Example markdown mention editor"
        mentionPeople={["Aria", "He Zhijie", "Rin"]}
        minHeight="10rem"
        onChange={setValue}
        placeholder="Start writing markdown…"
        value={value}
      />
    </div>
  );
}
