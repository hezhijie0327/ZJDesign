import { ArrowUp, CornerDownRight, Pencil, Trash2 } from "lucide-react";

import { IconButton } from "../../atoms/IconButton/index.ts";
import { Spinner } from "../../atoms/Spinner/index.ts";
import { useZjT } from "../../i18n/index.ts";
import { CHAT_TRAY, CHAT_TRAY_STACKED, cn } from "../../styles/index.ts";

export interface ChatQueueTrayAttachment {
  id?: string;
  name: string;
  src?: string;
  url?: string;
  thumbnail?: string;
  uploading?: boolean;
  error?: boolean;
}

export interface ChatQueueTrayItem {
  id: string;
  text: string;
  attachments?: readonly ChatQueueTrayAttachment[];
  /** Host-computed timing hint (for example "merges at the next step") */
  timingLabel?: string;
  status?: "queued" | "sending" | "error";
  error?: string;
}

export interface ChatQueueTrayLabels {
  label?: string;
  sendNow?: string;
  edit?: string;
  remove?: string;
  sending?: string;
  failed?: string;
}

export interface ChatQueueTrayProps {
  items: readonly ChatQueueTrayItem[];
  /** Rows currently being recalled or sent immediately (row actions go busy + disabled) */
  pendingIds?: readonly string[];
  onSendNow?: (id: string) => void;
  onEdit?: (id: string) => void;
  onRemove?: (id: string) => void;
  readOnly?: boolean;
  /** Another paper tray sits flush above this one, so square off the top corners */
  attachedTop?: boolean;
  labels?: ChatQueueTrayLabels;
  className?: string;
}

const IMAGE_EXT = /\.(?:avif|bmp|gif|jpe?g|png|svg|webp)(?:$|\?)/i;

function attachmentThumbSrc(att: ChatQueueTrayAttachment): string | undefined {
  if (att.thumbnail) return att.thumbnail;
  const candidate = att.src || att.url;
  if (!candidate) return undefined;
  if (candidate.startsWith("data:image/") || IMAGE_EXT.test(candidate) || IMAGE_EXT.test(att.name)) {
    return candidate;
  }
  return undefined;
}

/** Queued / steering message tray: an opaque paper drawer docked onto the
 *  composer's top edge. Rows stay compact on paper ink; per-row actions are
 *  send-now, edit and remove, suppressed entirely in readOnly mode. */
export function ChatQueueTray({
  items,
  pendingIds,
  onSendNow,
  onEdit,
  onRemove,
  readOnly = false,
  attachedTop = false,
  labels,
  className,
}: ChatQueueTrayProps) {
  const t = useZjT();
  if (items.length === 0) return null;

  const sendNowLabel = labels?.sendNow ?? t("chat.queueSendNow");
  const editLabel = labels?.edit ?? t("chat.queueEdit");
  const removeLabel = labels?.remove ?? t("chat.queueRemove");
  const sendingLabel = labels?.sending ?? t("chat.queueSending");
  const failedLabel = labels?.failed ?? t("chat.queueFailed");

  return (
    <div
      aria-label={labels?.label ?? t("chat.queueLabel")}
      className={cn(
        CHAT_TRAY,
        attachedTop && CHAT_TRAY_STACKED,
        "max-h-[25vh] overflow-y-auto overscroll-contain px-2.5 py-1.5",
        className,
      )}
      role="group"
    >
      {items.map((item) => {
        const isPending = pendingIds?.includes(item.id) ?? false;
        const attachments = item.attachments ?? [];
        const preview = attachments.slice(0, 3);
        const extraCount = attachments.length - preview.length;
        const hasUnsettledAttachment = attachments.some((att) => att.uploading || att.error);
        const fullText = item.text || item.timingLabel || "";

        return (
          <div className="flex min-w-0 items-center gap-2 border-b border-line/60 py-2 last:border-b-0" key={item.id}>
            <CornerDownRight aria-hidden="true" className="size-3.5 shrink-0 text-ink-3" />
            {preview.length > 0 ? (
              <span className="flex shrink-0 items-center gap-1">
                {preview.map((att, index) => {
                  const key = att.id ?? `${att.name}-${index}`;
                  const thumbSrc = attachmentThumbSrc(att);
                  if (thumbSrc) {
                    return (
                      <span
                        className={cn(
                          "relative block size-6 shrink-0 overflow-hidden rounded-field border",
                          att.error ? "border-danger" : "border-line",
                        )}
                        key={key}
                      >
                        <img
                          alt={att.name}
                          className={cn("size-6 rounded-field object-cover", att.uploading && "opacity-50")}
                          src={thumbSrc}
                        />
                        {att.uploading ? (
                          <span className="absolute inset-0 grid place-items-center bg-surface/60">
                            <Spinner size={3} />
                          </span>
                        ) : null}
                      </span>
                    );
                  }
                  return (
                    <span
                      className={cn(
                        "max-w-24 shrink-0 truncate rounded bg-surface-2 px-1.5 py-0.5 text-xs",
                        att.error ? "text-danger" : "text-ink-3",
                      )}
                      key={key}
                      title={att.name}
                    >
                      {att.name}
                    </span>
                  );
                })}
                {extraCount > 0 ? <span className="shrink-0 font-mono text-xs text-ink-3">+{extraCount}</span> : null}
              </span>
            ) : null}
            <span className="min-w-0 flex-1 truncate text-xs text-ink" dir="auto" title={fullText}>
              {fullText}
            </span>
            {item.timingLabel ? (
              <span className="hidden max-w-44 shrink-0 truncate text-xs text-ink-3 sm:inline" title={item.timingLabel}>
                {item.timingLabel}
              </span>
            ) : null}
            {item.status === "sending" ? (
              <span className="flex shrink-0 items-center gap-1 text-xs text-ink-3">
                <Spinner size={3} />
                <span className="sr-only">{sendingLabel}</span>
              </span>
            ) : item.status === "error" ? (
              <span className="shrink-0 text-xs text-danger" title={item.error}>
                {failedLabel}
              </span>
            ) : null}
            {!readOnly ? (
              <span className="flex shrink-0 items-center gap-0.5">
                {onSendNow ? (
                  <IconButton
                    disabled={isPending || hasUnsettledAttachment}
                    label={sendNowLabel}
                    size="sm"
                    onClick={() => onSendNow(item.id)}
                  >
                    <ArrowUp aria-hidden="true" className="size-3.5" />
                  </IconButton>
                ) : null}
                {onEdit ? (
                  <IconButton disabled={isPending} label={editLabel} size="sm" onClick={() => onEdit(item.id)}>
                    <Pencil aria-hidden="true" className="size-3.5" />
                  </IconButton>
                ) : null}
                {onRemove ? (
                  <IconButton disabled={isPending} label={removeLabel} size="sm" onClick={() => onRemove(item.id)}>
                    <Trash2 aria-hidden="true" className="size-3.5" />
                  </IconButton>
                ) : null}
              </span>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
