import { LexicalEditor } from "@hezhijie0327/zjdesign/editor";
import { useState } from "react";
import { useT } from "../lib/i18n.tsx";
import { DemoCard, DemoRow } from "./shared.tsx";

const SAMPLE = `# Live heading

Type **bold**, *italic*, ~~strike~~ or \`inline code\` — the syntax converts in place as you type.

- "- " starts a list
- "> " starts a quote

> This is a quote block.`;

/** The realtime markdown editor demo: type markdown and watch it convert
 *  in place — no preview pane, no source flip. The value stays markdown
 *  (exported live under the demo). */
export function LexicalEditorDemo() {
  const { t } = useT();
  const [value, setValue] = useState(SAMPLE);
  return (
    <DemoCard>
      <div className="space-y-4">
        <LexicalEditor
          label={t("demoTitle.editor.lexical")}
          minHeight="18rem"
          onChange={setValue}
          placeholder={t("demo.editor.lexicalPh")}
          value={value}
        />
        <DemoRow label={t("demo.editor.exported")}>
          <pre className="max-h-40 overflow-auto rounded-lg bg-surface-2/60 p-3 font-mono text-xs leading-relaxed whitespace-pre-wrap text-ink-2">
            {value}
          </pre>
        </DemoRow>
      </div>
    </DemoCard>
  );
}
