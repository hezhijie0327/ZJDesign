// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { CopyButton } from "../../elements/CopyButton/CopyButton.tsx";
import { Snippet } from "../../elements/Snippet/Snippet.tsx";
import { useZjT } from "../../i18n/context.tsx";
import type { CardProps } from "../cardParts.tsx";
import { EnginesLine, PrettyUrl, ResultArticle, Title } from "../cardParts.tsx";

export function CodeResultCard({ result, globals }: CardProps) {
  const t = useZjT();
  return (
    <ResultArticle priority={result.priority}>
      <PrettyUrl globals={globals} result={result} />
      <div className="mt-1 flex flex-wrap items-baseline gap-x-3">
        <Title globals={globals} result={result} />
        {result.filename ? (
          <span className="text-xs text-ink-3">
            {t("filename")}: <code className="break-all font-mono">{result.filename}</code>
          </span>
        ) : null}
      </div>
      {result.repository ? (
        <p className="mt-1 text-xs text-ink-3">
          {t("repository")}:{" "}
          <a
            className="break-all text-accent hover:underline"
            href={result.repository}
            rel="noreferrer"
            target="_blank"
          >
            {result.repository}
          </a>
        </p>
      ) : null}
      {result.content_html ? <Snippet className="mt-1.5 max-w-prose" contentHtml={result.content_html} /> : null}
      {result.code_html ? (
        <div className="code-card mt-2 max-h-96 overflow-hidden rounded-card border border-line bg-code-bg">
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
      ) : null}
      <EnginesLine result={result} />
    </ResultArticle>
  );
}
