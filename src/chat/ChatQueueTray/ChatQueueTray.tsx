import { ArrowUp, CornerDownRight, Pencil, Trash2 } from "lucide-react";

import { IconButton } from "../../atoms/IconButton/IconButton.tsx";
import { Spinner } from "../../atoms/Spinner/Spinner.tsx";
import { Tag } from "../../atoms/Tag/Tag.tsx";
import { Tooltip } from "../../elements/Tooltip/Tooltip.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import { CHAT_TRAY, CHAT_TRAY_STACKED } from "../../styles/fragments.ts";
import { AttachmentThumb, attachmentThumbSrc } from "../AttachmentThumb.tsx";

export interface ChatQueueTrayAttachment {
  id?: string;
  name: string;
  src?: string;
  url?: string;
  thumbnail?: string;
  /** Optional explicit media kind (e.g. "image") so extensionless URLs resolve as thumbnails */
  type?: string;
  mimeType?: string;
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
                        <AttachmentThumb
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
                    <Tag
                      className={cn(
                        "max-w-24 shrink-0 truncate px-1.5 py-0.5 text-xs",
                        att.error ? "text-danger" : "text-ink-3",
                      )}
                      key={key}
                    >
                      {att.name}
                    </Tag>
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
                  <Tooltip content={sendNowLabel}>
                    <IconButton
                      disabled={isPending || hasUnsettledAttachment}
                      label={sendNowLabel}
                      onClick={() => onSendNow(item.id)}
                      size="sm"
                      title=""
                    >
                      <ArrowUp aria-hidden="true" className="size-3.5" />
                    </IconButton>
                  </Tooltip>
                ) : null}
                {onEdit ? (
                  <Tooltip content={editLabel}>
                    <IconButton
                      disabled={isPending}
                      label={editLabel}
                      onClick={() => onEdit(item.id)}
                      size="sm"
                      title=""
                    >
                      <Pencil aria-hidden="true" className="size-3.5" />
                    </IconButton>
                  </Tooltip>
                ) : null}
                {onRemove ? (
                  <Tooltip content={removeLabel}>
                    <IconButton
                      disabled={isPending}
                      label={removeLabel}
                      onClick={() => onRemove(item.id)}
                      size="sm"
                      title=""
                    >
                      <Trash2 aria-hidden="true" className="size-3.5" />
                    </IconButton>
                  </Tooltip>
                ) : null}
              </span>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
