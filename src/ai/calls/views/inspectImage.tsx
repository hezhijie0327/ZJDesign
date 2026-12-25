// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { ExternalLink, Eye, ImageOff, Maximize2 } from "lucide-react";
import { useState } from "react";
import { useImgFallback } from "../../../hooks/index.ts";
import { useZjT } from "../../../i18n/index.ts";
import { LightboxViewer } from "../../../media/index.ts";
import type { ToolView } from "../types.ts";

function hostOf(url: string): string {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}

/** The inspect_image body: a figure plate on ivory stock — centered image
    on a recessed stage, a persistent corner zoom badge (Maximize2, the
    family fullscreen/zoom glyph), and a caption strip naming the origin
    host beside an outbound open-original link. */
function ViewImageBody({ url }: { url: string }) {
  const t = useZjT();
  const [open, setOpen] = useState(false);
  const [failed, markFailed] = useImgFallback(url);
  return (
    <div className="mt-1 rounded-card border border-line bg-surface p-2">
      <button
        aria-label={t("ai_gallery_image")}
        className="group relative block w-full cursor-zoom-in overflow-hidden rounded-field bg-surface-2/40"
        onClick={() => {
          setOpen(true);
        }}
        type="button"
      >
        {failed ? (
          <span className="mx-auto flex h-40 w-full items-center justify-center gap-2 text-xs text-ink-3">
            <ImageOff aria-hidden="true" className="size-4" />
            <span>{t("ai_attach_preview")}</span>
          </span>
        ) : (
          <>
            <img alt="" className="mx-auto max-h-80 object-contain" onError={markFailed} src={url} />
            <span className="absolute end-2 top-2 grid size-7 place-items-center rounded-lg bg-surface/90 text-ink-2 shadow-card transition-colors dur-fast hover:text-accent">
              <Maximize2 aria-hidden="true" className="size-3.5" />
            </span>
          </>
        )}
      </button>
      <div className="mt-2 flex min-w-0 items-center justify-between gap-2 px-1">
        <span className="min-w-0 truncate font-mono text-xs text-ink-3" dir="ltr" title={url}>
          {hostOf(url)}
        </span>
        <a
          className="inline-flex shrink-0 items-center gap-1 text-xs text-ink-3 transition-colors dur-fast hover:text-accent"
          href={url}
          rel="noreferrer"
          target="_blank"
        >
          <ExternalLink aria-hidden="true" className="size-3" />
          <span>{t("open_source")}</span>
        </a>
      </div>
      {open ? (
        <LightboxViewer initialIndex={0} items={[{ alt: url, kind: "img", src: url }]} onClose={() => setOpen(false)} />
      ) : null}
    </div>
  );
}

/** The inspect_image view (the researcher's eyes on a result's chart/diagram):
    the row expands to the fetched image itself. */
export const inspectImageView: ToolView = {
  Icon: Eye,
  label: ({ call, t }) => call.q || (call.args?.url ? String(call.args.url).slice(0, 80) : t("attach_files")),
  metric: () => null,
  Content: ({ call }) => (call.args?.url ? <ViewImageBody url={String(call.args.url)} /> : null),
  expandable: ({ call }) => Boolean(call.args?.url),
};
