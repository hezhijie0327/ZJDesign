// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/**
 * The family wire stream (pure transport, zero deps): POST JSON in /
 * NDJSON out — one JSON object per line, the trailing line emitted even
 * without a newline, bad lines skipped (protocol lines always come from a
 * closed-set encoder). onResponse fires as soon as the headers land so the
 * caller can grab reconnect handles (e.g. the x-run-id header) early.
 *
 * Event shape stays neutral: `{ e, seq?, ts?, payload? }` — the closed alphabet
 * lives server-side; consumers dispatch rendering on `e`.
 */

/** The family wire event: neutral shape over the NDJSON line protocol. */
export interface WireEventLike {
  e: string;
  seq?: number;
  ts?: number;
  payload?: Record<string, unknown>;
  [key: string]: unknown;
}

/** A wire stream that never delivered headers (network failure) or died
 *  on a non-2xx response. */
export class WireStreamError extends Error {
  readonly status: number;

  constructor(status: number, detail = "") {
    super(detail ? `HTTP ${status}: ${detail}` : `HTTP ${status}`);
    this.name = "WireStreamError";
    this.status = status;
  }
}

export interface WireStreamInit {
  body?: unknown;
  signal?: AbortSignal;
  /** Fires once when the response headers land (read reconnect handles here) */
  onResponse?: (response: Response) => void;
  onEvent: (event: WireEventLike) => void;
}

/** POST JSON in / NDJSON out (the ZJStudio/ZJSearch family transport).
 *  Resolves once the stream closes; throws WireStreamError on !ok. */
export async function openWireStream(url: string, init: WireStreamInit): Promise<void> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(init.body ?? {}),
    signal: init.signal,
  });
  if (!res.ok) {
    let detail = "";
    try {
      detail = (await res.text()).replace(/\s+/g, " ").trim().slice(0, 240);
    } catch {
      // unreadable body → empty detail
    }
    throw new WireStreamError(res.status, detail);
  }
  init.onResponse?.(res);
  if (!res.body) return;
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  const emit = (line: string) => {
    const text = line.trim();
    if (!text.startsWith("{")) return;
    try {
      init.onEvent(JSON.parse(text) as WireEventLike);
    } catch {
      // skip bad lines (protocol lines always come from the closed-set encode)
    }
  };
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    let newline = buffer.indexOf("\n");
    while (newline >= 0) {
      emit(buffer.slice(0, newline));
      buffer = buffer.slice(newline + 1);
      newline = buffer.indexOf("\n");
    }
  }
  if (buffer.trim()) emit(buffer);
}
