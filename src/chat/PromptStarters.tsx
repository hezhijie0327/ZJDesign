import { Sparkles } from "lucide-react";

import { Button } from "../atoms/Button/Button.tsx";
import { FollowUp } from "../elements/FollowUp/FollowUp.tsx";
import { usePointerSheen } from "../hooks/usePointerSheen.ts";
import { useZjT } from "../i18n/context.tsx";
import { cn } from "../styles/cn.ts";
import { ICON_TILE_SOFT } from "../styles/fragments.ts";
import { PromptTemplateText } from "./PromptTemplateText/PromptTemplateText.tsx";

export interface PromptStarterItem {
  title: string;
  description?: string;
  /** text sent on select (defaults to title) */
  prompt?: string;
}

export interface PromptStartersProps {
  items: Array<string | PromptStarterItem>;
  /** prompt is the resolved prompt text (item.prompt ?? item.title / string) */
  onSelect: (prompt: string, index: number) => void;
  /** heading text (default: t("chat.startersTitle")); pass "" or null to hide */
  title?: string | null;
  /** cards = empty-state grid cards; chips = compact follow-up pills;
   *  stack = quiet vertical follow-up rows with a reply glyph */
  variant?: "cards" | "chips" | "stack";
  disabled?: boolean;
  className?: string;
}

function resolveStarter(item: string | PromptStarterItem): PromptStarterItem {
  return typeof item === "string" ? { title: item, prompt: item } : item;
}

function StarterCard({
  item,
  index,
  disabled,
  onSelect,
}: {
  item: PromptStarterItem;
  index: number;
  disabled: boolean;
  onSelect: (prompt: string, index: number) => void;
}) {
  const sheen = usePointerSheen<HTMLButtonElement>();
  const prompt = item.prompt ?? item.title;
  return (
    <Button
      className="card-lift card-sheen flex min-w-0 items-start gap-3 rounded-card border border-line bg-surface px-4 py-3 text-left shadow-card hover:border-accent/50"
      disabled={disabled}
      onClick={() => onSelect(prompt, index)}
      variant="bare"
      {...sheen}
    >
      <span aria-hidden="true" className={cn(ICON_TILE_SOFT, "size-8")}>
        <Sparkles className="size-4" />
      </span>
      <span className="min-w-0 flex-1">
        <PromptTemplateText className="block text-sm font-medium text-ink" template={item.title} />
        {item.description ? (
          <span className="mt-0.5 block text-xs leading-relaxed text-ink-3">{item.description}</span>
        ) : null}
      </span>
    </Button>
  );
}

/** Resolve a FollowUp onPick callback across both 1-arg and (question, index)
 *  signatures so duplicate visible titles still pick by original position. */
function pickByIndexOrTitle<T extends PromptStarterItem>(
  resolved: readonly T[],
  questions: readonly string[],
  promptOf: (item: T) => string,
  onSelect: (prompt: string, index: number) => void,
): (question: string, ...rest: unknown[]) => void {
  return (question: string, ...rest: unknown[]) => {
    const rawIndex = typeof rest[0] === "number" ? rest[0] : undefined;
    const index =
      rawIndex !== undefined && rawIndex >= 0 && rawIndex < resolved.length ? rawIndex : questions.indexOf(question);
    const item = resolved[index] ?? resolved[0];
    if (!item) return;
    onSelect(promptOf(item), Math.max(index, 0));
  };
}

/** Starter prompts for an empty conversation ("cards") or follow-up
 *  suggestions under the last answer ("chips" / "stack" delegate to FollowUp). */
export function PromptStarters({
  items,
  onSelect,
  title,
  variant = "cards",
  disabled = false,
  className,
}: PromptStartersProps) {
  const t = useZjT();
  const heading = title === undefined ? t("chat.startersTitle") : title;
  if (items.length === 0) return null;

  if (variant === "stack" || variant === "chips") {
    const resolved = items.map((raw) => resolveStarter(raw));
    const questions = resolved.map((item) => item.title);
    const handlePick = pickByIndexOrTitle(resolved, questions, (item) => item.prompt ?? item.title, onSelect);

    if (variant === "stack") {
      return (
        <FollowUp
          className={cn("max-w-md", className)}
          disabled={disabled}
          onPick={handlePick}
          questions={questions}
          title={heading}
          variant="list"
        />
      );
    }

    return (
      <div className={cn("flex flex-col gap-2", className)}>
        {heading ? <h2 className="text-xs font-medium text-ink-3">{heading}</h2> : null}
        <FollowUp className="gap-1.5" disabled={disabled} onPick={handlePick} questions={questions} variant="chips" />
      </div>
    );
  }

  return (
    <div className={cn("flex flex-col gap-3", className)}>
      {heading ? <h2 className="text-sm font-medium text-ink-2">{heading}</h2> : null}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {items.map((raw, index) => (
          <StarterCard
            disabled={disabled}
            index={index}
            item={resolveStarter(raw)}
            key={`${resolveStarter(raw).title}-${index}`}
            onSelect={onSelect}
          />
        ))}
      </div>
    </div>
  );
}
