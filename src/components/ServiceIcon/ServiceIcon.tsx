import {
  SiAuth0,
  SiAuthelia,
  SiAuthentik,
  SiCloudflare,
  SiDiscord,
  SiGitea,
  SiGithub,
  SiGooglechat,
  SiLine,
  SiNextdotjs,
  SiQq,
  SiSinaweibo,
  SiTelegram,
  SiWechat,
} from "@icons-pack/react-simple-icons";
import { Box } from "lucide-react";
import type { ComponentType } from "react";

import { cn } from "../../styles/index.ts";

type IconComponent = ComponentType<{ className?: string; style?: { width: number; height: number } }>;

/** The service registry: key → simple-icons glyph (lowercase keys; the
 *  names follow the lobe services set). A wrong import falls out at build
 *  time — adjust names to the installed @icons-pack/react-simple-icons. */
const SERVICES: Record<string, IconComponent | undefined> = {
  auth0: SiAuth0,
  authelia: SiAuthelia,
  authentik: SiAuthentik,
  // casdoor / dingtalk / lark / logto / entra / teams / slack / zitadel:
  // pulled from simple-icons upstream — they degrade to the generic glyph
  cloudflare: SiCloudflare,
  discord: SiDiscord,
  gitea: SiGitea,
  github: SiGithub,
  "google-chat": SiGooglechat,
  line: SiLine,
  nextauth: SiNextdotjs,
  qq: SiQq,
  telegram: SiTelegram,
  wechat: SiWechat,
  weibo: SiSinaweibo,
};

export interface ServiceIconProps {
  /** Service key (see SERVICES; unknown falls to a generic box glyph) */
  service: string;
  size?: number;
  className?: string;
}

/** ServiceIcon: the third-party service mark (OAuth/provider rows) —
 *  simple-icons glyphs on the family surface. */
export function ServiceIcon({ service, size = 18, className }: ServiceIconProps) {
  const Icon = SERVICES[service.toLowerCase()];
  if (!Icon) {
    return <Box aria-label={service} className={cn("shrink-0 text-ink-3", className)} size={size} />;
  }
  return (
    <span aria-label={service} role="img" className={cn("inline-flex shrink-0", className)}>
      <Icon style={{ width: size, height: size }} />
    </span>
  );
}
