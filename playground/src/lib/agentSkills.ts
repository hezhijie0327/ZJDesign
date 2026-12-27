import { LayoutTemplate, type LucideIcon, Shapes } from "lucide-react";

/** GitHub blob root of the real agent skills shipped in this repository. */
export const GITHUB_SKILLS_ROOT = "https://github.com/hezhijie0327/ZJDesign/blob/main/skills";

export interface RepoSkill {
  name: string;
  /** Root-relative raw SKILL.md path (also served by the agent-docs plugin). */
  rawPath: string;
  repoUrl: string;
  /** In-playground live demo route. */
  liveHref: string;
  Icon: LucideIcon;
}

/** The two real agent skills shipped in this repository (skills/<name>/SKILL.md). */
export const REPO_SKILLS: readonly RepoSkill[] = [
  {
    name: "zj-brand-deck",
    rawPath: "/skills/zj-brand-deck/SKILL.md",
    repoUrl: `${GITHUB_SKILLS_ROOT}/zj-brand-deck/SKILL.md`,
    liveHref: "#/brand/deck-template",
    Icon: LayoutTemplate,
  },
  {
    name: "zj-brand-favicon",
    rawPath: "/skills/zj-brand-favicon/SKILL.md",
    repoUrl: `${GITHUB_SKILLS_ROOT}/zj-brand-favicon/SKILL.md`,
    liveHref: "#/brand/favicons",
    Icon: Shapes,
  },
];

/** Machine-readable docs served at the playground root by the agent-docs plugin. */
export const AGENT_DOCS: readonly { label: string; path: string }[] = [
  { label: "/skills.md", path: "/skills.md" },
  { label: "/llms.txt", path: "/llms.txt" },
  { label: "/skills/design-tokens.md", path: "/skills/design-tokens.md" },
  { label: "/skills/setup-and-styling.md", path: "/skills/setup-and-styling.md" },
];
