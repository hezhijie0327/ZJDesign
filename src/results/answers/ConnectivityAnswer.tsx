// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { SiTorbrowser } from "@icons-pack/react-simple-icons";
import { ShieldAlert, UserRound } from "lucide-react";
import type { ReactNode } from "react";
import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import { CopyValueRow } from "../CopyValueRow.tsx";
import type { DirectAnswerData } from "../types.ts";
import { ANSWER_SIZE_SPECS } from "./answerStyles.ts";

type ConnectivityData = Extract<DirectAnswerData, { kind: "tor_check" | "self" }>;

const IPV4 = /^(\d{1,3}\.){3}\d{1,3}$/;
const IPV6 = /^[0-9a-f]{0,4}(:[0-9a-f]{0,4}){2,}$/i;

/** `sm` two-band status readout: status (+ optional right meta) on top, the
 *  value/digest readout on the bottom band. */
function ReadoutBands({
  glyph,
  status,
  meta,
  value,
  monoLarge,
}: {
  glyph: ReactNode;
  status: string;
  meta?: string;
  value: string;
  monoLarge?: boolean;
}) {
  const t = useZjT();
  return (
    <div className="flex min-h-0 flex-1 flex-col justify-between">
      <div className="flex min-w-0 items-center justify-between gap-3">
        <p className="flex min-w-0 items-center gap-2 text-xs text-ink-3">
          <span className="shrink-0">{glyph}</span>
          <span className="min-w-0 truncate" dir="auto">
            {status}
          </span>
        </p>
        {meta ? <span className="shrink-0 text-xs text-ink-3">{meta}</span> : null}
      </div>
      <CopyValueRow className="items-center" value={value} toastText={t("copied")}>
        <p
          className={
            monoLarge
              ? cn("font-mono font-semibold tabular-nums text-ink", ANSWER_SIZE_SPECS.sm.heroMono)
              : "line-clamp-3 break-all font-mono text-xs leading-relaxed text-ink"
          }
          dir="ltr"
        >
          {value}
        </p>
      </CopyValueRow>
    </div>
  );
}

export function ConnectivityAnswer({ data }: { data: ConnectivityData; compact?: boolean }) {
  const t = useZjT();
  if (data.kind === "tor_check") {
    if (data.status === "error") {
      return (
        <p className="my-auto flex items-center gap-2 text-sm text-danger">
          <ShieldAlert className="size-4 shrink-0" />
          {t("tor_check_failed")}
        </p>
      );
    }
    const usingTor = data.status === "using_tor";
    return (
      <ReadoutBands
        glyph={<SiTorbrowser className="size-4" />}
        meta={data.nodes ? `${t("tor_exit_nodes")}: ${data.nodes}` : undefined}
        monoLarge
        status={usingTor ? t("tor_using") : t("tor_not_using")}
        value={data.ip ?? ""}
      />
    );
  }
  if (IPV4.test(data.value) || IPV6.test(data.value)) {
    return <ReadoutBands glyph={<UserRound className="size-4" />} monoLarge status={data.label} value={data.value} />;
  }
  return <ReadoutBands glyph={<UserRound className="size-4" />} status={data.label} value={data.value} />;
}
