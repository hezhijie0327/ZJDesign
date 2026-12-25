// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { SiTorbrowser } from "@icons-pack/react-simple-icons";
import { ShieldAlert, UserRound } from "lucide-react";
import type { ReactNode } from "react";
import { ClickToCopy } from "../../elements/CopyButton/CopyButton.tsx";
import { useZjT } from "../../i18n/index.ts";
import { cn } from "../../styles/index.ts";
import type { DirectAnswerData } from "../types.ts";
import { ANSWER_CELL } from "./answerStyles.ts";

type ConnectivityData = Extract<DirectAnswerData, { kind: "tor_check" | "self" }>;

const IPV4 = /^(\d{1,3}\.){3}\d{1,3}$/;
const IPV6 = /^[0-9a-f]{0,4}(:[0-9a-f]{0,4}){2,}$/i;

/** The IP-check card: tor-check and self-info's IP answer are the same
    surface — the address in display type under one status line. Tor-check
    merely adds its verdict (and its glyph); a plain IP check leaves that
    line to the server's own label. */
function IpCheck({
  glyph,
  ip,
  status,
  tone,
  compact,
}: {
  glyph: ReactNode;
  ip: string;
  status: string;
  tone: string;
  compact?: boolean;
}) {
  const t = useZjT();
  return (
    <div className={cn(ANSWER_CELL, compact ? "px-3 py-2" : "px-4 py-3")}>
      <p className={`flex items-center gap-2 text-xs ${tone}`}>
        <span className="shrink-0">{glyph}</span>
        <span className="min-w-0 truncate" dir="auto">
          {status}
        </span>
      </p>
      <ClickToCopy className="mt-1 block" feedback="toast" toastText={t("copied")} value={ip}>
        <span
          className={`block break-all font-mono font-semibold tabular-nums text-ink ${compact ? "text-lg" : "text-2xl"}`}
          dir="ltr"
        >
          {ip}
        </span>
      </ClickToCopy>
    </div>
  );
}

export function ConnectivityAnswer({ data, compact }: { data: ConnectivityData; compact?: boolean }) {
  const t = useZjT();
  if (data.kind === "tor_check") {
    if (data.status === "error") {
      return (
        <p className="flex items-center gap-2 text-sm text-danger">
          <ShieldAlert className="size-4 shrink-0" />
          {t("tor_check_failed")}
        </p>
      );
    }
    const usingTor = data.status === "using_tor";
    return (
      <div>
        <IpCheck
          compact={compact}
          glyph={<SiTorbrowser className="size-4" />}
          ip={data.ip ?? ""}
          status={usingTor ? t("tor_using") : t("tor_not_using")}
          tone={usingTor ? "text-ok" : "text-ink-3"}
        />
        {data.nodes ? (
          <p className="mt-1 text-xs text-ink-3">
            {t("tor_exit_nodes")}: {data.nodes}
          </p>
        ) : null}
      </div>
    );
  }
  if (IPV4.test(data.value) || IPV6.test(data.value)) {
    return (
      <IpCheck
        compact={compact}
        glyph={<UserRound className="size-4" />}
        ip={data.value}
        status={data.label}
        tone="text-ink-3"
      />
    );
  }
  // the user-agent variant: a paragraph, not an address
  return (
    <div className={cn(ANSWER_CELL, compact ? "px-3 py-2" : "px-4 py-3")}>
      <p className="flex items-center gap-2 text-xs text-ink-3">
        <UserRound className="size-4 shrink-0" />
        <span className="min-w-0 truncate">{data.label}</span>
      </p>
      <ClickToCopy className="mt-1 block" feedback="toast" toastText={t("copied")} value={data.value}>
        <p className={`break-all font-mono text-ink ${compact ? "text-xs" : "text-sm"}`} dir="ltr">
          {data.value}
        </p>
      </ClickToCopy>
    </div>
  );
}
