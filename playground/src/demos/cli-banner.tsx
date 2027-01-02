import { CopyButton, Field, Input } from "@hezhijie0327/zjdesign";
import { useState } from "react";
import { renderCliBanner } from "../lib/ansiShadow.ts";
import { useT } from "../lib/i18n.tsx";
import { DemoCard, DemoRow } from "./shared.tsx";

export function CliBannerDemo() {
  const { t } = useT();
  const [name, setName] = useState("ZJDNS.");
  const [version, setVersion] = useState("{version}");
  const [tagline, setTagline] = useState("High-performance recursive DNS server");
  const [repo, setRepo] = useState("https://github.com/hezhijie0327/ZJDNS");
  const banner = renderCliBanner({ name, version, tagline, repo });
  return (
    <DemoCard>
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-2">
          <Field label={t("brand.cliBanner.name")}>
            <Input value={name} onChange={(event) => setName(event.target.value)} placeholder="ZJDNS" />
          </Field>
          <Field label={t("brand.cliBanner.version")}>
            <Input value={version} onChange={(event) => setVersion(event.target.value)} />
          </Field>
          <Field label={t("brand.cliBanner.tagline")}>
            <Input value={tagline} onChange={(event) => setTagline(event.target.value)} />
          </Field>
          <Field label={t("brand.cliBanner.repo")}>
            <Input value={repo} onChange={(event) => setRepo(event.target.value)} />
          </Field>
        </div>
        <DemoRow>
          <pre className="overflow-x-auto rounded-lg bg-surface-2 p-4 font-mono text-xs leading-[1.3] text-ink">
            {banner || "—"}
          </pre>
          <div className="mt-3">
            <CopyButton
              variant="pill"
              value={banner}
              label={t("brand.cliBanner.copy")}
              text={t("brand.cliBanner.copy")}
            />
          </div>
        </DemoRow>
      </div>
    </DemoCard>
  );
}
