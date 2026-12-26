// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { ClampReveal } from "../../elements/ClampReveal/ClampReveal.tsx";
import { Descriptions } from "../../elements/Descriptions/Descriptions.tsx";
import { Table } from "../../elements/Table/Table.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import { CHIP_META_OUTLINE } from "../../styles/fragments.ts";
import type { CardProps } from "../cardParts.tsx";
import { MetaLine, PrettyUrl, TextResultCard, Title } from "../cardParts.tsx";

/** Key/value table card (keyvalue.html): structured key–value rows through the
 *  shared `Table` element (with column headers) or `Descriptions` ledger
 *  (headerless) — no hand-typed `TABLE_*` markup fork. */

export function KeyValueCard({ result, globals }: CardProps) {
  const t = useZjT();
  const entries = Object.entries(result.kvmap ?? {}).map(([key, value]) => ({
    key,
    value: String(value),
  }));
  const hasHeaders = Boolean(result.key_title || result.value_title);
  const metaBits = result.caption ? [<span key="caption">{result.caption}</span>] : [];

  return (
    <TextResultCard result={result} priority={result.priority}>
      <PrettyUrl globals={globals} result={result} />
      <div className="mt-1">
        <Title globals={globals} result={result} />
      </div>
      <MetaLine extra={metaBits} result={result} />
      <ClampReveal
        buttonClassName={cn(CHIP_META_OUTLINE, "mt-1 self-start")}
        className="mt-1"
        previewPx={result.metadata ? 50 : 74}
      >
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
      </ClampReveal>
    </TextResultCard>
  );
}
