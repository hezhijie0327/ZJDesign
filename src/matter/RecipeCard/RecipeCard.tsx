import { Clock, Users } from "lucide-react";
import type { ReactNode } from "react";

import { CARD_HOVER, cn } from "../../styles/index.ts";

export interface RecipeCardProps {
  title: ReactNode;
  /** The cover image URL (ruled-paper fallback when absent) */
  cover?: string;
  /** The cuisine/label chip */
  tag?: ReactNode;
  /** Prep minutes */
  minutes?: number;
  /** Servings */
  servings?: number;
  /** Ingredient chips */
  ingredients?: readonly ReactNode[];
  /** Clicking the whole card */
  onClick?: () => void;
  className?: string;
}

/** RecipeCard: the kitchen card — cover photo (or the ruled-paper cover),
 *  serif title, label chip, the clock/servings meta, ingredient chips.
 *  CARD_HOVER with the whole card clickable. */
export function RecipeCard({ title, cover, tag, minutes, servings, ingredients, onClick, className }: RecipeCardProps) {
  return (
    <article
      className={cn(
        CARD_HOVER,
        "group overflow-hidden transition-transform duration-300 hover:-translate-y-0.5",
        onClick && "cursor-pointer",
        className,
      )}
      onClick={onClick}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        {cover ? (
          <img
            alt=""
            className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            loading="lazy"
            src={cover}
          />
        ) : (
          <div aria-hidden="true" className="project-cover size-full" />
        )}
        {tag ? (
          <span className="absolute left-2.5 top-2.5 rounded-full bg-surface/85 px-2.5 py-0.5 text-xs font-medium text-ink shadow-card backdrop-blur">
            {tag}
          </span>
        ) : null}
      </div>
      <div className="p-4">
        <h3 className="font-serif text-base font-bold text-ink transition-colors group-hover:text-accent">{title}</h3>
        {minutes !== undefined || servings !== undefined ? (
          <p className="mt-1.5 flex items-center gap-3 font-mono text-[11px] text-ink-3">
            {minutes !== undefined ? (
              <span className="inline-flex items-center gap-1">
                <Clock aria-hidden="true" className="size-3" />
                {minutes}m
              </span>
            ) : null}
            {servings !== undefined ? (
              <span className="inline-flex items-center gap-1">
                <Users aria-hidden="true" className="size-3" />×{servings}
              </span>
            ) : null}
          </p>
        ) : null}
        {ingredients?.length ? (
          <ul className="mt-2.5 flex flex-wrap gap-1.5">
            {ingredients.map((ing, i) => (
              <li className="rounded-full border border-line px-2 py-0.5 text-[11px] text-ink-2" key={i}>
                {ing}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  );
}
