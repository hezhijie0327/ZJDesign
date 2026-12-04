// The chat family demo: bubble faces, the think fold, and a live timeline
// that simulates a wire run (think deltas → streaming answer → settle) so
// tail-follow and the composer's send/stop morph can be exercised without a
// backend.

import { Avatar, Badge, Divider, IconButton, Spinner } from "@hezhijie0327/zjdesign";
import {
  Bubble,
  ChatActions,
  type ChatAttachment,
  ChatAttachments,
  type ChatEntry,
  ChatList,
  ChatMessage,
  Composer,
  ThinkBlock,
} from "@hezhijie0327/zjdesign/chat";
import { Markdown, Streamdown } from "@hezhijie0327/zjdesign/markdown";
import { Check, Copy, RotateCcw } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { useT } from "../lib/i18n.tsx";
import { DemoCard, DemoRow } from "./shared.tsx";

type Entry = ChatEntry & {
  kind: "user" | "answer" | "think" | "settle";
  text?: string;
  streaming?: boolean;
  settled?: boolean;
  duration?: string;
  ok?: boolean;
  attachments?: readonly ChatAttachment[];
};

// the attachment seed: an image, a video, an audio track and a markdown
// file — the four attachment faces the bubble can carry
const ATTACHMENTS: readonly ChatAttachment[] = [
  { name: "paper-photo.webp", src: "/media/paper-photo.webp", type: "image" },
  { name: "flower.mp4", src: "/media/paper-photo.webp", type: "video" },
  { name: "t-rex-roar.opus", meta: "0:02", type: "audio" },
  { name: "spec-draft.md", meta: "4.2 kB", type: "file" },
];

const ANSWER = [
  "Sure — here's the plan:",
  "",
  "1. **Frame the part** — a warm-paper card with the accent corner notch.",
  "2. **Stream the answer** — `Streamdown` holds back half-open fences, so a",
  "   trailing ``` never paints mid-flight.",
  "3. **Settle** — the run closes, the composer morphs back to *send*.",
].join("\n");

const THINK_TEXT = "The user wants a demo of the spine. Walk the plan: bubble → think → answer → settle.";

export function ChatDemo() {
  const { t } = useT();
  const [entries, setEntries] = useState<Entry[]>([
    {
      id: "seed-user",
      kind: "user",
      text: "Design me a chat timeline in the family language.",
    },
    {
      id: "seed-user-media",
      kind: "user",
      attachments: ATTACHMENTS,
      text: "Reference pack for the spine — the moodboard, the walkthrough clip, a voice note and the spec.",
    },
    { id: "seed-think", kind: "think", text: THINK_TEXT, settled: true, duration: "0m 2s" },
    { id: "seed-answer", kind: "answer", text: "Done — this timeline IS the demo. Type below to replay the run." },
    { id: "seed-settle", kind: "settle", ok: true },
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      for (const timer of timersRef.current) window.clearTimeout(timer);
    };
  }, []);

  const simulate = useCallback(() => {
    setBusy(true);
    const run = (delays: Array<[number, () => void]>) => {
      for (const [ms, fn] of delays) {
        timersRef.current.push(window.setTimeout(fn, ms));
      }
    };
    const thinkId = "think-live";
    const answerId = "answer-live";
    run([
      [
        200,
        () => {
          setEntries((prev) => [...prev, { id: thinkId, kind: "think", text: "", streaming: true }]);
        },
      ],
      [
        700,
        () => {
          setEntries((prev) =>
            prev.map((e) => (e.id === thinkId ? { ...e, text: THINK_TEXT.slice(0, 24), streaming: true } : e)),
          );
        },
      ],
      [
        1300,
        () => {
          setEntries((prev) => prev.map((e) => (e.id === thinkId ? { ...e, text: THINK_TEXT } : e)));
        },
      ],
      [
        1900,
        () => {
          setEntries((prev) =>
            prev.map((e) =>
              e.id === thinkId ? { ...e, text: THINK_TEXT, streaming: false, settled: true, duration: "0m 3s" } : e,
            ),
          );
          setEntries((prev) => [...prev, { id: answerId, kind: "answer", text: "", streaming: true }]);
        },
      ],
    ]);
    // stream the answer word by word (the tail-follow pass keeps it pinned)
    const words = ANSWER.split(/(\s+)/);
    let at = 0;
    const tick = window.setInterval(() => {
      at += 1;
      const partial = words.slice(0, at).join("");
      setEntries((prev) => prev.map((e) => (e.id === answerId ? { ...e, text: partial } : e)));
      if (at >= words.length) {
        window.clearInterval(tick);
        setEntries((prev) => prev.map((e) => (e.id === answerId ? { ...e, streaming: false, settled: true } : e)));
        setEntries((prev) => [...prev, { id: `settle-${Date.now()}`, kind: "settle", ok: true }]);
        setBusy(false);
      }
    }, 140);
    timersRef.current.push(tick);
  }, []);

  const send = useCallback(() => {
    const text = input.trim();
    if (!text || busy) return;
    setInput("");
    setEntries((prev) => [...prev, { id: `user-${Date.now()}`, kind: "user", text }]);
    simulate();
  }, [busy, input, simulate]);

  const renderEntry = useCallback(
    (entry: ChatEntry) => {
      const e = entry as Entry;
      if (e.kind === "user") {
        return (
          <ChatMessage
            key={e.id}
            actions={
              <ChatActions
                items={[
                  { key: "copy", icon: <Copy className="size-3.5" />, label: t("demo.chat.copy"), onClick: () => {} },
                  {
                    key: "edit",
                    icon: <RotateCcw className="size-3.5" />,
                    label: t("demo.chat.resend"),
                    onClick: () => {},
                  },
                ]}
              />
            }
            avatar={<Avatar name={t("demo.chat.you")} size="sm" />}
            placement="end"
            tone="accent"
          >
            {e.attachments?.length ? <ChatAttachments items={e.attachments} /> : null}
            {e.text}
          </ChatMessage>
        );
      }
      if (e.kind === "think") {
        return (
          <ThinkBlock
            key={e.id}
            agent="planner"
            duration={e.duration}
            legacy={!e.settled && !e.streaming}
            settled={e.settled}
            streaming={e.streaming}
            text={e.text ?? ""}
          />
        );
      }
      if (e.kind === "answer") {
        return (
          <ChatMessage
            key={e.id}
            actions={
              <ChatActions
                items={[
                  { key: "copy", icon: <Copy className="size-3.5" />, label: t("demo.chat.copy"), onClick: () => {} },
                  {
                    key: "regen",
                    icon: <RotateCcw className="size-3.5" />,
                    label: t("demo.chat.regen"),
                    onClick: () => {},
                  },
                  {
                    key: "edit",
                    icon: <RotateCcw className="size-3.5" />,
                    label: t("demo.chat.edit"),
                    onClick: () => {},
                  },
                ]}
              />
            }
            avatar={<Avatar name={t("demo.chat.studio")} size="sm" />}
            name={t("demo.chat.studio")}
            variant="bubble"
          >
            {e.settled ? (
              <Markdown className="text-sm leading-6">{e.text ?? ""}</Markdown>
            ) : (
              <Streamdown content={e.text ?? ""} settled={false} className="text-sm leading-6" />
            )}
          </ChatMessage>
        );
      }
      return (
        <p key={e.id} className={`flex items-center gap-1.5 px-1 text-xs ${e.ok ? "text-ink-3" : "text-danger"}`}>
          {e.ok ? <Check aria-hidden="true" className="size-3 text-ok" /> : null}
          {e.ok ? t("demo.chat.runSettled") : t("demo.chat.runFailed")}
        </p>
      );
    },
    [t],
  );

  return (
    <div className="flex flex-col gap-6">
      <DemoCard>
        <DemoRow label={t("demo.chat.rowFaces")}>
          <div className="flex flex-col gap-2">
            <Bubble placement="end" tone="accent">
              {t("demo.chat.userFace")}
            </Bubble>
            <Bubble>{t("demo.chat.assistantFace")}</Bubble>
          </div>
        </DemoRow>
        <DemoRow label={t("demo.chat.rowThinkFold")}>
          <div className="flex flex-col gap-3">
            <ThinkBlock agent="planner" duration="0m 3s" settled text={THINK_TEXT} />
            <ThinkBlock legacy text="A legacy run: no append flag, always folded." />
          </div>
        </DemoRow>
        <DemoRow label={t("demo.chat.rowAtoms")}>
          <div className="flex flex-wrap items-center gap-3">
            <Avatar name={t("demo.chat.studio")} />
            <Avatar name={t("demo.chat.you")} size="sm" />
            <Badge tone="accent" variant="solid">
              {t("demo.chat.badgeLive")}
            </Badge>
            <Badge tone="ok">{t("demo.chat.badgeSettled")}</Badge>
            <Badge tone="danger" variant="outline">
              {t("demo.chat.badgeFailed")}
            </Badge>
            <Spinner label={t("demo.chat.working")} />
            <Divider className="w-24" />
            <IconButton label={t("demo.chat.more")} />
          </div>
        </DemoRow>
      </DemoCard>

      <DemoCard className="flex min-h-[28rem] flex-col">
        <DemoRow label={t("demo.chat.rowLiveSpine")}>
          <ChatList
            active={busy}
            className="min-h-72"
            empty={<p className="px-1 py-6 text-center text-sm text-ink-3">{t("demo.chat.empty")}</p>}
            entries={entries}
            renderEntry={renderEntry}
          />
          <div className="mt-3 border-t border-line/60 pt-3">
            <Composer
              busy={busy}
              onSend={send}
              onStop={() => setBusy(false)}
              onValueChange={setInput}
              placeholder={busy ? t("demo.chat.steer") : t("demo.chat.ask")}
              sendDisabled={!input.trim()}
              startAddons={<IconButton label={t("demo.chat.attach")} />}
              value={input}
            />
          </div>
        </DemoRow>
      </DemoCard>
    </div>
  );
}
