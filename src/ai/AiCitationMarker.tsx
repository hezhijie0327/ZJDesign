// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Sparkles } from "lucide-react";
import { Citation } from "../elements/Citation/Citation.tsx";
import { useZjT } from "../i18n/context.tsx";
import { useHostFavicon } from "./favicons.ts";
import type { AiSourceMeta } from "./render/aiOverview.ts";
import { hostnameOf } from "./url.ts";

export interface AiCitationMarkerProps {
  n: number;
  source: AiSourceMeta;
  onCite?: (index: number) => void;
  className?: string;
}

/** Internal AI citation marker on `elements/Citation`: resolves the host
 *  favicon proxy for sources arriving with `favicon: ""` via `useHostFavicon`
 *  (kept inside an AI-local component so `elements/Citation` never imports
 *  upward into `./ai`), then hands everything to the shared `Citation`. */
export function AiCitationMarker({ n, source, onCite, className }: AiCitationMarkerProps) {
  const t = useZjT();
  const fetched = useHostFavicon(source.favicon ? null : hostnameOf(source.u));
  const laneLabel = source.kind === "answer" ? t("ai_source_direct_answer") : "";
  return (
    <Citation
      className={className ?? "mx-0.5"}
      n={n}
      onClick={
        onCite
          ? (event) => {
              event.stopPropagation();
              onCite(n);
            }
          : undefined
      }
      onLocate={onCite ? () => onCite(n) : undefined}
      preview={{
        title: source.t,
        url: source.u || undefined,
        domain: source.domain || laneLabel || undefined,
        favicon: source.favicon || fetched || undefined,
        badge:
          source.kind === "answer" ? (
            <span
              aria-hidden="true"
              className="grid size-4 shrink-0 place-items-center rounded-full bg-accent-soft text-accent"
            >
              <Sparkles aria-hidden="true" className="size-2.5" />
            </span>
          ) : undefined,
      }}
    />
  );
}
