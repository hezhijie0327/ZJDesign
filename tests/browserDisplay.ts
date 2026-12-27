import { type ChildProcess, spawn } from "node:child_process";
import type { Readable } from "node:stream";

export interface BrowserDisplay {
  /** X11 display string (e.g. ":99") when a private Xvfb is running, else null. */
  display: string | null;
  stop(): Promise<void>;
}

/**
 * Gives a real-browser test file its own private X server on Linux CI.
 * Linux headless Chrome without an X display reports `hover: none` / `pointer: none`,
 * and concurrent Chrome windows sharing one Xvfb display without a window manager steal
 * X11 input focus from each other (breaking `focus()` / `:focus-visible` checks).
 * On macOS (and Linux hosts without Xvfb) returns `display: null` so callers stay headless.
 */
export function startBrowserDisplay(): Promise<BrowserDisplay> {
  if (process.platform !== "linux") return Promise.resolve({ display: null, stop: () => Promise.resolve() });

  return new Promise<BrowserDisplay>((resolve) => {
    let child: ChildProcess;
    try {
      child = spawn("Xvfb", ["-displayfd", "3", "-screen", "0", "1920x1080x24", "-nolisten", "tcp", "-ac"], {
        stdio: ["ignore", "ignore", "ignore", "pipe"],
      });
    } catch {
      resolve({ display: null, stop: () => Promise.resolve() });
      return;
    }

    const pipe = child.stdio[3] as Readable | undefined;
    let settled = false;
    const fallback = () => {
      if (settled) return;
      settled = true;
      try {
        child.kill("SIGKILL");
      } catch {
        // already exited
      }
      resolve({ display: null, stop: () => Promise.resolve() });
    };
    const timer = setTimeout(fallback, 10000);

    const finish = (display: string) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve({
        display,
        stop: () =>
          new Promise<void>((done) => {
            if (child.exitCode !== null || child.signalCode !== null) {
              done();
              return;
            }
            const doneTimer = setTimeout(() => {
              try {
                child.kill("SIGKILL");
              } catch {
                // already exited
              }
              done();
            }, 4000);
            child.once("exit", () => {
              clearTimeout(doneTimer);
              done();
            });
            child.kill("SIGTERM");
          }),
      });
    };

    if (!pipe) {
      clearTimeout(timer);
      fallback();
      return;
    }
    let buf = "";
    pipe.setEncoding("utf8");
    pipe.on("data", (chunk: string) => {
      buf += chunk;
      const num = buf.trim();
      if (/^\d+$/.test(num)) finish(`:${num}`);
    });
    child.on("error", () => {
      clearTimeout(timer);
      fallback();
    });
    child.on("exit", () => {
      clearTimeout(timer);
      fallback();
    });
  });
}
