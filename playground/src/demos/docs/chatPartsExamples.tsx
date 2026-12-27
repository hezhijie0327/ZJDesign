// Curated JSX examples for ai/chat-parts — imported ONLY by the lazy
// chat-parts.tsx demo module. Imports from package chat/main barrels only.

import { Textarea } from "@hezhijie0327/zjdesign";
import { Bubble, ComposerShell, SendButton } from "@hezhijie0327/zjdesign/chat";
import { useState } from "react";
import type { DemoDocExample } from "../../workbench/demoDocTypes.ts";

function ComposerModEnterSpecimen() {
  const [sendKey, setSendKey] = useState<"enter-send" | "shift-enter-send" | "mod-enter-send">("mod-enter-send");
  const [draft, setDraft] = useState("Summarize paper optics trade-offs");
  const [busy, setBusy] = useState(false);

  const submit = () => {
    if (draft.trim()) setBusy(true);
  };

  return (
    <ComposerShell
      actions={
        <SendButton
          busy={busy}
          labels={{ send: "Send prompt", stop: "Stop reply" }}
          onSend={submit}
          onSendKeyChange={setSendKey}
          onStop={() => setBusy(false)}
          sendKey={sendKey}
          sendKeyStorageKey="docs-c-chat-send-key"
        />
      }
      onSubmit={submit}
      status={<span className="font-mono text-xs text-ink-3">{sendKey}</span>}
      toolbar={<span className="font-mono text-xs text-ink-3">Cmd/Ctrl+Enter</span>}
    >
      <Textarea
        aria-label="Composer example draft"
        className="min-w-0 flex-1"
        onChange={(event) => setDraft(event.target.value)}
        onKeyDown={(event) => {
          if (event.key !== "Enter" || event.nativeEvent.isComposing) return;
          const isMod = event.metaKey || event.ctrlKey;
          const shouldSend =
            sendKey === "enter-send"
              ? !event.shiftKey && !isMod
              : sendKey === "shift-enter-send"
                ? event.shiftKey
                : isMod;
          if (shouldSend) {
            event.preventDefault();
            submit();
          }
        }}
        value={draft}
      />
    </ComposerShell>
  );
}

export const composerShellExamples: readonly DemoDocExample[] = [
  {
    id: "composer-mod-enter-and-host-keys",
    titleKey: "demo.docsC.composerExModTitle",
    rationaleKey: "demo.docsC.composerExModWhy",
    filename: "ComposerShellModEnter.tsx",
    code: [
      'import { Textarea } from "@hezhijie0327/zjdesign";',
      'import { ComposerShell, SendButton } from "@hezhijie0327/zjdesign/chat";',
      'import { useState } from "react";',
      "",
      "export function ComposerShellModEnter() {",
      '  const [sendKey, setSendKey] = useState<"enter-send" | "shift-enter-send" | "mod-enter-send">("mod-enter-send");',
      '  const [draft, setDraft] = useState("Summarize paper optics trade-offs");',
      "  const [busy, setBusy] = useState(false);",
      "",
      "  const submit = () => {",
      "    if (draft.trim()) setBusy(true);",
      "  };",
      "",
      "  return (",
      "    <ComposerShell",
      "      actions={",
      "        <SendButton",
      "          busy={busy}",
      '          labels={{ send: "Send prompt", stop: "Stop reply" }}',
      "          onSend={submit}",
      "          onSendKeyChange={setSendKey}",
      "          onStop={() => setBusy(false)}",
      "          sendKey={sendKey}",
      '          sendKeyStorageKey="docs-c-chat-send-key"',
      "        />",
      "      }",
      "      onSubmit={submit}",
      '      status={<span className="font-mono text-xs text-ink-3">{sendKey}</span>}',
      '      toolbar={<span className="font-mono text-xs text-ink-3">Cmd/Ctrl+Enter</span>}',
      "    >",
      "      <Textarea",
      '        aria-label="Composer example draft"',
      '        className="min-w-0 flex-1"',
      "        onChange={(event) => setDraft(event.target.value)}",
      "        onKeyDown={(event) => {",
      '          if (event.key !== "Enter" || event.nativeEvent.isComposing) return;',
      "          const isMod = event.metaKey || event.ctrlKey;",
      '          const shouldSend = sendKey === "enter-send" ? !event.shiftKey && !isMod : sendKey === "shift-enter-send" ? event.shiftKey : isMod;',
      "          if (shouldSend) {",
      "            event.preventDefault();",
      "            submit();",
      "          }",
      "        }}",
      "        value={draft}",
      "      />",
      "    </ComposerShell>",
      "  );",
      "}",
      "",
    ].join("\n"),
    specimen: <ComposerModEnterSpecimen />,
  },
];

export const bubbleExamples: readonly DemoDocExample[] = [
  {
    id: "bubble-corner-vs-margin-rules",
    titleKey: "demo.docsC.bubbleExCornersTitle",
    rationaleKey: "demo.docsC.bubbleExCornersWhy",
    filename: "BubbleCornerAndToneRules.tsx",
    code: [
      'import { Bubble } from "@hezhijie0327/zjdesign/chat";',
      "",
      "export function BubbleCornerAndToneRules() {",
      "  return (",
      '    <div className="flex flex-col items-stretch gap-2">',
      '      <Bubble placement="start" tone="neutral">neutral start: ml-auto absent, symmetric corners</Bubble>',
      '      <Bubble placement="end" tone="neutral">neutral end: ml-auto pushes right, still symmetric</Bubble>',
      '      <Bubble placement="start" tone="paper">paper start: rounded-bl-md notch</Bubble>',
      '      <Bubble placement="end" tone="accent">accent end: rounded-br-md notch</Bubble>',
      "    </div>",
      "  );",
      "}",
      "",
    ].join("\n"),
    specimen: (
      <div className="flex flex-col items-stretch gap-2">
        <Bubble placement="start" tone="neutral">
          neutral start: ml-auto absent, symmetric corners
        </Bubble>
        <Bubble placement="end" tone="neutral">
          neutral end: ml-auto pushes right, still symmetric
        </Bubble>
        <Bubble placement="start" tone="paper">
          paper start: rounded-bl-md notch
        </Bubble>
        <Bubble placement="end" tone="accent">
          accent end: rounded-br-md notch
        </Bubble>
      </div>
    ),
  },
];
