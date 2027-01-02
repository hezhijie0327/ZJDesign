import { FileMusic, Film, Play, X } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "../atoms/Button/Button.tsx";
import { FileTypeIcon } from "../atoms/FileTypeIcon/FileTypeIcon.tsx";
import { IconButton } from "../atoms/IconButton/IconButton.tsx";
import { Meter } from "../atoms/Meter/Meter.tsx";
import { useZjT } from "../i18n/context.tsx";
import { cn } from "../styles/cn.ts";
import { ICON_TILE_SOFT, META } from "../styles/fragments.ts";
import { AttachmentThumb } from "./AttachmentThumb.tsx";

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
  /** message = full preview tiles / file rows; composer = compact chip strip above the input */
  density?: "message" | "composer";
  className?: string;
}

function UploadMeter({ progress, label }: { progress?: number; label: string }) {
  const value = Math.max(0, Math.min(100, Math.round(progress ?? 0)));
  return <Meter ariaLabel={label} max={100} trackClassName="mt-1.5 h-1 w-full bg-line" value={value} />;
}

/** ChatAttachments: the message's attachment block (images, video, audio
 *  and documents) on `Image` / `Meter` / `Button` / `IconButton` atoms —
 *  images tile on rounded-field hairline frames, files and media ride compact
 *  rows, optional onRemove adds a remove IconButton per item (indexed by
 *  original position, never O(n) indexOf), status="uploading" shows an accent
 *  meter and status="error" renders solid text-danger + border-danger on both
 *  image and file tiles. `density="composer"` renders compact horizontal chips. */
export function ChatAttachments({ items, onRemove, density = "message", className }: ChatAttachmentsProps) {
  const t = useZjT();
  if (items.length === 0) return null;
  const removeLabel = t("chat.removeAttachment");
  const uploadingLabel = t("chat.attachmentsUploading");

  const indexed = items.map((item, index) => ({ item, index }));

  const renderRemove = (item: ChatAttachment, index: number, overlay: boolean) => {
    if (!onRemove) return null;
    return (
      <IconButton
        className={cn(overlay && "absolute end-1.5 top-1.5 z-10", overlay ? "" : "shrink-0 hover:text-danger")}
        label={removeLabel}
        onClick={(event) => {
          event.stopPropagation();
          onRemove(item, index);
        }}
        size="xs"
        variant={overlay ? "glass" : "ghost"}
      >
        <X aria-hidden="true" className="size-3.5" />
      </IconButton>
    );
  };

  if (density === "composer") {
    return (
      <div className={cn("mb-1 flex flex-wrap items-center gap-1.5", className)}>
        {indexed.map(({ item, index }) => {
          const thumbSrc = item.thumbnail ?? item.src ?? item.url;
          return (
            <div
              className={cn(
                "group flex max-w-56 items-center gap-1.5 rounded-field border border-line bg-surface px-2 py-1 text-xs text-ink-2",
                item.status === "error" && "border-danger",
              )}
              key={item.id ?? `${item.name}-${index}`}
            >
              {item.type === "image" && thumbSrc ? (
                <span className="size-5 shrink-0 overflow-hidden rounded">
                  <AttachmentThumb alt={item.name} className="size-5 object-cover" src={thumbSrc} />
                </span>
              ) : item.type === "audio" ? (
                <FileMusic aria-hidden="true" className="size-3.5 shrink-0 text-accent" />
              ) : item.type === "video" ? (
                <Film aria-hidden="true" className="size-3.5 shrink-0 text-ink-3" />
              ) : (
                <FileTypeIcon name={item.name} />
              )}
              <span className="min-w-0 flex-1 truncate" title={item.name}>
                {item.name}
              </span>
              {item.status === "uploading" ? (
                <Meter
                  ariaLabel={uploadingLabel}
                  max={100}
                  trackClassName="h-1 w-8 shrink-0"
                  value={item.progress ?? 0}
                />
              ) : null}
              {item.error ? <span className="max-w-24 truncate text-danger">{item.error}</span> : null}
              {renderRemove(item, index, false)}
            </div>
          );
        })}
      </div>
    );
  }

  const images = indexed.filter(({ item }) => item.type === "image");
  const others = indexed.filter(({ item }) => item.type !== "image");

  return (
    <div className={cn("mb-1.5 space-y-1.5", className)}>
      {images.length > 0 ? (
        <div className={cn("grid gap-1.5", images.length === 1 ? "grid-cols-1" : "grid-cols-2")}>
          {images.map(({ item, index }) => {
            const src = item.thumbnail ?? item.src ?? item.url;
            const content = (
              <>
                <span
                  className={cn(
                    "relative block w-full overflow-hidden bg-surface-2",
                    images.length === 1 ? "aspect-phi" : "aspect-square",
                  )}
                >
                  <AttachmentThumb alt={item.name} className="size-full object-cover" src={src} />
                  {item.status === "uploading" ? (
                    <span className="absolute inset-x-0 top-0 block bg-surface px-2 pt-1.5 pb-1">
                      <UploadMeter label={uploadingLabel} progress={item.progress} />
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
              </>
            );
            return (
              <div
                className={cn(
                  "group relative overflow-hidden rounded-field border border-line bg-surface",
                  item.status === "error" && "border-danger",
                )}
                key={item.id ?? `${item.name}-img-${index}`}
              >
                {item.onClick ? (
                  <Button className="block w-full text-start" onClick={item.onClick} variant="bare">
                    {content}
                  </Button>
                ) : (
                  <div className="block w-full text-start">{content}</div>
                )}
                {item.status === "error" && item.error ? (
                  <span className="block bg-surface px-2.5 py-1 text-xs text-danger">{item.error}</span>
                ) : null}
                {renderRemove(item, index, true)}
              </div>
            );
          })}
        </div>
      ) : null}
      {others.map(({ item, index }) => {
        const icon =
          item.type === "video" ? (
            <Film aria-hidden="true" className="size-5 shrink-0 text-ink-3" />
          ) : item.type === "audio" ? (
            <span aria-hidden="true" className={cn(ICON_TILE_SOFT, "size-7")}>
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
              {item.status === "uploading" ? <UploadMeter label={uploadingLabel} progress={item.progress} /> : null}
              {item.error ? <span className="mt-0.5 block text-xs text-danger">{item.error}</span> : null}
            </span>
            {item.type === "audio" ? <FileMusic aria-hidden="true" className="size-4 shrink-0 text-ink-3" /> : null}
          </>
        );
        return (
          <div
            className={cn(
              "flex w-full items-center gap-2 rounded-field border border-line bg-surface px-3 py-2 transition-colors dur-fast ease-standard",
              item.onClick && "hover:border-accent-strong/40",
              item.status === "error" && "border-danger",
            )}
            key={item.id ?? `${item.name}-file-${index}`}
          >
            {item.onClick ? (
              <Button
                className="flex min-w-0 flex-1 items-center gap-2.5 text-left transition-colors dur-fast ease-standard hover:text-accent"
                onClick={item.onClick}
                variant="bare"
              >
                {body}
              </Button>
            ) : (
              <div className="flex min-w-0 flex-1 items-center gap-2.5">{body}</div>
            )}
            {renderRemove(item, index, false)}
          </div>
        );
      })}
    </div>
  );
}
