import type { ReactNode } from "react";
import { Avatar } from "../../atoms/Avatar/index.ts";
import { CARD, CHIP, cn } from "../../styles/index.ts";

export interface EntityCardProps {
  /** Entity name (serif) */
  name: ReactNode;
  /** Entity glyph (avatar src or logo slot); defaults to the initial disc */
  logo?: string;
  /** The type line (accent): company, person, place… */
  kind?: ReactNode;
  /** The one-line summary */
  summary?: ReactNode;
  /** Attribute chips (founded, hq, ticker…) */
  attributes?: readonly ReactNode[];
  /** The action row */
  actions?: ReactNode;
  className?: string;
}

/** EntityCard: the knowledge-graph entity face — logo disc, serif name,
 *  kind line, summary, attribute chips, actions. */
export function EntityCard({ name, logo, kind, summary, attributes, actions, className }: EntityCardProps) {
  return (
    <article className={cn(CARD, "p-5", className)}>
      <header className="flex items-center gap-3.5">
        <Avatar name={typeof name === "string" ? name : "?"} src={logo} />
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-serif text-base font-bold text-ink">{name}</h3>
          {kind ? <p className="mt-0.5 text-control text-accent">{kind}</p> : null}
        </div>
      </header>
      {summary ? <p className="mt-3 text-sm leading-relaxed text-ink-2">{summary}</p> : null}
      {attributes?.length ? (
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {attributes.map((attribute, i) => (
            <li className={CHIP} key={i}>
              {attribute}
            </li>
          ))}
        </ul>
      ) : null}
      {actions ? <div className="mt-4 flex flex-wrap gap-2">{actions}</div> : null}
    </article>
  );
}
