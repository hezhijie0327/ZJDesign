// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { cn, TABLE_HEAD_ROW, TABLE_TD, TABLE_TH } from "../../styles/index.ts";
import { type CardProps, EnginesLine, ResultArticle } from "../cardParts.tsx";

/** Key/value table card (keyvalue.html): a captioned two-column table for
    structured data answers on a hairline surface ground. */

export function KeyValueCard({ result }: CardProps) {
  return (
    <ResultArticle priority={result.priority}>
      <div className="overflow-hidden rounded-field border border-line bg-surface">
        {/* table-fixed keeps long unbreakable cells from widening the table */}
        <table className="w-full table-fixed text-sm">
          {result.caption ? (
            <caption className="bg-surface-2 px-4 py-2 text-left text-xs font-medium text-ink-2">
              {result.caption}
            </caption>
          ) : null}
          {result.key_title || result.value_title ? (
            <thead>
              <tr className={TABLE_HEAD_ROW}>
                <th className={cn(TABLE_TH, "text-left")} scope="col">
                  {result.key_title}
                </th>
                <th className={cn(TABLE_TH, "text-left")} scope="col">
                  {result.value_title}
                </th>
              </tr>
            </thead>
          ) : null}
          <tbody>
            {Object.entries(result.kvmap ?? {}).map(([key, value]) => (
              <tr className="border-t border-line/60" key={key}>
                <th className={cn(TABLE_TH, "py-1.5 text-left align-top text-ink-2")} scope="row">
                  {key}
                </th>
                <td className={cn(TABLE_TD, "py-1.5 text-ink")}>{String(value)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <EnginesLine result={result} />
    </ResultArticle>
  );
}
