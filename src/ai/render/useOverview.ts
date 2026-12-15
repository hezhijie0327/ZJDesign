// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { useEffect, useRef, useState } from "react";
import { aiHost, newThreadId } from "../host.ts";
import { fetchStream } from "../http.ts";
import { aiRoutes } from "../routes.ts";
import type { AiCapability } from "../types.ts";
import { extractRunMeta, splitAnswerStream } from "./aiOverview.ts";

export type OverviewPhase = "idle" | "streaming" | "done" | "error";

export interface OverviewStep {
  id: number;
  tool: string;
  label: string;
  status: string;
}

export type OverviewSourceSeed = { n: number; url: string; title: string };

export interface OverviewState {
  phase: OverviewPhase;
  query: string;
  text: string;
  open: boolean;
  error: string | null;
  threadId: string;
  steps: OverviewStep[];
  start: (q: string, context: string, images?: string[], sources?: OverviewSourceSeed[]) => void;
  toggle: (q: string, context: string, images?: string[], sources?: OverviewSourceSeed[]) => void;
  regenerate: () => void;
  reset: () => void;
}
/** ResultsPage-level state: the trigger chip lives in the results meta row,
    the card at the top of the answers area — one hook owns the stream so
    both stay in sync.  Same abort discipline everywhere: the controller is
    captured at start, aborted on unmount / re-ask / collapse, and every
    settled callback re-checks the signal. */
export function useOverview(capability: AiCapability | undefined, lang: string): OverviewState {
  const [phase, setPhase] = useState<OverviewPhase>("idle");
  const [text, setText] = useState("");
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [threadId, setThreadId] = useState("");
  const [steps, setSteps] = useState<OverviewStep[]>([]);
  const abortRef = useRef<AbortController | null>(null);
  /** the stream reached its settle: the late tail (the extractor's tags)
      still has to drain, so an unmount after this point must NOT abort --
      the tail is what tags the stored run (the tag graph's pipeline). */
  const settledRef = useRef(false);
  const lastAskRef = useRef<{ context: string; images: string[]; q: string; sources: OverviewSourceSeed[] } | null>(
    null,
  );

  useEffect(
    () => () => {
      if (!settledRef.current) {
        abortRef.current?.abort();
      }
    },
    [],
  );

  const start = (q: string, context: string, images: string[] = [], sources: OverviewSourceSeed[] = []) => {
    if (!capability) {
      return;
    }
    abortRef.current?.abort();
    settledRef.current = false;
    lastAskRef.current = { context, images, q, sources };
    const controller = new AbortController();
    abortRef.current = controller;
    // THE OVERVIEW IS A RUN: it rides the search route's "overview" tier
    // and records like one -- run row + evt log in the browser store, so
    // the thread page resumes the conversation and a follow-up is the
    // native run 2 (the sessionStorage hand-off carries the thread id).
    const tid = newThreadId();
    setThreadId(tid);
    setPhase("streaming");
    setText("");
    setSteps([]);
    setError(null);
    setOpen(true);
    const runId = `${tid}:1`;
    const startedAt = Date.now();
    aiHost()?.startRun(tid, { runNo: 1, q, mode: "overview", startedAt });
    aiHost()?.appendRunEvents(runId, [{ e: "client.start", q, runNo: 1, mode: "overview", startedAt }]);
    let accumulated = "";
    let thinkOpen = false;
    let lineBuffer = "";
    let meta: { finish: string | null; model: string | null; usage: unknown } = {
      finish: null,
      model: null,
      usage: null,
    };
    let runTags: string[] = [];
    // THE RECORDING IS THE SETTLE'S, not the stream end's: the overview's
    // late tail (the extractor's tags) can trail the settle by many
    // seconds, and the follow-up hop unmounts the card right after the
    // settle -- recording only at stream end lost the run AND its tags
    // from the knowledge base (the tag graph never saw overview entries).
    // Record at the settle, then re-record (idempotent upsert) as the
    // tags land.
    let settled = false;
    let settleStatus: "done" | "error" = "done";
    let settleError: string | null = null;
    const record = () => {
      // the recorded answer must NOT carry the wire sentinel: every
      // downstream surface (thread page, knowledge inspector, listings)
      // reads this field raw, and only the live card ever ran
      // extractRunMeta
      const { text: bare } = extractRunMeta(accumulated);
      const { answer } = splitAnswerStream(bare);
      aiHost()?.settleRun(tid, {
        runNo: 1,
        q,
        status: settleStatus,
        mode: "overview",
        error: settleError,
        answer,
        startedAt,
        endedAt: Date.now(),
        finish: meta.finish,
        model: meta.model,
        usage: meta.usage,
        sources: sources.map((source) => ({ n: source.n, url: source.url, title: source.title })),
        tags: runTags,
      });
    };
    const consume = (line: string) => {
      if (!line) {
        return;
      }
      let event: Record<string, unknown>;
      try {
        event = JSON.parse(line) as Record<string, unknown>;
      } catch {
        return;
      }
      aiHost()?.appendRunEvents(runId, [event]);
      const kind = event.e;
      if (kind === "think") {
        if (!thinkOpen) {
          accumulated += "<think>";
          thinkOpen = true;
        }
        accumulated += String(event.t ?? "");
      } else if (kind === "answer") {
        if (thinkOpen) {
          accumulated += "</think>";
          thinkOpen = false;
        }
        accumulated += String(event.t ?? "");
      } else if (kind === "settle") {
        if (thinkOpen) {
          accumulated += "</think>";
          thinkOpen = false;
        }
        meta = {
          finish: (event.finish as string | null) ?? null,
          model: (event.model as string | null) ?? null,
          usage: event.usage ?? null,
        };
        accumulated += `\n<<<zjs-meta:${JSON.stringify(meta)}>>>`;
        settleStatus = String(event.status ?? "done") === "error" ? "error" : "done";
        settleError = typeof event.halt === "string" && event.halt ? event.halt : null;
        settled = true;
        settledRef.current = true;
        // the run enters the knowledge base HERE -- the answer is complete
        // and the tail's tags only update the stored row from now on
        record();
        // THE SETTLE IS THE CARD'S TERMINAL STATE (the AI search fold's
        // rule): the answer is complete here -- the stream's late tail
        // (title pass / related fallback / memory extraction) is
        // recording work that holds the connection open for seconds
        // more, and riding it left the finished card stuck in the
        // streaming shape.  The tail keeps draining below (tags land
        // in runTags for the recording); only the UI state moves early.
        if (!controller.signal.aborted) {
          setText(accumulated);
          setPhase("done");
        }
      } else if (kind === "tags") {
        runTags = ((event.items as unknown[]) ?? []).map((tag) => String(tag)).filter(Boolean);
        // the extractor's tags trail the settle: fold them into the stored
        // run (idempotent upsert) so the tag graph sees the overview entry
        if (settled) {
          record();
        }
      } else if (kind === "calls") {
        const items = (event.items as Array<Record<string, unknown>>) ?? [];
        setSteps((prev) => [
          ...prev,
          ...items.map((item) => ({
            id: Number(item.id) || 0,
            tool: String(item.tool ?? ""),
            label: String(item.url || item.q || item.tool || ""),
            status: "pending",
          })),
        ]);
      } else if (kind === "call") {
        const callId = Number(event.call) || 0;
        const status = String(event.status ?? "ok");
        setSteps((prev) => prev.map((step) => (step.id === callId ? { ...step, status } : step)));
      }
    };
    void fetchStream(
      aiRoutes().ask,
      {
        clarify_state: "skipped",
        context,
        images,
        lang,
        mode: "overview",
        q,
        sources,
        thread: tid,
        tk: capability.tk,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      },
      (chunk) => {
        lineBuffer += chunk;
        const lines = lineBuffer.split("\n");
        lineBuffer = lines.pop() ?? "";
        for (const line of lines) {
          consume(line);
        }
        if (!controller.signal.aborted) {
          setText(accumulated);
        }
      },
      controller.signal,
    )
      .then(() => {
        consume(lineBuffer);
        if (!controller.signal.aborted) {
          setText(accumulated);
          setPhase("done");
        }
        // the settle already recorded; this upsert folds in a tags event
        // that landed without its own record, and guarantees a stream that
        // ended without a settle still reaches the knowledge base
        record();
      })
      .catch((err: unknown) => {
        if (!controller.signal.aborted) {
          const message = err instanceof Error ? err.message : String(err);
          setError(message);
          setPhase(accumulated ? "done" : "error");
          // a death AFTER the settle is the late tail's: the run COMPLETED
          // -- never demote its stored status (the AI fold's same rule)
          if (!settled) {
            settleStatus = "error";
            settleError = message;
          }
          record();
        }
      });
  };

  const regenerate = () => {
    const last = lastAskRef.current;
    if (last && phase !== "streaming") {
      start(last.q, last.context, last.images, last.sources);
    }
  };

  const toggle = (q: string, context: string, images?: string[], sources?: OverviewSourceSeed[]) => {
    if (phase === "idle" || phase === "error") {
      start(q, context, images, sources);
      return;
    }
    if (phase === "streaming") {
      // collapse mid-stream: keep what already arrived as the settled
      // content — re-opening shows it without a refetch.  Stopping before
      // the first byte is a user stop, not an error: reset the entry.
      abortRef.current?.abort();
      setPhase(text ? "done" : "idle");
      setOpen((prev) => !prev);
      return;
    }
    setOpen((prev) => !prev);
  };

  const reset = () => {
    abortRef.current?.abort();
    lastAskRef.current = null;
    setPhase("idle");
    setText("");
    setSteps([]);
    setError(null);
    setOpen(false);
  };

  return {
    error,
    open,
    phase,
    query: lastAskRef.current?.q ?? "",
    start,
    steps,
    text,
    threadId,
    toggle,
    regenerate,
    reset,
  };
}
