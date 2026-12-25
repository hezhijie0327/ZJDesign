import { CircleAlert, CircleCheck, Info, TriangleAlert } from "lucide-react";
import { useSyncExternalStore } from "react";

import { cn } from "../../styles/cn.ts";
import { GLASS_STRONG } from "../../styles/fragments.ts";
import { getToasts, subscribeToasts } from "./toast.ts";
import type { ToastItem } from "./types.ts";

const TONE_DISC: Record<ToastItem["tone"], string> = {
  ok: "bg-ok-soft text-ok",
  danger: "bg-danger-soft text-danger",
  warning: "bg-warning-soft text-warning",
  accent: "bg-accent-soft text-accent",
};

const TONE_ICON: Record<ToastItem["tone"], typeof Info> = {
  ok: CircleCheck,
  danger: CircleAlert,
  warning: TriangleAlert,
  accent: Info,
};

/** Toast stack: bottom-center strong-glass cards (`z-110`) with a solid
 *  soft-tone status disc, `glass-in` entrance and `glass-out` exit before
 *  the bus unmounts them (auto-removed after 3 s, danger/warning after 6 s).
 *  Mount once near the app root. */
export function Toaster() {
  // SSR snapshot = the same (always empty pre-hydration) store: toasts are a
  // client-only interaction product, the server just renders nothing
  const toasts = useSyncExternalStore(subscribeToasts, getToasts, getToasts);
  if (toasts.length === 0) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-[calc(4.25rem+env(safe-area-inset-bottom))] z-110 flex flex-col items-center gap-2 px-4">
      {toasts.map((item) => {
        const Icon = TONE_ICON[item.tone] ?? Info;
        return (
          <div
            key={item.id}
            role="status"
            inert={item.leaving || undefined}
            className={cn(
              GLASS_STRONG,
              "flex w-auto max-w-md items-center gap-3 rounded-menu px-3.5 py-2.5 text-sm text-ink",
              item.leaving ? "pointer-events-none animate-glass-out" : "animate-glass-in",
            )}
            style={{ "--glass-in-x": "0px", "--glass-in-y": "0.5rem" } as React.CSSProperties}
          >
            <span
              aria-hidden="true"
              className={cn("grid size-7 shrink-0 place-items-center rounded-full", TONE_DISC[item.tone])}
            >
              <Icon className="size-4" />
            </span>
            <span className="min-w-0 break-words">{item.text}</span>
          </div>
        );
      })}
    </div>
  );
}
