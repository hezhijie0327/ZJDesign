import type { ReactNode } from "react";

import type { RunUsageExtraMetric } from "../matter/UsageFooter/UsageFooter.tsx";
import type { ChatAttachment } from "./ChatAttachments.tsx";
import type { ChatToolItem } from "./ChatToolList.tsx";

/** Citation source referenced by inline [n] markers and the source summary. */
export interface ChatConversationCitation {
  n?: number;
  title: string;
  url?: string;
  /** Site label override; derived from url hostname or title when omitted */
  domain?: string;
  /** Host-supplied favicon URL (never fetched from third-party icon CDNs implicitly) */
  favicon?: string;
  /** Excerpt preview shown in the hover card */
  snippet?: string;
  /** 1-based page number for document sources */
  page?: number;
}

/** Controlled sibling-version cursor (`index` is 0-based, count >= 1). */
export interface ChatBranchInfo {
  /** 0-based active sibling index */
  index: number;
  /** Total sibling versions */
  count: number;
}

/** Ordered content part of an assistant turn (process + answer + deliverables). */
export type ChatBlock =
  | {
      id: string;
      kind: "reasoning";
      text: string;
      streaming?: boolean;
      duration?: string;
      startedAt?: number;
      endedAt?: number;
    }
  | {
      id: string;
      kind: "text";
      text: string;
      /** narration = short tool prelude; answer = substantive prose */
      tone?: "answer" | "narration";
      /** explicit live segment flag overriding the position heuristic */
      streaming?: boolean;
    }
  | {
      id: string;
      kind: "tools";
      tools: readonly ChatToolItem[];
      title?: string;
    }
  | {
      id: string;
      kind: "images" | "files";
      attachments: readonly ChatAttachment[];
    }
  | {
      id: string;
      kind: "custom";
      node: ReactNode;
      /** Deliverables stay outside the process fold */
      deliverable?: boolean;
    };

/** Aggregate timing/step metadata for the collapsed process header. */
export interface ChatProcessSummary {
  stepCount?: number;
  duration?: string;
}

export interface ChatMessageUsage {
  inputTokens?: number;
  outputTokens?: number;
  tokensPerSecond?: number;
  cachedTokens?: number;
  cacheHitPercent?: number;
  reasoningTokens?: number;
  costLabel?: string;
  extraMetrics?: readonly RunUsageExtraMetric[];
}

export interface ChatConversationMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  reasoning?: string;
  reasoningDuration?: string;
  /** true while reasoning deltas are still landing (inferred when omitted) */
  reasoningStreaming?: boolean;
  reasoningStartedAt?: number;
  reasoningEndedAt?: number;
  streaming?: boolean;
  /** present (even "") marks a partial / interrupted answer; user-stopped runs can set interrupted */
  error?: string;
  /** explicit user-stopped quiet state (distinct from an error banner) */
  interrupted?: boolean;
  edited?: boolean;
  createdAt?: string | number;
  name?: string;
  avatar?: ReactNode;
  model?: string;
  /** right/beside usage meta in the footer row (custom node, e.g. token breakdown popover) */
  footerMeta?: ReactNode;
  /** settled token usage stats rendered in a UsageFooter once the run finishes (never mid-stream) */
  usage?: ChatMessageUsage;
  attachments?: ChatAttachment[];
  tools?: ChatToolItem[];
  citations?: ChatConversationCitation[];
  /** optional controlled feedback value (falls back to internal state) */
  feedback?: "up" | "down" | null;
  /** ordered content blocks (when present, replaces the fixed reasoning→tools→content layout) */
  blocks?: readonly ChatBlock[];
  processSummary?: ChatProcessSummary;
  /** sibling version cursor (0-based index + total count) */
  branch?: ChatBranchInfo;
}

export interface ChatConversationLabels {
  copy?: string;
  print?: string;
  regenerate?: string;
  edit?: string;
  save?: string;
  cancelEdit?: string;
  like?: string;
  dislike?: string;
  retry?: string;
  partialError?: string;
  citations?: string;
  readOnly?: string;
  continueResponse?: string;
  deleteMessage?: string;
  saveAsCopy?: string;
  saveAndResend?: string;
  interrupted?: string;
}
