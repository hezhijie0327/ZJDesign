import { Clock, Users } from "lucide-react";
import type { KeyboardEvent, ReactNode } from "react";

import { Badge } from "../../atoms/Badge/Badge.tsx";
import { Image } from "../../atoms/Image/Image.tsx";
import { Tag } from "../../atoms/Tag/Tag.tsx";
import { cn } from "../../styles/cn.ts";
import { CARD, CARD_HOVER_LIFT, CARD_TITLE } from "../../styles/fragments.ts";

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

/** RecipeCard: the kitchen card — cover photo (load-aware `Image` atom on an
 *  opaque failure slot, or the ruled-paper cover) in the φ media slot, opaque
 *  surface label chip over photo (AA-safe over any photo), serif title,
 *  meta and `Tag` ingredients. Hover lift + keyboard activation ONLY when
 *  `onClick` is present (passive cards never lift). */
export function RecipeCard({ title, cover, tag, minutes, servings, ingredients, onClick, className }: RecipeCardProps) {
  const interactiveProps = onClick
    ? {
        role: "button",
        tabIndex: 0,
        onClick,
        onKeyDown: (event: KeyboardEvent<HTMLElement>) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            onClick();
          }
        },
      }
    : {};

  return (
    <article
      className={cn(onClick ? CARD_HOVER_LIFT : CARD, "group overflow-hidden", onClick && "cursor-pointer", className)}
      {...interactiveProps}
    >
      <div className="relative aspect-phi overflow-hidden">
        {cover ? (
          <Image
            alt={typeof title === "string" ? title : ""}
            className="size-full"
            fallbackClassName="size-full"
            fit="cover"
            src={cover}
          />
        ) : (
          <div aria-hidden="true" className="project-cover size-full" />
        )}
        {tag ? (
          <Badge className="absolute start-2.5 top-2.5 bg-surface text-ink" tone="neutral" variant="soft">
            {tag}
          </Badge>
        ) : null}
      </div>
      <div className="p-4">
        <h3 className={cn(CARD_TITLE, onClick && "transition-colors dur-fast ease-standard group-hover:text-accent")}>
          {title}
        </h3>
        {minutes !== undefined || servings !== undefined ? (
          <p className="mt-1.5 flex items-center gap-3 font-mono text-xs text-ink-3">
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
              <li key={`ing-${i}`}>
                <Tag size="xs">{ing}</Tag>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  );
}
