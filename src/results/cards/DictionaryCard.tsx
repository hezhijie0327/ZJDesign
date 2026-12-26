// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Snippet } from "../../elements/Snippet/Snippet.tsx";
import { CODE_CHIP } from "../../styles/fragments.ts";
import type { CardProps } from "../cardParts.tsx";
import { ResultLink, resultSnippetClamp, TextResultCard } from "../cardParts.tsx";

/** Dictionary entry card for the dictionaries/define categories: the headword
    is the identity (no URL chrome), a phonetic chip is lifted out of the
    Wiktionary blob ("IPA(key): /…/" is stable Wiktionary markup). */

export function DictionaryCard({ result, globals }: CardProps) {
  const ipa = /IPA\(key\):\s*\/([^/]+)\//.exec(result.content_html ?? "");
  const content = ipa ? (result.content_html ?? "").replaceAll(ipa[0], "") : result.content_html;
  const snippetClamp = resultSnippetClamp(false, Boolean(result.metadata));
  return (
    <TextResultCard result={result} priority={result.priority}>
      <div className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h3 className="line-clamp-2 min-w-0 text-base font-medium leading-snug">
          <ResultLink
            className="text-ink decoration-accent/50 underline-offset-2 hover:text-accent hover:underline"
            globals={globals}
            result={result}
          >
            <span dangerouslySetInnerHTML={{ __html: result.title_html }} dir="auto" />
          </ResultLink>
        </h3>
        {ipa ? (
          <code className={CODE_CHIP} dir="ltr">
            /{ipa[1]}/
          </code>
        ) : null}
      </div>
      {content ? <Snippet {...snippetClamp} chipToggle className="mt-1.5 max-w-prose" contentHtml={content} /> : null}
    </TextResultCard>
  );
}
