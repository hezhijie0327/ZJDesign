import { useSyncExternalStore } from "react";

import { cn } from "../../styles/index.ts";
import { getToasts, subscribeToasts } from "./toast.ts";

/** Toast stack: bottom-center paper cards, fade-up in, auto-removed after 3 s.
 *  Mount once near the app root. */
export function Toaster() {
  // SSR snapshot = the same (always empty pre-hydration) store: toasts are a
  // client-only interaction product, the server just renders nothing
  const toasts = useSyncExternalStore(subscribeToasts, getToasts, getToasts);
  if (toasts.length === 0) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-[calc(4.25rem+env(safe-area-inset-bottom))] z-110 flex flex-col items-center gap-2 px-4">
      {toasts.map((item) => (
        <div
          key={item.id}
          role="status"
          className={cn(
            "max-w-full rounded-xl border px-4 py-2 text-sm shadow-pop backdrop-blur-md",
            item.leaving ? "animate-fade-out" : "animate-fade-up",
            item.tone === "danger"
              ? "border-danger/60 bg-danger/10 text-danger"
              : item.tone === "accent"
                ? "border-accent/60 bg-surface/95 text-ink"
                : "border-line bg-surface/95 text-ink",
          )}
        >
          {item.text}
        </div>
      ))}
    </div>
  );
}
