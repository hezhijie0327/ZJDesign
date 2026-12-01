import { useCallback, useEffect, useRef, useState } from "react";

export type CopyValue = string | (() => string | Promise<string>);

/** Write to the clipboard, resolving async getters (a markdown fetch, a
 *  computed export). Throws on failure — the caller owns the feedback. */
export async function copyText(value: CopyValue): Promise<void> {
  const text = typeof value === "function" ? await value() : value;
  await navigator.clipboard.writeText(text);
}

export interface UseCopyResult {
  /** True during the success-feedback window */
  copied: boolean;
  /** Copy a string (or an async/computed getter) */
  copy: (value: CopyValue) => Promise<boolean>;
}

/** The shared copy hook (the ZJBlog CopyMarkdownButton contract,
 *  family-wide): writes through copyText, flips `copied` for the feedback
 *  window, and keeps consecutive clicks honest by resetting the timer. */
export function useCopy(feedbackMs = 1600): UseCopyResult {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = useCallback(
    async (value: CopyValue): Promise<boolean> => {
      try {
        await copyText(value);
        setCopied(true);
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => setCopied(false), feedbackMs);
        return true;
      } catch {
        // clipboard unavailable (insecure context / denied permission)
        return false;
      }
    },
    [feedbackMs],
  );

  return { copied, copy };
}
