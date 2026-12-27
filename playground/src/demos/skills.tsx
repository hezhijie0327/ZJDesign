import { AgentSkillCard, BareLink, CopyButton, Segmented, Skeleton } from "@hezhijie0327/zjdesign";
import { Markdown } from "@hezhijie0327/zjdesign/markdown";
import { CARD, cn, EYEBROW, META } from "@hezhijie0327/zjdesign/styles";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { useEffect, useState } from "react";
import { AGENT_DOCS, REPO_SKILLS } from "../lib/agentSkills.ts";
import { useT } from "../lib/i18n.tsx";
import { DemoCard, DemoRow } from "./shared.tsx";

/** One machine-readable doc rendered live from the agent-docs plugin output. */
function AgentDocViewer() {
  const { t } = useT();
  const [path, setPath] = useState(AGENT_DOCS[0]!.path);
  const [text, setText] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let alive = true;
    setFailed(false);
    setText(null);
    fetch(path)
      .then((res) => {
        if (!res.ok) throw new Error(String(res.status));
        return res.text();
      })
      .then((body) => {
        if (alive) setText(body);
      })
      .catch(() => {
        if (alive) setFailed(true);
      });
    return () => {
      alive = false;
    };
  }, [path]);

  return (
    <div className="min-w-0">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <Segmented
          label={t("landing.skills.agentEyebrow")}
          onChange={(v) => setPath(v)}
          options={AGENT_DOCS.map((doc) => ({ label: doc.label, value: doc.path }))}
          size="sm"
          value={path}
        />
        <CopyButton label={t("label.copy")} value={text ?? ""} variant="pill" />
      </div>
      {failed ? (
        <p className="text-sm text-danger" role="alert">
          Failed to load {path} — the agent-docs plugin serves it in dev and at the playground root in production.
        </p>
      ) : text === null ? (
        <div aria-busy="true" className="space-y-3">
          <Skeleton className="h-4 w-40 max-w-1/2 rounded" />
          <Skeleton className="h-28 w-full rounded-card" />
          <Skeleton className="h-28 w-full rounded-card" />
        </div>
      ) : (
        <article className={cn(CARD, "min-w-0 overflow-x-auto p-4 sm:p-5")}>
          <Markdown>{text.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, "")}</Markdown>
        </article>
      )}
    </div>
  );
}

/** Standalone agent-skills & machine-readable docs page (#/skills/docs). */
export function SkillsDocsDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <div className="space-y-8">
        <DemoRow>
          <div className="grid min-w-0 gap-5 sm:grid-cols-2">
            {REPO_SKILLS.map((skill) => {
              const Icon = skill.Icon;
              const shortKey =
                skill.name === "zj-brand-deck" ? "landing.skills.deckShort" : "landing.skills.faviconShort";
              return (
                <div className="flex min-w-0 flex-col gap-2.5" key={skill.name}>
                  <AgentSkillCard
                    className="w-full"
                    description={t(shortKey)}
                    icon={<Icon className="size-4" />}
                    name={skill.name}
                    usage="SKILL.md"
                  />
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 px-1">
                    <BareLink
                      className="font-mono text-xs text-accent break-all hover:underline"
                      href={skill.rawPath}
                      rel="noreferrer"
                      target="_blank"
                    >
                      {skill.rawPath}
                    </BareLink>
                    <BareLink
                      className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
                      href={skill.liveHref}
                    >
                      {t("landing.skills.liveDemo")}
                      <ArrowUpRight aria-hidden="true" className="size-3.5" />
                    </BareLink>
                    <BareLink
                      ariaLabel={`${skill.name} on GitHub`}
                      className="inline-flex items-center gap-1 text-xs text-ink-2 hover:text-accent"
                      href={skill.repoUrl}
                      rel="noreferrer"
                      target="_blank"
                    >
                      GitHub
                      <ExternalLink aria-hidden="true" className="size-3" />
                    </BareLink>
                  </div>
                </div>
              );
            })}
          </div>
        </DemoRow>

        <DemoRow>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
            <span className={EYEBROW}>{t("landing.skills.agentEyebrow")}</span>
            {AGENT_DOCS.map((doc) => (
              <BareLink
                className="font-mono font-medium text-accent hover:underline"
                href={doc.path}
                key={doc.path}
                rel="noreferrer"
                target="_blank"
              >
                {doc.label}
              </BareLink>
            ))}
          </div>
          <p className={cn(META, "mt-3")}>{t("landing.skills.lead")}</p>
        </DemoRow>

        <DemoRow>
          <AgentDocViewer />
        </DemoRow>
      </div>
    </DemoCard>
  );
}
