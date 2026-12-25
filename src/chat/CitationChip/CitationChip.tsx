import { ExternalLink } from "lucide-react";
import type { FocusEvent, MouseEvent, ReactNode } from "react";

import { FaviconMark } from "../../atoms/Favicon/index.ts";
import { Citation } from "../../elements/Citation/index.ts";
import { FloatPanel } from "../../elements/FloatPanel/index.ts";
import { useFloatPanel } from "../../hooks/useFloatPanel.ts";
import { useImgFallback } from "../../hooks/useImgFallback.ts";
import { useZjT } from "../../i18n/index.ts";
import { CHAT_INLINE_LINK, CITE_CHIP, CITE_CHIP_HOVER, cn } from "../../styles/index.ts";
import type { ChatConversationCitation } from "../types.ts";

export interface CitationChipProps {
  /** The 1-based (or custom) marker number shown */
  n: number;
  /** Resolved citation; undefined renders the Citation phantom chip */
  citation?: ChatConversationCitation;
  onOpen?: (citation: ChatConversationCitation, ctx?: { claim?: string }) => void;
  className?: string;
  labels?: { openSource?: string; previewLabel?: string };
}

/** Return the URL only when it parses as a strict http: or https: URL. */
export function safeHttpUrl(url?: string): string | undefined {
  if (!url) return undefined;
  const trimmed = url.trim();
  if (!trimmed) return undefined;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return undefined;
    return trimmed;
  } catch {
    return undefined;
  }
}

function domainLabel(citation: ChatConversationCitation): string {
  if (citation.domain?.trim()) return citation.domain;
  const safe = safeHttpUrl(citation.url);
  if (safe) {
    try {
      const host = new URL(safe).hostname.replace(/^www\./, "");
      if (host) return host;
    } catch {
      // fall through to title
    }
  }
  return citation.title;
}

function resolveClaim(chipEl: HTMLElement): string | undefined {
  try {
    const host = chipEl.closest("p, li, blockquote, td, h1, h2, h3");
    if (!host) return undefined;
    const range = chipEl.ownerDocument.createRange();
    range.selectNodeContents(host);
    range.setEndBefore(chipEl);
    const before = range.toString();
    return before ? before.slice(-200) : undefined;
  } catch {
    return undefined;
  }
}

/** Inline [n] source marker composed from the family elements/Citation chip
 *  and elements/FloatPanel paper preview (useImgFallback favicon + FaviconMark
 *  fallback). Unresolved citations ride Citation's built-in phantom state. */
export function CitationChip({ n, citation, onOpen, className, labels }: CitationChipProps): ReactNode {
  const t = useZjT();
  const { panel, openPanel, keepPanel, closeSoon, close } = useFloatPanel();
  const [faviconFailed, markFaviconFailed] = useImgFallback(citation?.favicon);

  if (!citation) {
    return <Citation className={cn("mx-0.5", className)} n={n} />;
  }

  const safeUrl = safeHttpUrl(citation.url);
  const previewLabel = labels?.previewLabel ?? t("chat.sourcePreview");

  const handleEnter = (event: MouseEvent<HTMLElement>) => {
    openPanel(event.currentTarget, 288, 180);
  };
  const handleFocus = (event: FocusEvent<HTMLElement>) => {
    openPanel(event.currentTarget, 288, 180);
  };
  const handleLeave = () => {
    closeSoon();
  };
  const hoverHandlers = {
    onBlur: handleLeave,
    onFocus: handleFocus,
    onMouseEnter: handleEnter,
    onMouseLeave: handleLeave,
  };

  const trigger = onOpen ? (
    <Citation
      className={cn("mx-0.5 no-underline", className)}
      n={n}
      onClick={(event) => {
        const claim = event ? resolveClaim(event.currentTarget) : undefined;
        close();
        onOpen(citation, { claim });
      }}
      {...hoverHandlers}
    />
  ) : safeUrl ? (
    <a
      className={cn(CITE_CHIP, CITE_CHIP_HOVER, "mx-0.5 no-underline", className)}
      href={safeUrl}
      rel="noreferrer noopener"
      target="_blank"
      {...hoverHandlers}
    >
      {n}
    </a>
  ) : (
    <Citation className={cn("mx-0.5", className)} n={n} {...hoverHandlers} />
  );

  return (
    <>
      {trigger}
      <FloatPanel
        ariaLabel={previewLabel}
        className="w-72 p-3"
        closeSoon={closeSoon}
        keep={keepPanel}
        panel={panel}
        role="group"
      >
        <div onBlur={handleLeave} onFocus={keepPanel}>
          <div className="flex items-center gap-1.5 text-xs text-ink-3">
            {citation.favicon && !faviconFailed ? (
              <img
                alt=""
                className="size-3.5 shrink-0 rounded object-contain"
                src={citation.favicon}
                onError={markFaviconFailed}
              />
            ) : (
              <FaviconMark
                address={safeUrl ?? citation.domain ?? citation.title}
                className="size-3.5 shrink-0 text-ink-3"
              />
            )}
            <span className="min-w-0 truncate">{domainLabel(citation)}</span>
            {citation.page !== undefined ? (
              <span className="shrink-0 font-mono tabular-nums">p.{citation.page}</span>
            ) : null}
          </div>
          <p className="mt-1 line-clamp-2 text-xs font-medium leading-relaxed text-ink" dir="auto">
            {citation.title}
          </p>
          {citation.snippet ? (
            <p className="mt-1 line-clamp-3 text-xs leading-relaxed text-ink-2" dir="auto">
              {citation.snippet}
            </p>
          ) : null}
          {safeUrl ? (
            <a
              className={cn(CHAT_INLINE_LINK, "mt-2 inline-flex items-center gap-1 text-xs no-underline")}
              href={safeUrl}
              rel="noreferrer noopener"
              target="_blank"
            >
              {labels?.openSource ?? t("open_source")}
              <ExternalLink aria-hidden="true" className="size-3" />
            </a>
          ) : null}
        </div>
      </FloatPanel>
    </>
  );
}
