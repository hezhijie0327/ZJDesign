import { Button, MotionProvider } from "@hezhijie0327/zjdesign";
import {
  ChatConversation,
  type ChatConversationMessage,
  type ChatSessionItem,
  ChatSessionList,
  type ChatToolItem,
  ChatToolList,
  type PromptStarterItem,
  PromptStarters,
} from "@hezhijie0327/zjdesign/chat";
import { cn, EYEBROW } from "@hezhijie0327/zjdesign/styles";
import { BookOpen, FileCode2, Layers, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useT } from "../lib/i18n.tsx";
import { DemoCard } from "./shared.tsx";

const STARTERS: PromptStarterItem[] = [
  {
    title: "Compare the three materials",
    description: "Paper, glass and ink side by side in a compact table.",
    prompt: "Compare paper, glass and ink materials in a table.",
  },
  {
    title: "Show a Python helper",
    description: "Stream a complete, highlighted code block line by line.",
    prompt: "Write a Python token bucket rate limiter.",
  },
  {
    title: "Explain with equations",
    description: "See open math source settle into one clean formula.",
    prompt: "Explain the golden ratio with math.",
  },
];

const SEED_REPLY = `Warm paper works because it gives reading a **physical ground** — opaque cotton stock, a fine hairline and a soft contact shadow from one top-left light source.

| Material | Carries | Why it works |
|---|---|---|
| Paper | Content | Opaque diffuse substrate, zero glare on long lines |
| Glass | Floating chrome | Blur plus 92% ground keeps menus legible above content |
| Ink | Controls | A pressed stamp with \`0.975\` compression on \`dur-press\` |

**Rule:** controls never wear torn paper; paragraphs never sit on glass. Try streaming Python below, or press Stop mid-stream.`;

function replyFor(prompt: string): { reasoning: string; body: string; tools: ChatToolItem[] } {
  const q = prompt.toLowerCase();
  if (q.includes("python") || q.includes("code") || q.includes("bucket")) {
    return {
      reasoning:
        "The user wants working Python code. I should stream the implementation directly instead of holding it back, then close with a short note on time complexity.",
      tools: [{ id: "t-lint", label: "Check signature conventions", status: "done", metric: "3 rules", ms: 180 }],
      body: `Here is a compact thread-safe token bucket that refills lazily on read (no background timer threads needed):

\`\`\`python
import threading
import time


class TokenBucket:
    """Token bucket with lazy refill under a single lock."""

    def __init__(self, rate: float, capacity: float) -> None:
        if rate <= 0 or capacity <= 0:
            raise ValueError("rate and capacity must be positive")
        self.rate = float(rate)
        self.capacity = float(capacity)
        self.tokens = float(capacity)
        self.updated_at = time.monotonic()
        self._lock = threading.Lock()

    def _refill(self) -> None:
        now = time.monotonic()
        elapsed = max(0.0, now - self.updated_at)
        self.tokens = min(self.capacity, self.tokens + elapsed * self.rate)
        self.updated_at = now

    def allow(self, cost: float = 1.0) -> bool:
        with self._lock:
            self._refill()
            if self.tokens >= cost:
                self.tokens -= cost
                return True
            return False

    def available(self) -> float:
        with self._lock:
            self._refill()
            return self.tokens
\`\`\`

Key properties:

- **O(1)** per call with zero background threads.
- Refill time only moves forward via \`time.monotonic()\`.
- Callers sharing a bucket across threads stay race-free thanks to the single lock.`,
    };
  }
  if (q.includes("math") || q.includes("equation") || q.includes("golden")) {
    return {
      reasoning:
        "A short derivation of phi from the golden section equation keeps the formula small and readable. Stream LaTeX source first, then let KaTeX typeset once the closing delimiter lands.",
      tools: [{ id: "t-math", label: "Verify ratio numerically", status: "done", metric: "2 checks", ms: 90 }],
      body: `The golden ratio arises from asking one segment to relate to the whole exactly as its smaller part relates to the larger part:

$$\\phi = \\frac{a + b}{a} = \\frac{a}{b} \\approx 1.6180339887$$

For typography we step by the cube root of phi so every three rungs multiply by the golden ratio:

$$s = \\phi^{1/3} \\approx 1.174618, \\qquad \\frac{s^3}{1} = \\phi$$

Every three rungs on the type ladder multiply by phi within four-decimal rounding, which keeps optical rhythm consistent from \`text-base\` to \`text-3xl\`.`,
    };
  }
  return {
    reasoning:
      "Comparing materials needs role-first framing rather than decorative adjectives. A compact table plus one concrete interaction rule answers both questions directly.",
    tools: [
      { id: "t-read", label: "Read material tokens", status: "done", metric: "39 tokens", ms: 120 },
      { id: "t-check", label: "Verify contrast pairs", status: "done", metric: "AA pass", ms: 64 },
    ],
    body: `Here is how the three materials split work in the family language:

| Material | Physical role | Ground | Motion voice |
|---|---|---|---|
| **Paper** | Carries reading content | Cotton \`--paper\` or ivory \`--surface\` | \`paper-in\` settle, \`card-lift\` on fine hover |
| **Glass** | Floating chrome above content | 78% or 92% surface + blur | \`glass-in\` from anchor origin, \`glass-out\` retract |
| **Ink** | Solid decisive controls | \`--accent-strong\` gold fill or hairline | \`scale(0.975)\` on \`dur-press\`, spring release |

Use \`Paper\` when a surface has paragraphs to read, \`Glass\` when it hovers over content and must get out of the way, and \`Ink\` when the user commits an action. Never nest two bordered cards — separate inner regions with hairlines and \`surface-2\` cells instead.`,
  };
}

const INITIAL_SESSIONS: ChatSessionItem[] = [
  { id: "s-materials", title: "Material trinity notes", group: "Today", updatedAt: "10:24" },
  { id: "s-code", title: "Rate limiter sketch", group: "Today", updatedAt: "09:51" },
  { id: "s-archive", title: "Archive: print calibration", group: "Earlier", updatedAt: "Dec 22" },
];

const INITIAL_MESSAGES: Record<string, ChatConversationMessage[]> = {
  "s-materials": [
    {
      id: "m-u1",
      role: "user",
      content: "Give me a short primer on the paper, glass and ink material trinity.",
      createdAt: "10:21",
    },
    {
      id: "m-a1",
      role: "assistant",
      content: SEED_REPLY,
      reasoning:
        "Start with the physical light source and why each material exists. Keep the answer under 200 words so the first viewport stays calm.",
      reasoningDuration: "2.4s",
      tools: [
        { id: "init-t1", label: "Read DESIGN.md materials", status: "done", metric: "section 10", ms: 210 },
        { id: "init-t2", label: "Check contrast tokens", status: "done", metric: "WCAG AA", ms: 95 },
      ],
      citations: [
        { n: 1, title: "ZJDesign DESIGN.md section 10 — Materials" },
        { n: 2, title: "Family DESIGN.md section 3 — Color roles" },
      ],
    },
  ],
  "s-code": [],
  "s-archive": [
    {
      id: "m-u2",
      role: "user",
      content: "Summarize print paper rules.",
    },
    {
      id: "m-a2",
      role: "assistant",
      content:
        "Print always resets the registered color tokens back to the light paper palette so a dark-mode page never prints an ink-heavy black slab.",
    },
  ],
};

export function ChatKitDemo() {
  const { t } = useT();
  const [sessions, setSessions] = useState<ChatSessionItem[]>(INITIAL_SESSIONS);
  const [activeId, setActiveId] = useState<string>("s-materials");
  const [byId, setById] = useState<Record<string, ChatConversationMessage[]>>(INITIAL_MESSAGES);
  const [busyIds, setBusyIds] = useState<string[]>([]);
  const [readOnly, setReadOnly] = useState(false);
  const [motionOn, setMotionOn] = useState(true);
  const [draft, setDraft] = useState("");
  const timersRef = useRef(new Map<string, ReturnType<typeof setInterval>>());
  const counterRef = useRef(100);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      for (const timer of timers.values()) clearInterval(timer);
      timers.clear();
    };
  }, []);

  const clearTimer = (assistantId: string) => {
    const timer = timersRef.current.get(assistantId);
    if (timer !== undefined) {
      clearInterval(timer);
      timersRef.current.delete(assistantId);
    }
    setBusyIds((prev) => prev.filter((id) => id !== assistantId));
  };

  const startStream = (sessionId: string, assistantId: string, prompt: string) => {
    clearTimer(assistantId);
    const script = replyFor(prompt);
    let rPos = 0;
    let bPos = 0;
    const bursts = [5, 9, 26, 3, 38, 6, 14, 4];
    let burstIdx = 0;
    setBusyIds((prev) => (prev.includes(assistantId) ? prev : [...prev, assistantId]));
    const timer = setInterval(() => {
      let done = false;
      if (rPos < script.reasoning.length) {
        rPos = Math.min(script.reasoning.length, rPos + 11);
      } else {
        const step = bursts[burstIdx % bursts.length] ?? 8;
        burstIdx += 1;
        bPos = Math.min(script.body.length, bPos + step);
        if (bPos >= script.body.length) done = true;
      }
      const rText = script.reasoning.slice(0, rPos);
      const bText = script.body.slice(0, bPos);
      setById((prev) => ({
        ...prev,
        [sessionId]: (prev[sessionId] ?? []).map((m) =>
          m.id === assistantId
            ? {
                ...m,
                reasoning: rText,
                content: bText,
                tools: bPos > 0 ? script.tools : undefined,
                streaming: !done,
              }
            : m,
        ),
      }));
      if (done) clearTimer(assistantId);
    }, 24);
    timersRef.current.set(assistantId, timer);
  };

  const activeStreamingIds = Object.values(byId)
    .flat()
    .filter((m) => busyIds.includes(m.id))
    .map((m) => m.id);
  const activeMessages = byId[activeId] ?? [];
  const activeLastStreaming = [...activeMessages].reverse().find((m) => busyIds.includes(m.id));
  const isSessionBusy = activeLastStreaming !== undefined;

  const handleSend = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isSessionBusy || readOnly) return;
    counterRef.current += 1;
    const uid = `u-${counterRef.current}`;
    const aid = `a-${counterRef.current}`;
    const userMsg: ChatConversationMessage = { id: uid, role: "user", content: trimmed };
    const assistantMsg: ChatConversationMessage = { id: aid, role: "assistant", content: "", streaming: true };
    setById((prev) => ({ ...prev, [activeId]: [...(prev[activeId] ?? []), userMsg, assistantMsg] }));
    startStream(activeId, aid, trimmed);
  };

  const handleStop = () => {
    if (!activeLastStreaming) return;
    const targetId = activeLastStreaming.id;
    clearTimer(targetId);
    setById((prev) => ({
      ...prev,
      [activeId]: (prev[activeId] ?? []).map((m) => (m.id === targetId ? { ...m, streaming: false, error: "" } : m)),
    }));
  };

  const handleRegenerate = (messageId: string) => {
    if (readOnly) return;
    const list = byId[activeId] ?? [];
    const idx = list.findIndex((m) => m.id === messageId);
    if (idx < 0) return;
    const priorUser = [...list.slice(0, idx)].reverse().find((m) => m.role === "user");
    const prompt = priorUser?.content ?? "Compare the three materials";
    setById((prev) => ({
      ...prev,
      [activeId]: list.map((m) =>
        m.id === messageId
          ? { ...m, content: "", reasoning: "", tools: undefined, error: undefined, streaming: true }
          : m,
      ),
    }));
    startStream(activeId, messageId, prompt);
  };

  const handleNewSession = () => {
    counterRef.current += 1;
    const id = `s-${counterRef.current}`;
    setSessions((prev) => [{ id, title: `Untitled thread ${counterRef.current}`, group: "Today" }, ...prev]);
    setById((prev) => ({ ...prev, [id]: [] }));
    setActiveId(id);
  };

  const activeSession = sessions.find((s) => s.id === activeId);
  const standaloneTools: ChatToolItem[] = [
    { id: "s1", label: "Search documentation", status: "done", metric: "5 hits", ms: 140 },
    {
      id: "s2",
      label: "Verify token pairs",
      status: "done",
      metric: "AA",
      ms: 82,
      children: <p className="text-xs text-ink-2">Every text pair clears 4.5:1 across light, dark and black tiers.</p>,
    },
    { id: "s3", label: "Render preview card", status: "running", metric: "live" },
  ];

  return (
    <div className="space-y-6">
      <DemoCard className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              aria-pressed={motionOn}
              className={cn(
                motionOn ? "bg-accent-soft text-accent" : "bg-surface-2 text-ink-2",
                "rounded-full px-3 py-1.5 text-control transition-colors",
              )}
              onClick={() => setMotionOn((v) => !v)}
              type="button"
            >
              MotionProvider: {motionOn ? "enabled" : "off (instant verbatim)"}
            </button>
            <button
              aria-pressed={readOnly}
              className={cn(
                "rounded-full px-3 py-1.5 text-control transition-colors",
                readOnly ? "bg-accent-soft text-accent" : "bg-surface-2 text-ink-2",
              )}
              onClick={() => setReadOnly((v) => !v)}
              type="button"
            >
              Read-only transcript: {readOnly ? "on" : "off"}
            </button>
          </div>
          <p className="font-mono text-xs text-ink-3">{t("demo.ai.chatKitHint")}</p>
        </div>

        <div className="flex flex-col gap-4 md:flex-row">
          <aside className="max-h-52 w-full shrink-0 overflow-y-auto rounded-card border border-line bg-surface p-3 md:max-h-none md:w-64 md:overflow-visible">
            <p className={cn(EYEBROW, "mb-2 px-1")}>Sessions</p>
            <ChatSessionList
              activeId={activeId}
              onCreate={handleNewSession}
              onDelete={(id) => {
                setSessions((prev) => {
                  const next = prev.filter((s) => s.id !== id);
                  if (id === activeId) {
                    const nextId = next[0]?.id ?? "";
                    if (!nextId) {
                      handleNewSession();
                    } else {
                      setActiveId(nextId);
                    }
                  }
                  return next;
                });
                setById((prev) => {
                  const copy = { ...prev };
                  delete copy[id];
                  return copy;
                });
              }}
              onRename={(id, title) => {
                setSessions((prev) => prev.map((s) => (s.id === id ? { ...s, title } : s)));
              }}
              onSelect={(id) => setActiveId(id)}
              sessions={sessions}
            />
          </aside>

          <div className="min-w-0 flex-1 overflow-hidden rounded-card border border-line bg-bg shadow-card">
            <MotionProvider enabled={motionOn}>
              <ChatConversation
                className="h-[580px] bg-bg"
                messages={activeMessages}
                onEdit={(messageId, nextText) => {
                  setById((prev) => ({
                    ...prev,
                    [activeId]: (prev[activeId] ?? []).map((m) =>
                      m.id === messageId ? { ...m, content: nextText } : m,
                    ),
                  }));
                }}
                onFeedback={(messageId, value) => {
                  setById((prev) => ({
                    ...prev,
                    [activeId]: (prev[activeId] ?? []).map((m) => (m.id === messageId ? { ...m, feedback: value } : m)),
                  }));
                }}
                onRegenerate={handleRegenerate}
                onRetry={handleRegenerate}
                onSend={handleSend}
                onStop={handleStop}
                onValueChange={setDraft}
                placeholder={t("demo.ai.chatKitPlaceholder")}
                readOnly={readOnly}
                starters={STARTERS}
                streaming={isSessionBusy}
                subtitle="Interactive multi-turn session · bursty mock transport"
                suggestions={[
                  { title: "Compare materials", prompt: "Compare paper, glass and ink materials in a table." },
                  { title: "Python rate limiter", prompt: "Write a Python token bucket rate limiter." },
                  { title: "Golden ratio math", prompt: "Explain the golden ratio with math." },
                ]}
                title={activeSession?.title ?? "Untitled"}
                value={draft}
              />
            </MotionProvider>
          </div>
        </div>
        <p className="font-mono text-xs text-ink-3">
          {activeStreamingIds.length > 0
            ? `Active streams: ${activeStreamingIds.length} — press Stop to trigger partial-body retry.`
            : "Idle — settled surfaces carry zero looping animations. Try a starter or ask for Python code."}
        </p>
      </DemoCard>

      <div className="grid gap-4 lg:grid-cols-2">
        <DemoCard className="space-y-4">
          <h3 className="font-serif text-lg font-semibold tracking-editorial text-ink">
            Tool activity (CallRow-backed)
          </h3>
          <ChatToolList defaultOpen items={standaloneTools} />
          <Button onClick={() => handleSend("Compare paper, glass and ink materials in a table.")} variant="outline">
            <Layers className="size-4" /> Send comparison prompt to active session
          </Button>
        </DemoCard>
        <DemoCard className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-lg font-semibold tracking-editorial text-ink">Prompt starters (cards)</h3>
            <RotateCcw className="size-4 text-ink-3" aria-hidden="true" />
          </div>
          <PromptStarters items={STARTERS} onSelect={(prompt) => handleSend(prompt)} />
          <div className="flex items-center gap-2 text-xs text-ink-3">
            <BookOpen className="size-3.5" aria-hidden="true" />
            Starter prompts stream into the active session above.
            <FileCode2 className="ms-auto size-3.5" aria-hidden="true" />
          </div>
        </DemoCard>
      </div>
    </div>
  );
}
