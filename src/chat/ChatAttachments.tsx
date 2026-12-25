import { FileMusic, Film, Play, X } from "lucide-react";
import type { ReactNode } from "react";

import { FileTypeIcon } from "../atoms/Favicon/FileTypeIcon.tsx";
import { IconButton } from "../atoms/IconButton/index.ts";
import { useZjT } from "../i18n/index.ts";
import { cn, META } from "../styles/index.ts";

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
  /** optional stable id (used as React key when present) */
  id?: string;
  /** optional download / media URL fallback when src is absent */
  url?: string;
  /** byte size hint (metadata passthrough for hosts) */
  size?: number;
  /** optional image thumbnail source override */
  thumbnail?: string;
  /** upload lifecycle — drives the progress meter / error face */
  status?: "uploading" | "error";
  /** upload progress 0–100 (shown while status is "uploading") */
  progress?: number;
  /** failure message rendered in solid text-danger */
  error?: string;
}

export interface ChatAttachmentsProps {
  items: readonly ChatAttachment[];
  /** when provided, each attachment shows a remove IconButton */
  onRemove?: (item: ChatAttachment, index: number) => void;
  className?: string;
}

function UploadMeter({ progress }: { progress?: number }) {
  const value = Math.max(0, Math.min(100, Math.round(progress ?? 0)));
  return (
    <div
      aria-valuemax={100}
      aria-valuemin={0}
      aria-valuenow={value}
      className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-line"
      role="progressbar"
    >
      <span
        className="block h-full rounded-full bg-accent-strong transition-[width] dur-base"
        style={{ width: `${value}%` }}
      />
    </div>
  );
}

/** ChatAttachments: the message's attachment block (images, video, audio
 *  and documents) — images tile on rounded-field hairline frames, video
 *  keeps a poster frame with the play disc, audio a play row, files a
 *  document row with the extension-keyed icon. Optional onRemove adds a
 *  remove IconButton per item (composer chip strips); status="uploading"
 *  shows an accent-strong meter and status="error" uses solid text-danger. */
export function ChatAttachments({ items, onRemove, className }: ChatAttachmentsProps) {
  const t = useZjT();
  if (items.length === 0) return null;
  const removeLabel = t("chat.removeAttachment");

  const renderRemove = (item: ChatAttachment, overlay: boolean) => {
    if (!onRemove) return null;
    const originalIndex = items.indexOf(item);
    return (
      <IconButton
        className={cn(
          "bg-surface text-ink-2 hover:text-danger",
          overlay && "absolute end-1.5 top-1.5 z-10 shadow-card",
        )}
        label={removeLabel}
        size="sm"
        onClick={() => onRemove(item, originalIndex)}
      >
        <X aria-hidden="true" className="size-3.5" />
      </IconButton>
    );
  };

  const images = items.filter((item) => item.type === "image");
  const others = items.filter((item) => item.type !== "image");

  return (
    <div className={cn("mb-1.5 space-y-1.5", className)}>
      {images.length > 0 ? (
        <div className={cn("grid gap-1.5", images.length === 1 ? "grid-cols-1" : "grid-cols-2")}>
          {images.map((item, i) => {
            const src = item.thumbnail ?? item.src ?? item.url;
            return (
              <div
                className="group relative overflow-hidden rounded-field border border-line bg-surface"
                key={item.id ?? `${item.name}-img-${i}`}
              >
                <button className="block w-full text-start" onClick={item.onClick} type="button">
                  <span
                    className={cn(
                      "relative block w-full overflow-hidden bg-surface-2",
                      images.length === 1 ? "aspect-phi" : "aspect-square",
                    )}
                  >
                    {src ? <img alt={item.name} className="size-full object-cover" src={src} /> : null}
                    {item.status === "uploading" ? (
                      <span className="absolute inset-x-0 top-0 block bg-surface px-2 pt-1.5 pb-1">
                        <UploadMeter progress={item.progress} />
                      </span>
                    ) : null}
                  </span>
                  <span
                    className={cn(
                      META,
                      "block truncate border-t border-line/60 bg-surface px-2.5 py-1.5 text-start text-ink-2",
                    )}
                  >
                    {item.name}
                  </span>
                </button>
                {renderRemove(item, true)}
              </div>
            );
          })}
        </div>
      ) : null}
      {others.map((item, i) => {
        const icon =
          item.type === "video" ? (
            <Film aria-hidden="true" className="size-5 shrink-0 text-ink-3" />
          ) : item.type === "audio" ? (
            <span
              aria-hidden="true"
              className="grid size-7 shrink-0 place-items-center rounded-full bg-accent-strong text-accent-contrast"
            >
              <Play className="size-3.5 fill-current" />
            </span>
          ) : (
            <FileTypeIcon name={item.name} />
          );
        const body = (
          <>
            {icon}
            <span className="min-w-0 flex-1">
              <span className="block truncate text-control text-ink">{item.name}</span>
              {item.meta ? <span className={cn(META, "block")}>{item.meta}</span> : null}
              {item.status === "uploading" ? <UploadMeter progress={item.progress} /> : null}
              {item.error ? <span className="mt-0.5 block text-xs text-danger">{item.error}</span> : null}
            </span>
            {item.type === "audio" ? <FileMusic aria-hidden="true" className="size-4 shrink-0 text-ink-3" /> : null}
          </>
        );
        return (
          <div
            className={cn(
              "flex w-full items-center gap-2 rounded-field border border-line bg-surface px-3 py-2 transition-colors dur-fast",
              item.onClick && "hover:border-accent-strong/40",
              item.status === "error" && "border-danger",
            )}
            key={item.id ?? `${item.name}-file-${i}`}
          >
            {item.onClick ? (
              <button
                className="flex min-w-0 flex-1 items-center gap-2.5 text-left transition-colors hover:text-accent"
                onClick={item.onClick}
                type="button"
              >
                {body}
              </button>
            ) : (
              <div className="flex min-w-0 flex-1 items-center gap-2.5">{body}</div>
            )}
            {renderRemove(item, false)}
          </div>
        );
      })}
    </div>
  );
}
