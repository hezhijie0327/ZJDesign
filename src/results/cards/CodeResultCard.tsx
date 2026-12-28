// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { ExternalLink, FileText } from "lucide-react";

import { ClampReveal } from "../../elements/ClampReveal/ClampReveal.tsx";
import { CopyButton } from "../../elements/CopyButton/CopyButton.tsx";
import { Snippet } from "../../elements/Snippet/Snippet.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import { CHIP_META_OUTLINE } from "../../styles/fragments.ts";
import type { CardProps } from "../cardParts.tsx";
import { MetaLine, PrettyUrl, TextResultCard, Title } from "../cardParts.tsx";

export function CodeResultCard({ result, globals }: CardProps) {
  const t = useZjT();
  const metaBits = [
    result.filename ? (
      <span className="inline-flex items-center gap-1" key="filename">
        <FileText className="size-3 shrink-0" />
        {t("filename")}: <code className="font-mono">{result.filename}</code>
      </span>
    ) : null,
    result.repository ? (
      <span className="inline-flex items-center gap-1" key="repository">
        <ExternalLink className="size-3 shrink-0" />
        {t("repository")}:{" "}
        <a className="text-accent hover:underline" href={result.repository} rel="noreferrer" target="_blank">
          {result.repository}
        </a>
      </span>
    ) : null,
  ].filter(Boolean);
  return (
    <TextResultCard result={result} priority={result.priority}>
      <PrettyUrl globals={globals} result={result} />
      <div className="mt-1">
        <Title globals={globals} result={result} />
      </div>
      <MetaLine extra={metaBits} result={result} />
      {result.code_html ? (
        <ClampReveal
          buttonClassName={cn(CHIP_META_OUTLINE, "mt-1 self-start")}
          className="mt-1"
          previewPx={result.metadata ? 50 : 74}
        >
          <div className="code-card overflow-hidden rounded-field border border-line bg-code-bg">
            <div className="code-card-head flex h-9 items-center justify-between gap-2 border-b border-line/60 px-3 font-mono text-xs">
              <span className="truncate text-ink-3">{result.filename ?? "code"}</span>
              <CopyButton size="sm" value={result.content_text || result.code_html} />
            </div>
            <pre
              className="max-h-80 overflow-auto font-mono text-sm leading-relaxed text-code-fg"
              dangerouslySetInnerHTML={{ __html: result.code_html }}
              dir="ltr"
            />
          </div>
        </ClampReveal>
      ) : result.content_html ? (
        <Snippet chipToggle className="mt-1.5 max-w-prose" contentHtml={result.content_html} reserveSpace={false} />
      ) : null}
    </TextResultCard>
  );
}
