import { Button, MotionProvider, toast } from "@hezhijie0327/zjdesign";
import {
  type ChatAttachment,
  type ChatBlock,
  ChatConversation,
  type ChatConversationCitation,
  type ChatConversationMessage,
  ChatInterventionBar,
  type ChatInterventionItem,
  ChatQueueTray,
  type ChatSessionItem,
  ChatSessionList,
  type ChatTodoItem,
  ChatTodoProgress,
  type ChatToolItem,
  ChatToolList,
  type ChatTreeState,
  type ComposerModelSelector,
  type ComposerToolItem,
  ContextMeter,
  deleteBranchTurn,
  forkEditUserMessage,
  getActiveBranch,
  getBranchSiblings,
  MessageEditDialog,
  PromptStarters,
  PromptTemplateText,
  RunStatusStrip,
  updateNodeData,
} from "@hezhijie0327/zjdesign/chat";
import { cn, EYEBROW, META } from "@hezhijie0327/zjdesign/styles";
import { BookOpen, Brain, Code2, Globe, Sparkles, Zap } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useT } from "../lib/i18n.tsx";
import { DemoCard } from "./shared.tsx";

type Tree = ChatTreeState<ChatConversationMessage>;
type TFn = ReturnType<typeof useT>["t"];

function makeCitations(t: TFn): ChatConversationCitation[] {
  return [
    {
      n: 1,
      title: t("demo.ai.kit.cit1Title"),
      url: "https://example.com/materials/paper",
      domain: "design.example.com",
      snippet: t("demo.ai.kit.cit1Snippet"),
    },
    {
      n: 2,
      title: t("demo.ai.kit.cit2Title"),
      url: "https://example.com/materials/ink",
      domain: "design.example.com",
      snippet: t("demo.ai.kit.cit2Snippet"),
    },
  ];
}

function makeAllCitations(t: TFn): ChatConversationCitation[] {
  const domains = ["nature.com", "arxiv.org", "wikipedia.org", "mdn.mozilla.org", "doi.org", "github.com", "ieee.org"];
  return [
    ...makeCitations(t),
    ...Array.from({ length: 33 }, (_, i): ChatConversationCitation => {
      const d = domains[i % domains.length] ?? "example.com";
      return {
        n: i + 3,
        title: t("demo.ai.kit.extraTitle", { n: i + 3 }),
        url: `https://${d}/study/${i + 3}`,
        domain: d,
        snippet: t("demo.ai.kit.extraSnippet"),
      };
    }),
  ];
}

function seedBlocks(t: TFn): ChatBlock[] {
  return [
    { id: "seed-r", kind: "reasoning", text: t("demo.ai.kit.r2", { n: 1 }), duration: "2.4s", streaming: false },
    { id: "seed-n", kind: "text", tone: "narration", text: t("demo.ai.kit.seedNarr") },
    {
      id: "seed-tools",
      kind: "tools",
      tools: [
        {
          id: "st1",
          label: t("demo.ai.kit.toolReadTokens"),
          tool: "read_file",
          status: "done",
          metric: "12 tokens",
          ms: 140,
          args: { path: "src/tokens/tokens.css", keys: ["paper", "glass", "ink"] },
          feed: t("demo.ai.kit.toolFeed"),
          text: t("demo.ai.kit.toolText"),
        },
        {
          id: "st2",
          label: t("demo.ai.kit.toolVerifyContrast"),
          tool: "search_web",
          status: "done",
          metric: "AA / AAA",
          ms: 96,
          args: { query: "paper ink contrast ratio WCAG AAA" },
          results: [
            {
              title: t("demo.ai.kit.res1Title"),
              url: "https://example.com/contrast",
              domain: "example.com",
              snippet: t("demo.ai.kit.res1Snippet"),
            },
          ],
        },
      ],
    },
    { id: "seed-a", kind: "text", tone: "answer", text: t("demo.ai.kit.seedAnswer") },
  ];
}

function makeAssistantSeed(t: TFn, id: string, version: number): ChatConversationMessage {
  const base = seedBlocks(t);
  const answerBlock = base[3] as Extract<ChatBlock, { kind: "text" }>;
  return {
    id,
    role: "assistant",
    content: answerBlock.text,
    reasoning: t("demo.ai.kit.r2", { n: 1 }),
    reasoningDuration: "2.4s",
    blocks:
      version === 0
        ? base
        : [...base.slice(0, 3), { ...answerBlock, text: `${t("demo.ai.kit.v2Prefix")}${answerBlock.text}` }],
    processSummary: { stepCount: 2, duration: "3s" },
    citations: makeCitations(t),
    model: "Paper Pro",
    usage: { inputTokens: 59800, outputTokens: 6600, tokensPerSecond: 68.4, cachedTokens: 32500, costLabel: "$0.0042" },
    streaming: false,
  };
}

function createInitialTree(t: TFn): Tree {
  const userMsg: ChatConversationMessage = {
    id: "u-seed",
    role: "user",
    content: t("demo.ai.kit.userSeed"),
    createdAt: "10:24",
  };
  const a1 = makeAssistantSeed(t, "a-seed-v1", 0);
  const a2 = makeAssistantSeed(t, "a-seed-v2", 1);
  const nodes: Tree["nodes"] = {
    [userMsg.id]: { id: userMsg.id, parentId: null, childrenIds: [a1.id, a2.id], role: "user", data: userMsg },
    [a1.id]: { id: a1.id, parentId: userMsg.id, childrenIds: [], role: "assistant", data: a1 },
    [a2.id]: { id: a2.id, parentId: userMsg.id, childrenIds: [], role: "assistant", data: a2 },
  };
  return { nodes, currentId: a1.id, rootIds: [userMsg.id] };
}

function createPythonSeedTree(t: TFn): Tree {
  const u: ChatConversationMessage = { id: "py-u", role: "user", content: t("demo.ai.kit.pyUserSeed") };
  const a: ChatConversationMessage = {
    id: "py-a",
    role: "assistant",
    content: t("demo.ai.kit.pyAssistSeed"),
    streaming: false,
  };
  return {
    nodes: {
      [u.id]: { id: u.id, parentId: null, childrenIds: [a.id], role: "user", data: u },
      [a.id]: { id: a.id, parentId: u.id, childrenIds: [], role: "assistant", data: a },
    },
    currentId: a.id,
    rootIds: [u.id],
  };
}

interface RunScript {
  r1: string;
  n1: string;
  t1: ChatToolItem[];
  r2: string;
  t2: ChatToolItem[];
  answer: string;
}

function buildScript(
  t: TFn,
  prompt: string,
  variant: number,
  instruction?: string,
  files?: readonly ChatAttachment[],
): RunScript {
  const topic = prompt.trim() || t("demo.ai.kit.topicFiles", { n: files?.length ?? 0 });
  const angle = instruction
    ? t("demo.ai.kit.angleInstr", { text: instruction })
    : variant > 1
      ? t("demo.ai.kit.angleVer", { n: variant })
      : "";
  const r1 = t("demo.ai.kit.r1", { topic: topic.slice(0, 60), angle });
  const r2 = t("demo.ai.kit.r2", { n: variant });
  const isPython = prompt.toLowerCase().includes("python") || prompt.toLowerCase().includes("rate");
  const pyCode =
    "```python\nimport time\n\nclass TokenBucket:\n    def __init__(self, rate: float, capacity: float) -> None:\n        self.rate, self.capacity = rate, capacity\n        self.tokens, self.at = capacity, time.monotonic()\n\n    def allow(self, cost: float = 1.0) -> bool:\n        now = time.monotonic()\n        self.tokens = min(self.capacity, self.tokens + (now - self.at) * self.rate)\n        self.at = now\n        if self.tokens < cost:\n            return False\n        self.tokens -= cost\n        return True\n```";
  const answer = isPython
    ? `${t("demo.ai.kit.pyLead", { angle, n: variant })}\n\n${pyCode}\n\n${t("demo.ai.kit.pyFoot")}`
    : t("demo.ai.kit.answerMat", { topic: topic.slice(0, 36), angle });

  return {
    r1,
    n1: t("demo.ai.kit.scriptN1"),
    t1: [
      { id: "t-search", label: t("demo.ai.kit.toolSearch"), status: "done", metric: t("demo.ai.kit.hits5"), ms: 180 },
      { id: "t-fetch", label: t("demo.ai.kit.toolReadSpec"), status: "done", metric: "AA+", ms: 120 },
    ],
    r2,
    t2: [{ id: "t-verify", label: t("demo.ai.kit.toolVerify"), status: "done", metric: "ok", ms: 85 }],
    answer,
  };
}

function answerTextOf(blocks: readonly ChatBlock[]): string {
  for (let i = blocks.length - 1; i >= 0; i--) {
    const b = blocks[i];
    if (b && b.kind === "text" && b.tone === "answer") return b.text;
  }
  return "";
}

const SLICE = (s: string, ratio: number) => s.slice(0, Math.floor(s.length * Math.max(0, Math.min(1, ratio))));

function scriptAt(
  t: TFn,
  script: RunScript,
  ms: number,
): { blocks: ChatBlock[]; done: boolean; phaseLabel: string; todos: ChatTodoItem[] } {
  const todosBase: ChatTodoItem[] = [
    { id: "td1", text: t("demo.ai.kit.todoPlan"), status: "completed" },
    { id: "td2", text: t("demo.ai.kit.todoGather"), status: "todo" },
    { id: "td3", text: t("demo.ai.kit.todoSynth"), status: "todo" },
  ];
  if (ms < 1400) {
    const r1 = SLICE(script.r1, ms / 1400);
    return {
      done: false,
      phaseLabel: t("demo.ai.kit.phaseThink"),
      todos: todosBase.map((todo) =>
        todo.id === "td1" ? { ...todo, status: ms < 500 ? "processing" : "completed" } : todo,
      ),
      blocks: r1 ? [{ id: "blk-r1", kind: "reasoning", text: r1, streaming: true }] : [],
    };
  }
  if (ms < 3000) {
    const p = (ms - 1400) / 1600;
    const t1 = script.t1.map((toolItem, i) => ({
      ...toolItem,
      status: p * 2 > i ? ("done" as const) : ("running" as const),
      ms: p * 2 > i ? toolItem.ms : undefined,
    }));
    const hasN1 = ms > 1550;
    const blocks: ChatBlock[] = [
      { id: "blk-r1", kind: "reasoning", text: script.r1, duration: "1.2s", streaming: false },
      ...(hasN1
        ? [
            {
              id: "blk-n1",
              kind: "text" as const,
              tone: "narration" as const,
              text: SLICE(script.n1, (ms - 1550) / 300),
            },
          ]
        : []),
      { id: "blk-t1", kind: "tools", tools: t1 },
    ];
    return {
      done: false,
      phaseLabel: t("demo.ai.kit.phaseGather"),
      todos: todosBase.map((todo) => (todo.id === "td2" ? { ...todo, status: "processing" } : todo)),
      blocks,
    };
  }
  if (ms < 3900) {
    const r2 = SLICE(script.r2, (ms - 3000) / 900);
    return {
      done: false,
      phaseLabel: t("demo.ai.kit.phaseCross"),
      todos: todosBase.map((todo) => (todo.id === "td2" ? { ...todo, status: "completed" } : todo)),
      blocks: [
        { id: "blk-r1", kind: "reasoning", text: script.r1, duration: "1.2s", streaming: false },
        { id: "blk-n1", kind: "text", tone: "narration", text: script.n1 },
        { id: "blk-t1", kind: "tools", tools: script.t1 },
        { id: "blk-r2", kind: "reasoning", text: r2, streaming: true },
      ],
    };
  }
  const END_MS = 3900 + 3600;
  const p = (ms - 3900) / (END_MS - 3900);
  const done = p >= 1;
  const answer = SLICE(script.answer, p);
  return {
    done,
    phaseLabel: t("demo.ai.kit.phaseDraft"),
    todos: todosBase.map((todo) => (todo.id === "td3" ? { ...todo, status: done ? "completed" : "processing" } : todo)),
    blocks: [
      { id: "blk-r1", kind: "reasoning", text: script.r1, duration: "1.2s", streaming: false },
      { id: "blk-n1", kind: "text", tone: "narration", text: script.n1 },
      { id: "blk-t1", kind: "tools", tools: script.t1 },
      { id: "blk-r2", kind: "reasoning", text: script.r2, duration: "0.9s", streaming: false },
      { id: "blk-t2", kind: "tools", tools: script.t2 },
      { id: "blk-a", kind: "text", tone: "answer", text: answer },
    ],
  };
}

function treeToMessages(tree: Tree): ChatConversationMessage[] {
  return getActiveBranch(tree).map((node) => {
    const data = node.data ?? { id: node.id, role: node.role as "user" | "assistant", content: "" };
    const sib = getBranchSiblings(tree, node.id);
    return {
      ...data,
      branch: sib && sib.ids.length > 1 ? { index: sib.index, count: sib.ids.length } : undefined,
    };
  });
}

function cloneTreeAppendChild(tree: Tree, parentId: string | null, child: ChatConversationMessage): Tree {
  const nextNodes: Tree["nodes"] = { ...tree.nodes };
  const rootIds = tree.rootIds ? [...tree.rootIds] : undefined;
  if (parentId === null) {
    rootIds?.push(child.id);
  } else {
    const parent = nextNodes[parentId];
    if (parent) nextNodes[parentId] = { ...parent, childrenIds: [...parent.childrenIds, child.id] };
  }
  nextNodes[child.id] = {
    id: child.id,
    parentId,
    childrenIds: [],
    role: child.role,
    data: child,
  };
  return { nodes: nextNodes, currentId: child.id, ...(rootIds ? { rootIds } : {}) };
}

function makeStarters(t: TFn) {
  return [
    {
      title: t("demo.ai.kit.starter1Title"),
      description: t("demo.ai.kit.starter1Desc"),
      prompt: t("demo.ai.kit.starter1Prompt"),
    },
    {
      title: t("demo.ai.kit.starter2Title"),
      description: t("demo.ai.kit.starter2Desc"),
      prompt: t("demo.ai.kit.starter2Prompt"),
    },
    {
      title: t("demo.ai.kit.starter3Title"),
      description: t("demo.ai.kit.starter3Desc"),
      prompt: t("demo.ai.kit.starter3Prompt"),
    },
  ];
}

export function ChatKitDemo() {
  const { t } = useT();
  const [sessions, setSessions] = useState<ChatSessionItem[]>(() => [
    { id: "s-materials", title: t("demo.ai.kit.sessionA"), group: "today", pinned: true },
    { id: "s-python", title: t("demo.ai.kit.sessionB"), group: "today" },
  ]);
  const [activeId, setActiveId] = useState<string>("s-materials");
  const [trees, setTrees] = useState<Record<string, Tree>>(() => ({
    "s-materials": createInitialTree(t),
    "s-python": createPythonSeedTree(t),
  }));
  const [runIds, setRunIds] = useState<string[]>([]);
  const [runMeta, setRunMeta] = useState<
    Record<string, { phaseLabel: string; startedAt: number; tokens: number; todos: ChatTodoItem[] }>
  >({});
  const [queueBySession, setQueueBySession] = useState<
    Record<string, Array<{ id: string; text: string; files?: ChatAttachment[] }>>
  >({});
  const [interventions, setInterventions] = useState<ChatInterventionItem[]>([]);
  const [attachments, setAttachments] = useState<ChatAttachment[]>([]);
  const [readOnly, setReadOnly] = useState(false);
  const [motionOn, setMotionOn] = useState(true);
  const [editMode, setEditMode] = useState<"inline" | "dialog">("inline");
  const [standaloneEditOpen, setStandaloneEditOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [manySources, setManySources] = useState(false);
  const timersRef = useRef(new Map<string, ReturnType<typeof setInterval>>());
  const startFreshTurnRef = useRef<
    (sessionId: string, text: string, instruction?: string, files?: readonly ChatAttachment[]) => void
  >(() => {});
  const uploadTimersRef = useRef(new Map<string, ReturnType<typeof setInterval>>());
  const counterRef = useRef(100);

  const clearAllTimers = useCallback(() => {
    for (const timer of timersRef.current.values()) clearInterval(timer);
    timersRef.current.clear();
  }, []);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      for (const timer of timers.values()) clearInterval(timer);
      timers.clear();
    };
  }, []);

  const clearRunTimer = useCallback((nodeId: string) => {
    const timer = timersRef.current.get(nodeId);
    if (timer !== undefined) {
      clearInterval(timer);
      timersRef.current.delete(nodeId);
    }
    setRunIds((prev) => prev.filter((id) => id !== nodeId));
    setRunMeta((prev) => {
      const next = { ...prev };
      delete next[nodeId];
      return next;
    });
  }, []);

  const runAssistantNode = useCallback(
    (sessionId: string, assistantNodeId: string, script: RunScript) => {
      clearRunTimer(assistantNodeId);
      const startedAt = Date.now();
      setRunIds((prev) => (prev.includes(assistantNodeId) ? prev : [...prev, assistantNodeId]));
      setRunMeta((prev) => ({
        ...prev,
        [assistantNodeId]: { phaseLabel: "Thinking deeply…", startedAt, tokens: 0, todos: [] },
      }));
      const timer = setInterval(() => {
        const elapsed = Date.now() - startedAt;
        const view = scriptAt(t, script, elapsed);
        const durationSec = Math.max(1, Math.round((elapsed / 1000) * 10) / 10);
        const inputT = Math.round(elapsed * 0.35) + 9600;
        const outputT = Math.max(240, Math.floor(elapsed * 0.42));
        const nextMsg: ChatConversationMessage = {
          id: assistantNodeId,
          role: "assistant",
          content: answerTextOf(view.blocks),
          blocks: view.blocks,
          processSummary: { stepCount: script.t1.length + script.t2.length + 1, duration: `${durationSec}s` },
          citations: view.blocks.some((b) => b.kind === "text" && b.tone === "answer" && b.text.length > 40)
            ? makeCitations(t)
            : undefined,
          model: "Paper Pro",
          usage: view.done
            ? {
                inputTokens: inputT,
                outputTokens: outputT,
                cachedTokens: Math.round(inputT * 0.54),
                costLabel: `$${((inputT + outputT) * 0.000002).toFixed(4)}`,
              }
            : undefined,
          streaming: !view.done,
        };
        setTrees((prev) => {
          const tree = prev[sessionId];
          if (!tree?.nodes[assistantNodeId]) return prev;
          return { ...prev, [sessionId]: updateNodeData(tree, assistantNodeId, nextMsg) };
        });
        setRunMeta((prev) => ({
          ...prev,
          [assistantNodeId]: {
            phaseLabel: view.phaseLabel,
            startedAt,
            tokens: Math.floor(elapsed * 0.42),
            todos: view.todos,
          },
        }));
        if (view.done) {
          clearRunTimer(assistantNodeId);
          // Auto-drain the next queued message for this session (queue tray lifecycle)
          setQueueBySession((prevQ) => {
            const q = prevQ[sessionId] ?? [];
            const head = q[0];
            if (!head) return prevQ;
            window.setTimeout(() => {
              startFreshTurnRef.current(sessionId, head.text, undefined, head.files);
            }, 260);
            return { ...prevQ, [sessionId]: q.slice(1) };
          });
        }
      }, 36);
      timersRef.current.set(assistantNodeId, timer);
    },
    [clearRunTimer, t],
  );

  const startFreshTurn = useCallback(
    (sessionId: string, text: string, instruction?: string, files?: readonly ChatAttachment[]) => {
      const userId = `u-${++counterRef.current}`;
      const aid = `a-${counterRef.current}`;
      const userMsg: ChatConversationMessage = {
        id: userId,
        role: "user",
        content: text,
        attachments: files && files.length > 0 ? [...files] : undefined,
      };
      const script = buildScript(t, text, 1, instruction, files);
      const assistantMsg: ChatConversationMessage = {
        id: aid,
        role: "assistant",
        content: "",
        blocks: [],
        streaming: true,
      };
      setTrees((prev) => {
        let tree = prev[sessionId] ?? { nodes: {}, currentId: null, rootIds: [] };
        const parentId = tree.currentId;
        tree = cloneTreeAppendChild(tree, parentId, userMsg);
        tree = cloneTreeAppendChild(tree, userId, assistantMsg);
        return { ...prev, [sessionId]: tree };
      });
      runAssistantNode(sessionId, aid, script);
    },
    [runAssistantNode, t],
  );

  useEffect(() => {
    startFreshTurnRef.current = startFreshTurn;
  }, [startFreshTurn]);

  const activeTree = trees[activeId] ?? { nodes: {}, currentId: null, rootIds: [] };
  const activeMessages = useMemo(() => treeToMessages(activeTree), [activeTree]);
  const displayMessages = useMemo(
    () =>
      manySources
        ? activeMessages.map((m) => (m.role === "assistant" ? { ...m, citations: makeAllCitations(t) } : m))
        : activeMessages,
    [activeMessages, manySources, t],
  );
  const activeAssistantNodeId = useMemo(() => {
    const branch = getActiveBranch(activeTree);
    const lastAssistant = [...branch].reverse().find((n) => n.role === "assistant");
    return lastAssistant && runIds.includes(lastAssistant.id) ? lastAssistant.id : undefined;
  }, [activeTree, runIds]);
  const isSessionBusy = activeAssistantNodeId !== undefined;
  const activeMeta = activeAssistantNodeId ? runMeta[activeAssistantNodeId] : undefined;
  const activeQueue = queueBySession[activeId] ?? [];
  const totalTurns = activeMessages.filter((m) => m.role === "user").length;

  const handleSend = (text: string, files?: readonly ChatAttachment[]) => {
    const trimmed = text.trim();
    if (!trimmed && !(files && files.length > 0)) return;
    if (readOnly) return;
    if (isSessionBusy) {
      // Busy normal send -> queue tray above composer
      const item = {
        id: `q-${++counterRef.current}`,
        text: trimmed || t("demo.ai.kit.attOnly"),
        files: files ? [...files] : undefined,
      };
      setQueueBySession((prev) => ({ ...prev, [activeId]: [...(prev[activeId] ?? []), item] }));
      setAttachments([]);
      return;
    }
    setAttachments([]);
    startFreshTurn(activeId, trimmed, undefined, files);
  };

  const handleAlternateSend = (text: string, files?: readonly ChatAttachment[]) => {
    // Cmd/Ctrl+Enter while busy -> interrupt & steer immediately
    for (const id of [...runIds]) {
      if (activeAssistantNodeId === id) clearRunTimer(id);
    }
    setAttachments([]);
    if (activeAssistantNodeId) {
      setTrees((prev) => {
        const tree = prev[activeId];
        return tree
          ? {
              ...prev,
              [activeId]: updateNodeData(tree, activeAssistantNodeId, {
                ...(tree.nodes[activeAssistantNodeId]?.data as ChatConversationMessage),
                streaming: false,
                interrupted: true,
              }),
            }
          : prev;
      });
    }
    startFreshTurn(activeId, text, t("demo.ai.kit.steered"), files);
  };

  const handleStop = () => {
    if (!activeAssistantNodeId) return;
    const id = activeAssistantNodeId;
    clearRunTimer(id);
    setTrees((prev) => {
      const tree = prev[activeId];
      const data = tree?.nodes[id]?.data;
      return tree && data
        ? { ...prev, [activeId]: updateNodeData(tree, id, { ...data, streaming: false, interrupted: true }) }
        : prev;
    });
  };

  const handleRegenerate = (messageId: string, instruction?: string) => {
    if (readOnly) return;
    const node = activeTree.nodes[messageId];
    if (!node) return;
    const priorUser = getActiveBranch({ nodes: activeTree.nodes, currentId: node.parentId })
      .filter((n) => n.role === "user")
      .pop();
    const prompt = (priorUser?.data as ChatConversationMessage | undefined)?.content ?? t("demo.ai.kit.compareFb");
    const siblings = getBranchSiblings(activeTree, messageId);
    const variant = (siblings?.ids.length ?? 1) + 1;
    const newId = `a-${++counterRef.current}`;
    const script = buildScript(t, prompt, variant, instruction);
    setTrees((prev) => {
      const tree = prev[activeId];
      if (!tree) return prev;
      // fork a sibling assistant under the same parent (keeps prior versions switchable!)
      const forked = forkEditUserMessage(
        tree,
        messageId,
        script
          ? ({ ...node.data, id: newId, content: "", blocks: [], streaming: true } as ChatConversationMessage)
          : ({} as ChatConversationMessage),
        newId,
      );
      return { ...prev, [activeId]: forked };
    });
    runAssistantNode(activeId, newId, script);
  };

  const handleBranchChange = (messageId: string, nextIndex: number) => {
    setTrees((prev) => {
      const tree = prev[activeId];
      if (!tree) return prev;
      const sib = getBranchSiblings(tree, messageId);
      if (!sib) return prev;
      const targetId = sib.ids[nextIndex];
      if (!targetId) return prev;
      // Point currentId to the deepest leaf of that sibling so subsequent turns follow it
      const findLeaf = (id: string): string => {
        const n = tree.nodes[id];
        const lastChild = n?.childrenIds[n.childrenIds.length - 1];
        return lastChild ? findLeaf(lastChild) : id;
      };
      return { ...prev, [activeId]: { ...tree, currentId: findLeaf(targetId) } };
    });
  };

  const handleEdit = (messageId: string, nextText: string, options?: { fork?: boolean }) => {
    setTrees((prev) => {
      const tree = prev[activeId];
      if (!tree) return prev;
      if (options?.fork) {
        const newUserId = `u-${++counterRef.current}`;
        const newAid = `a-${counterRef.current}`;
        const oldNode = tree.nodes[messageId];
        const forked = forkEditUserMessage(
          tree,
          messageId,
          { ...(oldNode?.data as ChatConversationMessage), content: nextText, edited: true },
          newUserId,
        );
        const aid = newAid;
        const withChild = cloneTreeAppendChild(forked, newUserId, {
          id: aid,
          role: "assistant",
          content: "",
          blocks: [],
          streaming: true,
        });
        window.setTimeout(() => runAssistantNode(activeId, aid, buildScript(t, nextText, 2, undefined)), 30);
        return { ...prev, [activeId]: { ...withChild, currentId: aid } };
      }
      return {
        ...prev,
        [activeId]: updateNodeData(tree, messageId, {
          ...(tree.nodes[messageId]?.data as ChatConversationMessage),
          content: nextText,
          edited: true,
        }),
      };
    });
  };

  const handleAttach = () => {
    const id = `file-${++counterRef.current}`;
    const item: ChatAttachment = {
      id,
      type: "image",
      name: `paper-texture-${counterRef.current}.png`,
      src: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=240&q=60",
      status: "uploading",
      progress: 12,
    };
    setAttachments((prev) => [...prev, item]);
    let progress = 12;
    const timer = setInterval(() => {
      progress += 24;
      if (progress >= 100) {
        clearInterval(timer);
        uploadTimersRef.current.delete(id);
        setAttachments((prev) => prev.map((a) => (a.id === id ? { ...a, status: undefined, progress: 100 } : a)));
      } else {
        setAttachments((prev) => prev.map((a) => (a.id === id ? { ...a, progress } : a)));
      }
    }, 260);
    uploadTimersRef.current.set(id, timer);
  };

  const handleRemoveAttachment = (item: ChatAttachment, index: number) => {
    const key = item.id ?? `idx-${index}`;
    const timer = uploadTimersRef.current.get(key);
    if (timer) {
      clearInterval(timer);
      uploadTimersRef.current.delete(key);
    }
    setAttachments((prev) => prev.filter((a, i) => (item.id ? a.id !== item.id : i !== index)));
  };

  useEffect(() => {
    const timers = uploadTimersRef.current;
    return () => {
      for (const t of timers.values()) clearInterval(t);
      timers.clear();
    };
  }, []);

  const activeRunStatus = activeMeta
    ? {
        phaseLabel: activeMeta.phaseLabel,
        startedAt: activeMeta.startedAt,
        totalTokens: activeMeta.tokens,
        stepCount: 2,
        tokensPerSecond: 74.6,
        costLabel: `$${(activeMeta.tokens * 0.000002).toFixed(4)}`,
      }
    : undefined;

  // Context usage belongs to the ACTIVE session's active branch — never a sidebar card.
  const contextBreakdown = useMemo(() => {
    const chars = activeMessages.reduce((sum, m) => sum + m.content.length + (m.reasoning?.length ?? 0), 0);
    const chatTokens = Math.max(1800, Math.round(chars / 3.4));
    const thinkingTokens = Math.round(chatTokens * 0.28);
    const systemTokens = 3200;
    const toolTokens = 5400;
    const used = systemTokens + toolTokens + chatTokens + thinkingTokens;
    return {
      used,
      groups: [
        {
          key: "session",
          title: t("demo.ai.kit.ctxSession"),
          items: [
            { key: "msg", label: t("demo.ai.kit.ctxMsg"), tokens: chatTokens, tone: "accent" as const },
            { key: "think", label: t("demo.ai.kit.ctxThink"), tokens: thinkingTokens, tone: "warning" as const },
          ],
        },
        {
          key: "config",
          title: t("demo.ai.kit.ctxConfig"),
          items: [
            { key: "sys", label: t("demo.ai.kit.ctxSys"), tokens: systemTokens, tone: "neutral" as const },
            { key: "tools", label: t("demo.ai.kit.ctxTools"), tokens: toolTokens, tone: "ok" as const },
          ],
        },
      ],
    };
  }, [activeMessages, t]);

  const [activeModel, setActiveModel] = useState("paper-pro");
  const [toolToggles, setToolToggles] = useState({ web: true, think: false, kb: false, code: false });
  const composerTools: ComposerToolItem[] = [
    {
      key: "web",
      label: t("demo.ai.kit.toolWeb"),
      icon: <Globe className="size-4" />,
      active: toolToggles.web,
      onToggle: (next) => setToolToggles((prev) => ({ ...prev, web: next })),
    },
    {
      key: "think",
      label: t("demo.ai.kit.toolThink"),
      icon: <Brain className="size-4" />,
      active: toolToggles.think,
      onToggle: (next) => setToolToggles((prev) => ({ ...prev, think: next })),
    },
    {
      key: "kb",
      label: t("demo.ai.kit.toolKb"),
      icon: <BookOpen className="size-4" />,
      active: toolToggles.kb,
      onToggle: (next) => setToolToggles((prev) => ({ ...prev, kb: next })),
    },
    {
      key: "code",
      label: t("demo.ai.kit.toolCode"),
      icon: <Code2 className="size-4" />,
      active: toolToggles.code,
      onToggle: (next) => setToolToggles((prev) => ({ ...prev, code: next })),
    },
  ];
  const composerModel: ComposerModelSelector = {
    value: activeModel,
    onChange: setActiveModel,
    options: [
      {
        value: "paper-pro",
        label: "Paper Pro",
        icon: <Zap className="size-3.5 text-accent" />,
        hint: t("demo.ai.kit.hintPro"),
        tags: ["Plus"],
        meta: "1.2x",
      },
      {
        value: "ink-think",
        label: "Ink Think",
        icon: <Brain className="size-3.5 text-accent" />,
        hint: t("demo.ai.kit.hintThink"),
        tags: [t("demo.ai.kit.tagDeep")],
        meta: "1.8x",
      },
      {
        value: "gold-flash",
        label: "Gold Flash",
        icon: <Sparkles className="size-3.5 text-accent" />,
        hint: t("demo.ai.kit.hintFlash"),
        meta: "0.3x",
      },
    ],
  };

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
              {t("demo.ai.kit.motion")}: {motionOn ? t("demo.ai.kit.on") : t("demo.ai.kit.motionOff")}
            </button>
            <button
              aria-pressed={readOnly}
              className={cn(
                readOnly ? "bg-accent-soft text-accent" : "bg-surface-2 text-ink-2",
                "rounded-full px-3 py-1.5 text-control transition-colors",
              )}
              onClick={() => setReadOnly((v) => !v)}
              type="button"
            >
              {t("demo.ai.kit.readOnly")}: {readOnly ? t("demo.ai.kit.on") : t("demo.ai.kit.off")}
            </button>
            <button
              aria-pressed={editMode === "dialog"}
              className={cn(
                editMode === "dialog" ? "bg-accent-soft text-accent" : "bg-surface-2 text-ink-2",
                "rounded-full px-3 py-1.5 text-control transition-colors",
              )}
              onClick={() => setEditMode((v) => (v === "inline" ? "dialog" : "inline"))}
              type="button"
            >
              {t("demo.ai.kit.edit")}: {editMode === "inline" ? t("demo.ai.kit.inline") : t("demo.ai.kit.dialog")}
            </button>
            <Button className="h-8 px-3 text-control" variant="outline" onClick={() => setStandaloneEditOpen(true)}>
              {t("demo.ai.kit.editDialogBtn")}
            </Button>
            <Button
              aria-pressed={manySources}
              className="h-8 px-3 text-control"
              variant={manySources ? "primary" : "outline"}
              onClick={() => setManySources((v) => !v)}
            >
              {t("demo.ai.kit.sources")}: {manySources ? 35 : 2}
            </Button>
            <Button
              className="h-8 px-3 text-control"
              variant="outline"
              onClick={() =>
                setInterventions([
                  {
                    id: "int-1",
                    toolCallId: "call-weather",
                    title: "get_weather",
                    subtitle: t("demo.ai.kit.weatherSub"),
                    accountLabel: "research@example.com",
                    description: t("demo.ai.kit.weatherDesc"),
                    batchKey: "b1",
                    canBatchApprove: true,
                    argsSummary: <pre className="font-mono text-xs text-ink-2">{'{ "city": "Hangzhou" }'}</pre>,
                  },
                  {
                    id: "int-2",
                    toolCallId: "call-search",
                    title: "search_docs",
                    subtitle: t("demo.ai.kit.kbSub"),
                    batchKey: "b1",
                    canBatchApprove: true,
                    argsSummary: (
                      <pre className="font-mono text-xs text-ink-2">{'{ "query": "Hangzhou weather" }'}</pre>
                    ),
                  },
                ])
              }
            >
              {t("demo.ai.kit.simApproval")}
            </Button>
            <Button
              className="h-8 px-3 text-control"
              variant="ghost"
              onClick={() => {
                clearAllTimers();
                setInterventions([]);
                setRunIds([]);
              }}
            >
              {t("demo.ai.kit.resetStreams")}
            </Button>
          </div>
          <p className="font-mono text-xs text-ink-3">{t("demo.ai.chatKitHint")}</p>
        </div>

        <div className="flex flex-col gap-4 md:flex-row">
          <aside className="max-h-52 w-full shrink-0 overflow-y-auto rounded-card border border-line bg-surface p-3 md:max-h-none md:w-64 md:overflow-visible">
            <p className={cn(EYEBROW, "mb-2 px-1")}>{t("demo.ai.kit.sessions")}</p>
            <ChatSessionList
              activeId={activeId}
              onCreate={() => {
                const id = `s-${++counterRef.current}`;
                setSessions((prev) => [
                  { id, title: `${t("demo.ai.kit.untitled")} ${counterRef.current}`, group: "today" },
                  ...prev,
                ]);
                setTrees((prev) => ({ ...prev, [id]: { nodes: {}, currentId: null, rootIds: [] } }));
                setActiveId(id);
              }}
              onDelete={(id) => {
                const rest = sessions.filter((s) => s.id !== id);
                setSessions(
                  rest.length ? rest : [{ id: "s-fallback", title: t("demo.ai.kit.newSession"), group: "today" }],
                );
                const nextId = rest[0]?.id ?? "s-fallback";
                setActiveId(nextId);
                setTrees((prev) => ({
                  ...prev,
                  [nextId]: prev[nextId] ?? { nodes: {}, currentId: null, rootIds: [] },
                }));
              }}
              onRename={(id, title) => setSessions((prev) => prev.map((s) => (s.id === id ? { ...s, title } : s)))}
              onPinChange={(id, pinned) =>
                setSessions((prev) =>
                  [...prev]
                    .map((s) => (s.id === id ? { ...s, pinned } : s))
                    .sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned))),
                )
              }
              onSelect={(id) => setActiveId(id)}
              sessions={sessions.map((s) => ({
                ...s,
                group: s.group === "today" ? t("demo.ai.kit.today") : (s.group ?? ""),
              }))}
            />
          </aside>

          <div
            data-chat-workspace=""
            className="min-w-0 flex-1 overflow-hidden rounded-card border border-line bg-bg shadow-card"
          >
            <MotionProvider enabled={motionOn}>
              <ChatConversation
                allowSendWhileBusy
                attachments={attachments}
                className="h-[780px] bg-bg sm:h-[680px]"
                composerModel={composerModel}
                composerPlusMenuItems={[
                  {
                    key: "template",
                    label: t("demo.ai.kit.insertTpl"),
                    icon: <Sparkles className="size-3.5" />,
                    onClick: () => setDraft(t("demo.ai.kit.tplMaterial")),
                  },
                ]}
                composerTools={composerTools}
                contextMeter={{
                  used: contextBreakdown.used,
                  max: 128000,
                  groups: contextBreakdown.groups,
                  extraNote: `${t("demo.ai.kit.cacheHit")} ${Math.min(96, 78 + totalTurns * 3)}.${totalTurns % 10}%`,
                }}
                editMode={editMode}
                interventions={interventions}
                messages={displayMessages}
                onAttach={handleAttach}
                onRemoveAttachment={handleRemoveAttachment}
                onBranchChange={handleBranchChange}
                onPrint={() => toast(t("demo.ai.kit.pinToast"), "ok")}
                onContinue={(messageId) => {
                  const node = activeTree.nodes[messageId];
                  const data = node?.data as ChatConversationMessage | undefined;
                  if (!data) return;
                  const extra = t("demo.ai.kit.continuation");
                  const target = data.blocks
                    ? [
                        ...data.blocks.filter((b) => !(b.kind === "text" && b.id === "cont")),
                        { id: "cont", kind: "text" as const, text: "" },
                      ]
                    : data.blocks;
                  setTrees((prev) => {
                    const tree = prev[activeId];
                    return tree
                      ? {
                          ...prev,
                          [activeId]: updateNodeData(tree, messageId, {
                            ...data,
                            content: data.content + extra,
                            blocks: target,
                          }),
                        }
                      : prev;
                  });
                }}
                onDelete={(messageId) => {
                  setTrees((prev) => {
                    const tree = prev[activeId];
                    return tree ? { ...prev, [activeId]: deleteBranchTurn(tree, messageId) } : prev;
                  });
                }}
                onEdit={handleEdit}
                onFeedback={(messageId, value) => {
                  setTrees((prev) => {
                    const tree = prev[activeId];
                    const data = tree?.nodes[messageId]?.data;
                    return tree && data
                      ? { ...prev, [activeId]: updateNodeData(tree, messageId, { ...data, feedback: value }) }
                      : prev;
                  });
                }}
                onInterventionApproveBatch={(ids) => {
                  setInterventions([]);
                  startFreshTurn(activeId, t("demo.ai.kit.approvedBatch", { n: ids.length }));
                }}
                onInterventionStop={() => {
                  setInterventions([]);
                  handleStop();
                }}
                onInterventionSubmit={({ choice, reason, item }) => {
                  setInterventions((prev) => prev.filter((i) => i.id !== item.id));
                  const baseNote = choice === "reject" ? t("demo.ai.kit.rejectedNote") : t("demo.ai.kit.approvedNote");
                  const note = `${baseNote}${reason ? ` (${reason})` : ""}`;
                  window.setTimeout(() => startFreshTurn(activeId, note), 40);
                }}
                onQueueEdit={(qid) => {
                  const item = activeQueue.find((q) => q.id === qid);
                  if (item) setDraft(item.text);
                  setQueueBySession((prev) => ({
                    ...prev,
                    [activeId]: (prev[activeId] ?? []).filter((q) => q.id !== qid),
                  }));
                }}
                onQueueRemove={(qid) =>
                  setQueueBySession((prev) => ({
                    ...prev,
                    [activeId]: (prev[activeId] ?? []).filter((q) => q.id !== qid),
                  }))
                }
                onQueueSendNow={(qid) => {
                  const item = activeQueue.find((q) => q.id === qid);
                  if (!item) return;
                  setQueueBySession((prev) => ({
                    ...prev,
                    [activeId]: (prev[activeId] ?? []).filter((q) => q.id !== qid),
                  }));
                  if (activeAssistantNodeId) clearRunTimer(activeAssistantNodeId);
                  startFreshTurn(activeId, item.text, t("demo.ai.kit.queueNow"), item.files);
                }}
                onRegenerate={handleRegenerate}
                onRetry={(messageId) => handleRegenerate(messageId)}
                onSend={handleSend}
                onAlternateSend={handleAlternateSend}
                onStop={handleStop}
                onValueChange={setDraft}
                placeholder={t("demo.ai.chatKitPlaceholder")}
                queue={activeQueue.map((q) => ({ id: q.id, text: q.text, timingLabel: t("demo.ai.kit.queueTiming") }))}
                readOnly={readOnly}
                runStatus={activeRunStatus}
                starters={makeStarters(t)}
                streaming={isSessionBusy}
                subtitle={t("demo.ai.kit.subtitle")}
                suggestions={[t("demo.ai.followUpDark"), t("demo.ai.followUpPython"), t("demo.ai.followUpPaper")]}
                title={t("demo.ai.kit.studioTitle")}
                todos={activeMeta?.todos}
                value={draft}
              />
            </MotionProvider>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs text-ink-3">
          <span>{t("demo.ai.kit.tplSlots")}</span>
          <button
            type="button"
            className="rounded-field border border-line bg-surface px-2.5 py-1 text-control text-ink-2 transition-colors hover:border-accent-strong/40 hover:text-ink"
            onClick={() => setDraft(t("demo.ai.kit.tplMaterial"))}
          >
            <PromptTemplateText template={t("demo.ai.kit.tplMaterial")} />
          </button>
          <button
            type="button"
            className="rounded-field border border-line bg-surface px-2.5 py-1 text-control text-ink-2 transition-colors hover:border-accent-strong/40 hover:text-ink"
            onClick={() => setDraft(t("demo.ai.kit.tplPython"))}
          >
            <PromptTemplateText template={t("demo.ai.kit.tplPython")} />
          </button>
        </div>
        <p className="text-xs text-ink-3">{t("demo.ai.kit.footerTips")}</p>
      </DemoCard>

      <MessageEditDialog
        allowResend
        initialValue={t("demo.ai.kit.standInit")}
        onOpenChange={setStandaloneEditOpen}
        onSubmit={(next, mode) => {
          startFreshTurn(activeId, mode === "resend" ? next : next);
          return Promise.resolve();
        }}
        open={standaloneEditOpen}
      />
      <DemoCard className="mt-6 space-y-4">
        <div data-chat-primitives-gallery="" className="space-y-4">
          <p className={META}>{t("demo.ai.kit.primitivesGalleryTitle")}</p>
          <div className="space-y-5">
            <div className="space-y-3">
              <RunStatusStrip
                costLabel="$0.0241"
                live={false}
                phaseLabel={t("demo.ai.kit.toolThink")}
                stepCount={4}
                totalTokens={12840}
              />
              <ContextMeter max={128000} used={48320} />
            </div>
            <ChatToolList
              defaultOpen
              items={[
                { id: "spec-t1", label: t("demo.ai.kit.toolReadTokens"), status: "done", metric: "5 hits", ms: 180 },
                { id: "spec-t2", label: t("demo.ai.kit.toolVerifyContrast"), status: "done", ms: 120 },
              ]}
            />
            <PromptStarters
              items={[
                {
                  title: t("demo.ai.kit.starter1Title"),
                  description: t("demo.ai.kit.starter1Desc"),
                  prompt: t("demo.ai.kit.starter1Prompt"),
                },
                {
                  title: t("demo.ai.kit.starter3Title"),
                  description: t("demo.ai.kit.starter3Desc"),
                  prompt: t("demo.ai.kit.starter3Prompt"),
                },
              ]}
              onSelect={() => {}}
            />
            <ChatTodoProgress
              defaultOpen
              labels={{ label: t("demo.ai.kit.todoGroupLabel") }}
              items={[
                { id: "spec-td1", text: t("demo.ai.kit.todoPlan"), status: "completed" },
                { id: "spec-td2", text: t("demo.ai.kit.todoGather"), status: "processing" },
                { id: "spec-td3", text: t("demo.ai.kit.todoSynth"), status: "todo" },
              ]}
            />
            <ChatQueueTray
              items={[
                { id: "spec-q1", text: t("demo.ai.kit.starter2Prompt"), timingLabel: t("demo.ai.kit.queueTiming") },
              ]}
            />
            <ChatInterventionBar
              items={[
                {
                  id: "spec-iv1",
                  toolCallId: "spec-tc1",
                  title: t("demo.ai.kit.toolWeb"),
                  subtitle: t("demo.ai.kit.queueTiming"),
                  canBatchApprove: true,
                },
              ]}
            />
          </div>
        </div>
      </DemoCard>
    </div>
  );
}
