import { FileMusic, FileText, Film, Play } from "lucide-react";
import type { ReactNode } from "react";

import { FileTypeIcon } from "../components/Favicon/index.ts";
import { cn, META, TILE_ACTION_DARK } from "../styles/index.ts";

export interface ChatAttachment {
  type: "image" | "video" | "audio" | "file";
  /** Display name (the file name, or the image alt) */
  name: string;
  /** Media source (image/video poster; required for image/video) */
  src?: string;
  /** Meta line for audio/file (duration, filesize) */
  meta?: ReactNode;
  /** Click (open the lightbox / player / download) */
  onClick?: () => void;
}

export interface ChatAttachmentsProps {
  items: readonly ChatAttachment[];
  className?: string;
}

/** ChatAttachments: the message's attachment block (images, video, audio
 *  and documents riding a bubble) — images tile, video keeps a poster
 *  frame with the play disc, audio a play row, files a document row with
 *  the extension-keyed icon. Place it INSIDE the Bubble, before the text
 *  (lobe's ChatItem attachment zone). */
export function ChatAttachments({ items, className }: ChatAttachmentsProps) {
  if (items.length === 0) return null;
  const images = items.filter((item) => item.type === "image");
  const others = items.filter((item) => item.type !== "image");
  return (
    <div className={cn("mb-1.5 space-y-1.5", className)}>
      {images.length > 0 ? (
        <div className={cn("grid gap-1.5", images.length === 1 ? "grid-cols-1" : "grid-cols-2")}>
          {images.map((item, i) => (
            <button
              className={cn(
                "group relative overflow-hidden rounded-lg border border-line",
                images.length === 1 ? "aspect-video" : "aspect-square",
              )}
              key={`${item.name}-${i}`}
              onClick={item.onClick}
              type="button"
            >
              {item.src ? <img alt={item.name} className="size-full object-cover" src={item.src} /> : null}
              <span
                className={cn(META, "absolute inset-x-0 bottom-0 truncate bg-black/55 px-2 py-1 text-start text-white")}
              >
                {item.name}
              </span>
            </button>
          ))}
        </div>
      ) : null}
      {others.map((item, i) => {
        if (item.type === "video") {
          return (
            <button
              className="group relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-lg border border-line bg-surface-2"
              key={`${item.name}-v-${i}`}
              onClick={item.onClick}
              type="button"
            >
              {item.src ? (
                <img alt={item.name} className="size-full object-cover" src={item.src} />
              ) : (
                <Film aria-hidden="true" className="size-8 text-ink-3" />
              )}
              <span className={cn(TILE_ACTION_DARK, "absolute size-10 opacity-90 group-hover:scale-105")}>
                <Play className="size-5 fill-current" />
              </span>
              <span
                className={cn(META, "absolute inset-x-0 bottom-0 truncate bg-black/55 px-2 py-1 text-start text-white")}
              >
                {item.name}
                {item.meta ? ` · ${item.meta}` : ""}
              </span>
            </button>
          );
        }
        if (item.type === "audio") {
          return (
            <button
              className="flex w-full items-center gap-2.5 rounded-lg border border-line bg-surface-2/60 px-3 py-2 text-left transition-colors hover:bg-surface-2"
              key={`${item.name}-a-${i}`}
              onClick={item.onClick}
              type="button"
            >
              <span
                aria-hidden="true"
                className="grid size-7 shrink-0 place-items-center rounded-full bg-accent-strong text-accent-contrast"
              >
                <Play className="size-3.5 fill-current" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[13px] text-ink">{item.name}</span>
                {item.meta ? <span className={cn(META, "block")}>{item.meta}</span> : null}
              </span>
              <FileMusic aria-hidden="true" className="size-4 shrink-0 text-ink-3" />
            </button>
          );
        }
        return (
          <button
            className="flex w-full items-center gap-2.5 rounded-lg border border-line bg-surface-2/60 px-3 py-2 text-left transition-colors hover:bg-surface-2"
            key={`${item.name}-f-${i}`}
            onClick={item.onClick}
            type="button"
          >
            <FileTypeIcon name={item.name} />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[13px] text-ink">{item.name}</span>
              {item.meta ? <span className={cn(META, "block")}>{item.meta}</span> : null}
            </span>
            <FileText aria-hidden="true" className="size-4 shrink-0 text-ink-3" />
          </button>
        );
      })}
    </div>
  );
}
