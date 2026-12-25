// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Descriptions } from "../../elements/Descriptions/Descriptions.tsx";
import { Table } from "../../elements/Table/Table.tsx";
import { useZjT } from "../../i18n/context.tsx";
import type { CardProps } from "../cardParts.tsx";
import { EnginesLine, ResultArticle } from "../cardParts.tsx";

/** Key/value table card (keyvalue.html): structured key–value rows through the
 *  shared `Table` element (with column headers) or `Descriptions` ledger
 *  (headerless) — no hand-typed `TABLE_*` markup fork. */

export function KeyValueCard({ result }: CardProps) {
  const t = useZjT();
  const entries = Object.entries(result.kvmap ?? {}).map(([key, value]) => ({
    key,
    value: String(value),
  }));
  const hasHeaders = Boolean(result.key_title || result.value_title);

  return (
    <ResultArticle priority={result.priority}>
      {result.caption ? (
        <p className="mb-2 text-xs font-medium text-ink-2" dir="auto">
          {result.caption}
        </p>
      ) : null}
      {hasHeaders ? (
        <Table
          caption={result.caption || t("info")}
          columns={[
            { key: "key", label: result.key_title ?? "", className: "w-2/5" },
            { key: "value", label: result.value_title ?? "" },
          ]}
          rowKey={(row) => row.key}
          rows={entries}
        />
      ) : (
        <Descriptions
          bordered={false}
          columns={1}
          items={entries.map((entry) => ({ label: entry.key, value: entry.value }))}
        />
      )}
      <EnginesLine result={result} />
    </ResultArticle>
  );
}
