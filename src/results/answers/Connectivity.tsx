// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { SiTorbrowser } from "@icons-pack/react-simple-icons";
import { ShieldAlert, UserRound } from "lucide-react";
import type { ReactNode } from "react";
import { ClickToCopy } from "../../components/index.ts";
import { useZjT } from "../../i18n/index.ts";
import { MONO_CHIP_TOUCH } from "../../styles/index.ts";
import type { LegacyAnswerData } from "../types.ts";

type ConnectivityData = Extract<LegacyAnswerData, { kind: "tor_check" | "self" }>;

/** The connectivity checks (tor-check, self-info's IP and user-agent) are one
    answer class: an icon + headline row over a copyable value. An IP fits a
    chip; a user-agent is a paragraph and takes plain mono text. */
function AnswerRow({
  icon,
  title,
  titleClassName,
  value,
  valueClassName,
  trailing,
}: {
  icon: ReactNode;
  title: string;
  titleClassName: string;
  value?: string;
  valueClassName?: string;
  trailing?: ReactNode;
}) {
  const t = useZjT();
  return (
    <div>
      <p className={titleClassName}>
        <span className="shrink-0">{icon}</span>
        <span className="min-w-0 truncate" dir="auto">
          {title}
        </span>
      </p>
      {value ? (
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-ink-3">
          <ClickToCopy feedback="toast" toastText={t("copied")} value={value}>
            {valueClassName ? (
              <span className={`break-all ${valueClassName}`} dir="ltr">
                {value}
              </span>
            ) : (
              <span className={MONO_CHIP_TOUCH} dir="ltr">
                {value}
              </span>
            )}
          </ClickToCopy>
          {trailing}
        </div>
      ) : null}
    </div>
  );
}

export function ConnectivityAnswer({ data }: { data: ConnectivityData }) {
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
        <AnswerRow
          icon={<SiTorbrowser className="size-4" />}
          title={usingTor ? t("tor_using") : t("tor_not_using")}
          titleClassName={`flex min-w-0 items-center gap-2 text-sm font-medium ${usingTor ? "text-ok" : "text-ink"}`}
          value={data.ip}
        />
        {data.nodes ? (
          <p className="mt-1 text-xs text-ink-3">
            {t("tor_exit_nodes")}: {data.nodes}
          </p>
        ) : null}
      </div>
    );
  }
  return (
    <AnswerRow
      icon={<UserRound className="size-4" />}
      title={data.label}
      titleClassName="flex min-w-0 items-center gap-2 text-sm font-medium text-ink"
      value={data.value}
      valueClassName={data.value.length > 40 ? "font-mono text-sm text-ink" : undefined}
    />
  );
}
