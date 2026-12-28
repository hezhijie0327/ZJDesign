import { Avatar, Badge, Button, IconButton, Kbd, Textarea, useIsMac } from "@hezhijie0327/zjdesign";
import {
  Bubble,
  type ChatAttachment,
  ChatAttachments,
  ChatHeader,
  ComposerShell,
  SendButton,
  type SendKeyBehavior,
} from "@hezhijie0327/zjdesign/chat";
import { cn, META, MONO_CHIP } from "@hezhijie0327/zjdesign/styles";
import { Mic, MoreHorizontal, Paperclip, Plus, Settings, Smile, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useT } from "../lib/i18n.tsx";
import { DemoDoc } from "../workbench/DemoDoc.tsx";
import { chatPartsDocData } from "./docs/chatPartsDocData.ts";
import { bubbleExamples, composerShellExamples } from "./docs/chatPartsExamples.tsx";
import { DemoCard, DemoRow, VariantGrid } from "./shared.tsx";

const useDemoT = () => useT().t as unknown as (key: string) => string;

type LineKind = "seed" | "seedUser" | "reply" | "typed";

interface ChatLine {
  id: string;
  role: "user" | "assistant";
  kind: LineKind;
  text: string;
  attachments?: ChatAttachment[];
}

const INITIAL_ATTACHMENTS: ChatAttachment[] = [
  { id: "att-seed-img", name: "paper-photo.webp", src: "/media/paper-photo.webp", type: "image" },
  { id: "att-seed-md", name: "design-tokens.md", type: "file" },
];

const ATTACH_POOL: Array<Pick<ChatAttachment, "name" | "src" | "type">> = [
  { name: "paper-photo.webp", src: "/media/paper-photo.webp", type: "image" },
  { name: "tokens-spec.pdf", type: "file" },
  { name: "design-tokens.md", type: "file" },
];

const SEED_LINES: ChatLine[] = [
  { id: "seed-assistant", role: "assistant", kind: "seed", text: "" },
  { id: "seed-user", role: "user", kind: "seedUser", text: "" },
];

function ChatPartsShowcaseDemoContent() {
  const t = useDemoT();
  const isMac = useIsMac();
  const [draft, setDraft] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [sendKey, setSendKey] = useState<SendKeyBehavior>("enter-send");
  const [invalid, setInvalid] = useState(false);
  const [micOn, setMicOn] = useState(false);
  const [matrixSendKey, setMatrixSendKey] = useState<SendKeyBehavior>("shift-enter-send");
  const [specimenBusy, setSpecimenBusy] = useState(true);
  const [messages, setMessages] = useState<ChatLine[]>(SEED_LINES);
  const [attachments, setAttachments] = useState<ChatAttachment[]>(INITIAL_ATTACHMENTS);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const idCounterRef = useRef(0);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, []);

  const lineText = (line: ChatLine): string => {
    if (line.kind === "seed") return t("demo.chat.partsSeedAssistant");
    if (line.kind === "seedUser") return t("demo.chat.partsSeedUser");
    if (line.kind === "reply") return t("demo.chat.partsMockReply");
    return line.text;
  };

  const stopStream = () => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setStreaming(false);
  };

  const sendDraft = () => {
    if (streaming) return;
    const text = draft.trim();
    if (!text) {
      setInvalid(true);
      return;
    }
    if (timerRef.current !== null) clearTimeout(timerRef.current);
    idCounterRef.current += 1;
    const userId = `user-${idCounterRef.current}`;
    idCounterRef.current += 1;
    const replyId = `reply-${idCounterRef.current}`;
    const sentAttachments = attachments.length > 0 ? attachments : undefined;
    setMessages((prev) => [...prev, { attachments: sentAttachments, id: userId, kind: "typed", role: "user", text }]);
    setDraft("");
    setAttachments([]);
    setInvalid(false);
    setStreaming(true);
    timerRef.current = setTimeout(() => {
      timerRef.current = null;
      setMessages((prev) => [...prev, { id: replyId, role: "assistant", kind: "reply", text: "" }]);
      setStreaming(false);
    }, 1200);
  };

  const resetSession = () => {
    stopStream();
    setDraft("");
    setInvalid(false);
    setMessages(SEED_LINES);
    setAttachments(INITIAL_ATTACHMENTS);
  };

  const addChip = () => {
    idCounterRef.current += 1;
    const n = idCounterRef.current;
    const tpl = ATTACH_POOL[n % ATTACH_POOL.length] ?? ATTACH_POOL[0];
    if (!tpl) return;
    const name = tpl.name.includes(".") ? tpl.name.replace(/(\.[^.]+)$/, `-${n}$1`) : `${tpl.name}-${n}`;
    setAttachments((prev) => [...prev, { ...tpl, id: `att-${n}`, name }]);
  };

  const sendLabels = { send: t("demo.chat.partsSend"), stop: t("demo.chat.partsStop") };
  const sendKeyLabels = {
    enterSend: t("demo.chat.partsSendKeyEnter"),
    shiftEnterSend: t("demo.chat.partsSendKeyShiftEnter"),
  };

  const iconDisc = (
    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
      <Sparkles aria-hidden="true" className="size-4" />
    </span>
  );

  return (
    <div className="space-y-6">
      <DemoCard>
        <DemoRow label={t("demo.chat.partsFullWindowRow")}>
          <div className="overflow-hidden rounded-card border border-line bg-bg">
            <ChatHeader
              actions={
                <>
                  <IconButton label={t("demo.chat.partsNewChat")} onClick={resetSession} size="sm">
                    <Plus aria-hidden="true" className="size-4" />
                  </IconButton>
                  <IconButton
                    label={t("demo.chat.partsSettings")}
                    onClick={() => setSendKey((prev) => (prev === "enter-send" ? "shift-enter-send" : "enter-send"))}
                    size="sm"
                  >
                    <Settings aria-hidden="true" className="size-4" />
                  </IconButton>
                  <IconButton label={t("demo.chat.partsMore")} size="sm">
                    <MoreHorizontal aria-hidden="true" className="size-4" />
                  </IconButton>
                </>
              }
              icon={iconDisc}
              status={streaming ? t("demo.chat.partsStatusStreaming") : t("demo.chat.partsStatusOnline")}
              subtitle="ZJ-Chat 3.2 Flash"
              title={t("demo.chat.partsTitle")}
              trailing={
                <Badge tone={streaming ? "accent" : "ok"}>
                  {streaming ? t("demo.chat.partsBadgeBusy") : t("demo.chat.partsBadgeReady")}
                </Badge>
              }
            />
            <div className="flex min-h-48 flex-col gap-3 p-4">
              {messages.map((line) => (
                <div className={cn("flex flex-col", line.role === "user" ? "items-end" : "items-start")} key={line.id}>
                  <Bubble
                    placement={line.role === "user" ? "end" : "start"}
                    tone={line.role === "user" ? "accent" : "paper"}
                  >
                    {lineText(line)}
                  </Bubble>
                  {line.attachments?.length ? (
                    <ChatAttachments className="mt-1.5 w-full max-w-xs" items={line.attachments} />
                  ) : null}
                </div>
              ))}
            </div>
            <div className="p-3 pt-0">
              <ComposerShell
                error={invalid ? t("demo.chat.partsEmptyError") : undefined}
                header={
                  attachments.length > 0 ? (
                    <ChatAttachments
                      density="composer"
                      items={attachments}
                      onRemove={(_item, index) => setAttachments((prev) => prev.filter((_, i) => i !== index))}
                    />
                  ) : undefined
                }
                invalid={invalid}
                onSubmit={sendDraft}
                toolbar={
                  <>
                    <IconButton label={t("demo.chat.partsAttach")} onClick={addChip} size="sm">
                      <Paperclip aria-hidden="true" className="size-4" />
                    </IconButton>
                    <IconButton
                      label={t("demo.chat.partsEmoji")}
                      onClick={() => {
                        setDraft((prev) => `${prev} :)`);
                        setInvalid(false);
                      }}
                      size="sm"
                    >
                      <Smile aria-hidden="true" className="size-4" />
                    </IconButton>
                    <IconButton
                      active={micOn}
                      label={t("demo.chat.partsMic")}
                      onClick={() => setMicOn((v) => !v)}
                      size="sm"
                    >
                      <Mic aria-hidden="true" className="size-4" />
                    </IconButton>
                  </>
                }
                actions={
                  <SendButton
                    busy={streaming}
                    labels={sendLabels}
                    onSend={sendDraft}
                    onSendKeyChange={setSendKey}
                    onStop={stopStream}
                    sendKey={sendKey}
                    sendKeyLabels={sendKeyLabels}
                  />
                }
              >
                <Textarea
                  aria-label={t("demo.chat.partsInputLabel")}
                  className="min-w-0 flex-1"
                  onChange={(event) => {
                    setDraft(event.target.value);
                    if (invalid) setInvalid(false);
                  }}
                  onKeyDown={(event) => {
                    if (event.key !== "Enter" || event.nativeEvent.isComposing) return;
                    const shouldSend = sendKey === "enter-send" ? !event.shiftKey : event.shiftKey;
                    if (shouldSend) {
                      event.preventDefault();
                      sendDraft();
                    }
                  }}
                  placeholder={t("demo.chat.partsPlaceholder")}
                  value={draft}
                />
              </ComposerShell>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-ink-3">
                <span>{t("demo.chat.partsComposerHint")}</span>
                <span className="flex items-center gap-1.5">
                  <Kbd>{sendKey === "enter-send" ? "Enter" : "Shift+Enter"}</Kbd>
                  <span>{t("demo.chat.partsSendHintTail")}</span>
                </span>
              </div>
            </div>
          </div>
        </DemoRow>
      </DemoCard>

      <DemoCard>
        <div className="space-y-6">
          <DemoRow label={t("demo.chat.partsHeaderVariantsLabel")}>
            <VariantGrid
              cols={3}
              items={[
                {
                  caption: t("demo.chat.partsHeaderIconCap"),
                  node: (
                    <div className="w-full overflow-hidden rounded-card border border-line">
                      <ChatHeader
                        className="border-b-0"
                        icon={iconDisc}
                        status={t("demo.chat.partsStatusOnline")}
                        subtitle="ZJ-Chat 3.2 Flash"
                        title={t("demo.chat.partsTitle")}
                      />
                    </div>
                  ),
                },
                {
                  caption: t("demo.chat.partsHeaderAvatarCap"),
                  node: (
                    <div className="w-full overflow-hidden rounded-card border border-line">
                      <ChatHeader
                        actions={
                          <IconButton label={t("demo.chat.partsMore")} size="sm">
                            <MoreHorizontal aria-hidden="true" className="size-4" />
                          </IconButton>
                        }
                        avatar={<Avatar name={t("demo.chat.partsAvatarName")} size="md" />}
                        className="border-b-0"
                        status={t("demo.chat.partsStatusOnline")}
                        subtitle={t("demo.chat.partsAvatarRole")}
                        title={t("demo.chat.partsAvatarTitle")}
                        trailing={<Badge tone="accent">{t("demo.chat.partsHeaderBadge")}</Badge>}
                      />
                    </div>
                  ),
                },
                {
                  caption: t("demo.chat.partsHeaderMinimalCap"),
                  node: (
                    <div className="w-full overflow-hidden rounded-card border border-line">
                      <ChatHeader
                        actions={
                          <>
                            <IconButton label={t("demo.chat.partsNewChat")} size="sm">
                              <Plus aria-hidden="true" className="size-4" />
                            </IconButton>
                            <IconButton label={t("demo.chat.partsSettings")} size="sm">
                              <Settings aria-hidden="true" className="size-4" />
                            </IconButton>
                            <IconButton label={t("demo.chat.partsMore")} size="sm">
                              <MoreHorizontal aria-hidden="true" className="size-4" />
                            </IconButton>
                          </>
                        }
                        className="border-b-0"
                        trailing={<Badge variant="outline">{t("demo.chat.partsHeaderBadge")}</Badge>}
                      />
                    </div>
                  ),
                },
              ]}
            />
          </DemoRow>

          <DemoRow label={t("demo.chat.partsSendMatrixLabel")}>
            <VariantGrid
              cols={4}
              items={[
                {
                  caption: t("demo.chat.partsSendIdleCap"),
                  node: (
                    <SendButton
                      labels={sendLabels}
                      sendKeyLabels={sendKeyLabels}
                      sendKeyStorageKey="zj-demo-sendkey-idle"
                    />
                  ),
                },
                {
                  caption: t("demo.chat.partsSendDisabledCap"),
                  node: (
                    <SendButton
                      disabled
                      labels={sendLabels}
                      sendKeyLabels={sendKeyLabels}
                      sendKeyStorageKey="zj-demo-sendkey-disabled"
                    />
                  ),
                },
                {
                  caption: t("demo.chat.partsSendBusyCap"),
                  node: <SendButton busy={specimenBusy} labels={sendLabels} onStop={() => setSpecimenBusy(false)} />,
                },
                {
                  caption: t("demo.chat.partsSendShiftCap"),
                  node: (
                    <SendButton
                      labels={sendLabels}
                      onSendKeyChange={setMatrixSendKey}
                      sendKey={matrixSendKey}
                      sendKeyLabels={sendKeyLabels}
                      sendKeyStorageKey="zj-demo-sendkey-matrix"
                    />
                  ),
                },
              ]}
            />
          </DemoRow>

          <DemoRow label={t("demo.chat.partsShellMatrixLabel")}>
            <VariantGrid
              cols={2}
              items={[
                {
                  caption: t("demo.chat.partsShellDefaultCap"),
                  node: (
                    <div className="w-full text-left">
                      <ComposerShell
                        actions={<SendButton labels={sendLabels} sendKeyStorageKey="zj-demo-shell-a" />}
                        onSubmit={resetSession}
                        toolbar={<span className={MONO_CHIP}>default</span>}
                      >
                        <Textarea
                          aria-label={t("demo.chat.partsInputLabel")}
                          className="min-w-0 flex-1"
                          placeholder={t("demo.chat.partsPlaceholder")}
                        />
                      </ComposerShell>
                    </div>
                  ),
                },
                {
                  caption: t("demo.chat.partsShellInvalidCap"),
                  node: (
                    <div className="w-full text-left">
                      <ComposerShell
                        actions={<SendButton disabled labels={sendLabels} sendKeyStorageKey="zj-demo-shell-b" />}
                        error={t("demo.chat.partsShellErrorText")}
                        invalid
                        onSubmit={sendDraft}
                        toolbar={<span className={MONO_CHIP}>invalid</span>}
                      >
                        <Textarea
                          aria-label={t("demo.chat.partsInputLabel")}
                          className="min-w-0 flex-1"
                          defaultValue="Too much context pasted into one message without trimming."
                          readOnly
                        />
                      </ComposerShell>
                    </div>
                  ),
                },
                {
                  caption: t("demo.chat.partsShellDisabledCap"),
                  node: (
                    <div className="w-full text-left">
                      <ComposerShell
                        actions={<SendButton disabled labels={sendLabels} sendKeyStorageKey="zj-demo-shell-c" />}
                        disabled
                        onSubmit={sendDraft}
                        toolbar={<span className={MONO_CHIP}>disabled</span>}
                      >
                        <Textarea
                          aria-label={t("demo.chat.partsInputLabel")}
                          className="min-w-0 flex-1"
                          disabled
                          placeholder={t("demo.chat.partsPlaceholder")}
                        />
                      </ComposerShell>
                    </div>
                  ),
                },
                {
                  caption: t("demo.chat.partsShellFooterCap"),
                  node: (
                    <div className="w-full text-left">
                      <ComposerShell
                        footer={
                          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-line/60 pt-2.5">
                            <span className={cn(META, "flex items-center gap-1.5")}>
                              <Kbd>{isMac ? "⌘" : "Ctrl"}</Kbd>+<Kbd>Enter</Kbd>
                            </span>
                            <Button onClick={resetSession} variant="primary">
                              {t("demo.chat.partsNewChat")}
                            </Button>
                          </div>
                        }
                      >
                        <Textarea
                          aria-label={t("demo.chat.partsInputLabel")}
                          className="min-w-0 flex-1"
                          placeholder={t("demo.chat.partsPlaceholder")}
                        />
                      </ComposerShell>
                    </div>
                  ),
                },
              ]}
            />
          </DemoRow>
        </div>
      </DemoCard>
    </div>
  );
}

const CHAT_PARTS_DOC_EXAMPLES = [...composerShellExamples, ...bubbleExamples];

export function ChatPartsShowcaseDemo() {
  return (
    <DemoDoc data={chatPartsDocData} examples={CHAT_PARTS_DOC_EXAMPLES} playground={<ChatPartsShowcaseDemoContent />} />
  );
}
