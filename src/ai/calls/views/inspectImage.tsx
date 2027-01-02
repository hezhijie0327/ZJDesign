// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { ExternalLink, Eye } from "lucide-react";
import { hostnameOf } from "../../../lib/url.ts";
import { ImagePreviewCard } from "../../ImagePreviewCard.tsx";
import type { AiTranslate } from "../../types.ts";
import type { ToolView } from "../types.ts";

/** The inspect_image body: shared `ImagePreviewCard` plate with origin host
 *  and outbound open-original link in its footer. */
function ViewImageBody({ url, t }: { url: string; t: AiTranslate }) {
  return (
    <ImagePreviewCard
      alt={url}
      footer={
        <>
          <span className="min-w-0 truncate font-mono text-xs text-ink-3" dir="ltr" title={url}>
            {hostnameOf(url)}
          </span>
          <a
            className="inline-flex shrink-0 items-center gap-1 text-xs text-ink-3 transition-colors dur-fast ease-standard hover:text-accent"
            href={url}
            rel="noopener noreferrer"
            target="_blank"
          >
            <ExternalLink aria-hidden="true" className="size-3" />
            <span>{t("open_source")}</span>
          </a>
        </>
      }
      maxHeightClassName="max-h-80"
      src={url}
      zoomLabel={t("ai_gallery_image")}
    />
  );
}

export const inspectImageView: ToolView = {
  Icon: Eye,
  label: ({ call, t }) => call.q || (call.args?.url ? String(call.args.url).slice(0, 80) : t("attach_files")),
  metric: () => null,
  Content: ({ call, t }) => (call.args?.url ? <ViewImageBody url={String(call.args.url)} t={t} /> : null),
  expandable: ({ call }) => Boolean(call.args?.url),
};
