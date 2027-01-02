import { Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import { Badge } from "../../atoms/Badge/Badge.tsx";
import { Button } from "../../atoms/Button/Button.tsx";
import { usePointerSheen } from "../../hooks/usePointerSheen.ts";
import { cn } from "../../styles/cn.ts";
import { CARD, CARD_SHEEN, ICON_TILE_SOFT } from "../../styles/fragments.ts";

export interface AgentSkillCardProps {
  icon?: ReactNode;
  name: ReactNode;
  description?: ReactNode;
  usage?: ReactNode;
  onClick?: () => void;
  className?: string;
}

/** AgentSkillCard: the agent capability card — icon tile, skill name, the
 *  one line, a passive `Badge` usage count. Interactive (`onClick`) renders
 *  a sheen `Button` card; without `onClick` renders a non-focusable article
 *  (never a dead focusable `<button>`). */
export function AgentSkillCard({ icon, name, description, usage, onClick, className }: AgentSkillCardProps) {
  const sheen = usePointerSheen<HTMLElement>();
  const body = (
    <>
      <span aria-hidden="true" className={cn(ICON_TILE_SOFT, "size-9 rounded-field [&>svg]:size-4")}>
        {icon ?? <Sparkles />}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium text-ink">{name}</span>
        {description ? <span className="mt-0.5 block truncate text-xs text-ink-2">{description}</span> : null}
        {usage ? (
          <span className="mt-2 flex">
            <Badge tone="accent" variant="soft">
              {usage}
            </Badge>
          </span>
        ) : null}
      </span>
    </>
  );
  if (onClick) {
    return (
      <Button
        className={cn(CARD_SHEEN, "flex w-full items-start gap-3.5 p-4 text-start", className)}
        onClick={onClick}
        onPointerLeave={sheen.onPointerLeave}
        onPointerMove={sheen.onPointerMove}
        variant="bare"
      >
        {body}
      </Button>
    );
  }
  return <article className={cn(CARD, "flex items-start gap-3.5 p-4 text-start", className)}>{body}</article>;
}
