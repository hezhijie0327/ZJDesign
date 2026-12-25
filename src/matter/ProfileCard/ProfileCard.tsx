import { UserRound } from "lucide-react";
import type { ReactNode } from "react";

import { Avatar } from "../../atoms/Avatar/Avatar.tsx";
import { Tag } from "../../atoms/Tag/Tag.tsx";
import { cn } from "../../styles/cn.ts";
import { CARD, CARD_TITLE } from "../../styles/fragments.ts";

export interface ProfileCardProps {
  name: ReactNode;
  /** Avatar src; absent renders the initial disc */
  avatar?: string;
  /** The role/headline line (accent, 13px) */
  headline?: ReactNode;
  /** Optional subtitle line used when `headline` is omitted */
  subtitle?: ReactNode;
  /** The one-paragraph bio */
  bio?: ReactNode;
  /** Custom avatar fallback glyph/node */
  icon?: ReactNode;
  /** The stat pairs row ([{label, value}]) */
  stats?: readonly { label: ReactNode; value: ReactNode }[];
  /** Attribute chips rendered as compact `Tag`s below the bio */
  chips?: readonly ReactNode[];
  /** Custom attribute/chip slot rendered below the bio */
  attributes?: ReactNode;
  /** The action row (buttons, links) */
  actions?: ReactNode;
  /** Layout alignment (default "center" keeps the classic profile face;
   *  "start" is the horizontal entity/header anatomy) */
  align?: "center" | "start";
  className?: string;
}

/** ProfileCard: the shared identity card — Avatar disc, serif name, accent
 *  role line, bio, optional attribute Tags, stats row and actions. Passive
 *  card (`CARD`, never lifts/sheens on hover). `EntityCard` is a thin prop
 *  adapter over `align="start"`. */
export function ProfileCard({
  name,
  avatar,
  headline,
  subtitle,
  bio,
  icon,
  stats,
  chips,
  attributes,
  actions,
  align = "center",
  className,
}: ProfileCardProps) {
  const nameStr = typeof name === "string" ? name : "";
  const roleLine = headline ?? subtitle;
  const fallback = icon ?? (nameStr.trim() !== "" ? undefined : <UserRound aria-hidden="true" className="size-5" />);
  const avatarNode =
    align === "center" ? (
      <Avatar
        className="mx-auto size-16 text-xl ring-2 ring-accent-soft ring-offset-2 ring-offset-surface"
        fallback={fallback}
        name={nameStr}
        src={avatar}
      />
    ) : (
      <Avatar fallback={fallback} name={nameStr} size="md" src={avatar} />
    );

  const headingBlock = (
    <>
      <h3 className={cn(CARD_TITLE, align === "start" && "truncate")}>{name}</h3>
      {roleLine ? <p className="mt-0.5 text-control text-accent">{roleLine}</p> : null}
    </>
  );

  return (
    <article className={cn(CARD, align === "start" ? "p-5 text-start" : "p-6 text-center", className)}>
      {align === "start" ? (
        <header className="flex items-center gap-3.5">
          {avatarNode}
          <div className="min-w-0 flex-1">{headingBlock}</div>
        </header>
      ) : (
        <>
          {avatarNode}
          {headingBlock}
        </>
      )}
      {bio ? <p className="mt-3 text-sm leading-relaxed text-ink-2">{bio}</p> : null}
      {chips?.length ? (
        <div className={cn("mt-3 flex flex-wrap gap-1.5", align === "center" && "justify-center")}>
          {chips.map((chip, i) => (
            <Tag key={`chip-${i}`} size="xs">
              {chip}
            </Tag>
          ))}
        </div>
      ) : null}
      {attributes ? (
        <div className={cn("mt-3 flex flex-wrap gap-1.5", align === "center" && "justify-center")}>{attributes}</div>
      ) : null}
      {stats?.length ? (
        <dl
          className={cn(
            "mt-4 flex flex-wrap gap-6 border-t border-line/60 pt-4",
            align === "center" && "justify-center",
          )}
        >
          {stats.map((stat, i) => (
            <div key={`stat-${i}`}>
              <dt className="text-xs uppercase tracking-wider text-ink-3">{stat.label}</dt>
              <dd className="mt-1 font-serif text-xl font-bold tabular-nums text-ink">{stat.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}
      {actions ? (
        <div className={cn("mt-4 flex flex-wrap gap-2", align === "center" && "justify-center")}>{actions}</div>
      ) : null}
    </article>
  );
}
