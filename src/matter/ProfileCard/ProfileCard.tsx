import type { ReactNode } from "react";
import { Avatar } from "../../atoms/Avatar/index.ts";
import { CARD_HOVER_LIFT, cn } from "../../styles/index.ts";

export interface ProfileCardProps {
  name: ReactNode;
  /** Avatar src; absent renders the initial disc */
  avatar?: string;
  /** The role/headline line (accent, 13px) */
  headline?: ReactNode;
  /** The one-paragraph bio */
  bio?: ReactNode;
  /** The stat pairs row ([{label, value}]) */
  stats?: readonly { label: ReactNode; value: ReactNode }[];
  /** The action row (buttons, links) */
  actions?: ReactNode;
  className?: string;
}

/** ProfileCard: the person card — avatar disc, serif name, accent
 *  headline, bio, stats row, actions. Composed from Avatar + CARD + META
 *  atoms. */
export function ProfileCard({ name, avatar, headline, bio, stats, actions, className }: ProfileCardProps) {
  return (
    <article className={cn(CARD_HOVER_LIFT, "p-6 text-center", className)}>
      <Avatar
        className="mx-auto size-16 text-xl ring-2 ring-accent-soft ring-offset-2 ring-offset-surface"
        name={typeof name === "string" ? name : ""}
        src={avatar}
      />
      <h3 className="mt-3 font-serif text-lg font-bold text-ink">{name}</h3>
      {headline ? <p className="mt-0.5 text-[13px] text-accent">{headline}</p> : null}
      {bio ? <p className="mt-3 text-sm leading-relaxed text-ink-2">{bio}</p> : null}
      {stats?.length ? (
        <dl className="mt-4 flex justify-center gap-6 border-t border-line/60 pt-4">
          {stats.map((stat) => (
            <div key={String(stat.label)}>
              <dt className="text-[10px] uppercase tracking-[0.15em] text-ink-3">{stat.label}</dt>
              <dd className="mt-1 font-serif text-xl font-bold tabular-nums text-ink">{stat.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}
      {actions ? <div className="mt-4 flex flex-wrap justify-center gap-2">{actions}</div> : null}
    </article>
  );
}
